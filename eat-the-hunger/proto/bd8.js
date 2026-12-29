// 화산룡 봇: node bd7.js 형태,..|all 실력 [판수] [별]
const M=require('./game.js'),{makeGame,KINDS,VNEST,DRG}=M;const rnd=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const HPX=+process.env.TH||1;if(process.env.TD)M.MOBS.dragon.dmg*=+process.env.TD;
function play(seed,skill,kind,star){const r=rnd(seed*7919+1),g=makeGame(r),p=g.p;Object.assign(p,{kind,star,lv:10,max:8200,hp:8200,eq:['slime','wolf','boar']});Object.assign(p.part,{fang:12,skin:12,legs:10,gut:10});p.use={slime:60,wolf:60,bat:18,boar:60};g.eaten=99;g.inv.food=10;g.enter(VNEST);p.inv=0;const e=g.lord();e.hp=e.max=e.max*HPX;const W=DRG.wall;let n=0,key='',ok=true,ouch=0,ch=0,bl=0,burn=0,dw=0,gr=0;const by={};
 for(;n<60*420;n++){if(!g.live(e)||g.phase==='dead')break;const I={x:0,y:0,press:new Set};const go=(x,y,d=6)=>{if(Math.abs(p.x-x)>d)I.x=Math.sign(x-p.x);if(Math.abs(p.y-y)>3)I.y=Math.sign(y-p.y)};const k2=e.st+e.n+(e.left||'')+(e.lane??'')+(e.again?1:0);if(k2!==key){key=k2;ok=r()<skill}
  const isl=x=>DRG.isl.findIndex(([a,b])=>x>=a&&x<b),bad=i=>g.sink[i]>0&&g.sink[i]>DRG.warn*(.95-skill*.7);let fall=null;for(const q of g.falls)if(q.T-q.t<.5&&Math.hypot(q.x-p.x,(q.y-p.y)*1.5)<27)fall=q;
  if(p.hp<p.max*.45&&n%30===0)I.press.add('food');
  let safe=[2,1,0].find(i=>!bad(i));if(safe===undefined)safe=2;const X0=safe===2?292:safe===1?165:60,w=g.wave7;
  if(w&&!w.hit&&w.x-p.x<26&&w.x>p.x&&r()<skill*.35){I.x=1;I.press.add('roll')}
  else if(e.st==='pawTell'){if(ok&&e.t>.6){I.x=p.x>160?-1:1;I.press.add('roll')}else go(X0,p.y)}
  else if(e.st==='laneTell'||e.st==='lane'){if(ok)go(bad(isl(p.x))?X0:p.x,e.lane?106:166);else if(n%9===0)I.press.add('atk')}
  else if(e.st==='inhale'&&ok){const c=g.chunks.filter(q=>!q.fly).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(c){if(e.t>3.3){go(c.x-16,c.y,3)}else go(c.x-15,c.y,4);p.face=1;if(Math.abs(p.x-c.x)<34&&Math.abs(p.y-c.y)<16&&n%9===0){I.x=0;I.press.add('atk')}}else if(e.t>3.8)I.press.add('roll')}
  else if(fall&&r()<skill*.4){I.y=p.y>136?-1:1;I.x=p.x>fall.x?1:-1;if(fall.T-fall.t<.28)I.press.add('roll')}
  else{go(e.st==='down'?300:X0,136,e.st==='down'?6:12);p.face=1;if(Math.abs(p.x-290)<60){if(n%9===0)I.press.add('atk');if(n%37===0)I.press.add('uq');if(process.env.U&&g.ultFull()&&e.st==='down'&&e.t>.2)I.press.add('ult');if(e.st==='down'&&n%50===0)I.press.add(['bite','sk0','sk1','sk2'][n/50%4|0])}}
  const h0=e.hp,d0=e.st==='down';g.update(1/60,I);const dd=h0-e.hp;if(d0)dw+=dd;else gr+=dd;while(g.owed())if(!g.choosePart('fang'))break;for(const v of g.ev){if(v.k==='ouch'){ouch++;by[e.st]=(by[e.st]||0)+1}if(v.k==='choke')ch++;if(v.k==='draBlast')bl++;if(v.k==='burn7')burn++}}
 return{win:g.live(e)?0:1,t:Math.round(n/60),ouch,ch,bl,burn,left:+(e.hp/e.max).toFixed(2),dw:dw/e.max*100,gr:gr/e.max*100,by,raw:ch?dw/e.max/ch*100:0}}
const[,,ks,sk,N=3,st=5]=process.argv;for(const k of ks==='all'?Object.keys(KINDS).filter(k=>KINDS[k].tier===7):ks.split(',')){const L=Array.from({length:+N},(_,i)=>play(i+1,+sk,k,+st)),av=q=>+(L.reduce((a,b)=>a+b[q],0)/L.length).toFixed(1);console.log(k.padEnd(13),sk,'승 '+L.filter(q=>q.win).length+'/'+N,['t','ouch','ch','bl','burn','left','dw','gr','raw'].map(q=>q+' '+av(q)).join('  '))}
