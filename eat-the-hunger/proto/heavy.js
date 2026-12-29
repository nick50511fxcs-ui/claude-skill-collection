// 묵직한 공격: 때리는 순간, 이어지는 빠르기, 대쉬로 끊기, 같은 시간에 준 피해. node heavy.js [판폴더]
const D=process.argv[2]||__dirname,{makeGame}=require(D+'/game.js');let bad=0;const out=[];
for(const k of(process.argv[3]||'ogre,titan,worldgiant,gob').split(',')){let q=5;const rng=()=>{q=(q*16807)%2147483647;return q/2147483647};const mk=()=>{const G=makeGame(rng),P=G.p;G.tu&&G.skipTut&&G.skipTut();P.kind=k;P.star=1;P.lv=10;if(G.recalc)G.recalc();P.max=P.hp=1e9;return G};
 const G=mk(),P=G.p;const st=(p=[],o={})=>G.update(1/60,{x:0,y:0,press:new Set(p),...o});for(let i=0;i<30;i++){G.es.length=0;st()}
 const R={};let last='',t=0;for(let i=0;i<200;i++){G.es.length=0;P.inv=0;st(i%4?[]:['atk']);if(P.st!==last){if(R[last]&&!R[last].e)R[last].e=t;last=P.st;t=0}t++;if(/^a/.test(P.st)){const r=R[P.st]=R[P.st]||{};if(P.did&&!r.h)r.h=t}}
 out.push([k,...['a1','a2','a3'].map(a=>`${a} 때림 ${(R[a].h/60).toFixed(2)}초 / 전체 ${(R[a].e/60).toFixed(2)}초`)].join('  '));
 // 당기는 중에 대쉬
 for(let i=0;i<40;i++){G.es.length=0;st()}st(['atk']);for(let i=0;i<3;i++)st();const a=P.st,d0=P.did;st(['roll']);st();const ok=a==='a1'&&!d0&&P.st==='roll';if(!ok){bad++;out.push(k+' 대쉬로 못 끊음 '+a+' '+P.st)}
 // 앞에 셋을 세워 두고 12초
 const H=mk(),p=H.p;let sum=0;for(let i=0;i<30;i++)H.update(1/60,{x:0,y:0,press:new Set});const base=H.es.find(e=>H.live(e));if(base){for(let i=0;i<720;i++){H.es=H.es.filter(e=>H.live(e)&&!e.boss).slice(0,3);while(H.es.length<3)H.es.push({...base,id:9000+i*10+H.es.length,hp:1e9,max:1e9});H.es.forEach((e,j)=>{e.hp=Math.max(e.hp,5e8);e.x=p.x+16+j*12;e.y=p.y+(j-1)*5;e.z=0});const b=H.es.map(e=>e.hp);p.inv=1;p.face=1;H.update(1/60,{x:0,y:0,press:new Set(i%4?[]:['atk'])});H.es.forEach((e,j)=>{if(b[j]>e.hp)sum+=b[j]-e.hp})}out.push('  12초 동안 준 피해 '+Math.round(sum))}}
console.log(out.join('\n'));console.log(bad?'실패 '+bad:'통과')
