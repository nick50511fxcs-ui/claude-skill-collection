const ROOT=require('path').resolve(__dirname,'..')+'/';
const L=require(ROOT+'proto77/scanlib.js');const{npF,NPD}=L;const o=[];for(const k of process.argv.slice(2))for(const s of Object.keys(NPD[k][1])){const f=npF(k,s);o.push([k,s,f.w,f.h,f.ox,f.oy,f.c.map(c=>c||0)])}process.stdout.write(JSON.stringify(o))
