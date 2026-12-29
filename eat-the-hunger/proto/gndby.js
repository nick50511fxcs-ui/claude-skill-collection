// 웅덩이와 멧돼지 떼에 쓰러져도 까닭이 남는지
const M=require('./game.js');let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'통과':'FAIL',n,x||'')};
const mk=()=>{const G=M.makeGame(Math.random);G.tu=null;Object.assign(G.p,{kind:'troll',star:1,lv:1});G.enter(12,'l');G.es.length=0;G.p.x=300;G.p.hp=5;G.p.inv=0;return G},I={x:0,y:0,press:new Set};
{const G=mk();G.venom.push({hot:true,by:'lavam',x:G.p.x,y:G.p.y,r:13,t:.45,life:2.6,tick:0});for(let i=0;i<120&&G.phase!=='dead';i++)G.update(1/60,I);ok('웅덩이',G.phase==='dead'&&G.by?.k==='lavam'&&G.by.gnd,JSON.stringify(G.by))}
{const G=mk();G.enter(5,'l');G.p.hp=5;G.p.inv=0;G.p.x=300;G.p.y=130;G.herd={x:G.p.x-60,d:1,safe:-1,go:true,hits:new Set,t:0};for(let i=0;i<120&&G.phase!=='dead';i++)G.update(1/60,I);ok('멧돼지 떼',G.phase==='dead'&&G.by?.k==='piglet',JSON.stringify(G.by))}
{const G=mk();G.p.hp=1e6;G.venom.push({hot:true,by:'lavam',x:G.p.x,y:G.p.y,r:13,t:.45,life:2.6,tick:0});for(let i=0;i<90;i++)G.update(1/60,I);ok('살아 있으면 그대로',G.phase==='play'&&G.p.hp<1e6)}
process.exitCode=bad?1:0
