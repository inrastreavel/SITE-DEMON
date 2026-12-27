import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";
const src=fs.readFileSync("src/app.js","utf8");
const script=src.slice(src.indexOf("function draftError(){"),src.indexOf('let art;const canvas='));
let timer=null,apiCalls=[];
const status={textContent:"",classList:{toggle(){}}},btn={};
const ctx=vm.createContext({
 draft:{name:"Original",tracks:[],links:[],backgroundImage:""},editor:true,busy:0,saving:false,saved:{},version:"old",lastWritten:"",saveError:"",autosaveTimer:null,DEFAULT:{},
 structuredClone,JSON,clearTimeout:()=>{timer=null},setTimeout:f=>{timer=f;return 1},$:id=>id==="save-status"?status:btn,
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
