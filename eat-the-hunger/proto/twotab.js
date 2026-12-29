// 탭 두 개: 뒤에 연 탭에서 나아간 것을 먼저 연 탭이 옛 저장으로 덮어쓰지 않나
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:800}});let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'통과':'FAIL',n,x??'')};
const op=async()=>{const p=await c.newPage();await p.addInitScript(()=>addEventListener('DOMContentLoaded',()=>window.__t?.cards?.(false)));p.on('pageerror',e=>{bad++;console.log('ERR',e.stack.slice(0,300))});await p.route('http://g.local/**',r=>r.fulfill({path:__dirname+'/index.html',contentType:'text/html'}));await p.goto('http://g.local/');await p.waitForTimeout(500);return p};
const lv=p=>p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('gobField2')||'null');return s&&[s.kind??s.p?.kind,s.lv??s.p?.lv]});
const A=await op();await A.keyboard.press('Enter');await A.waitForTimeout(300);
await A.evaluate(()=>{__t.skipDen();const G=__t.G;G.enter(0);G.p.lv=3;__t.sync();window.dispatchEvent(new Event('pagehide'))});const a0=await lv(A);
const B=await op();await B.keyboard.press('Enter');await B.waitForTimeout(300);await B.evaluate(()=>{__t.G.p.lv=9;__t.sync();window.dispatchEvent(new Event('pagehide'))});await A.waitForTimeout(400);const b0=await lv(B);
await A.evaluate(()=>window.dispatchEvent(new Event('pagehide')));const a1=await lv(B);
console.log('처음',a0,'새 탭',b0,'옛 탭을 닫은 뒤',a1);ok('새 탭의 진행이 남는다',a1&&a1[1]===9);
const W=p=>p.evaluate(()=>__t.ui().win);
// 다른 창에 알림이 닿기까지를 정해진 시간 대신 닿을 때까지(5초까지) 기다리고, 걸린 시간을 적는다
const away=async p=>{const t=Date.now();while(await W(p)!=='away'&&Date.now()-t<5000)await p.waitForTimeout(20);return Date.now()-t};console.log('첫 알림까지',await away(A),'ms');
ok('옛 창은 멈추고 알린다',await W(A)==='away',await W(A));await A.keyboard.press('Escape');await A.waitForTimeout(100);ok('Esc로 빠져나가지 않는다',await W(A)==='away');await A.screenshot({path:'_twotab.png'});
await A.keyboard.press('Enter');console.log('이어받은 뒤 알림까지',await away(B),'ms');await A.waitForTimeout(400);ok('여기서 이어 하면 새 진행을 읽는다',await A.evaluate(()=>__t.G.p.lv)===9&&await W(A)===null,[await A.evaluate(()=>__t.G.p.lv),await W(A)]);ok('그러면 다른 창이 멈춘다',await W(B)==='away',await W(B));
await A.evaluate(()=>{__t.G.p.lv=10;__t.sync();window.dispatchEvent(new Event('pagehide'))});await B.evaluate(()=>window.dispatchEvent(new Event('pagehide')));ok('멈춘 창을 닫아도 그대로',(await lv(A))[1]===10,await lv(A));
const C=await op();{const w0=await W(C);ok('세 번째 창은 첫 화면(하는 중인 창이 막 저장했다면 바로 알림)',w0==='title'||w0==='away',w0)}await A.waitForTimeout(5600);const w=await W(C);ok('하는 중인 창이 있으면 첫 화면에서도 알린다',w==='away',w);await C.keyboard.press('Enter');console.log('첫 화면에서 넘겨받은 뒤 알림까지',await away(A),'ms');await C.waitForTimeout(400);ok('첫 화면에서 넘겨받기',await C.evaluate(()=>__t.G.p.lv)===(await A.evaluate(()=>__t.G.p.lv))&&await W(A)==='away'&&await W(C)===null,[await W(A),await W(C),await A.evaluate(()=>[__t.G.p.lv,__t.G.phase,__t.G.p.hp|0]),await C.evaluate(()=>[__t.G.p.lv,__t.G.phase,__t.G.p.hp|0])]);
await b.close();process.exitCode=bad?1:0})()
