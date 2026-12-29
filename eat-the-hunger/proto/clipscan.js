// node clipscan.js : 그림 끝이 납작하게 잘린 장면 찾기(테두리 없는 밝은 점이 끝줄에 길게 이어짐)
const fs=require('fs'),S=require('./scanlib.js'),N=JSON.parse(fs.readFileSync('../big/ntier.json'));const out=[];const lum=v=>{const n=parseInt(v.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11};
for(const k in N){if(!S.NPD[k])continue;const D=S.NPD[k],use=new Set;for(const q of['1','2','3','u','w','b'])for(const s of(D[2][q]||'').match(/[A-Za-z]+\d*/g)||[])use.add(s);
 for(const m of use){if(!D[1][m])continue;let f;try{f=S.npF(k,m)}catch(e){continue}const run=(n,g)=>{let b=0,c=0;for(let i=0;i<n;i++){const v=g(i);if(v&&lum(v)>70){c++;b=Math.max(b,c)}else c=0}return b};
  const t=run(f.w,i=>f.c[i]),l=run(f.h,i=>f.c[i*f.w]),r=run(f.h,i=>f.c[i*f.w+f.w-1]);if(t>=9||l>=9||r>=9)out.push([k,N[k][1],m,'위'+t,'왼'+l,'오'+r])}}
out.sort((a,b)=>b[1]-a[1]);console.log(out.length);console.log(out.map(o=>o.join(' ')).join('\n'));fs.writeFileSync('../big/fl/_clip.json',JSON.stringify(out))
