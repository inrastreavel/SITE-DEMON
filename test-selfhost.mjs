import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {mkdtemp,rm} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
const dir=await mkdtemp(path.join(os.tmpdir(),"metamorphose-test-"));
const secret="test-password-only-1234";
let child;
async function start(){
 child=spawn(process.execPath,["server.mjs"],{env:{...process.env,PORT:"0",DATA_DIR:dir,ADMIN_PASSWORD:secret},stdio:["ignore","pipe","pipe"]});
 return new Promise((resolve,reject)=>{
  let log="";
  const kill=setTimeout(()=>reject(Error("Servidor não iniciou.")),8000);
  child.stdout.on("data",chunk=>{log+=chunk;const m=log.match(/METAMORPHOSE_READY=(\d+)/);if(m){clearTimeout(kill);resolve("http://127.0.0.1:"+m[1])}});
  child.stderr.on("data",chunk=>{log+=chunk});
  child.on("exit",code=>{clearTimeout(kill);reject(Error("Servidor encerrou: "+code+" "+log))});
 })
}
async function stop(){
 if(!child||child.exitCode!==null)return;
 const done=new Promise(resolve=>child.once("exit",resolve));
 child.kill();await done
}
try{
 let base=await start();
 let r=await fetch(base+"/");assert.equal(r.status,200);const markup=await r.text();assert.match(markup,/Demônio em arte ASCII/);assert.match(markup,/Alternar 10s/);
 r=await fetch(base+"/art.json");const art=await r.json();assert.equal(art.eye.length,150);assert.equal(art.fly.length,36);
 r=await fetch(base+"/api/profile",{method:"PUT",body:"{}"});assert.equal(r.status,401);
 const auth={authorization:"Bearer "+secret};
 r=await fetch(base+"/api/admin",{headers:auth});assert.equal(r.status,200);
 const audio=new FormData();audio.append("file",new Blob(["dummy audio"],{type:"audio/mpeg"}),"test.mp3");
 r=await fetch(base+"/api/upload",{method:"POST",headers:auth,body:audio});assert.equal(r.status,200);const track=(await r.json()).url;
 const video=new FormData();video.append("file",new Blob(["dummy video"],{type:"video/mp4"}),"test.mp4");
 r=await fetch(base+"/api/upload",{method:"POST",headers:auth,body:video});assert.equal(r.status,200);const bg=(await r.json()).url;
 const config={name:"Teste persistente",artChoice:"eye",backgroundImage:bg,backgroundMediaType:"video",tracks:[{id:"track",title:"Teste",src:track}],links:[{id:"link",name:"Site",url:"https://example.com/"}]};
 r=await fetch(base+"/api/profile",{method:"PUT",headers:{...auth,"content-type":"application/json"},body:JSON.stringify(config)});assert.equal(r.status,200);
 await stop();base=await start();
 r=await fetch(base+"/api/profile");const saved=await r.json();assert.equal(saved.profile.name,config.name);assert.equal(saved.profile.artChoice,"eye");assert.equal(saved.profile.backgroundImage,bg);assert.equal(saved.profile.tracks[0].src,track);assert.equal(saved.profile.links[0].url,"https://example.com/");
 r=await fetch(base+track,{headers:{range:"bytes=0-4"}});assert.equal(r.status,206);assert.equal(await r.text(),"dummy");
 r=await fetch(base+bg,{method:"HEAD"});assert.equal(r.status,200);assert.equal(r.headers.get("content-type"),"video/mp4");
 console.log("Servidor independente: senha, arquivos, dados após reiniciar e mídia com range verificados.");
}finally{await stop();await rm(dir,{recursive:true,force:true})}
