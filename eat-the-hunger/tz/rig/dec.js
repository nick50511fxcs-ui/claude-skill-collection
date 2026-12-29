const ROOT=require('path').resolve(__dirname,'../..')+'/';
const fs=require('fs'),B=ROOT+'proto80/';const h=fs.readFileSync(B+'index.html','utf8');
const pc=h.match(/const PCH="([^"]+)"/)[1];
const out={};for(const k of process.argv[2].split(',')){for(const f of fs.readdirSync(B).filter(f=>/^(np|bs|tw|pic|new|sl|w)[a-z0-9]*\.js$/.test(f)&&!/_b4|bak/.test(f))){const s=fs.readFileSync(B+f,'utf8');const i=s.search(new RegExp('["\\s,{]'+k+'"?:\\["[0-9a-f]{30,}'));if(i>=0)out[k+' '+f]=s.slice(i,i+120)+' … len '+s.length}}
console.log(out);
