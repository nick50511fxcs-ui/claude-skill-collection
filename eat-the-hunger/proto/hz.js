// 주사율이 달라도(30, 60, 75, 144Hz, 들쭉날쭉) 게임 빠르기가 같은가, 창을 벗어났다 오면 눌린 키가 남지 않나
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'통과':'FAIL',n,x??'')};
const R=[];for(const hz of[30,60,75,144,0]){const p=await b.newPage({viewport:{width:1280,height:800}});p.on('pageerror',e=>{bad++;console.log('ERR',e.stack.slice(0,300))});
await p.addInitScript(hz=>{let t=0,n=0,q=[];window.__now=0;performance.now=()=>window.__now;window.requestAnimationFrame=f=>{q.push(f);return 1};window.__tick=()=>{n++;const d=hz?1000/hz:[7,33,16,50,12][n%5];window.__now+=d;const a=q;q=[];a.forEach(f=>f(window.__now));return d}},hz);
await p.route('http://g.local/**',r=>r.fulfill({path:__dirname+'/index.html',contentType:'text/html'}));await p.goto('http://g.local/');await p.waitForTimeout(400);await p.evaluate(()=>{for(let i=0;i<5;i++)__tick()});await p.keyboard.press('Enter');
R.push([hz||'들쭉날쭉',await p.evaluate(()=>{__t.skipDen();const G=__t.G;G.enter(0);__t.sync();G.p.x=200;(G.en||G.foes||G.es||[]).length=0;const x0=G.p.x,t0=G.t;__t.hold(1,0);let ms=0,f=0,w=0;while(ms<3000){ms+=__tick();f++}return[+(G.p.x-x0).toFixed(1),+(G.t-t0).toFixed(3),f]})]);
if(hz===60){await p.evaluate(()=>__t.hold(0,0));await p.keyboard.down('ArrowRight');await p.evaluate(()=>{for(let i=0;i<10;i++)__tick()});await p.evaluate(()=>{window.dispatchEvent(new Event('blur'));for(let i=0;i<5;i++)__tick()});const w=await p.evaluate(()=>__t.ui().win);await p.keyboard.up('ArrowRight');await p.keyboard.press('Escape');const d=await p.evaluate(()=>{const x=__t.G.p.x;for(let i=0;i<60;i++)__tick();return __t.G.p.x-x});ok('창을 벗어나면 멈추고 메뉴',w==='pause',w);ok('돌아와도 혼자 걷지 않는다',Math.abs(d)<1,d)}
await p.close()}
R.forEach(r=>console.log(r[0]+'',...r[1]));const b0=R.find(r=>r[0]===60)[1];for(const r of R)ok(r[0]+' 간 거리와 흐른 시간',Math.abs(r[1][0]-b0[0])<4&&Math.abs(r[1][1]-b0[1])<.06,r[1]);
await b.close();process.exitCode=bad?1:0})()
