// 진화 갈래: 칸과 점수, 갈림길 둘 중 하나, 능력 서른 가지가 적힌 대로 듣는지, 예전 저장 이어받기
const Mo=require('module'),m0=new Mo(__dirname+'/game.js');m0.filename=__dirname+'/game.js';m0.paths=module.paths;m0._compile(require('fs').readFileSync(__dirname+'/game.js','utf8').replace('G.startEvent=startEvent;','G.startEvent=startEvent;G.hurtE=hurtE;G.hurtP=hurtP;G.eaten1=eaten;G.spawn1=spawn;G.set1=set;'),m0.filename);
const M={...m0.exports,...require('./fun.js')},{TREE,TMAX,TFORK,TCOST,FKN}=M;let bad=0;const ok=(n,c,x='')=>{console.log(c?'통과':'실패!!',n,JSON.stringify(x)??'');if(!c)bad++};
const mk=(ids=[],k='orc',mi=7,o={})=>{let s=o.seed||5;const G=M.makeGame(()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296});G.tu=null;const P=G.p;P.kind=k;P.star=3;P.lv=10;P.max=P.hp=1e6;G.enter(mi,'l');G.evtT=1e9;G.X.npcT=1e9;G.X.trk=null;G.X.trkT[mi]=1e9;for(const id of ids){const[b,f,sd]=FKN[id];G.X.tree[b]=Math.max(G.X.tree[b],f*5+5);for(let q=0;q<f;q++)G.X.pick[b][q]??=1-0*sd;G.X.pick[b][f]=sd}clean(G);G.p.x=300;G.p.y=136;return G};
const clean=G=>{G.es=[];G.spawnT=1e9;G.ev=[];G.drops=[];G.echo=[];G.bolts=[]},I0=(x=0,y=0,...p)=>({x,y,press:new Set(p)}),run=(G,n,f=()=>I0(),g)=>{const E=[];for(let i=0;i<n;i++){G.spawnT=1e9;G.update(1/60,f(i));E.push(...G.ev);G.ev=[];if(g?.(G))break}return E};
const foe=(G,x,o={})=>{const e=G.spawn1(G.map.mob[0][0],x,o.y||136,{aggro:false,...o});e.hp=e.max=o.hp||1e7;e.cool=99;e.elite=!!o.elite;e.fierce=false;e.slow=.0001;if(e.st==='born')G.set1(e,'move');return e};
const fk=(E,f)=>E.filter(e=>e.k==='fk'&&e.f===f).length;
// 틀
{const all=Object.keys(TREE).reduce((n,b)=>n+TREE[b].L.reduce((a,_,i)=>a+TCOST(i),0),0);ok('75칸 105점, 갈림길 15곳, 능력 30가지',all===105&&Object.keys(TREE).every(b=>TREE[b].L.length===25&&TREE[b].F.length===5)&&Object.keys(FKN).length===30,all);
const G=mk();G.X.pts=200;let r=[];for(let i=0;i<4;i++)r.push(G.X.grow('hunt'));ok('작은 칸 넷',r.every(q=>q)&&G.X.pts===196);ok('갈림길은 고르지 않으면 열리지 않음',!G.X.grow('hunt')&&!G.X.grow('hunt',2)&&G.X.tree.hunt===4&&G.X.pts===196);ok('하나를 고르면 열림',G.X.grow('hunt',1)&&G.X.has('pull')&&!G.X.has('wave')&&G.X.pts===193);ok('다음 칸으로 넘어가 고르지 않은 쪽은 다시 열 수 없음',G.X.grow('hunt',0)&&G.X.tree.hunt===6&&!G.X.has('wave'));
for(const b in TREE)while(G.X.tree[b]<TMAX)if(!G.X.grow(b,0))break;ok('다 열면 105점',Object.values(G.X.tree).every(n=>n===25)&&G.X.pts===95&&!G.X.grow('hunt',0),G.X.pts);const w=Object.keys(FKN).filter(k=>G.X.has(k));ok('능력은 열다섯만',w.length===15,w.length);
const v=mk(),near=(a,b)=>Math.abs(a-b)<.0015;v.X.tree={hunt:25,live:25,prey:25};v.X.mates=[{q:{}}];ok('작은 칸 합',near(v.X.atk(),1.14)&&near(v.X.rg(),1.12)&&near(v.X.uq(),1.21)&&near(v.X.def(),.86)&&near(v.X.spd(),1.06)&&near(v.X.heal(),1.35)&&near(v.X.mat(),.21)&&near(v.X.prey(),1.3)&&near(v.X.exp(),1.21),[v.X.atk(),v.X.rg(),v.X.uq(),v.X.def(),v.X.spd(),v.X.heal(),v.X.mat(),v.X.prey(),v.X.exp()].map(q=>+q.toFixed(3)))}
// 저장
{const G=mk();G.X.pts=60;for(let i=0;i<12;i++)G.X.grow('live',i%2);const s=JSON.parse(JSON.stringify(G.save())),H=M.makeGame();H.load(s);ok('저장했다 열어도 고른 쪽 그대로',H.X.tree.live===12&&H.X.has('dash2')===G.X.has('dash2')&&H.X.has('thorn')===G.X.has('thorn')&&H.X.pts===G.X.pts,[H.X.pick,H.X.pts]);
const o=JSON.parse(JSON.stringify(s));const f=o.fun||o.X||Object.values(o).find(q=>q&&q.tree);delete f.pick;f.tree={hunt:9,live:4,prey:0};f.pts=2;const K=M.makeGame();K.load(o);ok('예전 저장은 쓴 점수를 돌려줌 (15+6+2)',K.X.pts===23&&Object.values(K.X.tree).every(n=>n===0)&&K.X.back0===21,[K.X.pts,K.X.back0]);
const q=JSON.parse(JSON.stringify(s)),z=Object.values(q).find(q=>q&&q.tree);z.pick={live:[0]};z.tree={hunt:0,live:12,prey:0};z.pts=0;const L=M.makeGame();L.load(q);ok('고른 쪽이 빠진 저장은 그 앞까지만 열고 점수를 돌려줌',L.X.tree.live===9&&L.X.pts===5,[L.X.tree,L.X.pts])}
const a3=(G,e)=>{let n=0;return run(G,400,()=>{G.p.x=300;G.p.y=136;G.p.face=1;return I0(0,0,'atk')},()=>G.p.st==='a3'&&G.p.did&&++n>6)};
// 사냥
{const G=mk(['pull']),L=[foe(G,390),foe(G,215,{y:150}),foe(G,340)];const E=a3(G);run(G,30);ok('끌어당김',fk(E,'pull')===1&&L.every(e=>Math.abs(e.x-326)<48),L.map(e=>e.x|0))}
{const G=mk(['wave']);foe(G,330);a3(G);ok('칼바람',G.bolts.some(b=>b.cut))}
{const G=mk(['burst']);let n=0;for(let i=0;i<300;i++){const e=foe(G,340,{hp:1});G.hurtE(e,9,0,1,'p');n+=G.echo.length;G.echo=[];G.es=[]}ok('터지는 시체 다섯에 하나',n>40&&n<80,n)}
{const G=mk(['wound']),e=foe(G,330);const E=a3(G);const w=e.wd>0;G.p.x=80;const h=e.hp;const E2=run(G,300,()=>I0());const d=(h-e.hp)/G.atk();ok('벌어진 상처 4초, 여덟 번',w&&fk(E,'wound')>=1&&fk(E2,'bleed')>=7&&d>1.3&&d<1.9&&!(e.wd>0),[fk(E2,'bleed'),d.toFixed(2)])}
{const G=mk(['rush']),a=G.X.asp();G.combo=20;ok('몰아치기',a===1&&Math.abs(G.X.asp()-1.18)<.001)}
{const hit=ids=>{const G=mk(ids),e=foe(G,322);run(G,70);const h=e.hp;const E=run(G,18,i=>I0(0,0,...(i?[]:['atk'])));return[(h-e.hp)/G.atk(),e.st,E,G,e]};const a=hit([]),b=hit(['heavy']);ok('한 방 노리기 2.5배에 넘어짐',Math.abs(b[0]/a[0]-2.5)<.3&&b[1]==='down'&&a[1]!=='down',[a[0].toFixed(2),b[0].toFixed(2),b[1]]);const G=b[3],e=b[4];G.set1(e,'move');let h=e.hp;run(G,20,()=>I0(0,0,'atk'));ok('이어 치면 보통 피해',(h-e.hp)/G.atk()<a[0]*1.3,((h-e.hp)/G.atk()).toFixed(2))}
{const G=mk(['echo']),e=foe(G,400);G.p.cd.uq=0;G.p.x=140;const E=run(G,130,i=>I0(0,0,...(i?[]:['uq'])));ok('메아리는 고유 스킬 뒤에 한 번',fk(E,'echo')===1,E.filter(e=>e.k==='fk').map(e=>[e.f,e.x|0]))}
{const G=mk(['pulse']);G.p.cd.uq=5;const e=foe(G,340,{hp:1});G.hurtE(e,9,0,1,'p');ok('빠른 맥 0.4초',Math.abs(G.p.cd.uq-4.6)<.01,G.p.cd.uq)}
{const G=mk(['slay']),t=(k,o={})=>{const e=foe(G,340,o);if(o.f)e.hp=e.max*o.f;const h=e.hp;G.hurtE(e,100,0,1,'p');return h-e.hp};const a=t(0),b=t(0,{f:.25});ok('숨통 끊기 1.5배',Math.abs(b/a-1.5)<.02,[a,b]);const H=mk(['giant']),u=(o={})=>{const e=foe(H,340,o);if(o.b)e.boss=true;const h=e.hp;H.hurtE(e,100,0,1,'p');return h-e.hp};const c=u(),d=u({elite:true}),f=u({b:1});ok('거인 사냥 1.18배',Math.abs(d/c-1.18)<.02&&Math.abs(f/c-1.18)<.02,[c,d,f])}
// 생존
{const n=ids=>{const G=mk(ids);G.p.x=60;run(G,62,i=>I0(1,0,...(i===0||i===12?['roll']:[])));return G.p.x};const a=n([]),b=n(['dash2']);ok('두 번 대쉬는 더 멀리',b>a+8,[a,b]);const G=mk(['dash2']);G.p.x=60;let v=0;run(G,60,i=>I0(1,0,...(i===0||i===12?['roll']:[])),()=>{if(G.p.st==='roll'&&G.p.inv<=0)v++});ok('이어 쓴 대쉬는 끝까지 다치지 않음',v===0,v)}
{const G=mk(['after']);run(G,40,i=>I0(1,0,...(i?[]:['roll'])));const s=G.X.spd(),a=G.X.asp();run(G,140);ok('바람 타기',Math.abs(s-1.25)<.06&&Math.abs(a-1.12)<.01&&G.X.asp()===1,[s,a])}
{const G=mk(['pay']),e=foe(G,330);G.p.inv=0;G.hurtP(50,1,e);ok('되갚기',e.chill>1&&fk(G.ev,'pay')===1)}
{const G=mk(['thorn']),e=foe(G,330),h=e.hp;G.p.inv=0;G.hurtP(50,1,e);ok('가시 껍질',e.hp<h&&fk(G.ev,'thorn')===1,((h-e.hp)/G.atk()).toFixed(2))}
{const G=mk(['callus']),a=G.X.def();G.p.inv=0;G.hurtP(50,1,null);const b=G.X.def();run(G,250);ok('굳은살',Math.abs(b/a-.7)<.01&&Math.abs(G.X.def()/a-1)<.01,[a,b])}
{const G=mk(['leech']);for(let i=0;i<8;i++)foe(G,318+i*2);G.p.hp=G.p.max*.5;const h=G.p.hp;a3(G);const d=(G.p.hp-h)/G.p.max;ok('피 마시기 한 번에 다섯까지',d>.02&&d<.036,d.toFixed(4))}
{const G=mk(['grit']),a=G.X.def();G.p.hp=G.p.max*.3;ok('버티기',Math.abs(G.X.def()/a-.65)<.01);const H=mk(['spite']),b=H.X.atk();H.p.hp=H.p.max*.3;ok('악에 받치기',Math.abs(H.X.atk()/b-1.35)<.01)}
{const G=mk(['breath']);G.p.inv=0;G.p.hp=10;G.hurtP(1e9,1,null);ok('두 번째 숨',G.p.hp>1e5);G.p.inv=0;G.hurtP(1e9,1,null);ok('60초 안에는 한 번만',G.p.hp<=0||G.p.st==='dead',G.p.hp)}
{const G=mk(['slip']),e=foe(G,330);G.p.hp=G.p.max*.5;G.p.cd.uq=5;G.p.inv=.2;G.set1(G.p,'roll');G.p.dodged=false;const h=G.p.hp;G.hurtP(50,1,e);const d=(G.p.hp-h)/G.p.max;ok('흘려보내기',d>.049&&d<.08&&Math.abs(G.p.cd.uq-3.5)<.01,[d,G.p.cd.uq]);run(G,20);ok('한 번만 참',(G.p.hp-h)/G.p.max<d+.02)}
// 포식
const eat=(G,x=300)=>{const e=foe(G,x,{elite:true});G.set1(e,'corpse');G.p.x=x-12;const E=run(G,90,i=>I0(0,0,...(i?[]:['eat'])));return[E,e]};
{const G=mk(['meat']),H=mk([]),n=g=>{let k=0;for(let i=0;i<3000;i++){const e=foe(g,340,{hp:1});g.hurtE(e,9,0,1,'p');k+=g.drops.filter(d=>d.k==='food').length;g.drops=[];g.es=[]}return k};const a=n(H),b=n(G);ok('살코기 두 배 넘게',b>a*1.9,[a,b])}
{const G=mk(['pal3']),H=mk(['lone']);ok('세 부하',G.X.tmax()===3&&H.X.tmax()===2);const a=mk([]).X.atk();const w=mk(['lone']);ok('홀로 사냥',Math.abs(H.X.atk()/mk(['pal3']).X.atk()-1.12)<.01);H.X.mates=[{q:{}}];ok('부하가 있으면 꺼짐',Math.abs(H.X.atk()/mk(['pal3']).X.atk()-1)<.01)}
{const G=mk(['glut']);eat(G);ok('식탐',G.X.glut>9,G.X.glut);const H=mk(['feast']),a=H.X.atk();eat(H);ok('잔칫날',Math.abs(H.X.atk()/a-1.25)<.01,H.X.atk()/a);run(H,920);ok('15초 뒤 끝남',Math.abs(H.X.atk()/a-1)<.01)}
{const n=ids=>{const G=mk(ids);let k=0;for(let i=0;i<400;i++){const e=foe(G,340,{hp:1,elite:true});G.hurtE(e,9,0,1,'p');k+=G.drops.length;G.drops=[];G.es=[]}return k/400};const a=n(['cud']),b=n(['pick']);ok('주머니 뒤지기 +2',Math.abs(b-a-2)<.25,[a,b])}
{const n=ids=>{const G=mk(ids);G.p.hp=G.p.max*.3;eat(G);const h=G.p.hp;run(G,600);return(G.p.hp-h)/G.p.max};const a=n([]),b=n(['cud']);ok('되새김 10초에 1할',b-a>.09&&b-a<.11,[a,b])}
{const G=mk(['gorge']);const L=[foe(G,390),foe(G,220)];const[E]=eat(G);ok('소용돌이 입',fk(E,'gorge')===1&&fk(E,'chomp')===1&&L.every(e=>Math.abs(e.x-288)<60&&e.hp<e.max),L.map(e=>e.x|0))}
{const t=ids=>{const G=mk(ids),e=foe(G,300,{elite:true});G.set1(e,'corpse');G.p.x=288;let n=0;run(G,90,i=>I0(0,0,...(i?[]:['eat'])),()=>{if(G.p.st==='eat')n++});return n};const a=t([]),b=t(['swallow']);ok('통째로 삼키기 시간',b<a*.5,[a,b]);const G=mk(['swallow']);G.set1(G.p,'eat');G.p.inv=0;const h=G.p.hp;G.hurtP(500,1,null);ok('먹는 동안 다치지 않음',G.p.hp===h)}
{const G=mk(['bite']);let n=0;for(let i=0;i<400;i++){const e=foe(G,340,{hp:1});G.set1(G.p,'bite');G.hurtE(e,9,0,1,'p');if(e.st==='corpse')n++;G.es=[]}ok('덫 이빨',n>40&&n<90,n)}
// 환생하면 처음으로
{const G=mk(['wave','giant']);G.X.reset(true);ok('환생하면 처음으로',Object.values(G.X.tree).every(n=>!n)&&!G.X.has('wave')&&G.X.pick.hunt.length===0)}
console.log(bad?'실패 '+bad:'모두 통과');process.exit(bad?1:0)
