// 폴더 안에서: node dumpseq.js 출력 : 18종의 걷기 두 바퀴와 공격 세 번을 장면으로
const S=require(process.cwd()+'/scanlib.js'),fs=require('fs');const K='mirror colony shade storm plague queen maskeater volcano stormeye plaguemother livingnest lavasea rotqueen slimecity mirrorlord elementmother mimicgod coverall'.split(' ');const o={};
for(const k of K){const L=[],D={},seq=[],add=f=>{const s=JSON.stringify([f.w,f.h,f.ox,f.oy,f.c]);if(!(s in D)){D[s]=L.length;L.push([f.w,f.h,f.ox,f.oy,f.c])}seq.push(D[s])};for(let i=0;i<72;i+=2)add(S.npP(k,'walk',i%24));for(const[m,n]of[['a1',10],['a2',10],['a3',14]])for(let i=0;i<n;i++)add(S.npP(k,m,i));for(let i=0;i<8;i++)add(S.npP(k,'idle',i*3));o[k]=[L,seq]}
fs.writeFileSync(process.argv[2],JSON.stringify(o));
