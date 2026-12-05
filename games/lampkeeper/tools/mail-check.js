// 우편함 점검: 가짜 db로 주인이 우편을 보내고 → 다른 유저가 받기 → 방치권 사용 → 다시 받기 불가를 확인. 실행: node games/lampkeeper/tools/mail-check.js
const {chromium}=require('playwright');const path=require('path');const K='lampkeeper-rpg-v1';
const store={};let nid=1;
(async()=>{const b=await chromium.launch();const errs=[];
async function dev(name,uid,owner,local){const c=await b.newContext({viewport:{width:1280,height:900}});
  await c.exposeFunction('__cget',k=>store[k]||null);await c.exposeFunction('__cset',(k,v)=>{store[k]=v});
  await c.exposeFunction('__clist',pre=>Object.entries(store).filter(([k])=>k.startsWith(pre+'/')&&k.split('/').length===pre.split('/').length+1).map(([k,v])=>({id:k.split('/').pop(),v})));
  await c.exposeFunction('__cnew',()=>'m'+(nid++));
  await c.addInitScript(([uid,owner])=>{const snap=(id,v)=>({id,exists:!!v,data:()=>v,metadata:{fromCache:false,hasPendingWrites:false}});
    const doc=k=>({get:async()=>snap(k.split('/').pop(),await __cget(k)),set:async v=>__cset(k,v),
      onSnapshot:n=>{let l=null;setInterval(async()=>{const v=await __cget(k);if(v&&JSON.stringify(v)!==l){l=JSON.stringify(v);n(snap(k,v))}},300);return()=>{}}});
    const col=p=>{const q={orderBy:()=>q,limit:()=>q,doc:id=>doc(p+'/'+id),add:async v=>{const id=await __cnew();await __cset(p+'/'+id,v);return doc(p+'/'+id)},
      onSnapshot:n=>{let l=null;setInterval(async()=>{const L=(await __clist(p)).sort((a,b)=>b.v.t-a.v.t);const j=JSON.stringify(L);if(j!==l){l=j;const docs=L.map(x=>snap(x.id,x.v));n({docs,size:docs.length,empty:!docs.length})}},300);return()=>{}}};return q};
    window.claude={use:async n=>n==='db'?{collection:col,doc}:n==='user'?{id:async()=>uid,isOwner:async()=>owner}:null}},[uid,owner]);
  if(local)await c.addInitScript(([K,v])=>localStorage.getItem(K)||localStorage.setItem(K,v),[K,JSON.stringify(local)]);
  const p=await c.newPage();p.on('pageerror',e=>errs.push(name+': '+e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(1200);return p}
const O=await dev('주인','owner1',true,{lv:30,cleared:20,floor:20,log:[]});
await O.click('[data-v="mail"]');await O.waitForTimeout(300);
await O.fill('#mt','오픈 기념 <이벤트>');await O.fill('#mb','감사 선물');await O.fill('#mi-h10','1');await O.fill('#mi-h24','1');
await O.click('[data-msend]');await O.waitForTimeout(800);console.log('주인 화면:',await O.$eval('#mmsg',e=>e.textContent),'| 저장된 우편',Object.keys(store).filter(k=>k.startsWith('mail/')).length);
const U=await dev('유저','user2',false,{lv:40,cleared:25,floor:25,fighting:false,log:[]});await U.waitForTimeout(800);
console.log('유저 메뉴:',await U.$eval('[data-v="mail"] small',e=>e.textContent),'| 보내기 양식 보임?',!!(await U.$('#mt')));
await U.click('[data-v="mail"]');await U.waitForTimeout(300);console.log('우편:',(await U.$eval('.row .nm',e=>e.innerText)).replace(/\n/g,' | '));
await U.click('[data-mget]');await U.waitForTimeout(300);const T=()=>U.evaluate(()=>JSON.stringify({tix:__T.st.tix,lv:__T.st.lv,gold:__T.st.gold,floor:__T.st.floor,fighting:__T.st.fighting}));
console.log('받은 뒤',await T(),'| 버튼',await U.$eval('[data-mget]',e=>e.textContent+(e.disabled?' (비활성)':'')));
const t0=Date.now();await U.click('[data-tix="h10"]');await U.waitForSelector('#modal.show');console.log('10시간 방치권 계산',Date.now()-t0,'ms |',(await U.$eval('#mbody',e=>e.innerText)).replace(/\n+/g,' | ').slice(0,160));
await U.click('[data-close]');console.log('사용 뒤',await T());
await U.reload();await U.waitForTimeout(1200);console.log('새로고침 뒤 새 우편',await U.$eval('[data-v="mail"] small',e=>e.textContent||'(없음)'),await T());
console.log('errors',errs);await b.close()})();
