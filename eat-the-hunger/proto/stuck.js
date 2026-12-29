// 굳지 않나: 마구 누른 뒤 다시 걷고 때릴 수 있나, 적과 보스와 사건이 한 상태로 오래 멈추지 않나. node stuck.js 차수 씨앗 [판수]
const M=require('./game.js'),T=+process.argv[2],N=+(process.argv[4]||2);let s=+(process.argv[3]||1)*7919+T;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const KEYS=['atk','atk','atk','uq','uq','sk0','sk1','sk2','bite','roll','roll','food','eat','ult','old','call','duo','use','flag'];const err=new Map,note=(k,m)=>{const q=k+' '+m;err.set(q,(err.get(q)||0)+1)};let runs=0;const LIM=+(process.env.LIM||14);
for(const k of Object.keys(M.KINDS).filter(k=>(M.KINDS[k].tier||1)===T))for(let r=0;r<N;r++){const maps=M.MAPS.map((m,i)=>i).filter(i=>i!==3&&i!==19&&Math.abs((M.MAPS[i].tier||1)-T)<2);const G=M.makeGame(rnd),P=G.p;G.tu=null;Object.assign(P,{kind:k,star:5,lv:10,ult:30});P.eq=['wolf','boar','slime'];P.use={slime:99,wolf:99,boar:99,bat:99};P.max=P.hp=[0,150,400,900,1600,3000,5000,9000,14000,20000,30000][T];G.seed=0;for(const q in G.inv)G.inv[q]=Math.floor(rnd()*300);G.via=[];let q=k;for(let z=0;z<9;z++){const f=M.fromOf(q);if(!f||!f.length)break;q=f[0];G.via.unshift(q)}
 const mi=maps[Math.floor(rnd()*maps.length)],w=k+'@'+M.MAPS[mi].id;try{G.enter(mi,rnd()<.5?'l':'r');runs++;let hold={x:0,y:0};const age=new Map;let ps='',pt=0,ev='',et=0;
 const one=(I)=>{G.update(1/60,I);G.ev.length=0;if(P.hp<P.max*.5)P.hp=P.max;if(G.phase==='dead')G.revive();while(G.owed())if(!G.choosePart(['fang','skin','legs','gut'][Math.floor(rnd()*4)]))break;
  if(P.st!==ps){ps=P.st;pt=0}else if((pt+=1/60)>LIM&&!['idle','run','walk'].includes(P.st)){note(w,'주인공이 '+P.st+'에 '+LIM+'초');pt=-1e9}
  for(const e of G.es){let a=age.get(e);if(!a)age.set(e,a={st:e.st,t:0,hp:e.hp});if(a.st!==e.st||a.hp!==e.hp&&e.hp<a.hp){a.st=e.st;a.t=0;a.hp=e.hp}else if((a.t+=1/60)>LIM*(e.st==='corpse'?9:2.5)&&!['move','idle','walk','sleep','post','roam','wait','sit','hide','graze'].includes(e.st)){note(w,'적 '+e.kind+' '+e.st+' '+(LIM*2.5)+'초 넘게 hp'+Math.round(e.hp));a.t=-1e9}if(e.hp<=0&&G.live(e)&&a.t>3){note(w,'체력 0인데 살아 있음 '+e.kind+' '+e.st);a.t=-1e9}}
  const v=G.X?.ev||G.X?.event||null;};
 for(let i=0;i<60*16;i++){if(i%17===0)hold={x:Math.floor(rnd()*3)-1,y:Math.floor(rnd()*3)-1};const press=new Set;if(rnd()<.35)press.add(KEYS[Math.floor(rnd()*KEYS.length)]);one({...hold,press,hold:i%400<170})}
 for(let i=0;i<120;i++)one({x:0,y:0,press:new Set});
 // 다시 걸을 수 있나: 맞아서 밀리지 않게 적을 멀리
 let mv=0,at=false;for(let t=0;t<4&&!(mv>40&&at);t++){const d=P.x>G.map.w/2?-1:1;let x0=P.x;for(let i=0;i<150;i++){one({x:d,y:0,press:new Set});mv=Math.max(mv,Math.abs(P.x-x0))}for(let i=0;i<150&&!at;i++){one({x:0,y:0,press:i%20===0?new Set(['atk']):new Set});if(/^a\d/.test(P.st))at=true}}
 if(mv<=40)note(w,'걷지 못함 '+P.st+' '+mv.toFixed(0));if(!at)note(w,'때리지 못함 '+P.st);
 }catch(e){note(w,'오류 '+e.message+' '+(e.stack.split('\n')[1]||'').trim().slice(0,90))}}
console.log(T+'차',runs+'판',err.size?'FAIL '+[...err].slice(0,16).map(([a,b])=>b+'번 '+a).join('\n  '):'이상 없음');if(err.size)process.exitCode=1;
