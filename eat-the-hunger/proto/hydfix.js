// 히드라: 머리를 모두 베면 몸통이 피해를 그대로 받는지, 별은 과제를 해내야만 오르는지
const Mo=require('module'),m0=new Mo(__dirname+'/game.js');m0.filename=__dirname+'/game.js';m0.paths=module.paths;m0._compile(require('fs').readFileSync(__dirname+'/game.js','utf8').replace('G.startEvent=startEvent;','G.startEvent=startEvent;G.hurtE=hurtE;'),m0.filename);const M=m0.exports;let bad=0;const ok=(n,c,x='')=>{console.log(c?'통과':'실패',n,x);if(!c)bad++};
const mk=()=>{let s=5;const G=M.makeGame(()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296});G.tu=null;return G},I={x:0,y:0,press:new Set};
const G=mk(),P=G.p;P.kind='orc';P.star=5;P.lv=10;P.max=P.hp=1e7;G.enter(8,'l');const run=n=>{for(let i=0;i<n;i++){P.hp=P.max;P.x=60;P.y=150;G.update(1/60,I);G.ev.length=0}};run(140);const L=()=>G.lord(),H=()=>G.es.filter(e=>e.c.head&&!e.gone);
const body=()=>{const h=L().hp;G.hurtE(L(),1000,0,1,'p');return h-L().hp};
ok('머리가 셋',H().length===3);const a=body();ok('머리가 있으면 몸통은 단단함',a<200,a|0);
H()[0].hp=1;G.hurtE(H()[0],50,0,1,'p');H()[1].hp=1;G.hurtE(H()[1],50,0,1,'p');run(1);const b=body();ok('머리 하나가 남으면 아직 단단함',b<200,b|0);
H()[2].hp=1;G.hurtE(H()[2],50,0,1,'p');run(15);const c=body();ok('다 베면 바로 쓰러지고 피해를 그대로 받음',L().st==='down'&&c>=1000,[L().st,c|0]);
let t=0;while(L().st==='down'&&t<2000){run(1);t++}ok('불로 지지지 않으면 7초쯤',t/60>6.5&&t/60<7.6,(t/60).toFixed(1));ok('일어나면 머리 하나부터 다시 자람',H().filter(G.live).length===1,H().map(h=>h.st));run(60*9);ok('나머지도 차례로 자람',H().filter(G.live).length>=3,H().length);
for(const h of H()){h.hp=1;if(G.live(h))G.hurtE(h,50,0,1,'p');h.sear=true}run(15);t=15;while(L().st==='down'&&t<2000){run(1);t++}ok('모두 지지면 12초쯤',t/60>11.5&&t/60<12.6,(t/60).toFixed(1));
for(const h of H())if(G.live(h)){h.hp=1;G.hurtE(h,50,0,1,'p')}run(60);ok('지진 자리는 그대로',L().st==='down');for(const h of H())h.sear=true;t=60;while(L().st==='down'&&t<2000){run(1);t++}ok('쓰러진 동안 마저 지지면 늘어남',t/60>11.5,(t/60).toFixed(1));
// 별 과제
for(const[k,mi]of[['gob',1],['hob',4],['orc',7],['oni',11],['yaksha',20],['marshal',24],['underking',27],['firstbeast',30]]){const g=mk();g.p.kind=k;g.p.lv=10;g.enter(mi,'l');let r=[];for(let n=2;n<=5;n++){g.p.star=n-1;for(const m in g.inv)g.inv[m]=9999;g.X.tk={};const s=g.nextStar(),was=g.p.star;if(s.task){r.push(!s.ok&&!g.starUp()&&g.p.star===was);g.X.tk[s.task.k]=s.task.need}r.push(g.nextStar().ok);for(const q of s.m)g.inv[q.k]=q.need-1;r.push(!g.nextStar().ok&&!g.starUp());for(const q of s.m)g.inv[q.k]=q.need;r.push(g.starUp()&&g.p.star===n&&s.m.every(q=>g.inv[q.k]===0))}ok(k+' 과제나 재료가 모자라면 별이 안 오름',r.every(q=>q),r.filter(q=>!q).length)}
process.exit(bad?1:0)
