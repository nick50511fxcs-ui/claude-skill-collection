// 붉은 달 규칙 시험
const M=require('./game.js');let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'통과':'실패!!',n,x)};const N=()=>({x:0,y:0,press:new Set});
const mk=(k,mi,star=3)=>{const g=M.makeGame();Object.assign(g.p,{kind:k,star,lv:8,max:9e6,hp:9e6});g.enter(mi);g.evtT=1e9;g.X.npcT=1e9;for(let i=0;i<60;i++)g.update(1/60,N());return g};
{const g=mk('troll',9+2);g.startEvent('moon');const L=g.es.filter(e=>g.live(e));ok('모두 달빛',L.length>5&&L.every(e=>e.moon));ok('가까운 것만 덤빔',L.some(e=>!e.aggro));
 // 몬스터끼리 때려 쓰러뜨린 것은 세지 않고, 내가 쓰러뜨린 것만 센다
 const kill=()=>{g.p.hp=g.p.max;const e=g.es.filter(e=>g.live(e)&&e.st!=='born')[0];if(!e){g.update(1/60,N());return}for(const o of g.es)if(o!==e&&g.live(o)){o.y=170;o.cool=9;if(Math.abs(o.x-g.p.x)<90)o.x=g.p.x<g.map.w/2?g.p.x+200:g.p.x-200}e.x=g.p.x+g.p.face*16;e.y=g.p.y;e.hp=1;e.st='flinch';e.t=0;const I=N();I.press.add('atk');for(let i=0;i<30&&g.live(e);i++)g.update(1/60,i%10?N():I)};
 let drops=0,orb0=g.inv.orb||0;for(let i=0;i<400&&g.evt?.k==='moon'&&g.evt.cnt<20;i++)kill();ok('20번 채움',g.evt?.cnt>=20,g.evt?.cnt);ok('마핵이 나옴',g.drops.some(d=>d.k==='orb')||(g.inv.orb||0)>orb0);
 const E=g.evt;E.t=.01;g.stop=0;g.slow=0;let win=null;for(let i=0;i<5;i++){g.ev=[];g.update(1/60,N());for(const e of g.ev)if(e.k==='eventEnd')win=e.win}ok('달이 지면 성공으로 끝남',win===true&&!g.evt);ok('달빛이 사라짐',g.es.every(e=>!e.moon))}
{const g=mk('orc',7);g.startEvent('moon');g.evt.t=.01;let win=null;for(let i=0;i<5;i++){g.ev=[];g.update(1/60,N());for(const e of g.ev)if(e.k==='eventEnd')win=e.win}ok('못 채우면 실패로 끝남',win===false&&!g.evt)}
{const g=mk('gob',1,1);let n=0;for(let i=0;i<400;i++){g.evt=null;g.X.lastEv='';g.startEvent();if(g.evt?.k==='moon')n++;g.hush=false}ok('막 시작한 1성에는 안 나옴',n===0);g.p.star=3;for(let i=0;i<400;i++){g.evt=null;g.startEvent();if(g.evt?.k==='moon')n++}ok('1차에는 안 나옴',n===0,n+'/400');const g2=mk('hob',4,3);for(let i=0;i<400;i++){g2.evt=null;g2.startEvent();if(g2.evt?.k==='moon')n++}ok('2차부터 나옴',n>5,n+'/400');const h=mk('troll',10);let m=0;for(let i=0;i<400;i++){h.evt=null;h.startEvent();if(h.evt?.k==='moon')m++}ok('해가 있는 핏빛 황야에는 안 나옴',m===0)}
{const g=mk('hob',4);g.startEvent('moon');g.enter(2);ok('다른 사냥터로 가면 끝남',g.evt?.k!=='moon'&&g.es.every(e=>!e.moon))}
console.log(bad?'실패!! '+bad:'모두 통과');if(bad)process.exitCode=1;
