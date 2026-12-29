// 18종의 지금 장면을 색 배열로 내보낸다 (proto79 폴더에서 실행)
const ROOT=require('path').resolve(__dirname,'../..')+'/';
const S=require(ROOT+'proto79/scanlib.js'),K='mirror colony shade storm plague queen maskeater volcano stormeye plaguemother livingnest lavasea rotqueen slimecity mirrorlord elementmother mimicgod coverall'.split(' '),R={};
for(const k of K){R[k]={o:S.NPD[k][2],f:{}};for(const s of Object.keys(S.NPD[k][1]))R[k].f[s]=S.npF(k,s);for(let n=0;n<5;n++)R[k].f['l'+n]=S.npF(k,'l'+n)}require('fs').writeFileSync(ROOT+'big/sl/_now.json',JSON.stringify(R));
