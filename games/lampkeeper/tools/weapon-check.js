// 무기 지속 화력 실측: 허수아비 몬스터(HP 1e14, 기믹 없음)를 110초 때려 깎인 HP 비교. 방어구는 같은 층 유니크 한 벌, 추가 옵션은 모두 뺌.
// 실행: node games/lampkeeper/tools/weapon-check.js   환경 변수: FL=층(40) · MYTH=1(신화 무기 이름별, 기준 엑스칼리버) · BOSS=1(보스 상대, 출혈 등 저항 반영)
// 결과 왼쪽 = 실측 배수, 오른쪽 = power() 어림 배수(스킬 상태이상 일부 빠짐). 무기군은 5개, 신화는 이름마다 3개 평균.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const c=await b.newContext();const FL=+process.env.FL||40,MY=!!process.env.MYTH,BS=!!process.env.BOSS;
await c.addInitScript(([FL])=>{if(!localStorage.getItem('lampkeeper-rpg-v1'))localStorage.setItem('lampkeeper-rpg-v1',JSON.stringify({lv:70,floor:FL,cleared:FL,autoUp:false,rec:{top:FL},newsV:99999999,last:Date.now(),log:[]}))},[FL]);
const p=await c.newPage();await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(500);
const r=await p.evaluate(([FL,MY,BS])=>{const T=window.__T,s=T.st,cb=T.cb,ws={},gear={},N=MY?3:5;
 for(let n=0;n<20000;n++){const it=T.makeItem(FL,3,0);if(it.s!=='weapon'&&!gear[it.s]){it.af=[];gear[it.s]=it}}
 for(let n=0;n<60000;n++){const it=T.makeItem(FL,MY?5:3,0),k=MY?it.u:it.w;if(it.s==='weapon'&&it.r===(MY?5:3)&&(ws[k]||[]).length<N){it.af=[];(ws[k]=ws[k]||[]).push(it)}}
 const res=[];for(const [k,L] of Object.entries(ws)){let D=0,P=0;for(const it of L){s.eq={...gear,weapon:it};T.dirty();s.floor=FL;s.fighting=true;cb.m=null;s.hp=T.stats().hp;
   T.spawn();cb.m.tr=[];if(BS)cb.m.b=true;cb.mhp=cb.m.hp=1e14;P+=T.power(T.stats(),it,BS?1:0,0,FL).o;for(let i=0;i<1100;i++){T.update(100);s.hp=T.stats().hp}D+=1e14-cb.mhp}res.push([k,D,P])}
 const base=res.find(x=>x[0]===(MY?'엑스칼리버':'sword'));return res.sort((a,b)=>b[1]-a[1]).map(x=>x[0]+' '+(x[1]/base[1]).toFixed(2)+' (어림 '+(x[2]/base[2]).toFixed(2)+')').join('\n')},[FL,MY,BS]);
console.log(r);await b.close()})();
