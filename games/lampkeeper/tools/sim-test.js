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
  // 봇: 게임 안의 버튼 처리기를 그대로 눌러 플레이(가짜 버튼을 만들어 클릭). 결과 요약을 돌려받아 출력함
  const act=await p.evaluate(()=>{const {st,stats,power,cmpW,cmpItem,gi,terList,isU,BF,bLv,bCost,tLv,tCost,BMX,PETS,rrCost,potCost,enhC,prC,pst,awC,PMAX,PSTAR}=window.__T;const C=(k,v='')=>{const b=document.createElement('button');b.dataset[k]=v;document.body.appendChild(b);b.click();b.remove()};
    const A={eq:0,rr:0,rrG:0,base:0,ter:0,bm:0,pull:0,tc:0};
    const score=()=>{const S=stats(),P=power(S,st.eq.weapon),B=power(S,st.eq.weapon,1),w=cmpW();return(P.o**.6*P.d**.4)**(1-w)*(B.o**.6*B.d**.4)**w};
    // 1) 비교에서 「더 좋음」이 가장 큰 장비부터 장착
    for(let n=0;n<20;n++){let best=null,bt=.01;for(const it of st.inv){const t=cmpItem(it).t;if(t>=bt){bt=t;best=it}}if(!best)break;C('eq',best.id);A.eq++}
    // 2) 레어 이하 일괄 판매, 가능한 만큼 강화
    C('bulk','1');
    // 2-1) 등급 올리기: 은화의 50%까지, 비용이 싼 장착 장비부터
    {const cap=st.gold*.5;let sp=0;for(let n=0;n<30;n++){const o=Object.values(st.eq).map(it=>[it,prC(it)]).filter(x=>x[1]).sort((a,b)=>a[1].g-b[1].g)[0];if(!o||sp+o[1].g>cap||st.gold<o[1].g||st.stones<o[1].s)break;sp+=o[1].g;C('pr',o[0].id);A.pr=(A.pr||0)+1}A.prG=Math.round(sp);document.getElementById('fx').className=''}
    // 2-2) 강화(+20까지): 남은 은화의 60%까지
    {const cap=st.gold*.6;let sp=0;for(let n=0;n<3000;n++){const k=Object.keys(st.eq).map(k=>[k,enhC(st.eq[k])]).filter(x=>x[1]&&st.stones>=x[1].s&&st.gold>=x[1].g&&sp+x[1].g<=cap).sort((a,b)=>a[1].g-b[1].g)[0];if(!k)break;sp+=k[1].g;C('enh',k[0])}A.enG=Math.round(sp)}
    // 3) 영지 수확, 거점·영지 키우기(은화의 40%까지, 싼 것부터)
    if(terList().length){C('tc');A.tc=1}
    if(isU('base')){const cap=st.gold*.4;let spent=0;for(let n=0;n<40;n++){const o=[...BF.map(b=>['bu',b[0],bLv(b[0])<BMX?bCost(b[0]):1/0]),...terList().map(f=>['tu',f,tLv(f)<BMX?tCost(f):1/0])].sort((a,b)=>a[2]-b[2])[0];
      if(!o||o[2]===1/0||spent+o[2]>cap||st.gold<o[2])break;spent+=o[2];C(o[0],o[1]);o[0]==='bu'?A.base++:A.ter++}}
    // 4) 암시장: 더 좋은 장비는 사서 장착, 강화석·물약·펫·유물 상자도 살 수 있으면 삼
    if(isU('bm')&&st.bm)st.bm.o.forEach((o,i)=>{if(o.sold||(o.c==='c'?st.coin:st.gold)<o.p)return;if(o.k==='eq'){if(cmpItem(o.it).t<.01||o.c==='g'&&o.p>st.gold*.5)return;C('bm',i);A.bm++;C('eq',o.it.id);A.eq++}
      else if(o.c==='c'||o.p<st.gold*.2){C('bm',i);A.bm++}});
    // 5) 주화로 펫 뽑기 → 가장 높은 등급 펫 동행
    while(st.coin>=10){C('pull','10');A.pull+=10}while(st.coin>=1&&!isU('bm')){C('pull','1');A.pull++}C('gclose');
    // 5-1) 조각: 노말·레어 조각은 위 등급으로 바꾸고, 미보유 펫 소환 → Lv 올리기 → 높은 등급부터 각성
    for(const g of [0,1])while(st.shard[g]>=4)C('pcv',String(g));
    for(let n=0;n<300;n++){const g=[6,5,4,3,2,1,0].find(g=>st.shard[g]>=10&&PETS.some(p=>p.g===g&&!st.pets[p.id]));if(g===undefined)break;C('pnew',String(g));C('gclose');A.pnew=(A.pnew||0)+1}
    for(let n=0;n<300;n++){const p=PETS.filter(p=>st.pets[p.id]&&st.pets[p.id]<PMAX&&st.shard[p.g]>=2).sort((a,b)=>b.g-a.g)[0];if(!p)break;C('plv',p.id)}
    for(let n=0;n<300;n++){const p=PETS.filter(p=>st.pets[p.id]>=PMAX&&pst(p.id)<PSTAR&&st.shard[p.g]>=awC(p.id)).sort((a,b)=>b.g-a.g)[0];if(!p)break;C('paw',p.id);A.aw=(A.aw||0)+1}
    const bp=PETS.filter(x=>st.pets[x.id]).sort((a,b)=>b.g-a.g||st.pets[b.id]-st.pets[a.id])[0];if(bp&&st.pet!==bp.id)C('pet',bp.id);
    // 6) 옵션 재설정: 남은 은화의 30%까지, 장착 장비마다 최대 12번. 종합 점수가 3% 넘게 오르면 그 결과로 멈춤
    const rb=st.gold*.3;let used=0;for(const k of ['weapon','gloves','ring','armor','helm','amulet','boots']){const it=st.eq[k];if(!it||!it.af.length)continue;const s0=score();
      for(let n=0;n<12;n++){const g=rrCost(it,false);if(used+g>rb||st.gold<g)break;used+=g;C('rr',it.id);A.rr++;if(score()>=s0*1.03)break}}A.rrG=Math.round(used);
    // 7) 물약 보충
    for(let n=0;n<4;n++)if(st.pot<150&&st.gold>=potCost()*50)C('pot','50');
    return A});
  console.log('  봇',JSON.stringify(act));
  await p.click('[data-v="char"]');
  const st=await p.evaluate(K=>{const o=JSON.parse(localStorage.getItem(K));return {lv:o.lv,cleared:o.cleared,floor:o.floor,gold:o.gold,stones:o.stones,coin:o.coin,pot:o.pot,base:o.base,ter:o.ter,rel:Object.keys(o.rel||{}).length,pets:Object.keys(o.pets||{}).length,star:Object.values(o.pstar||{}).reduce((a,b)=>a+b,0),shard:o.shard,rq:(o.rq||[]).length,pet:o.pet,inv:o.inv.length,eq:Object.values(o.eq).map(i=>i.r+':'+i.il+'+'+i.en)}},K);
  console.log(JSON.stringify(st));
  s=await p.evaluate(K=>localStorage.getItem(K),K);
}
await p.screenshot({path:require('path').join(require('os').tmpdir(),'char.png'),fullPage:true});
await p.click('[data-v="dungeon"]');await p.click('[data-fight]');await p.clock.runFor(3000);await p.screenshot({path:require('path').join(require('os').tmpdir(),'d2.png')});
await p.click('[data-v="bag"]');await p.screenshot({path:require('path').join(require('os').tmpdir(),'bag.png')});
await p.setViewportSize({width:390,height:800});await p.click('[data-v="dungeon"]');await p.clock.runFor(1000);await p.screenshot({path:require('path').join(require('os').tmpdir(),'mob.png')});
console.log('errors',errs);await b.close();})();
