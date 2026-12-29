// 긴 알림이 왼쪽 부위 줄과 오른쪽 연속 처치 숫자를 덮지 않는지 본다. node banw2.js
const {chromium}=require('playwright'),fs=require('fs');
let H=fs.readFileSync(__dirname+'/index.html','utf8').replace('window.__t={',()=>'window.__ev=s=>eval(s);window.__t={');
(async()=>{const b=await chromium.launch();let bad=0;for(const[w,h]of[[1280,800],[1600,900],[1024,640]]){const p=await b.newPage({viewport:{width:w,height:h}});await p.route('**fonts.g*/**',r=>r.abort());await p.route('**/index.html',r=>r.fulfill({body:H,contentType:'text/html'}));await p.goto('file://'+__dirname+'/index.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{window.requestAnimationFrame=()=>0;__t.skipDen();__t.tips(true);const G=__t.G;Object.assign(G.p,{kind:'lich',lv:9});G.eaten=40;G.enter(14,'l');__t.sync();__t.go();const o=[];const L=['포식 가능','새끼 드레이크가 풀려났습니다','먼저 진화한 자가 풀려났습니다','새 땅을 우리 것으로 바꾸었습니다'];
 for(const cb of [0,12,40])for(const a of L)for(const ic of [0,1]){G.combo=cb;G.comboT=9;__t.cend(cb);const q=__t.banT(a,'45초 동안 함께 싸웁니다',ic,cb);const UW=__t.ui().UW;o.push([cb,a,ic,UW,q.map(Math.round),G.bonus()])}return o});
for(const[cb,a,ic,UW,q,bn]of r){const R=cb?UW-(bn?140:72):UW,ok=q[0]>=108&&q[1]<=R+4;if(!ok)bad++;console.log(ok?'통과':'실패!!',w,cb,ic,a,q.join(),'오른쪽 한도',R)}
if(w===1280){await p.evaluate(()=>{const G=__t.G;G.combo=40;G.comboT=9;__t.cend(40);__t.banT('새끼 드레이크가 풀려났습니다','45초 동안 함께 싸웁니다',1,1);__t.draw(1)});await p.screenshot({path:__dirname+'/../banw2.png'})}await p.close()}
await b.close();process.exitCode=bad?1:0})();
