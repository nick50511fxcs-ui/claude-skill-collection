// 자동 조종으로 한 시간까지 사냥해 진행 속도와 오류를 본다. skill 은 예고를 보고 피할 확률
const BUILD=process.argv[3]||'mix',FM=+(process.argv[4]||0);const{makeGame,CFG}=require('./game.js');
const rnd=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function play(seed,skill,mins=40){const r=rnd(seed*7919+1),g=makeGame(r),p=(g.reb=1,g.mem=["gob","hob"],g.eqm=["hob"],g.seen=["gob","hob"],g.p.use.slime=g.p.use.wolf=18,g.p.form.slime=0,g.p.form.wolf=0,g.p),st={combo:0,frenzy:0,boom:0,event:0,ouch:0,fail:0,dead:0,prey:0},at={},think=new Map;let n=0;
 while(n<3600*mins&&p.star<5){n++;const I={x:0,y:0,press:new Set};
  if(g.phase==='dead'){st.dead++;g.revive()}
  {const s=g.nextStar();if(s?.task&&!s.task.ok&&s.m.every(q=>q.have>=q.need))g.X.tk[s.task.k]=s.task.need;for(const b of['hunt','live','prey'])g.X.grow(b,p.star%2)}const s=g.nextStar();if(s?.ok){g.starUp();at[p.star]=+(g.time/60).toFixed(1)}
  if(p.hp<p.max*.45&&n%30===0)I.press.add('food');
  let threat=null;for(const e of g.es)if((e.st==='tell'&&e.t>.42)||e.st==='act'){const k=e.id+':'+Math.floor((g.t-e.t)*2);if(!think.has(k))think.set(k,r()<skill);if(think.get(k)&&!e.prey){if(e.type==='slime'&&e.st==='act'&&e.t>.2&&Math.hypot(e.lock.x-p.x,(e.lock.y-p.y)*1.5)<24)threat=e;if(e.type!=='slime'&&Math.abs(e.y-p.y)<12&&(e.st==='act'?Math.abs(e.x-p.x)<45:e.t>.47))threat=e}}
  const f=g.food(),want=(()=>{if(p.lv<3)return 0;const q=s?.m.find(q=>q.have<q.need);const m={gel:0,wing:p.lv<7?0:2,moss:1,tusk:1,hide:p.lv<6?1:2,fang:2};let w=q?m[q.k]:p.lv<5?1:2;return p.lv<4&&w>1?1:w})();
  const L=g.es.filter(g.live),near=L.filter(e=>Math.abs(e.x-p.x)<60);
  if(threat){I.y=p.y>136?-1:1;I.press.add('roll')}
  else if(f&&!near.some(e=>e.st==='act'||e.st==='tell'))I.press.add('eat');
  else if(want!==g.mi&&!near.some(e=>e.aggro)){I.x=want>g.mi?1:-1;{const q=g.ports().find(q=>q.k===(I.x>0?'r':'l'));if(q&&(I.x>0?p.x>q.x-14:p.x<q.x+14)&&n%12<6)I.y=-1}}
  else{const T=g.es.filter(e=>e.st==='corpse').concat(L).sort((a,b)=>(a.st==='corpse'?0:1)-(b.st==='corpse'?0:1)||(b.elite-a.elite)||Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];
   const d=g.drops.find(d=>Math.abs(d.x-p.x)<70&&!d.z),o=!near.some(e=>e.aggro)&&d||T;
   if(o){const dx=o.x-p.x,dy=o.y-p.y;if(Math.abs(dy)>6)I.y=Math.sign(dy);if(o!==T||T.st==='corpse'||Math.abs(dx)>20)I.x=Math.abs(dx)>3?Math.sign(dx):0;else if(p.face!==Math.sign(dx||1))I.x=Math.sign(dx);
    if(o===T&&T.st!=='corpse'&&Math.abs(dx)<27&&Math.abs(dy)<11&&n%7===0)I.press.add(p.cd.bite||T.hp<g.atk()?'atk':'bite');if(n%40===0&&near.length>1)I.press.add('sk'+(n/40%3|0));if(n%53===0&&near.length>1)I.press.add('sk1')}}
  g.update(1/60,I);if(BUILD){while(g.owed()){if(["fang","skin","legs","gut"].every(k=>p.part[k]>5))break;const L=BUILD==='mix'?['fang','skin','legs','gut']:[BUILD,'fang','skin','legs','gut'].filter((k,i)=>i||p.part[k]<6).slice(0,p.part[BUILD]<6?1:9);const L2=L.filter(k=>p.part[k]<6);g.choosePart(L2[(g.eaten+g.kills)%L2.length])}const t=g.ripe();if(t){at['f_'+t]=+(g.time/60).toFixed(1);g.chooseForm(t,(g.kills+FM)%2)}}for(const e of g.ev){if(e.k in st&&e.k!=='dead')st[e.k]++;if(e.k==='unlock')at[e.type]=+(g.time/60).toFixed(1)}
  if(g.es.length>70)throw Error('too many');for(const e of g.es)if(![e.x,e.y,e.hp].every(Number.isFinite))throw Error('NaN')}
 return{min:+(g.time/60).toFixed(1),lv:p.lv,star:p.star,kills:g.kills,eaten:g.eaten,food:g.inv.food,stone:g.inv.stone,best:g.best,...st,at}}
if(require.main===module)for(const s of process.argv[2]?[+process.argv[2]]:[.2,.5,.85]){const L=Array.from({length:5},(_,i)=>play(i+1,s)),av=k=>+(L.reduce((a,b)=>a+(b[k]||0),0)/L.length).toFixed(1);console.log('skill',s,'5성',L.filter(x=>x.star===5).length+'/5',JSON.stringify(Object.fromEntries(['min','lv','kills','eaten','prey','ouch','dead','fail','food','stone','best','frenzy','boom','event'].map(k=>[k,av(k)]))),JSON.stringify(L[2].at))}
module.exports={play};
