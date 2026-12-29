const ROOT=require('path').resolve(__dirname,'..')+'/';
const L=require(ROOT+'proto77/scanlib.js');const{npF,npP,NPD}=L;const ks=process.argv.slice(2),o=[];for(const k of ks){const D=NPD[k][2];for(let i=0;i<8;i++)o.push([k,i<8?i:0,...(f=>[f.w,f.h,f.ox,f.oy,f.c.map(c=>c||0)])(npP(k,'a1',[0,1,2,3,5,7,8,9][i]))])}process.stdout.write(JSON.stringify(o))
