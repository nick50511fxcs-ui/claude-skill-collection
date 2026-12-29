// 얼어붙은 거인 봇: node bq6.js 형태,.. 실력 [판수] [별]
const M=require('./game.js'),{makeGame,KINDS,PEAK,MOBS}=M;const rnd=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
if(process.env.TD)MOBS.titan.dmg*=+process.env.TD;const HPX=+process.env.TH||1;
let SR,RW=[],LR=0;function play(seed,skill,kind,star){const r=rnd(seed*7919+1),g=makeGame(r),p=g.p,K=KINDS[kind];Object.assign(p,{kind,star,lv:10,max:5450,hp:5450,eq:['slime','wolf','boar']});Object.assign(p.part,{fang:9,skin:9,legs:8,gut:8});p.use={slime:18,wolf:18,bat:18,boar:18};g.eaten=99;g.inv.food=10;g.enter(PEAK);p.inv=0;const e=g.lord();e.hp=e.max=e.max*HPX;RW=[];SR={c:0,f:0,d:0,g:0};let ph=5450,cl=0,fl=0,n=0,key='',ok=true,ouch=0;
 for(;n<60*420;n++){if(!g.live(e))break;if(g.phase==='dead')break;const I={x:0,y:0,press:new Set};const go=(x,y,d=6)=>{if(Math.abs(p.x-x)>d)I.x=Math.sign(x-p.x);if(Math.abs(p.y-y)>3)I.y=Math.sign(y-p.y)};const k2=e.st+e.n+(e.left||'')+(e.lane??'');if(k2!==key){key=k2;ok=r()<skill}
  const f=g.fist;let ice=null;for(const q of g.ice)if(q.T-q.t<.5&&Math.hypot(q.x-p.x,(q.y-p.y)*1.5)<24)ice=q;
  if(p.hp<p.max*.45&&n%30===0)I.press.add('food');
  if(p.climb>0){if(n%5===0)I.press.add('atk');if(n%40===0)I.press.add('uq');if(p.climb<.5&&r()<skill*.12)I.press.add('roll')}
  else if(f&&f.stuck){go(f.x-16,f.y);if(Math.abs(p.x-f.x)<30&&Math.abs(p.y-f.y)<18){I.x=0;I.y=-1}}
  else if(e.st==='slamTell'){const L=e.ci>1?.86:1;if(ok&&e.t>L-.3){I.x=p.x>200?-1:1;I.press.add('roll')}}
  else if(e.st==='sweepTell'||e.st==='sweep'){if(ok)go(p.x,e.lane?104:166)}
  else if(ice&&r()<skill*.3){I.y=p.y>136?-1:1;I.x=1;if(ice.T-ice.t<.25)I.press.add('roll')}
  else{go(e.st==='down'?310:230,136,e.st==='down'?6:14);if(n%9===0)I.press.add('atk')}
  const h0=e.hp,c0=p.climb>0,f0=!!(g.fist&&g.fist.stuck),d0=e.st==='down'||e.st==='brk';g.update(1/60,I);SR[c0?'c':d0?'d':f0?'f':'g']+=h0-e.hp;while(g.owed())if(!g.choosePart('fang'))break;for(const v of g.ev){if(v.k==='climb'){cl++;p.clR=0}if(v.k==='climb'||!0)if(p.clR!==LR){if(p.clR<LR||!RW.length)RW.push(0);RW[RW.length-1]=p.clR;LR=p.clR}if(v.k==='fling')fl++;if(v.k==='ouch')ouch++}}
 const X=e.max;const w=RW.sort((a,b)=>a-b);return{raw:(w[w.length>>1]||0)/X*100,c:SR.c/X/cl*100,f:SR.f/X*100,d:SR.d/X*100,g:SR.g/X*100,win:g.live(e)?0:1,t:Math.round(n/60),cl,fl,ouch,left:+(e.hp/e.max).toFixed(2)}}
const[,,ks,sk,N=3,st=5]=process.argv;for(const k of ks==='all'?Object.keys(KINDS).filter(k=>KINDS[k].tier===6):ks.split(',')){const L=Array.from({length:+N},(_,i)=>play(i+1,+sk,k,+st)),W=L.filter(x=>x.win),av=(q,A=L)=>A.length?(A.reduce((a,b)=>a+b[q],0)/A.length).toFixed(1):'-';console.log(k.padEnd(12),`${W.length}/${N}`,'초',av('t',W),'오름',av('cl'),'떨침',av('fl'),'피격',av('ouch'),'남은',av('left'),'본래%',av('raw'),'오름당%',av('c'),'주먹%',av('f'),'무너짐%',av('d'),'그외%',av('g'))}
