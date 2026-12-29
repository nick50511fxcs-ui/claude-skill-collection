const ROOT=require('path').resolve(__dirname,'..')+'/';
const L=require(ROOT+'proto77/scanlib.js');const{npF,NPD}=L;const ks=process.argv.slice(2),o=[];for(const k of ks)for(const q of['i','h','e0','e1','b0','b1','d']){const f=npF(k,q);o.push([k,q,f.w,f.h,f.ox,f.oy,f.c.map(c=>c||0)])}process.stdout.write(JSON.stringify(o))
