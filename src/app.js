'use strict';
const $=id=>document.getElementById(id);
const svg=(body,view="0 0 24 24")=>'<svg viewBox="'+view+'" aria-hidden="true">'+body+'</svg>';
const I={
share:svg('<path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2"/><path d="M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2"/>'),
gear:svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.9 1.9-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.54V20h-2.7v-.02a1.7 1.7 0 0 0-1-1.54 1.7 1.7 0 0 0-1.88.34l-.06.06-1.9-1.9.06-.06A1.7 1.7 0 0 0 7.8 15a1.7 1.7 0 0 0-1.54-1H6v-2.7h.26a1.7 1.7 0 0 0 1.54-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.9-1.9.06.06a1.7 1.7 0 0 0 1.88.34 1.7 1.7 0 0 0 1-1.54V5h2.7v.32a1.7 1.7 0 0 0 1 1.54 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.9 1.9-.06.06a1.7 1.7 0 0 0-.34 1.88 1.7 1.7 0 0 0 1.54 1H21V14h-.06a1.7 1.7 0 0 0-1.54 1Z"/>','0 0 25 25'),
play:svg('<path d="M8 5v14l12-7z"/>'),pause:svg('<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'),
prev:svg('<path fill="currentColor" stroke="none" d="M5 5h2v14H5zM19 5v14L8 12z"/>'),next:svg('<path fill="currentColor" stroke="none" d="M17 5h2v14h-2zM5 5v14l11-7z"/>'),
music:svg('<path d="M9 18V5l11-2v13M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>'),
volume:svg('<path d="M3 9v6h4l5 4V5L7 9zM16 9c2 2 2 4 0 6M19 5c4 4 4 10 0 14"/>'),
mute:svg('<path d="M3 9v6h4l5 4V5L7 9zM16 9l5 6m0-6-5 6"/>'),
close:svg('<path d="M6 6l12 12M18 6 6 18"/>'),plus:svg('<path d="M12 5v14M5 12h14"/>'),trash:svg('<path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),up:svg('<path d="M7 14l5-5 5 5"/>'),down:svg('<path d="M7 10l5 5 5-5"/>'),upload:svg('<path d="M12 16V4m-5 5 5-5 5 5M4 15v5h16v-5"/>'),
instagram:svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>'),
spotify:svg('<circle cx="12" cy="12" r="10"/><path d="M6 9c5-2 9-1 12 1M7 12c4-1 7-.5 10 1M8 15c3-.5 5.5 0 8 1" stroke-width="1.8"/>'),
roblox:svg('<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M6 2 22 7 17 22 2 17zM10 9l-2 6 6 2 2-6z"/>'),
tiktok:svg('<path fill="currentColor" stroke="none" d="M14 3h3c.4 2.5 2 4 4 4.5v3.1a9 9 0 0 1-4-1.4V16a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V3z"/>'),
discord:svg('<path fill="currentColor" stroke="none" d="M7 5 4.5 6.2C2.7 9 2 12.8 2 16c2 1.5 4.2 2.5 6 3l1.2-2c-1-.3-1.6-.7-2.3-1.2 3.2 1.4 6.9 1.4 10.2 0-.7.5-1.3.9-2.3 1.2l1.2 2c1.8-.5 4-1.5 6-3 0-3.2-.7-7-2.5-9.8L17 5l-1 1.7a15 15 0 0 0-8 0L7 5ZM8.5 14c-1 0-1.7-1-1.7-2.1s.7-2 1.7-2 1.7.9 1.7 2-.7 2.1-1.7 2.1Zm7 0c-1 0-1.7-1-1.7-2.1s.7-2 1.7-2 1.7.9 1.7 2-.7 2.1-1.7 2.1Z"/>'),
youtube:svg('<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l6 3-6 3z" fill="currentColor" stroke="none"/>'),
link:svg('<path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2"/><path d="M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2"/>')
};
const LINK_PRESETS=[
 {id:"discord-extra",name:"Discord",url:"",icon:"",type:"discord"},
 {id:"roblox-map",name:"Mapa do Roblox",url:"",icon:"",type:"roblox"}
];
const clone=v=>JSON.parse(JSON.stringify(v));
const DEFAULT={name:"Souless",handle:"@souless",bio:"become who you are.",brand:"metamorphose()",footer:"metamorphose.",avatar:"",backgroundImage:"",backgroundMediaType:"image",artChoice:"auto",background:"#05070e",accent:"#77a9ff",textColor:"#f3f5fa",artMode:"fly",backgroundMode:"both",artOpacity:95,imageOpacity:80,cardOpacity:74,artSpeed:100,artVisible:true,cardVisible:true,playerVisible:true,links:[{id:"ig",name:"Instagram",url:"",icon:"",type:"instagram"},{id:"sp",name:"Spotify",url:"",icon:"",type:"spotify"},{id:"rb",name:"Roblox",url:"",icon:"",type:"roblox"},{id:"tt",name:"TikTok",url:"",icon:"",type:"tiktok"},...LINK_PRESETS.map(clone)],tracks:[]};
let saved=clone(DEFAULT),draft=null,editor=false,tab="profile",busy=0,token=0,version="",trackIndex=0,activeTrackId="",controlsEnabled=false;
// Admin access is remembered in an HttpOnly server cookie, not a password in JS storage.
try{sessionStorage.removeItem("meta-admin")}catch{}
const uid=()=>globalThis.crypto?.randomUUID?.()||"link-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
let adminAuthorized=false,adminIntent=new URLSearchParams(location.search).get("admin")==="1";
function showAdminButton(allowed){
 adminAuthorized=allowed;$("open-edit").classList.toggle("hide",!allowed);
}
function cleanAdminUrl(){
 if(!adminIntent)return;
 adminIntent=false;const url=new URL(location.href);url.searchParams.delete("admin");
 try{history.replaceState(null,"",url.pathname+url.search+url.hash)}catch{}
}
function profileFrom(raw){const c={...clone(DEFAULT),...raw};if(!Array.isArray(c.links))c.links=clone(DEFAULT.links);if(!Array.isArray(c.tracks))c.tracks=[];return c}
function prepareLinks(c){
 for(const preset of LINK_PRESETS){if(!c.links.some(l=>l.id===preset.id))c.links.push(clone(preset))}
}

let visitorChoice="default";try{visitorChoice=localStorage.getItem("meta-background-choice")||"default"}catch{}
if(!["default","auto","butterfly","eye","world","custom"].includes(visitorChoice))visitorChoice="default";
let sceneChoice="auto",cycleStarted=performance.now(),sceneVisible=true,previousBackgroundKey="";
let autosaveTimer=null,saving=false,lastWritten="",saveError="";

function node(t,cls,txt){let e=document.createElement(t);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function text(id,v){$(id).textContent=v||""}
function validUrl(v){if(typeof v!=="string"||!v.trim())return "";if(/^\/media\/[a-f0-9-]+$/i.test(v))return v;try{const u=new URL(v);return ["https:","http:"].includes(u.protocol)?u.href:""}catch{return ""}}
function setIcon(el,key){el.innerHTML=I[key]||I.link}
function image(el,src,alt="",fallback=""){el.replaceChildren();let url=validUrl(src);if(url){let x=node("img");x.src=url;x.alt=alt;x.addEventListener("error",()=>{el.innerHTML=fallback},{once:true});el.append(x)}else el.innerHTML=fallback}
function tintInput(el){const pct=(+el.value-+el.min)/Math.max(1,+el.max-+el.min)*100;el.style.background="linear-gradient(to right, var(--accent) "+pct+"%, #222d44 "+pct+"%)"}
function applyBackground(c){
 const override=editor&&draft?"default":visitorChoice;
 const choice=override==="default"?(c.artChoice||"auto"):override;
 const url=validUrl(c.backgroundImage),kind=c.backgroundMediaType==="video"?"video":"image";
 const mode=override==="custom"?"image":override!=="default"?"ascii":c.backgroundMode;
 const showMedia=!!url&&mode!=="ascii";
 const showArt=mode!=="image"&&(override!=="default"||c.artVisible);
 const key=[choice,mode,showArt].join("|");
 if(key!==previousBackgroundKey){cycleStarted=performance.now();previousBackgroundKey=key;lastIndex=-1;updateScene(choice==="auto"?"world":choice)}
 sceneChoice=["auto","butterfly","eye","world"].includes(choice)?choice:"auto";sceneVisible=showArt;
 const im=$("bg-image"),vid=$("bg-video");
 im.classList.toggle("hide",!showMedia||kind!=="image");
 const imageUrl=showMedia&&kind==="image"?url:"";
 if(im.dataset.src!==imageUrl){im.dataset.src=imageUrl;im.style.backgroundImage=imageUrl?"url("+JSON.stringify(imageUrl)+")":"none"}
 const videoUrl=showMedia&&kind==="video"?url:"";
 vid.classList.toggle("hide",!videoUrl);
 if((vid.getAttribute("src")||"")!==videoUrl){
   vid.pause();if(videoUrl){vid.src=videoUrl;vid.muted=true;vid.play().catch(()=>{})}
   else {vid.removeAttribute("src");vid.load()}
 }
 $("stage").classList.toggle("hide",!showArt);
 $("art").dataset.mode=c.artMode;$("art").dataset.speed=c.artSpeed;
 const speed=Math.max(.25,(+c.artSpeed||100)/100);
 $("world-art").style.setProperty("--world-float",(3.6/speed)+"s");
 $("world-art").style.setProperty("--world-breathe",(6/speed)+"s");
 $("visitor-bg").value=visitorChoice;$("visitor-bg").disabled=!!(editor&&draft);
 $("visitor-custom").disabled=!url;
 if(visitorChoice==="custom"&&!url&&!editor){visitorChoice="default";try{localStorage.setItem("meta-background-choice","default")}catch{};applyBackground(c)}
}
$("visitor-bg").value=visitorChoice;
$("visitor-bg").onchange=()=>{visitorChoice=$("visitor-bg").value;try{localStorage.setItem("meta-background-choice",visitorChoice)}catch{};applyBackground(current())};
function apply(c){
 const st=document.documentElement.style;
 for(const [prop,val] of [["--accent",c.accent],["--background",c.background],["--text",c.textColor],["--art-opacity",c.artOpacity/100],["--image-opacity",c.imageOpacity/100],["--card-opacity",c.cardOpacity/100]])st.setProperty(prop,val);
 text("name",c.name);text("handle",c.handle);text("bio",c.bio);text("brand",c.brand);text("footer-text",c.footer);
 document.title=(c.name||"Metamorphose")+" — perfil";
 image($("avatar"),c.avatar,"Foto de perfil",`<pre class="avatar-ascii" role="img" aria-label="Demônio em arte ASCII">       :::             :::       
     .:*::             ::*:.     
    :.*+:               :+*.:    
    +:*:+               +:*:+    
   :::+:+. .+++++++++. .+:+:::   
   ::+ :+**++:     :++**+: +::   
 :.++:: .+*+:       :+*+. ::++.: 
 :++*+:.  :::       :::  .:+*++: 
 .:+++**+**+         +**+**+++:. 
  ..:+*+*::           ::*+*+:..  
   : ++.+.             .+.++ :   
   .:.*:++:+...   ...+:++:*.:.   
     :*:+ .:+*+: :+*+:. +:*:     
      +:.+. .   .   . .+.:+      
       +:+*:::. : .:::*+:+       
        : +:.++:*:++.:+ :        
        .++*+::+++::+*++.        
          +:*+::.::+*:+          
           :.:::::::.:           
            :::+ +:::            
             :.+++.:             </pre>`);
 $("avatar").classList.toggle("hide",!c.cardVisible);
 $("handle").classList.toggle("hide",!c.handle);$("bio").classList.toggle("hide",!c.bio);
 applyBackground(c);
 document.querySelector(".profile").classList.toggle("hide",!c.cardVisible);
 document.querySelector(".player").classList.toggle("hide",!c.playerVisible);
 const wrap=$("socials");wrap.replaceChildren();c.links.forEach(l=>{
   const url=validUrl(l.url);if(!url&&!(editor&&draft))return;const a=node(url?"a":"span","social"+(!url?" disabled":""));a.title=l.name||"Link personalizado";a.setAttribute("aria-label",a.title);
   if(url){a.href=url;a.target="_blank";a.rel="noopener noreferrer"}else{a.setAttribute("aria-disabled","true");a.title+=" — link não configurado"}
   image(a,l.icon,l.name,I[l.type]||I.link);wrap.append(a)
 });
 // Reconcile the current track without restarting when unrelated changes are saved.
 const list=c.tracks.filter(t=>validUrl(t.src));let idx=entryAudioPending?0:list.findIndex(t=>t.id===activeTrackId);if(idx<0)idx=Math.min(trackIndex,Math.max(list.length-1,0));trackIndex=idx;
 loadTrack(list,trackIndex,false);
 startEntryAudio();
 if(editor&&draft===c)queueSave();
}
let toastTimer;
function toast(msg){text("toast",msg);$("toast").classList.remove("hide");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.add("hide"),3400)}
const audio=$("audio");audio.volume=.75;
// Start the first saved track on entry; browsers may require a user gesture.
let entryAudioPending=true,entryAttemptedSrc="",entryAudioBlocked=false,trackSubtitle="";
const entryScreen=$("entry-screen"),entryButton=$("entry-action");
let entryGateOpen=!entryScreen;
function readyEntrance(){
 if(entryGateOpen||!entryButton)return;
 entryButton.disabled=false;text("entry-label","Click to enter");
}
function enterProfile(event){
 if(entryGateOpen||!entryButton||entryButton.disabled)return;
 entryGateOpen=true;cycleStarted=performance.now();lastIndex=-1;
 // play() must execute inside the visitor's actual click, before any async work.
 startEntryAudio(true);
 entryButton.disabled=true;entryButton.blur();
 entryScreen.classList.add("entry-leaving");
 entryScreen.setAttribute("aria-hidden","true");
 document.body.classList.remove("entry-locked");
 const site=document.querySelector(".site");site.inert=false;
 if(event.detail===0){const title=$("name");title.tabIndex=-1;title.focus({preventScroll:true})}
 if(adminIntent)openEditor();
 setTimeout(()=>entryScreen.remove(),900);
}
if(entryButton){document.querySelector(".site").inert=true;entryButton.addEventListener("click",enterProfile)}
function showTrackSubtitle(){
 text("track-sub",entryAudioBlocked&&entryAudioPending&&controlsEnabled?"Clique para iniciar a música":trackSubtitle);
}
function finishEntryAudio(){
 entryAudioPending=false;entryAudioBlocked=false;showTrackSubtitle();
}
function startEntryAudio(gesture=false){
 if(!entryGateOpen||!entryAudioPending||editor||!controlsEnabled||!current().playerVisible||document.hidden||!audio.paused)return;
 const src=audio.getAttribute("src");
 if(!src||(!gesture&&entryAttemptedSrc===src))return;
 entryAttemptedSrc=src;
 try{
  Promise.resolve(audio.play()).then(()=>{
   if(audio.getAttribute("src")===src)finishEntryAudio();
  }).catch(err=>{
   if(!entryAudioPending||audio.getAttribute("src")!==src)return;
   if(err?.name==="NotAllowedError"){entryAudioBlocked=true;showTrackSubtitle()}
   else if(err?.name==="AbortError"){entryAttemptedSrc=""}
   else finishEntryAudio();
  });
 }catch(err){
  if(err?.name==="NotAllowedError"){entryAudioBlocked=true;showTrackSubtitle()}
  else finishEntryAudio();
 }
}
// A real click/touch unlocks audio if autoplay is denied. Leave explicit
// playback controls in charge so the first press does not immediately pause.
document.addEventListener("click",event=>{
 if(event.isTrusted&&!event.target?.closest?.("#entry-screen,#play,#prev,#next,#open-edit,#drawer,#overlay"))startEntryAudio(true);
},true);
function current(){return editor&&draft?draft:saved}
function ftime(n){if(!Number.isFinite(n)||n<0)return "0:00";return Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")}
function loadTrack(list,idx,play){
 const t=list[idx];controlsEnabled=!!t;
 for(const id of ["prev","play","next","seek"])$(id).disabled=!t;
 if(!t){if(audio.hasAttribute("src")){audio.pause();audio.removeAttribute("src");audio.load()}activeTrackId="";text("track-title","Sem música");trackSubtitle="Nenhuma faixa disponível";showTrackSubtitle();setIcon($("cover"),"music");updatePlay();return}
 text("track-title",t.title||"Faixa sem nome");trackSubtitle=(t.artist||"Minha playlist")+" · "+(idx+1)+"/"+list.length;showTrackSubtitle();
 image($("cover"),t.cover,"Capa",I.music);
 const src=validUrl(t.src);if(activeTrackId!==t.id||audio.getAttribute("src")!==src){const wasPlaying=!audio.paused;activeTrackId=t.id;audio.src=src;audio.load();if(play||wasPlaying)playAudio()}else if(play)playAudio();
}
async function playAudio(){finishEntryAudio();try{await audio.play()}catch{toast("Não foi possível reproduzir. Confira o arquivo ou link da faixa.")}}
function updatePlay(){setIcon($("play"),audio.paused?"play":"pause");$("play").setAttribute("aria-label",audio.paused?"Reproduzir":"Pausar")}
function moveTrack(by){let list=current().tracks.filter(t=>validUrl(t.src));if(!list.length)return;trackIndex=(trackIndex+by+list.length)%list.length;loadTrack(list,trackIndex,true)}
$("play").onclick=()=>{if(controlsEnabled){finishEntryAudio();audio.paused?playAudio():audio.pause()}};$("prev").onclick=()=>moveTrack(-1);$("next").onclick=()=>moveTrack(1);
audio.addEventListener("play",()=>{finishEntryAudio();updatePlay()});audio.addEventListener("pause",updatePlay);audio.addEventListener("ended",()=>moveTrack(1));
audio.addEventListener("error",()=>{if(audio.getAttribute("src"))toast("Esta faixa não pôde ser carregada.")});
audio.addEventListener("timeupdate",()=>{text("elapsed",ftime(audio.currentTime));$("seek").value=Number.isFinite(audio.duration)?audio.currentTime/audio.duration*1000:0;tintInput($("seek"))});
audio.addEventListener("loadedmetadata",()=>text("duration",ftime(audio.duration)));
audio.addEventListener("emptied",()=>{text("duration","0:00");text("elapsed","0:00");$("seek").value=0;tintInput($("seek"))});
$("seek").oninput=()=>{if(Number.isFinite(audio.duration))audio.currentTime=+$("seek").value/1000*audio.duration;tintInput($("seek"))};
$("volume").oninput=()=>{audio.volume=+$("volume").value/100;audio.muted=false;setIcon($("mute"),audio.volume?"volume":"mute");tintInput($("volume"))};
$("mute").onclick=()=>{audio.muted=!audio.muted;setIcon($("mute"),audio.muted?"mute":"volume")};
for(const [id,key] of [["share","share"],["close-edit","close"],["prev","prev"],["next","next"],["play","play"],["mute","volume"],["cover","music"]])setIcon($(id),key);
$("open-edit").insertAdjacentHTML("afterbegin",I.gear);tintInput($("volume"));tintInput($("seek"));
$("share").onclick=async()=>{try{await navigator.clipboard.writeText(location.origin);toast("Link do perfil copiado!")}catch{prompt("Copie o link do perfil",location.origin)}};
async function api(path,opts={}){const headers=new Headers(opts.headers);headers.set("x-meta-client","1");let r=await fetch(path,{...opts,headers,cache:"no-store"});if(!r.ok){let j=await r.json().catch(()=>({}));throw Error(j.error||"Não foi possível concluir (HTTP "+r.status+").")}return r.json()}
async function refresh(){if(editor)return;try{const d=await api("/api/profile");if(!editor&&d.version!==version){version=d.version;saved=profileFrom(d.profile);apply(saved)}}catch(e){console.warn(e)}}
function openEditor(){if(!adminAuthorized&&!adminIntent)return;editor=true;token++;$("drawer").classList.remove("hide");$("overlay").classList.remove("hide");$("drawer-body").replaceChildren(node("p","hint","Verificando acesso…"));verify()}
async function closeEditor(){
 if(busy||saving){toast("Aguarde o envio ou salvamento terminar.");return}
 if(draft&&JSON.stringify(draft)!==lastWritten){
   if(draftError()){toast("Itens incompletos não foram salvos.")}
   else if(!await persistDraft(true)||JSON.stringify(draft)!==lastWritten)return;
 }
 clearTimeout(autosaveTimer);token++;editor=false;draft=null;busy=0;$("drawer").classList.add("hide");$("overlay").classList.add("hide");apply(saved);refresh()
}
$("open-edit").onclick=openEditor;$("close-edit").onclick=closeEditor;$("cancel").onclick=closeEditor;$("overlay").onclick=closeEditor;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&editor)closeEditor()});
async function restoreAdminSession(){
 if(adminIntent)return;
 try{await api("/api/admin");showAdminButton(true)}catch{showAdminButton(false)}
}
function renderLogin(error=""){
 $("editor-subtitle").textContent="Acesso do administrador";$("drawer-foot").classList.add("hide");let b=$("drawer-body");b.replaceChildren();b.append(node("p","login-note","Entre com a senha do administrador para acessar as configurações privadas."));
 let form=node("form");let fld=node("label","field");fld.append(node("span",null,"Senha"));let inpt=node("input");inpt.type="password";inpt.autocomplete="current-password";inpt.placeholder="Senha do administrador";inpt.required=true;fld.append(inpt);form.append(fld);
 if(error)form.append(node("p","error",error));let btn=node("button","primary","Entrar no editor");btn.type="submit";btn.style.width="100%";form.append(btn);b.append(form);
 form.onsubmit=async e=>{e.preventDefault();btn.disabled=true;await verify(inpt.value);inpt.value=""};setTimeout(()=>inpt.focus(),50)
}
async function verify(secret){
 let t=token;
 try{
  if(secret!==undefined)await api("/api/login",{method:"POST",headers:{authorization:"Bearer "+secret}});
  else await api("/api/admin");
  if(!editor||t!==token)return;
  const latest=await api("/api/profile");if(!editor||t!==token)return;
  showAdminButton(true);cleanAdminUrl();
  version=latest.version;saved=profileFrom(latest.profile);draft=clone(saved);
  prepareLinks(draft);lastWritten=JSON.stringify(draft);saveError="";tab="profile";apply(draft);renderEditor();
 }catch(e){
  if(!editor||t!==token)return;
  showAdminButton(false);renderLogin(secret===undefined?"":e.message)
 }
}
function setDraft(k,v){draft[k]=v;apply(draft)}
function field(label,value,change,type="text",placeholder=""){let w=node("label","field");w.append(node("span",null,label));let i=node(type==="textarea"?"textarea":"input");if(type!=="textarea")i.type=type;i.value=value??"";i.placeholder=placeholder;i.oninput=()=>change(i.value);w.append(i);return w}
function linkField(l){const fieldEl=field("Link",l.url,v=>{l.url=v;apply(draft)},"text",l.id==="roblox-map"?"https://www.roblox.com/games/…":l.type==="discord"?"https://discord.gg/…":"https://…");fieldEl.querySelector("input").classList.add("link-url");return fieldEl}
function selectField(label,value,choices,change){let w=node("label","field");w.append(node("span",null,label));let s=node("select");for(const [v,name] of choices){let op=node("option",null,name);op.value=v;s.append(op)}s.value=value;s.onchange=()=>change(s.value);w.append(s);return w}
function rangeField(label,value,min,max,change){let w=node("label","field");w.append(node("span",null,label));let r=node("div","inline-range"),i=node("input");i.type="range";i.min=min;i.max=max;i.value=value;let n=node("output",null,value+"%");i.oninput=()=>{n.textContent=i.value+"%";change(+i.value);tintInput(i)};r.append(i,n);w.append(r);tintInput(i);return w}
function checkbox(label,checked,change){let w=node("label","check"),i=node("input");i.type="checkbox";i.checked=checked;i.onchange=()=>change(i.checked);w.append(i,document.createTextNode(label));return w}
function heading(label){return node("h3","section-title",label)}
function setBusy(d){busy=Math.max(0,busy+d);updateSaveStatus();if(!busy)queueSave()}
function assetPicker(label,value,change,accept="image/*"){let wrap=node("div","field");wrap.append(node("span",null,label));
 let pick=node("label","assetpicker");pick.innerHTML=I.upload;let info=node("div");info.style.minWidth="0";info.append(node("p",null,value?"Arquivo configurado":"Selecionar arquivo do PC"),node("small",null,accept.startsWith("audio")?"MP3, OGG, WAV · até 35 MB":accept.includes("video")?"Imagem/GIF até 20 MB · MP4, WebM até 35 MB":"PNG, JPG, WebP, GIF · até 20 MB"));pick.append(info);let i=node("input");i.type="file";i.accept=accept;pick.append(i);wrap.append(pick);
 i.onchange=async()=>{const file=i.files[0];if(!file)return;let epoch=token;setBusy(1);info.firstChild.textContent="Enviando "+file.name+"…";
 try{let form=new FormData();form.append("file",file);let data=await api("/api/upload",{method:"POST",body:form});if(epoch!==token)return;change(data.url,file,data.type);info.firstChild.textContent=file.name;toast("Arquivo enviado. Salvando no perfil…")}
 catch(e){if(epoch===token){info.firstChild.textContent="Tente novamente";toast(e.message)}}finally{if(epoch===token)setBusy(-1)}};
 let url=field("Ou cole um link direto",value,change,"text","https://…");wrap.append(url);if(value){let rm=node("button","small-btn","Remover arquivo");rm.type="button";rm.onclick=()=>{change("");renderEditor()};wrap.append(rm)}return wrap
}
function reRender(){apply(draft);renderEditor()}
function renderEditor(){if(!draft)return;$("drawer-foot").classList.remove("hide");$("editor-subtitle").textContent="Prévia ao vivo • salvamento automático";let b=$("drawer-body");b.replaceChildren();let tabs=node("div","tabs");
 for(const [v,n] of [["profile","Perfil"],["background","Visual"],["links","Links"],["music","Música"]]){let btn=node("button","tab"+(v===tab?" active":""),n);btn.onclick=()=>{tab=v;renderEditor()};tabs.append(btn)}b.append(tabs);
 const f=(label,k,type="text",placeholder="")=>field(label,draft[k],v=>setDraft(k,v),type,placeholder);
 if(tab==="profile"){
   b.append(heading("Identidade"),f("Nome exibido","name"),f("Nome de usuário","handle"),f("Biografia","bio","textarea"),assetPicker("Foto do perfil",draft.avatar,v=>setDraft("avatar",v)),heading("Textos do site"),f("Texto superior","brand"),f("Rodapé","footer"),checkbox("Exibir cartão do perfil",draft.cardVisible,v=>setDraft("cardVisible",v)));
 }else if(tab==="background"){
   b.append(heading("Fundo do site"),selectField("Tipo de fundo",draft.backgroundMode,[["both","Mídia personalizada e ASCII"],["ascii","Somente ASCII"],["image","Somente mídia personalizada"]],v=>setDraft("backgroundMode",v)),
   selectField("Formato da mídia",draft.backgroundMediaType,[["image","Foto ou GIF"],["video","Vídeo"]],v=>setDraft("backgroundMediaType",v)),
   assetPicker("Foto, GIF ou vídeo de fundo",draft.backgroundImage,(v,file,mime)=>{draft.backgroundImage=v;if(file){draft.backgroundMediaType=(mime||file.type).startsWith("video/")?"video":"image";if(v&&draft.backgroundMode==="ascii")draft.backgroundMode="both"}else if(/\.(mp4|webm|ogv)(?:[?#]|$)/i.test(v))draft.backgroundMediaType="video";apply(draft);if(file)renderEditor()},"image/*,video/mp4,video/webm,video/ogg"),
   rangeField("Opacidade da mídia",draft.imageOpacity,0,100,v=>setDraft("imageOpacity",v)),heading("Arte ASCII"),checkbox("Exibir arte ASCII",draft.artVisible,v=>setDraft("artVisible",v)),selectField("Animação padrão",draft.artChoice,[["auto","Alternar as três artes a cada 10s"],["world","Só Linux & Windows"],["butterfly","Só borboleta"],["eye","Só olho"]],v=>setDraft("artChoice",v)),selectField("Estilo da borboleta",draft.artMode,[["fly","Borboleta contínua"],["meta","Metamorfose"]],v=>setDraft("artMode",v)),rangeField("Intensidade da arte",draft.artOpacity,0,100,v=>setDraft("artOpacity",v)),rangeField("Velocidade",draft.artSpeed,25,200,v=>setDraft("artSpeed",v)),heading("Cores"));
   let sp=node("div","split");sp.append(f("Cor destaque","accent","color"),f("Cor do fundo","background","color"));b.append(sp,f("Cor dos textos","textColor","color"),rangeField("Opacidade do cartão",draft.cardOpacity,0,100,v=>setDraft("cardOpacity",v)));
 }else if(tab==="links"){
   b.append(heading("Ícones e redes sociais"),node("p","hint","Adicione quantos links quiser. Os visitantes verão apenas os ícones com links preenchidos. Use os campos Discord e Mapa do Roblox para cadastrar os novos botões."));
   const presets=node("div","link-presets");
   for(const preset of LINK_PRESETS){
    presets.append(addButton(preset.name,()=>{
     let currentLink=draft.links.find(l=>l.id===preset.id);
     if(!currentLink){currentLink=clone(preset);draft.links.push(currentLink);reRender()}
     const target=Array.from(b.querySelectorAll(".entry")).find(el=>el.dataset.linkId===currentLink.id);
     if(target){target.scrollIntoView({block:"center"});target.querySelector("input.link-url")?.focus()}
    }));
   }
   b.append(presets);
   draft.links.forEach((l,i)=>{let entry=node("div","entry");entry.dataset.linkId=l.id;let top=node("div","entry-top"),ic=node("span","social");ic.style.width="31px";ic.style.height="31px";image(ic,l.icon,l.name,I[l.type]||I.link);top.append(ic,node("strong",null,l.name||"Novo link"));entryActions(top,draft.links,i);entry.append(top,
   field("Nome",l.name,v=>{l.name=v;top.querySelector("strong").textContent=v;apply(draft)}),linkField(l),
   selectField("Ícone padrão",l.type,Object.keys({instagram:1,spotify:1,roblox:1,tiktok:1,discord:1,youtube:1,link:1}).map(v=>[v,v[0].toUpperCase()+v.slice(1)]),v=>{l.type=v;apply(draft);image(ic,l.icon,l.name,I[v]||I.link)}),assetPicker("Ícone personalizado",l.icon,v=>{l.icon=v;apply(draft);image(ic,v,l.name,I[l.type]||I.link)}));b.append(entry)});
   b.append(addButton("Adicionar novo link",()=>{draft.links.push({id:uid(),name:"Novo link",url:"",icon:"",type:"link"});reRender();b.scrollTop=b.scrollHeight}));
 }else{
   b.append(heading("Playlist"),checkbox("Exibir player no site",draft.playerVisible,v=>setDraft("playerVisible",v)),node("p","hint","A faixa nº 1 toca primeiro ao entrar no site. Escolha a posição de cada música ou use as setas ↑ e ↓. A ordem é salva online para todos os visitantes."));
   draft.tracks.forEach((t,i)=>{let entry=node("div","entry playlist-order"),top=node("div","entry-top");let pos=node("span","track-position",String(i+1).padStart(2,"0"));pos.setAttribute("aria-label","Posição "+(i+1));top.append(pos,node("strong",null,t.title||"Nova faixa"));entryActions(top,draft.tracks,i);entry.append(top,selectField("Ordem de reprodução",String(i),draft.tracks.map((_,index)=>[String(index),index===0?"1ª · Tocar primeiro":(index+1)+"ª música"]),v=>{reorderTrack(draft.tracks,i,+v);reRender()}),field("Título",t.title,v=>{t.title=v;top.querySelector("strong").textContent=v;apply(draft)}),field("Artista",t.artist,v=>{t.artist=v;apply(draft)}),
   assetPicker("Arquivo de áudio",t.src,(v,file)=>{t.src=v;if(file&&!t.title){t.title=file.name.replace(/\.[^.]+$/,"");top.querySelector("strong").textContent=t.title}apply(draft)},"audio/*"),assetPicker("Capa da música",t.cover,v=>{t.cover=v;apply(draft)}));b.append(entry)});
   b.append(addButton("Adicionar música",()=>{draft.tracks.push({id:uid(),title:"",artist:"",src:"",cover:""});reRender();b.scrollTop=b.scrollHeight}));
 }
 let out=node("button","secondary","Sair da administração");out.style.width="100%";out.style.marginTop="25px";out.onclick=async()=>{await closeEditor();if(!editor){try{await api("/api/logout",{method:"POST"});showAdminButton(false);cleanAdminUrl();toast("Você saiu da administração.")}catch(e){toast(e.message)}}};b.append(out);updateSaveStatus()
}
function addButton(name,fn){let b=node("button","add-button");b.innerHTML=I.plus;b.append(document.createTextNode(name));b.onclick=fn;return b}
function reorderTrack(list,from,to){if(from===to||!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=list.length||to>=list.length)return;list.splice(to,0,list.splice(from,1)[0])}
function entryActions(top,list,i){for(const [k,desc,fn,disabled] of [["up","Mover para cima",()=>{[list[i-1],list[i]]=[list[i],list[i-1]];reRender()},i===0],["down","Mover para baixo",()=>{[list[i+1],list[i]]=[list[i],list[i+1]];reRender()},i===list.length-1],["trash","Remover",()=>{list.splice(i,1);reRender()},false]]){let x=node("button");x.title=desc;x.setAttribute("aria-label",desc);x.innerHTML=I[k];x.disabled=disabled;x.onclick=fn;top.append(x)}}
function draftError(){
 if(!draft)return "";
 if(draft.tracks.some(t=>!validUrl(t.src)))return "Adicione um arquivo ou link de áudio a cada música.";
 if(draft.links.some(l=>l.url&&!validUrl(l.url)))return "Confira os links. Use URLs completas com https://.";
 if(draft.backgroundImage&&!validUrl(draft.backgroundImage))return "Confira o link de fundo.";
 return "";
}
function updateSaveStatus(){
 const status=$("save-status"),button=$("save");
 const invalid=draftError(),dirty=!!draft&&JSON.stringify(draft)!==lastWritten;
 let message=busy?"Enviando arquivos…":saving?"Salvando alterações online…":saveError||invalid||(dirty?"Alterações pendentes…":"Tudo salvo online. Visitantes recebem as alterações automaticamente.");
 status.textContent=message;status.classList.toggle("error-state",!!(invalid||saveError));button.disabled=!!(busy||saving||invalid||!dirty);button.textContent=saving?"Salvando…":"Salvar agora";
}
function queueSave(){
 if(!draft||!editor)return;
 saveError="";clearTimeout(autosaveTimer);updateSaveStatus();
 if(!busy&&!saving&&!draftError()&&JSON.stringify(draft)!==lastWritten)autosaveTimer=setTimeout(()=>persistDraft(),850)
}
async function persistDraft(manual=false){
 if(!draft||busy||saving||draftError())return false;
 clearTimeout(autosaveTimer);const snapshot=JSON.stringify(draft);if(snapshot===lastWritten){updateSaveStatus();return true}
 saving=true;saveError="";updateSaveStatus();
 try{
   const result=await api("/api/profile",{method:"PUT",headers:{"content-type":"application/json"},body:snapshot});
   saved=profileFrom(result.profile);version=result.version;lastWritten=snapshot;saveError="";
   if(manual)toast("Alterações salvas online!");
   return true
 }catch(e){saveError=e.message;if(manual)toast(e.message);return false}
 finally{saving=false;updateSaveStatus();if(draft&&!saveError&&JSON.stringify(draft)!==lastWritten)queueSave()}
}
$("save").onclick=()=>persistDraft(true);
let art=null;const canvas=$("art"),ctx=canvas.getContext("2d");
const mobileArt=matchMedia("(max-width: 600px), (pointer: coarse)");
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
let lastIndex=-1,lastMode="",origin=performance.now(),lastDraw=-Infinity,lastClock=-Infinity;
function renderFrame(frame){
 if(!ctx||!frame)return;
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.font="bold 11px monospace";ctx.textBaseline="top";
 let last=-1;
 for(let j=0;j+4<frame.length;j+=5){
  let i=frame[j]*256+frame[j+1],c=frame[j+2],q=frame[j+3]*256+frame[j+4];
  if(q!==last){last=q;ctx.fillStyle="#"+q.toString(16).padStart(3,"0")}
  ctx.fillText(String.fromCharCode(c),(i%art.cols)*8,Math.floor(i/art.cols)*13)
 }
}
const artChars=" .,:;*oO#@";
function clamp(n,lo=0,hi=1){return Math.max(lo,Math.min(hi,n))}
function artColor(eye,level,accent){
 const n=clamp(level);
 if(eye)return "rgb("+Math.round(46+209*n)+","+Math.round(8+63*n)+","+Math.round(18+96*n)+")";
 if(accent){
  const r=parseInt(accent.slice(1,3),16),g=parseInt(accent.slice(3,5),16),b=parseInt(accent.slice(5,7),16);
  return "rgb("+Math.round(r*n)+","+Math.round(g*n)+","+Math.round(b*n)+")";
 }
 return "rgb("+Math.round(119*n)+","+Math.round(169*n)+","+Math.round(255*n)+")";
}
function fallbackFrame(mode,t){
 if(!ctx)return;
 const eye=mode==="eye",cols=116,rows=55,dx=canvas.width/cols,dy=canvas.height/rows;
 const wing=.62+.37*Math.abs(Math.cos(t*2.7));
 const blink=Math.max(.08,1-.95*Math.pow(Math.max(0,Math.cos(t*.88+Math.PI)),68));
 const gaze=.1*Math.sin(t*.9),lift=.035*Math.sin(t*2);
 const pulse=.86+.14*Math.sin(t*3);
 const color=String(current().accent||"");
 const accent=/^#[0-9a-f]{6}$/i.test(color)?color:null;
 const colors=Array.from({length:15},(_,i)=>artColor(eye,(i+1)/15,accent));
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.font="bold 12px monospace";ctx.textBaseline="top";
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
  const u=(x-cols/2)/(cols*.46),v=(y-rows*.47)/(rows*.42)-lift;
  let level=0;
  if(eye){
   const h=.43*Math.sqrt(Math.max(0,1-u*u))*blink,edge=Math.abs(v)-h;
   if(Math.abs(u)<1&&Math.abs(edge)<.042)level=.74+.25*Math.sin(x*.55+t*3);
   else if(Math.abs(u)<1&&Math.abs(v)<h){
    const iris=Math.hypot((u-gaze)*1.55,v/Math.max(.35,blink)),angle=Math.atan2(v,u-gaze);
    if(iris>.10&&iris<.49)level=(.35+.55*Math.abs(Math.sin(angle*22+iris*28+t)))*(1-iris*.4)*pulse;
    else if(iris>=.49)level=.19+.18*Math.abs(Math.sin(x*.31+y*.7+t*.7));
    if(Math.abs(iris-.49)<.045)level=.9*pulse;
    if(Math.hypot(u-gaze+.075,v+.08)<.042&&iris>.07)level=.95;
   }
  }else{
   const a=Math.abs(u)/wing;
   const upper=Math.pow((a-.43-.12*Math.max(0,-v))/.43,2)+Math.pow((v+.31)/.63,2);
   const lower=Math.pow((a-.31)/.34,2)+Math.pow((v-.39)/.45,2);
   const d=Math.min(upper,lower);
   if(a>.025&&d<1){
    const vein=Math.abs(Math.sin(Math.atan2(v+.1,a)*11+a*5));
    const spot=Math.hypot((a-.5)*1.5,v+.29);
    level=(.24+.46*vein+.25*Math.sin(a*18-v*13+t*1.8)**2)*pulse;
    if(d>.79||Math.abs(spot-.20)<.027||vein<.11)level=.88*pulse;
    if(mode==="meta")level*=.65+.35*Math.sin(t*1.6+a*9+v*5)**2;
   }
   if(Math.abs(u)<.038&&Math.abs(v)<.57)level=.83*pulse;
   if(v<-.48&&v>-.83&&Math.abs(Math.abs(u)-(.025+(-v-.48)*.32))<.017)level=.8;
  }
  if(level<.10)continue;
  const char=artChars[Math.max(1,Math.min(artChars.length-1,Math.floor(level*artChars.length)))];
  ctx.fillStyle=colors[Math.min(14,Math.floor(level*15))];
  ctx.fillText(char,x*dx,y*dy)
 }
}
// The uploaded art is already rendered as colored ASCII, including its original proportions.
const autoScenes=["world","butterfly","eye"];
function updateScene(which){$("stage").dataset.scene=autoScenes.includes(which)?which:"world"}
function drawArt(now){
 if(!entryGateOpen||document.hidden||!sceneVisible||$("stage").classList.contains("hide")||!ctx)return;
 // The mobile interval and the browser repaint callback use the same clock.
 // Never render an older frame if their callbacks arrive out of order.
 now=Math.max(now,lastClock);lastClock=now;
 const which=sceneChoice==="auto"?autoScenes[Math.floor(Math.max(0,now-cycleStarted)/10000)%autoScenes.length]:sceneChoice;
 if(which==="world"){if(lastMode!=="world"){lastMode="world";lastIndex=-1}updateScene(which);return}
 const mode=which==="eye"?"eye":canvas.dataset.mode==="meta"?"meta":"fly";
 const speed=(+canvas.dataset.speed||100)/100,sequenceFps=mode==="meta"?10:15;
 const isMobile=mobileArt.matches;
 // Keep the requested animated artwork moving on phones. The desktop
 // continues to honor its existing operating-system motion preference.
 const freeze=reducedMotion.matches&&!isMobile;
 const renderFps=isMobile?12:sequenceFps;
 if(mode!==lastMode){origin=now;lastIndex=-1;lastMode=mode}updateScene(which)
 const frames=art?.[mode],time=Math.max(0,(now-origin)/1000)*speed;
 if(lastIndex>=0&&now-lastDraw<1000/renderFps-5)return;
 // A single-frame response cannot animate on a phone: use the animated
 // independent artwork instead of remaining stuck on the only image.
 if(frames?.length&&(!isMobile||frames.length>1)){
  const idx=freeze?Math.min(frames.length-1,mode==="fly"?0:60):Math.floor(time*sequenceFps+(mode==="meta"?56:0))%frames.length;
  if(idx!==lastIndex){
   try{const frame=Uint8Array.from(atob(frames[idx]),x=>x.charCodeAt(0));if(frame.length%5!==0)throw Error("Quadro inválido");renderFrame(frame);lastIndex=idx;lastDraw=now}
   catch(e){console.warn("ASCII frame",e);art=null;lastIndex=-1;fallbackFrame(mode,freeze?1.8:time);lastDraw=now}
  }
 }else{
  const idx=freeze?0:Math.floor(time*renderFps);
  if(idx!==lastIndex){fallbackFrame(mode,freeze?1.8:time);lastIndex=idx;lastDraw=now}
 }
}
function tick(now){drawArt(now);requestAnimationFrame(tick)}
requestAnimationFrame(tick);
// Some mobile browsers throttle or delay requestAnimationFrame, especially
// after leaving the tab or in battery-saving modes. Use an interval as a
// secondary animation clock; the shared draw limits prevent double work.
setInterval(()=>{if(mobileArt.matches&&!document.hidden)drawArt(performance.now())},80);
document.addEventListener("visibilitychange",()=>{
 if(!document.hidden){lastIndex=-1;lastDraw=-Infinity;drawArt(performance.now())}
});
fetch("/art.json?v=motion2-20261229").then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).then(d=>{
 if(!Number.isInteger(d.cols)||d.cols<1||!["fly","meta","eye"].every(k=>Array.isArray(d[k])&&d[k].length&&typeof d[k][0]==="string"))throw Error("Arte indisponível");
 art=d;lastIndex=-1;
}).catch(e=>console.warn("ASCII: usando animação reserva",e));
apply(saved);
// Load the shared playlist before enabling the entrance click. If the
// connection is unavailable, still make the profile accessible after 10s.
const entryTimeout=setTimeout(readyEntrance,10000);
refresh().finally(()=>{clearTimeout(entryTimeout);readyEntrance()});
restoreAdminSession();
setInterval(refresh,5000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){startEntryAudio();refresh()}});
