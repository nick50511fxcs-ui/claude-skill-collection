// 보스별로 같은 봇이 싸운 결과 비교: node bossrate.js game파일 [판수] [맵,..]
const M=require(require('path').resolve(process.argv[2])),N=+process.argv[3]||6,ON=(process.argv[4]||'').split(',').filter(Boolean).map(Number);
const rnd=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const RM=[[5,'hob,scout'],[8,'fighter,ghoul'],[17,'fighter,wight,soldier'],[13,'ogre,wight,troll'],[23,'troll,ogremage,spear'],[16,'cyclops,dullahan,siege'],[22,'yaksha,lich,wyvern'],[26,'wargod,demonlord'],[29,'eldertitan,abysslord'],[31,'ruingod,overlord']],HP=[0,150,520,1090,1830,2950,4650,7100,10700,16250,24100],NM={5:'어금니',8:'히드라',17:'붉은갈기',13:'기사',23:'오거',16:'거인',22:'화산룡',26:'용사',29:'먼저',31:'굶주림'};
for(const[mi,ks]of RM){if(ON.length&&!ON.includes(mi))continue;const K=ks.split(',').filter(k=>M.KINDS[k]);let w=0,o=0,t=0,c=0,dm=0;for(const k of K)for(let q=0;q<N;q++)for(const skill of[.6,.9]){const r=rnd(q*977+mi*31+7),g=M.makeGame(r),p=g.p,T=M.KINDS[k].tier,mx=HP[T]*1.15;Object.assign(p,{kind:k,star:5,lv:10,max:mx,hp:mx});g.eaten=99;g.inv.food=8;g.enter(mi);p.inv=0;let e=g.lord(),n=0,key='',ok=true;const W=g.map.w;
 for(;n<60*300;n++){e=g.lord();if(!e||!g.live(e)||g.phase==='dead'||p.hp<=0)break;const I={x:0,y:0,press:new Set},k2=e.st+(e.n||0)+(e.left||0);if(k2!==key){key=k2;ok=r()<skill}
  const tg=g.es.filter(a=>g.live(a)&&a.st!=='born').sort((a,b)=>Math.hypot(a.x-p.x,(a.y-p.y)*2)-Math.hypot(b.x-p.x,(b.y-p.y)*2))[0]||e,dx=tg.x-p.x,ad=Math.abs(dx),tell=/(Tell|[A-Za-z]T)$/.test(e.st),l=e.lock||e.lk;
  if(p.hp<p.max*.45&&n%30===0)I.press.add('food');
  const mk=(g.marks||[]).find(q=>q.T-q.t<.6&&(q.lane?Math.abs(p.y-q.y)<(q.w||12)+4:Math.hypot(p.x-q.x,(p.y-q.y)*1.5)<(q.r||24)+5));
  if(ok&&mk){I.x=p.x>mk.x?1:-1;I.y=p.y>mk.y?1:-1;if(mk.T-mk.t<.12)I.press.add('roll')}
  else if(ok&&tell&&e.t>.28){const cx=l?l.x:e.x;I.x=p.x>cx?1:-1;if(p.x<26||p.x>W-26)I.x*=-1;I.y=p.y>(l?l.y:e.y)?1:-1;if(p.y>172)I.y=-1;if(p.y<108)I.y=1;if(n%22===0)I.press.add('roll')}
  else{if(ad>30)I.x=Math.sign(dx);if(Math.abs(tg.y-p.y)>3)I.y=Math.sign(tg.y-p.y);if(ad<52&&Math.abs(tg.y-p.y)<16){I.x=ad>18?Math.sign(dx):0;if(n%9===0)I.press.add('atk')}if(n%47===0)I.press.add(['bite','sk0','sk1','sk2','uq'][n/47%5|0])}
  const h=p.hp;g.update(1/60,I);if(p.hp<h){o++;dm+=(h-p.hp)/p.max}while(g.owed&&g.owed())if(!g.choosePart('fang'))break}
 e=g.lord();if(p.hp>0&&g.phase!=='dead'&&(!e||!g.live(e)))w++;t+=n/60;c++}
 console.log(NM[mi],'승',Math.round(w/c*100)+'%','맞음/분',(o/t*60).toFixed(1),'피해/분',(dm/t*60).toFixed(2),'시간',Math.round(t/c)+'초',c+'판')}
