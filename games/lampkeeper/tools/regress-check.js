// 2026-12-05 밤에 찾은 버그들이 다시 생기지 않았는지 확인. 실행: node games/lampkeeper/tools/regress-check.js
// 1 보스 다음 층에서 쓰러지거나 아래층을 눌러도 제자리로 돌아오던 버그(cb.down) · 자동 도전 끄고 위층(cb.up)
// 2 장비 없는 Lv 40 21층 10시간 방치: 하강해서 사냥해야 함(예전 처치 131 · 쓰러짐 1,945)
// 3 환생 직후 1층 교착(rbAt·starter): 10분에 몇 층은 올라가야 함
// 4 서로 못 쓰러뜨리는 교착: 제한 시간(FTL) 넘기면 쓰러짐처럼 처리
// 5 빠른 사냥 중 버튼 클릭 손실(ptr): 150ms 누름 20번 중 대부분 성공
// 6 큰 숫자 단위(fmt)
// 7 새 게임 첫 실행 오류(저장 없이 열기)
// 8 자동 합성(장착보다 나쁜 것만, 잠근 장비 제외, 방치에서도)
const {chromium}=require('playwright');const path=require('path');const URL='file://'+path.join(__dirname,'..','index.html'),K='lampkeeper-rpg-v1';
(async()=>{const b=await chromium.launch(),out=[],errs=[];let bad=0;const ok=(c,m)=>{out.push((c?'통과 ':'실패 ')+m);if(!c)bad++};
 const page=async(save,clock=true)=>{const c=await b.newContext();await c.addInitScript(([K,v])=>localStorage.getItem(K)||localStorage.setItem(K,v),[K,JSON.stringify({last:Date.now(),log:[],...save})]);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));if(clock)await p.clock.install();await p.goto(URL);if(clock)await p.clock.runFor(500);else await p.waitForTimeout(400);return p};
 // 1
 {const p=await page({lv:40,floor:21,cleared:24,rec:{top:24}});await p.click('[data-fight]');await p.click('[data-floor="20"]');await p.clock.runFor(1500);const a=await p.evaluate(()=>window.__T.st.floor);
  await p.evaluate(()=>{const T=window.__T,s=T.st;s.eq={};T.dirty();s.floor=21;T.cb.m=null;s.hp=1});await p.clock.runFor(30000);const d=await p.evaluate(()=>window.__T.st.floor);
  ok(a===19,`21층 아래층 → ${a}층(19 기대)`);ok(d<=19,`21층에서 쓰러짐 → ${d}층(19 이하 기대, 보스 20층을 건너뜀)`);await p.context().close()}
 {const p=await page({lv:60,floor:19,cleared:30,autoUp:false,rec:{top:30}});await p.click('[data-fight]');await p.click('[data-floor="20"]');await p.clock.runFor(1500);const a=await p.evaluate(()=>window.__T.st.floor);
  ok(a===21,`자동 도전 끔 19층 위층 → ${a}층(21 기대)`);await p.context().close()}
 // 2
 {const p=await page({lv:40,floor:21,cleared:24,rec:{top:24}},false);const r=await p.evaluate(()=>{const T=window.__T,s=T.st;s.eq={};T.dirty();s.fighting=true;s.hp=T.stats().hp;const d0=s.rec.d;T.offline(10*3600000);return{f:s.floor,d:s.rec.d-d0,k:s.kills}});
  ok(r.f<21&&r.k>1000,`맨몸 21층 10시간 방치 → ${r.f}층 · 처치 ${r.k} · 쓰러짐 ${r.d}`);await p.context().close()}
 // 3
 {const p=await page({lv:90,floor:100,cleared:100,rb:5,gold:5e9,ess:300,rec:{top:100,rb:5}});
  await p.evaluate(()=>{const T=window.__T,s=T.st;T.PETS.slice(0,10).forEach(x=>s.pets[x.id]=2);s.fighting=false});
  await p.click('[data-v="rebirth"]');await p.click('[data-rebirth]');await p.click('[data-rebirth]');await p.click('[data-v="dungeon"]');await p.click('[data-fight]');for(let i=0;i<10;i++)await p.clock.runFor(60000);
  const r=await p.evaluate(()=>({cl:window.__T.st.cleared,w:!!window.__T.st.eq.weapon}));ok(r.cl>=3&&r.w,`환생 6회 직후 10분 → ${r.cl}층 돌파 · 시작 무기 ${r.w}`);await p.context().close()}
 // 4
 {const p=await page({lv:60,floor:30,cleared:30,rec:{top:30}});const r=await p.evaluate(()=>{const T=window.__T,s=T.st,c=T.cb;s.fighting=true;T.spawn();c.m.tr=['regen'];c.mhp=c.m.hp=1e15;s.hp=T.stats().hp;const to0=s.rec.to,d0=s.rec.d;
   for(let i=0;i<1300;i++){T.update(100);if(s.hp<T.stats().hp)s.hp=T.stats().hp}return{to:s.rec.to-to0,d:s.rec.d-d0}});
  ok(r.to>=1&&r.d===0,`교착 2분 넘김 → 시간 초과 ${r.to}번 · 쓰러짐 기록 ${r.d}`);await p.context().close()}
 // 5
 {const c=await b.newContext();await c.addInitScript(([K])=>localStorage.getItem(K)||localStorage.setItem(K,JSON.stringify({lv:200,floor:5,cleared:30,rec:{top:30},last:Date.now(),log:[]})),[K]);const p=await c.newPage();await p.goto(URL);await p.waitForTimeout(300);
  await p.click('[data-fight]');await p.waitForTimeout(1000);await p.evaluate(()=>{window.__L=0;document.addEventListener('click',e=>{if(!e.target.closest('button'))window.__L++},true)});
  let n=0;for(let i=0;i<20;i++){const bx=await p.locator('[data-floor]').first().boundingBox();await p.mouse.move(bx.x+5,bx.y+5);await p.mouse.down();await p.waitForTimeout(150);await p.mouse.up();await p.waitForTimeout(100);if(await p.evaluate(()=>window.__T.st.floor)!==5)n++;await p.evaluate(()=>{window.__T.st.floor=5})}
  const L=await p.evaluate(()=>window.__L);ok(L===0&&n>=14,`빠른 사냥 중 누름 20번 → 성공 ${n}번(14 이상 기대, 고치기 전 10~11) · 버튼 밖으로 간 click ${L}번`);await c.close()}
 // 6
 {const p=await page({lv:400,floor:350,cleared:350,rb:15,gold:3.2e15,rec:{top:350,rb:15}},false);const t=await p.evaluate(()=>document.querySelector('.top').innerText);
  ok(/3,200조/.test(t),`은화 3.2e15 → ${(t.match(/은화\s*([^\s]+)/)||[])[1]}`);await p.context().close()}
 // 7 새 게임(저장 없음): 오류 없이 열리고 시작 무기, 업데이트 소식은 안 뜸
 {const c=await b.newContext();const p=await c.newPage();const e0=errs.length;p.on('pageerror',e=>errs.push('새 게임: '+e.message));await p.goto(URL);await p.waitForTimeout(500);
  const r=await p.evaluate(()=>({w:!!window.__T.st.eq.weapon,n:window.__T.st.log.filter(l=>/업데이트/.test(l[0])).length}));ok(errs.length===e0&&r.w&&!r.n,`새 게임 → 오류 ${errs.length-e0} · 시작 무기 ${r.w} · 업데이트 소식 ${r.n}`);await c.close()}
 // 8 자동 합성: 장착보다 나쁜 레어 이하만 재료, 방치에서도 작동, 저장 유지
 {const p=await page({lv:60,floor:30,cleared:35,gold:1e8,auto:-1,autoSyn:1,rec:{top:35}});const r=await p.evaluate(()=>{const T=window.__T,s=T.st;for(let i=0;i<60;i++){const it=T.makeItem(35,3,0);s.eq[it.s]=it}T.dirty();
   for(let i=0;i<6;i++)s.inv.push(T.makeItem(20,0,0));const lk=T.makeItem(20,0,0);lk.lk=1;s.inv.push(lk);s.fighting=true;const y0=s.rec.syn||0;T.offline(2*3600000);return{syn:(s.rec.syn||0)-y0,lk:s.inv.includes(lk),a:s.autoSyn}});
  ok(r.syn>=2&&r.lk&&r.a===1,`자동 합성(레어까지) 2시간 방치 → 합성 ${r.syn}번 · 잠근 장비 남음 ${r.lk}`);await p.context().close()}
 console.log(out.join('\n'));console.log(bad?`실패 ${bad}개`:'모두 통과','errors',errs.slice(0,3));await b.close();process.exit(bad?1:0)})();
