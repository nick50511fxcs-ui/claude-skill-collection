const ROOT=require('path').resolve(__dirname,'../..')+'/';
const fs=require('fs'),B=ROOT+'proto80/',r=f=>fs.readFileSync(B+f,'utf8');
const pc=r('pic.js').match(/const PCH="([^"]+)"/)[1];
let s='const NPD={};\n'+['np_all.js','hro2.js','bsm2.js','two2.js'].map(r).join('\n')+'\nreturn NPD';
let N;try{N=new Function(s)()}catch(e){console.log(String(e));N=new Function('PCH','NPC',s)(pc,pc)}
const o={pc};for(const k of process.argv[2].split(','))o[k]=N[k];fs.writeFileSync(B+'../tz/rig/npd.json',JSON.stringify(o));
