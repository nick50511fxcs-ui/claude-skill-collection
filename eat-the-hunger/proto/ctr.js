// 반격, 쓸어 담기, 맞으면 연속 처치 깎임
const{makeGame,CFG,KINDS}=require('./game.js');let s=7;const rng=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
let bad=0;const ok=(n,c,d='')=>{console.log(c?'통과':'실패',n,JSON.stringify(d));if(!c)bad++};
const mk=(k,mi)=>{const g=makeGame(rng);g.enter(mi);Object.assign(g.p,{kind:k,star:3,lv:8});g.sync&&g.sync();g.evtT=1e9;g.spawnT=1e9;g.es=[];g.p.x=500;g.p.y=136;return g};
const step=(g,n,pr=[])=>{const ev=[];for(let i=0;i<n;i++){g.spawnT=1e9;g.update(1/60,{x:0,y:0,press:new Set(i?[]:pr)});ev.push(...g.ev)}return ev};
for(const[k,mi]of[['gob',1],['orc',4],['slm',1],['skl',7],['onceall',30]]){if(!KINDS[k])continue;const g=mk(k,mi),m=g.map.mob[0][0];for(let i=0;i<6;i++){const e=g.spawn(m,500+Math.cos(i)*34,136+Math.sin(i)*14);e.hp=e.max=1e7;e.st='move';e.cool=99}
 g.p.ctr=CFG.CTR;const ev=step(g,24,['atk']);const c=ev.filter(e=>e.k==='ctr');ok(k+' 반격이 한 번, 둘레를 벤다',c.length===1&&c[0].n>=5,c.map(q=>q.n));const ev2=step(g,60,['atk']);ok(k+' 반격은 이어지지 않는다',!ev2.some(e=>e.k==='ctr'))}
{const g=mk('orc',4),m=g.map.mob[0][0];g.p.ctr=.05;step(g,10);ok('시간이 지나면 반격이 사라진다',!(g.p.ctr>0),g.p.ctr)}
{const g=mk('orc',4);g.combo=12;g.comboT=3;const m=g.map.mob[0][0],e=g.spawn(m,520,136);e.hp=e.max=1e7;let n=0,l=0;for(let i=0;i<60*30&&!n;i++){g.comboT=3;g.spawnT=1e9;e.aggro=true;g.update(1/60,{x:0,y:0,press:new Set});for(const q of g.ev)if(q.k==='comboHit'){n++;l=q.n}}ok('맞으면 연속이 깎인다',n===1&&l===Math.min(12,CFG.CLOSS)&&g.combo===12-l,[n,l,g.combo])}
{const g=mk('orc',4);g.combo=2;g.comboT=3;const e=g.spawn(g.map.mob[0][0],520,136);e.hp=e.max=1e7;for(let i=0;i<60*30&&g.combo>0;i++){g.comboT=3;g.spawnT=1e9;e.aggro=true;g.update(1/60,{x:0,y:0,press:new Set})}ok('연속은 0 밑으로 안 간다',g.combo===0,g.combo)}
{let dr=0,sw=0;for(let r=0;r<30;r++){const g=mk('orc',4),m=g.map.mob[0][0];for(let i=0;i<7;i++){const e=g.spawn(m,500+Math.cos(i)*26,136+Math.sin(i)*12);e.hp=e.max=1;e.st='move';e.cool=99}g.p.ctr=1;const ev=step(g,30,['atk']);const q=ev.filter(e=>e.k==='sweep');sw=Math.max(sw,...q.map(e=>e.n),0);dr+=g.drops.length}ok('쓸어 담기가 셋째부터 센다',sw>=6,sw);ok('재료가 넉넉히 떨어진다',dr/30>3,dr/30)}
{const g=mk('orc',4),m=g.map.mob[0][0];let q=0;for(let i=0;i<5;i++){const e=g.spawn(m,520,136);e.hp=1;e.max=1;e.st='move';e.cool=99;q+=step(g,40,['atk']).filter(v=>v.k==='sweep').length}ok('따로따로 잡으면 쓸어 담기가 아니다',q===0,q)}
{const n=[];for(const v of Object.values(KINDS)){const q=v.need;if(!q)continue;for(const r of Array.isArray(q)?[q]:Object.values(q))if(r&&r[0]==='combo')n.push(r[1])}ok('연속 조건은 18개, 모두 100 이하',n.length===18&&n.every(q=>q<=100),n)}
console.log(bad?'실패 '+bad:'모두 통과');process.exitCode=bad?1:0;
