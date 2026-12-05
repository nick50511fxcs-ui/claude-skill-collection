// 환생 난이도 측정: 100층 돌파 캐릭터(신화 +15 장비)를 환생시킨 뒤 접속 전투만으로 몇 층까지 가는지. 4분마다 더 좋은 장비 장착·레어 이하 판매·강화
// 실행: HS=2,4,8,16 node games/lampkeeper/tools/rebirth-test.js "" <환생 전 횟수> <유산 단계들, 예: 0,1,3> <근력·생명·수호 정수 강화 단계>
const {chromium}=require('playwright');const K='lampkeeper-rpg-v1';
const URL='file://'+(process.argv[2]||require('path').resolve(__dirname,'../index.html'));
const RB=+(process.argv[3]||1);
const bot=p=>p.evaluate(()=>{const {st,cmpItem,enhC}=window.__T;const C=(k,v='')=>{const b=document.createElement('button');b.dataset[k]=v;document.body.appendChild(b);b.click();b.remove()};
 for(let n=0;n<20;n++){let best=null,bt=.01;for(const it of st.inv){const t=cmpItem(it).t;if(t>=bt){bt=t;best=it}}if(!best)break;C('eq',best.id)}
 for(const it of [...st.inv])if(it.r<=2)C('sell',it.id);
 const cap=st.gold*.6;let sp=0;for(let n=0;n<500;n++){const k=Object.keys(st.eq).map(k=>[k,enhC(st.eq[k])]).filter(x=>x[1]&&st.stones>=x[1].s&&st.gold>=x[1].g&&sp+x[1].g<=cap).sort((a,b)=>a[1].g-b[1].g)[0];if(!k)break;sp+=k[1].g;C('enh',k[0])}});
(async()=>{const b=await chromium.launch();
const HERS=process.argv[4]?process.argv[4].split(',').map(Number):[0,1,3];const UPL=+(process.argv[5]||10);for(const her of HERS){
 const c=await b.newContext();const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await c.addInitScript(([K,v])=>localStorage.getItem(K)||localStorage.setItem(K,v),[K,JSON.stringify(RB<0?{autoUp:true,uid:10,last:Date.now(),log:[],fighting:false}:{lv:130,cleared:100,floor:100,rb:RB,rec:{top:100},up:{her,str:UPL,vit:UPL,grd:UPL},autoUp:true,uid:10,last:Date.now(),log:[],fighting:false})]);
 await p.clock.install();await p.goto(URL);await p.clock.runFor(800);
 await p.evaluate(()=>{const T=window.__T,s=T.st;for(const sl of ['weapon','helm','armor','glove','boot','ring','neck','acc']){const it=T.makeItem(100,5,0);if(!s.eq[it.s]){it.en=15;s.eq[it.s]=it}}for(let i=0;i<40;i++){const it=T.makeItem(100,5,0);if(!s.eq[it.s]){it.en=15;s.eq[it.s]=it}}});
 if(RB>=0){await p.click('[data-v="rebirth"]');await p.click('[data-rebirth]');await p.click('[data-rebirth]');}else await p.evaluate(()=>{const s=window.__T.st;s.eq={}});
 await p.click('[data-v="dungeon"]');await p.evaluate(()=>window.__T.st.autoUp=true);await p.click('[data-fight]');
 const out=[];let t=0;for(const h of (process.env.HS||'.5,1,2,4,8').split(',').map(Number)){while(t<h*60){await p.clock.fastForward(240000);t+=4;await bot(p)}await p.clock.runFor(300);out.push(h+'h:'+await p.evaluate(()=>window.__T.st.cleared+'층/Lv'+window.__T.st.lv))}
 const SS=await p.evaluate(()=>{const S=window.__T.stats(),s=window.__T.st;return {atk:Math.round(S.atk),hp:S.hp,def:Math.round(S.def),atkp:Math.round(S.atkp),hpp:Math.round(S.hpp),defp:Math.round(S.defp),crit:S.crit,cdmg:S.cdmg,skd:S.skd,ach:s.ach.length,tit:s.title,eq:Object.values(s.eq).map(i=>i.r+':'+i.il+'+'+i.en).join(' ')}});console.log(JSON.stringify(SS));console.log('rb'+(RB+1),'유산',her,'장착',await p.evaluate(()=>Object.keys(window.__T.st.eq).length),out.join(' '),errs.slice(0,2));await c.close()}
await b.close()})();
