import fs from "node:fs";
fs.mkdirSync("dist/server",{recursive:true});
const sources=[["HTML","index.html"],["APP","app.js"],["ART","art.json"]];
const assets=sources.map(([name,path])=>"const "+name+"="+JSON.stringify(fs.readFileSync("src/"+path,"utf8"))+";").join("\n");
fs.writeFileSync("dist/server/index.js",assets+"\nconst WORLD="+JSON.stringify(fs.readFileSync("src/world.png").toString("base64"))+";\n"+fs.readFileSync("src/worker.js","utf8"));
console.log("Metamorphose compilado.");
