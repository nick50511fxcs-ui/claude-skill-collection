// 빠른 화면 점검: 저장 데이터를 심어 두고 주요 탭을 눌러 본 뒤, 가방 비교 문구와 콘솔 오류를 출력함.
// 실행: node games/lampkeeper/tools/ui-check.js  (스크린샷은 OS 임시 폴더의 ui-check.png)
const {chromium}=require('playwright');const path=require('path'),os=require('os');const K='lampkeeper-rpg-v1';
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:900}});const errs=[];
const I=(id,s,mv,af,w,r=3)=>({id,s,r,il:30,en:0,...(w?{w}:{}),mv,af});
const st={lv:60,gold:1e6,floor:30,cleared:40,fighting:false,eq:{weapon:I(1,'weapon',300,[['crit',8],['cdmg',30]],'sword'),armor:I(2,'armor',200,[['dr',5],['hpp',6]])},
 inv:[I(10,'weapon',350,[['gf',15]],'sword'),I(11,'weapon',250,[['crit',10],['cdmg',40],['atkp',10]],'dagger'),I(12,'helm',100,[['hpp',8]]),I(13,'armor',220,[['xpb',8]]),I(14,'armor',190,[['dr',9],['hpp',10],['regen',.5]])],uid:20,last:Date.now(),log:[]};
await c.addInitScript(([K,v])=>localStorage.getItem(K)||localStorage.setItem(K,v),[K,JSON.stringify(st)]);
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(800);
console.log('저장 불러오기:',await p.evaluate(()=>window.__T.st.lv===60&&window.__T.st.inv.length===5?'정상':'실패(새 게임으로 시작됨) · clean()에서 오류 의심'));
for(const v of ['dungeon','char','bag','pet','mast','base','relic','ach','title','rebirth','shop','codex','mail','settings']){const e=await p.$(`[data-v="${v}"]`);if(e){await e.click();await p.waitForTimeout(150)}}
await p.click('[data-v="bag"]');await p.waitForTimeout(300);
for(const t of await p.$$eval('.row',a=>a.map(x=>x.querySelector('.nm').innerText.replace(/\n/g,' ')))) console.log('-',t.slice(0,200));
const polite=await p.evaluate(()=>(document.body.innerText.match(/[가-힣]*(요|니다|세요)(?![가-힣])/g)||[]));
console.log('존댓말 잔여:',polite);
await p.screenshot({path:path.join(os.tmpdir(),'ui-check.png')});console.log('errors',errs);await b.close()})();
