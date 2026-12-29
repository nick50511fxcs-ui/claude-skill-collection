// 지난 보스: 목록, 바로 가기, 후퇴/처치/죽음/저장 뒤 있던 자리로 돌아오기. node past.js
const M=require('./game.js'),bad=[];let n=0;const ok=(c,s)=>{n++;if(!c)bad.push(s)};const I=(o={})=>({x:0,y:0,press:new Set,...o});const T=Object.fromEntries([2,3,4,5,6,7,8,9,10].map(t=>[t,Object.keys(M.KINDS).find(k=>M.KINDS[k].tier===t)])),MAP={2:2,3:4,4:7,5:9,6:15,7:21,8:25,9:28,10:30};
const mk=t=>{let s=5+t;const G=M.makeGame(()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296});G.tu=null;Object.assign(G.p,{kind:T[t],star:5,lv:10});G.p.hp=G.p.max=1e8;G.evtT=G.X.npcT=1e9;G.enter(MAP[t],'l');G.p.x=300;return G};const st=(G,o,m=1)=>{for(let i=0;i<m;i++){G.p.hp=G.p.max=1e8;G.p.inv=9;G.update(1/60,I(o))}};
M.makeGame.talk=true;for(let t=2;t<=10;t++){let G=mk(t);const L=G.pastB();ok(L.length===t-1&&L.every(q=>q.n===0),`${t}차 목록 ${L.length}`);
for(const q of L)for(const how of['flee','kill','dead','save']){G=mk(t);const home=G.mi,seed=G.seed;ok(G.goPast(q.mi)&&G.mi===q.mi&&G.lord()?.kind===q.k,`${t}차 ${q.k} 입장`);ok(!G.goPast(MAP[t])&&G.mi===q.mi,`${t}차 보스방 아닌 곳은 거절`);const e=G.lord();G.hold=false;st(G,{},200);if(!e||!G.lord())continue;ok(e.max>0&&Number.isFinite(e.hp),q.k+' 체력');
if(how==='save'){const s=JSON.parse(JSON.stringify(G.save()));const H=mk(t);H.load(s);ok(H.mi===home,`${t}차 ${q.k} 저장하고 다시 열기 → ${H.mi}/${home}`);continue}
if(how==='dead'){G.p.inv=0;G.p.hp=1;G.Z.hurtP(1e12,1,G.lord());for(let i=0;i<300&&G.phase==='play';i++)G.update(1/60,I());if(G.phase!=='dead'){G.phase='dead'}G.revive();ok(G.mi===home&&G.phase==='play'&&!G.pastR,`${t}차 ${q.k} 죽은 뒤 → ${G.mi}/${home}`);continue}
if(how==='kill'){G.die95(G.lord());st(G,{},420)}
G.p.x=30;G.p.y=100;st(G,{},2);for(let k=0;k<4&&G.mi===q.mi;k++){st(G,{y:-1},30);st(G,{},5)}ok(G.mi===home&&Math.abs(G.p.x-300)<30&&!G.pastR,`${t}차 ${q.k} ${how} → ${G.mi}/${home} x${Math.round(G.p.x)}`);
if(how==='kill')ok(G.pastB().find(z=>z.k===q.k).n===1&&G.seed===seed,`${t}차 ${q.k} 처치 기록, 씨앗 그대로`)}}
{const G=mk(10);G.goPast(17);G.pastR=null;G.enter(17,'l');G.p.x=30;G.p.y=100;G.hold=false;st(G,{},60);st(G,{y:-1},40);ok(G.mi===2,'걸어서 들어가면 원래대로 이어진 사냥터 '+G.mi);G.enter(19);ok(G.goPast(17),'굴에서도 갈 수 있음')}
{const G=mk(1+1);G.p.kind='gob';ok(!G.pastB().length&&!G.goPast(17),'1차는 없음')}
console.log(bad.length?'실패!!\n'+bad.slice(0,40).join('\n'):'모두 통과 '+n);process.exitCode=bad.length?1:0
