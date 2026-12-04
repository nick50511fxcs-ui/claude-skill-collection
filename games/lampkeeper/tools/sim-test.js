const {chromium}=require('playwright');
const URL='file://'+require('path').resolve(__dirname,'../index.html'),K='lampkeeper-rpg-v1';
(async()=>{const b=await chromium.launch();const errs=[];
async function phase(state,h){const c=await b.newContext({viewport:{width:1280,height:850}});
  if(state){const o=JSON.parse(state);o.last=Date.now()-h*3600e3;o.fighting=true;
    await c.addInitScript(([K,v])=>localStorage.setItem(K,v),[K,JSON.stringify(o)]);}
  const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install();await p.goto(URL);await p.clock.runFor(800);return p}
// 접속 중 플레이: 4분씩 시간을 건너뛰어 (5분 미만이라 오프라인 처리 안 됨) 실제로 위층에 오르게 함
async function online(p,min){for(let i=0;i<min/4;i++)await p.clock.fastForward(240000);await p.clock.runFor(300)}
let p=await phase(null);await p.click('[data-fight]');await p.clock.runFor(7000);await p.screenshot({path:require('path').join(require('os').tmpdir(),'d1.png')});
let s=await p.evaluate(K=>localStorage.getItem(K),K);
for(const h of [2,4,8,12,12,12]){
  p=await phase(s,h);
  console.log('---',h,'h 방치:',(await p.$eval('#mbody',e=>e.innerText)).replace(/\n+/g,' | ').slice(0,300));
  await p.click('[data-close]');if(await p.$('#fx.show'))await p.click('#fx');
  await online(p,60);console.log('  접속 1시간 뒤 최고 돌파',await p.evaluate(K=>JSON.parse(localStorage.getItem(K)||'{}').cleared,K));
  for(let i=0;i<10;i++){await p.click('[data-v="bag"]');const rows=await p.$$('.row');let idx=-1;
    for(let j=0;j<rows.length;j++){if(await rows[j].$('.up')){idx=j;break}} if(idx<0)break; await (await rows[idx].$('[data-eq]')).click();}
  await p.click('[data-v="bag"]');await p.click('[data-bulk="1"]');
  await p.click('[data-v="char"]');
  for(let i=0;i<300;i++){const b=await p.$('[data-enh]:not([disabled])');if(!b)break;await b.click();}
  await p.click('[data-v="shop"]');for(let i=0;i<4;i++){const b=await p.$('[data-pot="50"]:not([disabled])');if(b)await b.click();}
  await p.click('[data-v="char"]');
  const st=await p.evaluate(K=>{const o=JSON.parse(localStorage.getItem(K));return {lv:o.lv,cleared:o.cleared,floor:o.floor,gold:o.gold,stones:o.stones,inv:o.inv.length,eq:Object.values(o.eq).map(i=>i.r+':'+i.il+'+'+i.en)}},K);
  console.log(JSON.stringify(st));
  s=await p.evaluate(K=>localStorage.getItem(K),K);
}
await p.screenshot({path:require('path').join(require('os').tmpdir(),'char.png'),fullPage:true});
await p.click('[data-v="dungeon"]');await p.click('[data-fight]');await p.clock.runFor(3000);await p.screenshot({path:require('path').join(require('os').tmpdir(),'d2.png')});
await p.click('[data-v="bag"]');await p.screenshot({path:require('path').join(require('os').tmpdir(),'bag.png')});
await p.setViewportSize({width:390,height:800});await p.click('[data-v="dungeon"]');await p.clock.runFor(1000);await p.screenshot({path:require('path').join(require('os').tmpdir(),'mob.png')});
console.log('errors',errs);await b.close();})();
