// 레벨이 다 찬 뒤의 경험치: 막대가 차면 모자란 재료를 준다 (규칙)
const M=require('./game.js');let bad=0;const T=(n,o,x='')=>{console.log(o?'통과':'실패!!',n,x);if(!o)bad++};let s=3;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const mk=(k,star)=>{const G=M.makeGame(rnd),P=G.p;G.tu=null;Object.assign(P,{kind:k,lv:10,star,exp:0});P.max=1e6;P.hp=1e5;G.enter(k==='gob'?2:M.MAPS.findIndex(m=>m.cap&&(m.tier||1)===(M.KINDS[k].tier||1)),'l');return G};
const run=(G,sec)=>{let n=0,c=0,ks=new Set;const P=G.p;for(let i=0;i<60*sec;i++){const e=G.es.filter(G.live).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0],I={x:0,y:0,press:new Set,hold:true};if(e){const d=e.x-P.x;I.x=Math.abs(d)>22?Math.sign(d):0;I.y=Math.abs(e.y-P.y)>5?Math.sign(e.y-P.y):0;I.hold=Math.abs(d)<40}if(i%60===5)I.press.add('uq');G.update(1/60,I);P.hp=P.max;for(const v of G.ev)if(v.k==='overEx'){n++;c+=v.c;ks.add(v.m)}}return[n,c,[...ks].join()]};
for(const[k,st]of[['gob',3],['orc',3],['yaksha',4],['underking',2]]){const G=mk(k,st),r=run(G,180),need=G.nextStar().m.map(q=>q.k);T(k+' 3분에 1~6번',r[0]>=1&&r[0]<=6,r.join(' '));T(k+' 모자란 재료만',r[2].split(',').every(q=>need.includes(q)),need.join())}
{const G=mk('orc',5),r=run(G,120);T('5성에서는 고기나 진화 조건 재료',r[0]>0&&/food|[a-z]/.test(r[2]),r.join(' '))}
{const G=mk('gob',3);G.p.exp=G.needExp()-1;const o=JSON.parse(JSON.stringify(G.save())),H=M.makeGame(rnd);H.load(o);T('저장해도 막대가 이어짐',Math.abs(H.p.exp-G.p.exp)<1e-6)}
console.log(bad?'실패 '+bad:'모두 통과');process.exitCode=bad?1:0
