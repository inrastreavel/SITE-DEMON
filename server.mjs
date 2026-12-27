import {createServer} from "node:http";
import fs from "node:fs/promises";
import {createReadStream,createWriteStream} from "node:fs";
import path from "node:path";
import {Readable} from "node:stream";
import {pipeline} from "node:stream/promises";
import {randomUUID} from "node:crypto";
import worker from "./dist/server/index.js";

const password=process.env.ADMIN_PASSWORD||"";
if(password.length<12){
 console.error("Defina ADMIN_PASSWORD com pelo menos 12 caracteres antes de iniciar o site. Veja o README.md.");
 process.exit(1);
}
const dataDir=path.resolve(process.env.DATA_DIR||"./data");
await fs.mkdir(path.join(dataDir,"media"),{recursive:true});
function diskPath(key){
 if(key!=="profile.json"&&!/^media\/[a-f0-9-]{36}$/i.test(key))throw Error("Chave inválida.");
 return path.join(dataDir,key);
}
async function atomicWrite(dest,data){
 const tmp=dest+"."+randomUUID()+".tmp";
 try{
  if(data instanceof ReadableStream)await pipeline(Readable.fromWeb(data),createWriteStream(tmp,{flags:"wx"}));
  else await fs.writeFile(tmp,data,{flag:"wx"});
  await fs.rename(tmp,dest);
 }finally{await fs.rm(tmp,{force:true}).catch(()=>{})}
}
async function metadata(file){
 try{return JSON.parse(await fs.readFile(file+".meta.json","utf8"))}catch(e){if(e.code==="ENOENT")return {};throw e}
}
// File-backed replacement for R2. The same production worker handles all API routes.
const bucket={
 async put(key,value,opt={}){
  const file=diskPath(key);
  await atomicWrite(file,value);
  if(opt.httpMetadata)await atomicWrite(file+".meta.json",JSON.stringify(opt.httpMetadata));
 },
 async head(key){
  const file=diskPath(key);
  try{
   const stats=await fs.stat(file);return {size:stats.size,httpMetadata:await metadata(file)}
  }catch(e){if(e.code==="ENOENT")return null;throw e}
 },
 async get(key,opt={}){
  const file=diskPath(key),info=await this.head(key);if(!info)return null;
  const options=opt.range?{start:opt.range.offset,end:opt.range.offset+opt.range.length-1}:{};
  // Open streams lazily: profile.json normally uses json(), media uses body.
  return {size:info.size,httpMetadata:info.httpMetadata,
   get body(){return Readable.toWeb(createReadStream(file,options))},
   json:async()=>JSON.parse(await fs.readFile(file,"utf8"))};
 }
};
const env={BUCKET:bucket,ADMIN_PASSWORD:password};
const MAX_UPLOAD=37*1024*1024;
const MAX_CONFIG=2*1024*1024;
function respond(res,status,message){
 if(!res.headersSent)res.writeHead(status,{"content-type":"application/json; charset=utf-8","cache-control":"no-store"});
 res.end(JSON.stringify({error:message}))
}
async function readBody(req,limit){
 const chunks=[];let total=0;
 for await(const chunk of req){
  total+=chunk.length;
  if(total>limit){const err=Error("Arquivo muito grande.");err.status=413;throw err}
  chunks.push(chunk);
 }
 return Buffer.concat(chunks,total)
}
const server=createServer(async(req,res)=>{
 try{
  const requestURL=new URL(req.url||"/","http://localhost");
  const method=req.method||"GET";
  const init={method,headers:req.headers};
  if(!["GET","HEAD"].includes(method)){
   const limit=requestURL.pathname==="/api/upload"?MAX_UPLOAD:MAX_CONFIG;
   if(Number(req.headers["content-length"])>limit){req.resume();return respond(res,413,"Arquivo muito grande.")}
   init.body=await readBody(req,limit);
  }
  const result=await worker.fetch(new Request(requestURL,init),env);
  res.writeHead(result.status,Object.fromEntries(result.headers));
  if(result.body&&method!=="HEAD")await pipeline(Readable.fromWeb(result.body),res);
  else res.end()
 }catch(e){
  if(e.code==="ERR_STREAM_PREMATURE_CLOSE"||res.destroyed)return;
  console.error("Falha da requisição:",e.message);
  if(!res.headersSent)respond(res,e.status||500,e.status===413?"Arquivo muito grande.":"Erro no servidor.");
  else res.destroy()
 }
});
const port=Number(process.env.PORT??3000);
server.listen(port,"0.0.0.0",()=>{
 console.log("METAMORPHOSE_READY="+server.address().port);
 console.log("Dados persistentes: "+dataDir);
});
