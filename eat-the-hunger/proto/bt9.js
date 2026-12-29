// 7차 필살기 규칙 시험
const M=require('./game.js'),{makeGame,KINDS,ULT,ULTP,ULTT,POW,VNEST,PEAK,MAPS}=M;let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'통과':'실패',n,c?'':JSON.stringify(x))};
const rnd=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const T7=Object.keys(KINDS).filter(k=>KINDS[k].tier===7),mk=(k,mi=20)=>{const g=makeGame(rnd(3));Object.assign(g.p,{kind:k,star:5,lv:10,max:9000,hp:9000});g.eaten=99;g.evtT=1e9;g.enter(mi);g.p.inv=0;return g},no=()=>({x:0,y:0,press:new Set}),U=()=>({x:0,y:0,press:new Set(['ult'])}),st=(g,n,I=no)=>{const E=[];for(let i=0;i<n;i++){g.update(1/60,I());E.push(...g.ev)}return E};
ok('7차 26종 모두 이름과 덤이 있다',T7.length===26&&T7.every(k=>ULT[k]&&ULTP[KINDS[k].pow])&&Object.keys(ULT).length===76&&new Set(Object.values(ULT)).size===76);
{const g=mk('troll',10);g.p.ult=100;ok('6차 아래는 쓸 수 없다',!g.ultOn()&&!g.ultFull());st(g,10,U);ok('눌러도 아무 일 없다',!g.cine)}
{const g=mk('drake');g.p.ult=99;st(g,10,U);ok('덜 차면 못 쓴다',!g.cine&&g.p.ult>=99)}
for(const k of T7){const g=mk(k),L=g.es.filter(e=>g.live(e)&&!e.boss).slice(0,5);L.forEach((e,i)=>{e.x=g.p.x-160+i*80;e.y=130;e.hp=e.max=1e7});g.p.ult=100;const h0=L.map(e=>e.hp),t0=g.t;g.p.cd.uq=5;g.p.hp=4000;const E=st(g,1,U);if(!E.some(e=>e.k==='ult')){ok(k+' 시작',false);continue}
 const x=L.map(e=>e.x);const F=st(g,40);const still=L.every((e,i)=>Math.abs(e.x-x[i])<.01),F2=st(g,120),A=[...F,...F2],w=KINDS[k].pow;const hit=L.filter((e,i)=>e.hp<h0[i]).length;
 const extra={break:()=>L.some(e=>e.st==='down'||e.po!==undefined),duel:()=>g.p.fury>5&&g.p.haste>5,seal:()=>!g.p.cd.uq||g.p.cd.uq<1,raise:()=>g.fields.filter(q=>q.k==='spirit').length>=4,hide:()=>g.p.smoke>4,scent:()=>g.p.hp>6000,seep:()=>L.filter(e=>e.pois).length>=4,feign:()=>g.p.ulG>8}[w]();
 ok(`${k} ${ULT[k]}`,still&&hit===L.length&&A.filter(e=>e.k==='ultHit').length===ULTT.n&&A.filter(e=>e.k==='ultFin').length===1&&!g.cine&&g.p.st!=='ult'&&extra,[still,hit,A.filter(e=>e.k==='ultHit').length,g.p.st,extra])}
{const g=mk('drake');g.p.ult=100;st(g,1,U);g.p.inv=0;const h=g.p.hp;st(g,100);ok('쓰는 동안 맞지 않는다',g.p.hp>=h);ok('쓰는 동안 게이지는 차지 않는다',g.p.ult===0)}
{const g=mk('yaksha');g.p.ult=0;const e=g.es.find(e=>g.live(e));for(let i=0;i<200;i++){e.hp=e.max;e.x=g.p.x+16;e.y=g.p.y;g.p.face=1;g.p.hp=9000;g.update(1/60,{x:0,y:0,press:new Set(i%8?[]:['atk'])})}ok('때리면 찬다',g.p.ult>2&&g.p.ult<60,g.p.ult);const s=JSON.parse(JSON.stringify(g.save())),h=makeGame();ok('저장된다',h.load(s)&&Math.abs(h.p.ult-g.p.ult)<1e-9)}
{const g=mk('cyclops',14);g.seed=6;g.via=['gob'];g.feat={back:999,combo:999};for(const q in g.inv)g.inv[q]=999;Object.assign(g.p.part,{fang:20,skin:20,legs:20,gut:20});const e=g.evos().find(e=>e.ok);ok('7차가 되면 바로 한 번 쓸 수 있다',e&&g.evolve(e.k)&&g.p.ult===100,[e?.k,g.p.ult])}
{const g=mk('drake',VNEST),e=g.lord();st(g,240);const h=e.hp;e.st='down';e.t=0;g.p.ult=100;st(g,140,U);ok('쓰러진 화산룡에게 크게 들어간다',(h-e.hp)/e.max>.03,(h-e.hp)/e.max)}
{const g=mk('drake',19);g.p.ult=100;st(g,20,U);ok('굴에서는 쓰지 않는다',!g.cine&&g.p.ult===100)}
{const g=mk('archlich');g.p.ult=100;st(g,1,U);st(g,20);const s=JSON.parse(JSON.stringify(g.save())),h=makeGame();ok('쓰는 도중 저장해도 불러온다',h.load(s)&&!h.cine);st(h,30);ok('불러온 뒤 움직인다',h.p.st==='idle'||h.p.st==='walk',h.p.st)}
console.log(bad?'실패 '+bad:'모두 통과');if(bad)process.exitCode=1;
