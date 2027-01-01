const HEADERS={"x-content-type-options":"nosniff","referrer-policy":"no-referrer","permissions-policy":"camera=(),microphone=(),geolocation=()"};
const reply=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{...HEADERS,"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const err=(error,status=400)=>reply({error},status);
function fileResponse(body,contentType,cache="public, max-age=86400"){return new Response(body,{headers:{...HEADERS,"content-type":contentType,"cache-control":cache}})}
const safeText=(v,max=180)=>typeof v==="string"?v.slice(0,max):"";
const cleanColor=(v,d)=>typeof v==="string"&&/^#[\da-f]{6}$/i.test(v)?v:d;
const safeUrl=v=>{if(typeof v!=="string"||v.length>3000||!v)return "";if(/^\/media\/[a-f0-9-]{36}$/i.test(v))return v;try{const u=new URL(v);return ["http:","https:"].includes(u.protocol)?u.href:""}catch{return ""}};
const number=(v,def,min,max)=>typeof v==="number"&&Number.isFinite(v)?Math.min(max,Math.max(min,v)):def;
const flag=(v,d=true)=>typeof v==="boolean"?v:d;
const types=new Set(["instagram","spotify","roblox","tiktok","discord","youtube","link"]);
function clean(p){
 if(!p||typeof p!=="object")throw Error("Dados inválidos.");
 const links=Array.isArray(p.links)?p.links.slice(0,100).map(l=>({id:safeText(l.id,64)||crypto.randomUUID(),name:safeText(l.name,60),url:safeUrl(l.url),icon:safeUrl(l.icon),type:types.has(l.type)?l.type:"link"})):[];
 const tracks=Array.isArray(p.tracks)?p.tracks.slice(0,100).map(t=>({id:safeText(t.id,64)||crypto.randomUUID(),title:safeText(t.title,100),artist:safeText(t.artist,100),src:safeUrl(t.src),cover:safeUrl(t.cover)})):[];
 if(tracks.some(t=>!t.src))throw Error("Cada música precisa de um arquivo ou link direto de áudio.");
 return {name:safeText(p.name,80),handle:safeText(p.handle,80),bio:safeText(p.bio,500),brand:safeText(p.brand,100),footer:safeText(p.footer,100),
 avatar:safeUrl(p.avatar),backgroundImage:safeUrl(p.backgroundImage),backgroundMediaType:p.backgroundMediaType==="video"?"video":"image",artChoice:["auto","butterfly","eye","world"].includes(p.artChoice)?p.artChoice:"auto",background:cleanColor(p.background,"#05070e"),accent:cleanColor(p.accent,"#77a9ff"),textColor:cleanColor(p.textColor,"#f3f5fa"),
 artMode:p.artMode==="meta"?"meta":"fly",backgroundMode:["both","ascii","image"].includes(p.backgroundMode)?p.backgroundMode:"both",artOpacity:number(p.artOpacity,95,0,100),imageOpacity:number(p.imageOpacity,80,0,100),cardOpacity:number(p.cardOpacity,74,0,100),artSpeed:number(p.artSpeed,100,25,200),
 artVisible:flag(p.artVisible),cardVisible:flag(p.cardVisible),playerVisible:flag(p.playerVisible),links,tracks};
}
const SESSION_COOKIE="meta_owner";
const SESSION_SECONDS=7*24*60*60;
const bytes=new TextEncoder();
function equalBytes(x,y){if(x.length!==y.length)return false;let d=0;for(let i=0;i<x.length;i++)d|=x[i]^y[i];return d===0}
async function passwordMatches(request,env){
 const a=request.headers.get("authorization")||"";if(!env.ADMIN_PASSWORD||!a.startsWith("Bearer ")||a.length>500)return false;
 const [left,right]=await Promise.all([crypto.subtle.digest("SHA-256",bytes.encode(a.slice(7))),crypto.subtle.digest("SHA-256",bytes.encode(env.ADMIN_PASSWORD))]);
 return equalBytes(new Uint8Array(left),new Uint8Array(right))
}
async function signature(value,env){
 const key=await crypto.subtle.importKey("raw",bytes.encode(env.ADMIN_PASSWORD),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 const hash=await crypto.subtle.sign("HMAC",key,bytes.encode("metamorphose-owner-v1:"+value));
 return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("")
}
async function sessionToken(env){
 const payload=Math.floor(Date.now()/1000+SESSION_SECONDS)+"."+crypto.randomUUID();
 return payload+"."+await signature(payload,env)
}
function cookieValue(request){
 const cookie=request.headers.get("cookie")||"";
 return cookie.split(";").map(v=>v.trim()).find(v=>v.startsWith(SESSION_COOKIE+"="))?.slice(SESSION_COOKIE.length+1)||""
}
async function authenticated(request,env){
 if(!env.ADMIN_PASSWORD)return false;
 if(await passwordMatches(request,env))return true; // Backwards-compatible authenticated API access.
 // Cookie-based edits require a same-origin custom header; cross-origin forms cannot set it.
 if(!["GET","HEAD"].includes(request.method)&&request.headers.get("x-meta-client")!=="1")return false;
 const match=/^(\d{10})\.([a-f0-9-]{36})\.([a-f0-9]{64})$/i.exec(cookieValue(request));
 if(!match||Number(match[1])<=Date.now()/1000)return false;
 const expected=await signature(match[1]+"."+match[2],env);
 return equalBytes(bytes.encode(expected),bytes.encode(match[3]))
}
function ownerCookie(request,value,maxAge){
 const secure=new URL(request.url).protocol==="https:"||(request.headers.get("x-forwarded-proto")||"").split(",")[0].trim()==="https";
 return SESSION_COOKIE+"="+value+"; Path=/; HttpOnly; SameSite=Strict; Max-Age="+maxAge+(secure?"; Secure":"")
}
const allowedImg=new Set(["image/png","image/jpeg","image/gif","image/webp","image/avif","image/x-icon","image/vnd.microsoft.icon"]);
const allowedAudio=new Set(["audio/mpeg","audio/mp3","audio/wav","audio/x-wav","audio/wave","audio/ogg","audio/opus","audio/aac","audio/mp4","audio/x-m4a","audio/webm","audio/flac","audio/x-flac"]);
const allowedVideo=new Set(["video/mp4","video/webm","video/ogg"]);
async function getMedia(request,bucket,id){
 const key="media/"+id;const h=await bucket.head(key);if(!h)return new Response("Arquivo não encontrado",{status:404});
 const headers=new Headers({...HEADERS,"content-type":h.httpMetadata?.contentType||"application/octet-stream","cache-control":"public, max-age=31536000, immutable","accept-ranges":"bytes","content-length":String(h.size)});
 if(request.method==="HEAD")return new Response(null,{headers});
 let range=request.headers.get("range");
 if(range){
 let m=/^bytes=(\d*)-(\d*)$/.exec(range);if(!m)return new Response(null,{status:416,headers:{"content-range":"bytes */"+h.size}});
 let start=m[1]?+m[1]:Math.max(h.size-(+m[2]),0),end=m[1]?(m[2]?Math.min(+m[2],h.size-1):h.size-1):h.size-1;
 if(start>end||start>=h.size||!Number.isSafeInteger(start)||!Number.isSafeInteger(end))return new Response(null,{status:416,headers:{"content-range":"bytes */"+h.size}});
 let obj=await bucket.get(key,{range:{offset:start,length:end-start+1}});if(!obj)return new Response(null,{status:404});
 headers.set("content-range","bytes "+start+"-"+end+"/"+h.size);headers.set("content-length",String(end-start+1));return new Response(obj.body,{status:206,headers})
 }
 const obj=await bucket.get(key);return obj?new Response(obj.body,{headers}):new Response(null,{status:404});
}
export default {async fetch(request,env){
 try{
 const url=new URL(request.url),path=url.pathname,method=request.method;
 if(path==="/"&&method==="GET"){let r=fileResponse(HTML,"text/html; charset=utf-8","no-cache");r.headers.set("content-security-policy","default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https: http: data:; media-src 'self' https: http:; connect-src 'self'; frame-ancestors *; base-uri 'none'; form-action 'self'; object-src 'none'");return r}
 if(path==="/app.js"&&method==="GET")return fileResponse(APP,"application/javascript; charset=utf-8","no-cache");
 if(path==="/art.json"&&method==="GET")return fileResponse(ART,"application/json; charset=utf-8");
 if(path==="/world.png"&&method==="GET")return fileResponse(Uint8Array.from(atob(WORLD),c=>c.charCodeAt(0)),"image/png");
 if(path==="/favicon.ico")return new Response(null,{status:204});
 if(!env.BUCKET)return err("O armazenamento do perfil está indisponível.",503);
 if(path==="/api/profile"&&method==="GET"){let item=await env.BUCKET.get("profile.json");return reply(item?await item.json():{profile:{},version:"initial"})}
 if(path==="/api/login"&&method==="POST"){
  if(request.headers.get("x-meta-client")!=="1"||!await passwordMatches(request,env))return err("Senha incorreta.",401);
  const r=reply({ok:true});r.headers.set("set-cookie",ownerCookie(request,await sessionToken(env),SESSION_SECONDS));return r
 }
 if(path==="/api/logout"&&method==="POST"){
  if(request.headers.get("x-meta-client")!=="1")return err("Acesso negado.",403);
  const r=reply({ok:true});r.headers.set("set-cookie",ownerCookie(request,"",0));return r
 }
 if(path==="/api/admin"&&method==="GET")return await authenticated(request,env)?reply({ok:true}):err("Senha incorreta.",401);
 if(path==="/api/profile"&&method==="PUT"){
 if(!await authenticated(request,env))return err("Acesso negado.",401);
 if(Number(request.headers.get("content-length"))>2000000)return err("Configuração muito grande.",413);
 let raw=await request.json();let profile;
 try{profile=clean(raw)}catch(e){return err(e.message)}
 const value={profile,version:crypto.randomUUID(),updatedAt:new Date().toISOString()};
 await env.BUCKET.put("profile.json",JSON.stringify(value),{httpMetadata:{contentType:"application/json"}});
 return reply(value)
 }
 if(path==="/api/upload"&&method==="POST"){
 if(!await authenticated(request,env))return err("Acesso negado.",401);
 if(Number(request.headers.get("content-length"))>37*1024*1024)return err("Arquivo muito grande.",413);
 let form=await request.formData(),file=form.get("file");if(!file||typeof file==="string")return err("Escolha um arquivo.");
 let type=file.type.toLowerCase();if(type==="application/octet-stream"||!type){let ext=file.name.split(".").pop().toLowerCase();type=({mp3:"audio/mpeg",wav:"audio/wav",ogg:"audio/ogg",m4a:"audio/mp4",flac:"audio/flac",opus:"audio/opus",aac:"audio/aac",mp4:"video/mp4",webm:"video/webm",ogv:"video/ogg",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",ico:"image/x-icon",avif:"image/avif"})[ext]||""}
 const isImg=allowedImg.has(type),isAudio=allowedAudio.has(type),isVideo=allowedVideo.has(type);if(!isImg&&!isAudio&&!isVideo)return err("Formato não aceito. Use imagem, GIF, MP4, WebM ou arquivo de áudio.");
 if(file.size===0||file.size>(isImg?20:35)*1024*1024)return err("Tamanho inválido. Limite de 20 MB para imagem e 35 MB para música ou vídeo.",413);
 let id=crypto.randomUUID();await env.BUCKET.put("media/"+id,file.stream(),{httpMetadata:{contentType:type}});
 return reply({url:"/media/"+id,name:file.name,type})
 }
 let m=/^\/media\/([a-f0-9-]{36})$/i.exec(path);if(m&&["GET","HEAD"].includes(method))return getMedia(request,env.BUCKET,m[1]);
 return new Response("Página não encontrada",{status:404,headers:HEADERS})
 }catch(e){console.error("Request failed",e?.message);return err("Erro no servidor. Tente novamente.",500)}
}};
