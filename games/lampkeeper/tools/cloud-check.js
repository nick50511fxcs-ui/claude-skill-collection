// 클라우드 저장 점검: 가짜 db로 기기 A·B·C를 열어 불러오기·동시 접속 멈춤·이어 하기·방치 보상을 확인. 실행: node games/lampkeeper/tools/cloud-check.js
const {chromium}=require('playwright');const K='lampkeeper-rpg-v1';
const store={};let writes=0;
(async()=>{const b=await chromium.launch();const errs=[];
async function dev(name,local){const c=await b.newContext();
  await c.exposeFunction('__cget',k=>store[k]||null);await c.exposeFunction('__cset',(k,v)=>{store[k]=v;writes++});
  await c.addInitScript(()=>{const doc=k=>({get:async()=>{const v=await __cget(k);return{exists:!!v,data:()=>v,metadata:{fromCache:false,hasPendingWrites:false}}},
     set:async v=>__cset(k,v),onSnapshot:(n)=>{let last=null;setInterval(async()=>{const v=await __cget(k);if(v&&JSON.stringify(v)!==last){last=JSON.stringify(v);n({exists:true,data:()=>v,metadata:{}})}},500);return()=>{}}});
    window.claude={use:async n=>n==='db'?{collection:p=>({doc:id=>doc(p+'/'+id)})}:n==='user'?{id:async()=>'u123'}:null}});
  if(local)await c.addInitScript(([K,v])=>localStorage.getItem(K)||localStorage.setItem(K,v),[K,JSON.stringify(local)]);
  const p=await c.newPage();p.on('pageerror',e=>errs.push(name+': '+e.message));await p.goto('file://'+require('path').join(__dirname,'..','index.html'));await p.waitForTimeout(1500);return p}
const info=p=>p.evaluate(()=>{const s=__T.st;return JSON.stringify({lv:s.lv,cleared:s.cleared,gold:s.gold})});
// 기기 A: 진행된 저장(Lv 40, 15층)
const A=await dev('A',{lv:40,cleared:15,floor:15,gold:12345,fighting:true,last:Date.now(),log:[]});
console.log('A',await info(A),'클라우드 있음',!!store['data/users/u123/game']);
await A.click('[data-v="settings"]');console.log('A 설정:',(await A.$eval('main, #main, body',e=>e.innerText)).match(/claude\.ai 계정에[^\n]*/)?.[0]);
// 기기 B: 새 기기(저장 없음) → 클라우드에서 불러와야 함
const B=await dev('B',null);console.log('B',await info(B));
await B.waitForTimeout(1500);console.log('A 멈춤 창:',await A.$eval('#modal',e=>e.classList.contains('show')?e.innerText.split('\n')[0]:'없음'));
// A에서 이어 하기 → B가 멈춰야 함
await A.click('[data-cresume]');await A.waitForTimeout(1500);console.log('B 멈춤 창:',await B.$eval('#modal',e=>e.classList.contains('show')?e.innerText.split('\n')[0]:'없음'));
// 방치 보상: 클라우드 저장 시각을 3시간 전으로 바꾸고 기기 C(오래된 로컬 저장 보유)에서 열기
const k='data/users/u123/game',o=JSON.parse(store[k].s);o.last=Date.now()-3*3600e3;o.fighting=true;store[k]={...store[k],s:JSON.stringify(o),b:0};
const C=await dev('C',{lv:5,cleared:2,floor:2,fighting:false,last:Date.now()-30*86400e3,log:[]});await C.waitForTimeout(1500);
console.log('C',await info(C),'방치 창:',await C.$eval('#modal',e=>e.classList.contains('show')?e.innerText.replace(/\n+/g,' | ').slice(0,120):'없음'));
// 빈 새 기기를 먼저 열어 빈 저장이 올라간 뒤, 진행이 있는 기기를 열면 진행이 지켜져야 함
for(const k in store)delete store[k];
const N=await dev('N',null);const M=await dev('M',{lv:60,cleared:30,floor:30,gold:999,last:Date.now()-60000,rec:{k:5000},log:[]});
console.log('빈 기기 먼저 → 진행 기기 M',await info(M),'클라우드 Lv',JSON.parse(store['data/users/u123/game'].s).lv);
// 저장 코드 불러온 뒤 바로 새로고침(로컬 저장이 지워진 경우 포함) → 불러온 진행이 남아야 함
const code=Buffer.from(JSON.stringify({lv:77,cleared:44,floor:44,gold:7777,last:Date.now(),rec:{k:100},log:[]})).toString('base64');
await M.click('[data-v="settings"]');await M.fill('#imp',code);await M.click('[data-imp]');await M.waitForTimeout(300);
await M.reload();await M.waitForTimeout(1500);console.log('불러오기 후 새로고침',await info(M));
await M.evaluate(K=>localStorage.removeItem(K),K);await M.reload();await M.waitForTimeout(1500);console.log('로컬 저장 지운 뒤 새로고침',await info(M));
console.log('쓰기 횟수',writes,'errors',errs);await b.close()})();
