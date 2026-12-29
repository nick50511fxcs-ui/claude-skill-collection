// 보스 진화 규칙과 붉은 갈기
const{makeGame,MAPS,BOSSES,HOWL,LAIR,NEST,KEEP,PEAK,KINDS,CFG}=require('./game.js');let bad=0;const ok=(n,c,m='')=>{console.log((c?'통과 ':'실패 ')+n,m);if(!c)bad++};
let sd=7;const rnd=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const PRE={1:'gob',2:'hob',3:'orc',4:'troll',5:'ogrelord',6:'cyclops'};
const mk=t=>{const g=makeGame(rnd);Object.assign(g.p,{kind:PRE[t],lv:10,star:5,max:9e6,hp:9e6});Object.assign(g.p.part,{fang:24,skin:24,legs:24,gut:24});g.eaten=9999;for(const k in g.inv)g.inv[k]=999;g.inv.stone=0;g.inv.shard=0;Object.assign(g.feat,{back:999,combo:999});return g};
const st=(g,n=1,I={})=>{for(let i=0;i<n;i++)g.update(1/60,{x:0,y:0,press:new Set,...I})};
// 보스를 진짜 규칙으로 때려눕힌다: 체력만 낮춰 두고 때린다
let noEat=false;function kill(g){for(let i=0;i<60*240&&g.live(g.lord()||{gone:1});i++){const e=g.lord(),p=g.p;p.hp=p.max;p.inv=9;if(e.c.titan){e.ci=2;e.st='down';e.t=0;e.hp=1}else{e.hp=1;if(e.st==='intro')e.t=9}if(e.c.hyd){e.st='down';e.t=0}const X=e.c.titan?300:e.x-(p.x<e.x?20:-20);p.x=X;p.y=e.y;p.face=Math.sign(e.x-p.x)||1;g.update(1/60,{x:0,y:0,press:new Set(i%4?[]:['atk'])});if(e.c.titan&&i>600){break}}const c=g.es.find(e=>g.rw&&e.id===g.rw.id);if(c&&!noEat)g.payRw(c)}
for(const t of[1,2,3,4,5,6]){const g=mk(t),b=BOSSES[t];ok(t+'차 형태',g.tier()===t);ok(t+'차 5성, 씨앗 없이는 진화 불가',!g.hasSeed()&&g.evos().every(e=>!e.ok)&&g.evos().every(e=>!g.evolve(e.k)));ok(t+'차 보스방에 갈 수 있음',g.opened(b.mi)&&g.opened(b.at));g.enter(b.mi);ok(b.name+' 있음',g.lord()?.kind===b.k,g.lord()?.c.name);
 kill(g);const w=!g.live(g.lord()||{gone:1});ok(b.name+' 포식하면 씨앗',w&&g.seed===t&&g.ev.some(e=>e.k==='seed'),g.seed+'');if(t<6){const e=g.evos().find(e=>e.ok);ok('진화하고 씨앗을 씀',e&&g.evolve(e.k)&&g.seed===0&&g.tier()===t+1,e?.k);ok('다음 차수에서는 다시 필요',!g.hasSeed())}}
{const g=mk(3);g.enter(LAIR);kill(g);ok('아래 차수 보스는 씨앗을 주지 않음',!g.live(g.lord())&&g.seed===0)}
{const g=mk(1);g.p.star=3;g.enter(HOWL);noEat=true;kill(g);noEat=false;ok('먹기 전에는 씨앗이 없음',g.seed===0&&g.rw?.seed===1);{const s=JSON.parse(JSON.stringify(g.save())),h=makeGame(rnd);h.load(s);ok('먹기 전에 저장해도 씨앗은 받음',h.seed===1)}g.payRw(g.lord());ok('별이 모자라도 씨앗은 얻음',g.seed===1);ok('별이 모자라면 진화 불가',!g.evos().length);const s=JSON.parse(JSON.stringify(g.save())),h=makeGame(rnd);h.load(s);ok('저장해도 씨앗이 남음',h.seed===1&&h.alpN===1);ok('보스방 저장은 골짜기로',h.mi===2)}
{const g=mk(2);g.lordN=1;const s=JSON.parse(JSON.stringify(g.save()));delete s.seed;delete s.lose;const h=makeGame(rnd);h.load(s);ok('옛 저장: 이미 잡은 보스는 씨앗으로',h.seed===2);s.lordN=0;h.load(s);ok('옛 저장: 안 잡았으면 없음',h.seed===0)}
// 질 때마다 약해진다
{const g=mk(1),H=[];for(let i=0;i<6;i++){g.enter(HOWL);const e=g.lord();H.push(e.max);g.p.max=g.p.hp=10;g.p.inv=0;for(let k=0;k<60*60&&g.phase==='play';k++){g.p.inv=0;st(g)}ok('쓰러짐 '+(i+1),g.phase==='dead',g.eased+'%');g.revive();if(i===0)ok('골짜기에서 일어남',g.mi===2)}ok('5%씩, 20%까지',H.every((h,i)=>Math.abs(h/H[0]-(1-.05*Math.min(4,i)))<1e-6),H.map(h=>Math.round(h/H[0]*100)).join());g.p.max=g.p.hp=9e6;g.enter(HOWL);kill(g);ok('이기면 되돌아옴',!g.lose.howl)}
for(const[t,m]of[[2,LAIR],[3,NEST],[4,BOSSES[4].mi],[5,KEEP],[6,PEAK]]){const g=mk(t);g.enter(m);const a=g.lord().max;g.lose[MAPS[m].id]=9;g.enter(m);ok(MAPS[m].name+' 보스도 약해짐',Math.abs(g.lord().max/a-.8)<1e-6&&g.lord().ease===20)}
{const g=mk(1);g.enter(HOWL);st(g,200);g.p.x=26;g.p.y=CFG.Y0;st(g,40,{y:-1});ok('포탈로 물러나면 골짜기, 진 것으로 치지 않음',g.mi===2&&!g.lose.howl)}
{const g=mk(1);g.enter(HOWL);ok('처음에는 왼쪽으로 나갈 수 없음',g.out('l')===null);kill(g);ok('이기면 나갈 수 있음',g.out('l')===2);st(g,40);g.p.x=26;g.p.y=CFG.Y0;st(g,3,{y:-1});ok('샛길 앞으로 나옴',g.mi===2&&Math.abs(g.p.x-g.map.ux)<30)}
{const g=mk(2);g.inv.stone=1;g.seed=2;g.lose.lair=3;ok('환생하면 씨앗이 사라짐',g.rebirth('gob')&&g.seed===0&&!g.lose.lair)}
// 울부짖기 끊기
{const g=mk(1);g.enter(HOWL);const e=g.lord();st(g,130);e.st='howl';e.t=0;e.brk=0;e.need=20;g.p.inv=9;for(let i=0;i<90&&e.st==='howl';i++){g.p.x=e.x-18;g.p.y=e.y;g.p.face=1;st(g,1,{press:new Set(i%4?[]:['atk'])})}ok('때려서 끊으면 쓰러짐',e.st==='down');
 const h=mk(1);h.enter(HOWL);const q=h.lord();st(h,130);q.st='howl';q.t=0;q.brk=0;q.need=1e9;h.p.inv=99;st(h,196);ok('끊지 못하면 늑대를 부름',h.es.filter(o=>o!==q&&h.live(o)).length===2&&q.rage>0)}
console.log(bad?'실패 '+bad:'모두 통과');process.exit(bad?1:0);
