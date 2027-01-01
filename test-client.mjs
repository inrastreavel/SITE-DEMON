import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";
const src=fs.readFileSync("src/app.js","utf8");
const script=src.slice(src.indexOf("function draftError(){"),src.indexOf('let art=null;const canvas='));
let timer=null,apiCalls=[];
const status={textContent:"",classList:{toggle(){}}},btn={};
const ctx=vm.createContext({
 draft:{name:"Original",tracks:[],links:[],backgroundImage:""},editor:true,busy:0,saving:false,saved:{},version:"old",lastWritten:"",saveError:"",autosaveTimer:null,DEFAULT:{},
 structuredClone,JSON,profileFrom:p=>structuredClone(p),clearTimeout:()=>{timer=null},setTimeout:f=>{timer=f;return 1},$:id=>id==="save-status"?status:btn,
 validUrl:v=>typeof v==="string"&&(v.startsWith("https://")||v.startsWith("/media/"))?v:"",toast:()=>{},
 api:async(path,opts)=>{apiCalls.push(JSON.parse(opts.body));return {profile:JSON.parse(opts.body),version:"v"+apiCalls.length}}
});
vm.runInContext(script,ctx);
vm.runInContext('lastWritten=JSON.stringify(draft);draft.name="Souless atualizado";queueSave()',ctx);
assert.equal(typeof timer,"function");await timer();
assert.equal(apiCalls.length,1);assert.equal(apiCalls[0].name,"Souless atualizado");assert.match(status.textContent,/Tudo salvo online/);
vm.runInContext('draft.tracks.push({id:"one",src:"",title:"Minha faixa"});queueSave()',ctx);
assert.equal(timer,null);assert.match(status.textContent,/arquivo ou link de áudio/);
vm.runInContext('draft.tracks[0].src="/media/example";queueSave()',ctx);await timer();
assert.equal(apiCalls.length,2);assert.equal(apiCalls[1].tracks[0].src,"/media/example");
console.log("Cliente: salvamento automático, validação de faixas e atualização da playlist verificados.");

const reorder=vm.runInNewContext(src.slice(src.indexOf("function reorderTrack("),src.indexOf("function entryActions("))+";reorderTrack");
const tracks=[{id:"a"},{id:"b"},{id:"c"}];
reorder(tracks,2,0);assert.deepEqual(tracks.map(t=>t.id),["c","a","b"]);
reorder(tracks,0,2);assert.deepEqual(tracks.map(t=>t.id),["a","b","c"]);
reorder(tracks,0,-1);assert.deepEqual(tracks.map(t=>t.id),["a","b","c"]);
console.log("Ordem da playlist: mover para qualquer posição e limites verificados.");

// Playback honors the saved array order, preserving the current track only
// after entry playback has started. Simulate browser media controls without a browser.
const media={
 paused:true,src:"",
 getAttribute(k){return this.src||null},hasAttribute(k){return !!this.src},
 removeAttribute(k){this.src=""},load(){},pause(){this.paused=true}
};
const order=[{id:"third",title:"Third",src:"/media/third"},{id:"first",title:"First",src:"/media/first"},{id:"second",title:"Second",src:"/media/second"}];
const playback=vm.createContext({audio:media,trackIndex:0,activeTrackId:"",controlsEnabled:false,trackSubtitle:"",order,
 current:()=>({tracks:order}),validUrl:t=>t||"",text:()=>{},showTrackSubtitle:()=>{},image:()=>{},setIcon:()=>{},updatePlay:()=>{},
 I:{music:""},$:()=>({}),playAudio:()=>{media.paused=false}});
vm.runInContext(src.slice(src.indexOf("function loadTrack("),src.indexOf('async function playAudio()'))+src.slice(src.indexOf("function moveTrack("),src.indexOf('$("play").onclick=')),playback);
vm.runInContext("loadTrack(order,0,false)",playback);assert.equal(media.src,"/media/third");
vm.runInContext("moveTrack(1)",playback);assert.equal(media.src,"/media/first");
vm.runInContext("moveTrack(1)",playback);assert.equal(media.src,"/media/second");
vm.runInContext("moveTrack(1)",playback);assert.equal(media.src,"/media/third");
console.log("Reprodução: primeira faixa, próximas e retorno ao início validados.");
