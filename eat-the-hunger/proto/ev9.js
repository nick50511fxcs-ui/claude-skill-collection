// 새 사건 넷 화면
const{go}=require('./lib');go(async p=>{const er=[];p.on('pageerror',e=>er.push(e.message));await p.keyboard.press('Enter');await p.evaluate(()=>{__t.skipDen();__t.stop()});let i=0;const S=async()=>p.screenshot({path:`w9_e${i++}.png`});
const st=(k,mi,kind)=>p.evaluate(([k,mi,kind])=>{const G=__t.G;Object.assign(G.p,{lv:8,star:3,max:2000,hp:2000,kind,st:'idle'});G.evt=null;G.enter(mi);G.evtT=1e9;G.X.npcT=1e9;G.p.x=260;G.p.y=140;__t.sync();for(let i=0;i<30;i++)__t.step(1/60);G.X.start(k);G.ev=[]},[k,mi,kind]);
const run=(n,f)=>p.evaluate(([n,f])=>{const g=__t.G,F=eval(f);for(let i=0;i<n&&g.evt;i++){g.p.hp=g.p.max;const I=F(g,g.evt,i)||[0,0];__t.hold(I[0],I[1]);if(I[2])__t.press(I[2]);__t.step(1/60)}__t.hold(0,0);__t.draw();return g.evt&&[g.evt.in,g.evt.me,g.evt.you,g.evt.got]},[n,f]);
const go1=(x,y)=>`[Math.abs(${x}-g.p.x)>4?Math.sign(${x}-g.p.x):0,Math.abs(${y}-g.p.y)>4?Math.sign(${y}-g.p.y):0]`;
await st('ball',4,'orc');await run(40,'()=>0');await S();await run(150,`(g,E,i)=>{const s=E.at[0]>E.b.x?1:-1,a=${go1('(E.b.x-s*24)','E.b.y')};if(!a[0]&&!a[1]){g.p.face=s;if(i%9===0)a[2]='atk'}return a}`);await S();
await st('pen',2,'hob');await run(30,'()=>0');await S();await run(200,`(g,E)=>{const q=E.ids.map(i=>g.es.find(e=>e.id===i)).filter(e=>e&&!e.pen).sort((a,b)=>(a.x-b.x)*E.s)[0];return q&&${go1('(q.x-E.s*20)','q.y')}}`);await S();
await st('race',12,'ogrelord');await run(110,`(g,E)=>{const q=E.f.filter(q=>!q.d).sort((a,b)=>Math.hypot(a.x-g.p.x,a.y-g.p.y)-Math.hypot(b.x-g.p.x,b.y-g.p.y))[0];return q&&${go1('q.x','q.y')}}`);await S();
await st('drum',7,'wight');await run(50,'()=>0');await S();console.log(await run(330,`(g,E)=>{if(!E.on)return ${go1('(E.at[0]-24)','(E.at[1]+12)')};const q=E.q.find(q=>!q.r&&Math.abs(q.T-E.tt)<.03);return[0,0,q?'atk':0]}`));await S();
console.log(er.join()||'오류 없음')})
