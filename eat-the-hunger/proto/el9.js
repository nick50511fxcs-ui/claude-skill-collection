// 먼저 진화한 자 봇: node el9.js 형태,..|all 실력 [판수] [별]
const M=require('./game.js'),{makeGame,KINDS,ELD}=M;const rnd=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const HPX=+process.env.TH||1,MX=+process.env.MX||17500;if(process.env.TD)M.MOBS.elder.dmg*=+process.env.TD;
function play(seed,skill,kind,star){const r=rnd(seed*7919+1),g=makeGame(r),p=g.p;Object.assign(p,{kind,star,lv:10,max:MX,hp:MX,eq:['slime','wolf','boar']});Object.assign(p.part,{fang:12,skin:12,legs:10,gut:10});p.use={slime:60,wolf:60,bat:18,boar:60};g.eaten=99;g.inv.food=10;const V=[];let q=kind;for(let z=0;z<9;z++){const f=M.fromOf(q);if(!f||!f.length)break;q=f[0];V.unshift(q)}g.via=V;if(!process.env.NOOLD)g.setOld(g.oldL()[0]);g.enter(ELD);p.inv=0;const e=g.lord();e.hp=e.max=e.max*HPX;const W=g.map.w;let n=0,key='',ok=true;const c={ouch:0,brk:0,gem:0,gemF:0,meal:0,ate:0,heal:0,n0:g.inv.food},ph=[0,0,0,0];const by={};
 for(;n<60*420;n++){if(!g.live(e)||g.phase==='dead')break;const I={x:0,y:0,press:new Set};const go=(x,y,d=6)=>{if(Math.abs(p.x-x)>d)I.x=Math.sign(x-p.x);if(Math.abs(p.y-y)>3)I.y=Math.sign(y-p.y)};const k2=e.st+e.n+(e.k9||'');if(k2!==key){key=k2;ok=r()<skill}
  const dx=e.x-p.x,ad=Math.abs(dx),mk=g.marks.filter(q=>q.T-q.t<.75&&(q.lane?Math.abs(p.y-q.y)<q.w+4&&p.x>q.x0-12&&p.x<q.x1+12:Math.hypot(p.x-q.x,(p.y-q.y)*1.5)<q.r+6)).sort((a,b)=>(a.T-a.t)-(b.T-b.t))[0];
  if(p.hp<p.max*.45&&n%30===0)I.press.add('food');
  const hit=t=>{const d=t.x-p.x;go(t.x-Math.sign(d||1)*26,t.y,8);if(Math.abs(d)<46&&Math.abs(t.y-p.y)<20){I.x=Math.sign(d);if(n%9===0)I.press.add('atk');if(n%60===0)I.press.add('uq');if(n%71===0)I.press.add(['sk2','sk1','bite'][n/71%3|0]);if(n%200===9)I.press.add('ult');if(n%130===20)I.press.add('old')}};const away=(x,y)=>{I.x=p.x>=x?1:-1;if(p.x<24)I.x=1;if(p.x>W-24)I.x=-1;I.y=p.y>=y?1:-1};
  if(mk&&ok){if(mk.lane)I.y=p.y>mk.y?1:-1,(mk.y>150&&(I.y=-1)),(mk.y<112&&(I.y=1));else away(mk.x,mk.y);if(mk.T-mk.t<.14&&r()<.5)I.press.add('roll')}
  else if(e.st==='gT'&&ok){away(e.lk.x,e.lk.y);if(e.t>.5)I.press.add('roll')}
  else if(e.st==='rT'&&ok){if(ad<116){I.x=(p.x-e.x)*e.face>40?e.face:-e.face;I.y=p.y>e.y?1:-1;if(e.t>.36)I.press.add('roll')}}
  else if(e.st==='bT'&&ok){I.y=p.y>=e.y?1:-1;if(e.y>146)I.y=-1;if(e.y<116)I.y=1;if(e.t>.5&&Math.abs(p.y-e.y)<15)I.press.add('roll')}
  else if(e.st==='lT'&&ok){away(e.lk.x,e.lk.y);if(e.t>.26)I.press.add('roll')}
  else if(e.st==='leap9'&&ok){away(e.lk.x,e.lk.y)}
  else if(g.gem9)hit(g.gem9);else if(g.meal9&&g.meal9.t>.5)hit(g.meal9);
  else if(e.sw&&/S$/.test(e.st))hit({x:e.sx,y:e.sy});else hit(e);
  const i=e.ph4?3:e.ph3?2:e.ph2?1:0;g.update(1/60,I);ph[i]+=1/60;while(g.owed())if(!g.choosePart('fang'))break;for(const v of g.ev){if(v.k==='ouch'){c.ouch++;by[e.st]=(by[e.st]||0)+1}if(v.k==='wpBrk9')c.brk++;if(v.k==='gemBrk9')c.gem++;if(v.k==='rewind9')c.gemF++;if(v.k==='mealBrk9')c.meal++;if(v.k==='ate9')c.ate++;if(v.k==='healE')c.heal+=v.n/e.max*100}}
 return{win:g.live(e)?0:1,t:Math.round(n/60),...c,food:c.n0-g.inv.food,left:+(e.hp/e.max).toFixed(2),p1:ph[0],p2:ph[1],p3:ph[2],p4:ph[3],by}}
const[,,ks,sk,N=3,st=5]=process.argv;for(const k of ks==='all'?Object.keys(KINDS).filter(k=>KINDS[k].tier===9):ks.split(',')){const L=Array.from({length:+N},(_,i)=>play(i+1,+sk,k,+st)),av=q=>+(L.reduce((a,b)=>a+b[q],0)/L.length).toFixed(1);console.log(k.padEnd(13),sk,'승 '+L.filter(q=>q.win).length+'/'+N,['t','ouch','food','brk','gem','gemF','meal','ate','heal','left','p1','p2','p3','p4'].map(q=>q+' '+av(q)).join('  '),process.env.V?JSON.stringify(L[0].by):'')}
