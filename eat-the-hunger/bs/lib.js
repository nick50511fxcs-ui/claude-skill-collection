// node에서 보스 장면을 읽는다: F(형태,장면) → {w,h,ox,oy,c}
const ROOT=require('path').resolve(__dirname,'..')+'/';
const fs=require('fs'),P=ROOT+'proto/';
const NPD=eval(['npd.js','kni.js','bos.js','og2.js','npd8.js','hro.js','npd9.js','fst.js','npd10.js','npm.js','hng.js'].map(f=>fs.readFileSync(P+f,'utf8')).join('\n')+';NPD');
const PCH=/const PCH="([^"]+)"/.exec(fs.readFileSync(P+'pic.js','utf8'))[1];
exports.NPD=NPD;exports.PCH=PCH;
exports.F=(k,q)=>{const D=NPD[k],r=D[1][q],c=[],P=D[0];for(const t of r[4].matchAll(/(\D)(\d*)/g)){const v=PCH.indexOf(t[1]),s=v?'#'+P.substr(v*6-6,6):null;for(let n=+(t[2]||1);n;n--)c.push(s)}return{w:r[0],h:r[1],ox:r[2],oy:r[3],c}};
