// 엔드게임 점검: 심연(101층~)·서약·별자리·환생 뒤 영지 가동 규칙을 저장 데이터로 심어 확인
// 실행: node games/lampkeeper/tools/endgame-check.js
const {chromium}=require('playwright');const path=require('path');const K='lampkeeper-rpg-v1';
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:900}});const errs=[];
const up={str:30,vit:30,grd:30,skl:20,gre:20,luk:20,wis:20,her:3};
const st={lv:300,gold:1e12,stone:1e6,ess:5000,abs:30,rb:10,floor:100,cleared:100,fighting:false,rec:{top:100},up,ter:{10:3,100:5},terAcc:{g:5e9,s:1e5,c:2},uid:20,last:Date.now(),log:[],oathSel:[8,9]};
await c.addInitScript(([K,v])=>localStorage.getItem(K)||localStorage.setItem(K,v),[K,JSON.stringify(st)]);
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.stack.split('\n').slice(0,3).join(' | ')));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(800);
const E=f=>p.evaluate(f);
console.log('UP 키 확인(모두 최대여야 별자리 열림):',await E(()=>JSON.stringify(window.__T.st.up)));
await p.click('[data-v="rebirth"]');await p.waitForTimeout(200);
console.log('서약 카드 수',await p.$$eval('[data-oath]',a=>a.length),'별자리 버튼',await p.$$eval('[data-cst]',a=>a.length));
await p.click('[data-cst="war"]');await p.waitForTimeout(100);
console.log('별자리 war',await E(()=>window.__T.st.cst.war),'정수',await E(()=>window.__T.st.ess));
console.log('영지 가동(환생 전)',await E(()=>window.__T.terList().join(',')));
// 환생
await p.click('[data-rebirth]');await p.click('[data-rebirth]');await p.waitForTimeout(200);
console.log('환생 뒤',await E(()=>{const s=window.__T.st;return JSON.stringify({rb:s.rb,oath:s.oath,cleared:s.cleared,terAcc:s.terAcc,active:window.__T.terList()})}));
await p.click('[data-v="base"]');await p.waitForTimeout(200);
console.log('거점 영지 줄:',(await p.$$eval('.row .nm',a=>a.map(x=>x.innerText.replace(/\n/g,' ')).filter(t=>t.includes('층 영지')))).slice(0,3));
// 심연: 101층 전투
await E(()=>{const s=window.__T.st;s.cleared=100;s.floor=101;s.lv=400;s.oath=[];});
await p.click('[data-v="dungeon"]');await p.click('[data-fight]');await p.waitForTimeout(1300);
console.log('101층 화면:',(await p.innerText('#dpart')).split('\n').slice(0,12).join(' / '));
// 보스 층 반복 사냥 불가: 이미 쓰러뜨린 100층에서 전투 → 99층으로 이동
await p.click('[data-fight]');await E(()=>{const s=window.__T.st;s.rb=1;s.cleared=100;s.floor=99;s.autoUp=true;});await p.click('[data-v="dungeon"]');await p.click('[data-floor="100"]');await p.click('[data-fight]');await p.waitForTimeout(1500);
console.log('이미 잡은 100층 보스 →',await E(()=>window.__T.st.floor+'층'),'·',await E(()=>(window.__T.st.log.map(l=>l[0].replace(/<[^>]+>/g,'')).find(t=>t.includes('재도전 불가'))||window.__T.st.log.slice(0,4).map(l=>l[0]).join(' || '))));
// 봉인: 100Lv 무기를 들고 0층 돌파 상태 → 주 능력치가 1Lv 기준
const sv=await E(()=>{const T=window.__T,s=T.st;let it;do it=T.makeItem(100,5,0);while(it.s!=='weapon');it.en=15;s.eq.weapon=it;s.cleared=0;s.floor=1;s.fighting=false;const a=document.querySelector('[data-v="char"]');a.click();const t=document.body.innerText.match(/봉인[^)]*\)/);return t&&t[0]});
console.log('봉인 표시:',sv);
console.log('errors',errs);await b.close()})();
