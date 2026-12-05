// 환생 회차 벽 측정: 1회차를 마친(또는 여러 번 환생한) 캐릭터의 영구 보너스(업적·칭호·펫·숙련·유물·정수 강화)를 심고 환생시킨 뒤,
// 접속 전투(자동 도전)만으로 시간마다 몇 층인지, 가장 오래 막힌 층과 시간을 출력함. 봇은 4분마다 장착·판매·강화·칭호 장착.
// 유산: HER=1~3 이면 신화 100Lv +15 장비를 끼우고 유산 단계를 줌(1 무기 · 2 +투구·갑옷 · 3 전부)
// SMART=1 이면 봇이 상점 강화석 구매(은화 30%까지)·합성도 씀, SMART=2 는 합성만
// 실행: HS=1,2,4,8,16 [HER=1] node games/lampkeeper/tools/rebirth-wall.js <프로필: fresh|v1|v3|v6>
//  fresh = 영구 보너스 없는 1회차(비교 기준) · v1 = 1회차 끝(환생 1회째) · v3 = 환생 3회째 · v6 = 환생 6회째
const {chromium}=require('playwright');const K='lampkeeper-rpg-v1';
const URL='file://'+require('path').resolve(process.env.IDX||require('path').resolve(__dirname,'../index.html'));
const PROF={
 v1:{rb:0,up:{str:3,vit:3,grd:3,skl:2},pets:22,plv:3,mas:{sword:75000,dagger:20000},masO:2000,rel:12,rlv:2,k:80000},
 v3:{rb:2,up:{str:8,vit:8,grd:7,skl:5,gre:3,luk:3,wis:3},pets:28,plv:6,mas:{sword:75000,dagger:75000,axe:40000},masO:8000,rel:16,rlv:3,k:250000},
 v6:{rb:5,up:{str:14,vit:14,grd:12,skl:9,gre:6,luk:6,wis:6,her:0},pets:31,plv:9,mas:{sword:75000,dagger:75000,axe:75000,spear:75000},masO:20000,rel:20,rlv:5,k:700000},
};
const bot=p=>p.evaluate(smart=>{const {st,cmpItem,enhC,TTL}=window.__T;const C=(k,v='')=>{const b=document.createElement('button');b.dataset[k]=v;document.body.appendChild(b);b.click();b.remove()};
 for(let n=0;n<20;n++){let best=null,bt=.01;for(const it of st.inv){const t=cmpItem(it).t;if(t>=bt){bt=t;best=it}}if(!best)break;C('eq',best.id)}
 if(smart){// SMART: 같은 등급 3개면 합성(판매 전에)
  for(let r=0;r<=3;r++){const S=document.createElement('select');S.dataset.synsel='';const o=document.createElement('option');o.value=r;S.appendChild(o);document.body.appendChild(S);S.value=r;S.dispatchEvent(new Event('change',{bubbles:true}));S.remove();for(let n=0;n<20;n++){const c=st.inv.length;C('syn');if(st.inv.length>=c)break}}
  for(let n=0;n<20;n++){let best=null,bt=.01;for(const it of st.inv){const t=cmpItem(it).t;if(t>=bt){bt=t;best=it}}if(!best)break;C('eq',best.id)}}
 for(const it of [...st.inv])if(it.r<=2)C('sell',it.id);
 if(smart===1){// SMART=1: 은화 30%로 상점 강화석 구매
  const g0=st.gold;for(const n of [1000,100,10]){const B=document.createElement('button');B.dataset.stnbuy=n;document.body.appendChild(B);for(let k=0;k<200&&g0-st.gold<g0*.3;k++){const g=st.gold;B.click();if(st.gold>=g||g0-st.gold>g0*.3)break}B.remove()}}
 const cap=st.gold*.6;let sp=0;for(let n=0;n<500;n++){const k=Object.keys(st.eq).map(k=>[k,enhC(st.eq[k])]).filter(x=>x[1]&&st.stones>=x[1].s&&st.gold>=x[1].g&&sp+x[1].g<=cap).sort((a,b)=>a[1].g-b[1].g)[0];if(!k)break;sp+=k[1].g;C('enh',k[0])}
 const bt=TTL.filter(t=>st.tit.includes(t.id)).sort((a,b)=>b.g-a.g)[0];if(bt&&st.title!==bt.id)st.title=bt.id},+process.env.SMART||0);
(async()=>{const name=process.argv[2]||'v1',P=PROF[name]&&{...PROF[name],her:+(process.env.HER||0)};const b=await chromium.launch();
 const c=await b.newContext();const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await c.addInitScript(([K,v])=>localStorage.getItem(K)||localStorage.setItem(K,v),[K,JSON.stringify({autoUp:true,uid:10,last:Date.now(),log:[],fighting:false})]);
 await p.clock.install();await p.goto(URL);await p.clock.runFor(800);
 let pre='';
 if(P){pre=await p.evaluate(P=>{const T=window.__T,s=T.st;
   Object.assign(s,{lv:130,cleared:100,floor:100,rb:P.rb});s.up={...P.up};
   const r=s.rec;Object.assign(r,{k:P.k,bk:10+P.rb*10,ek:P.k/10,cr:P.k*4,sk:P.k,d:P.k/150,i1:P.k/3,i2:P.k/8,i3:P.k/30,i4:P.k/150,i5:P.k/2000,i6:P.k/20000,en:P.k/100,e10:20,gold:P.k*3e4,pot:P.k/30,sold:P.k/2,dis:P.k/20,lv:130,top:100,rb:P.rb,pull:P.k/400,coin:P.k/200,rel:P.rel+5,rr:P.k/200});
   for(const w of T.WT)s.mas[w[0]]=P.mas[w[0]]||P.masO;
   T.PETS.slice(0,P.pets).forEach(x=>s.pets[x.id]=P.plv);s.pet=T.PETS[P.pets-1].id;
   T.RLS.slice(0,P.rel).forEach(x=>s.rel[x.id]=P.rlv);s.rq=T.RLS.slice(0,5).map(x=>x.id);
   if(P.her){s.up.her=P.her;for(let i=0;i<60;i++){const it=T.makeItem(100,5,0);if(!s.eq[it.s]){it.en=15;s.eq[it.s]=it}}}
   T.chk({ach:[],tt:[],unl:[]});const bt=T.TTL.filter(t=>s.tit.includes(t.id)).sort((a,b)=>b.g-a.g)[0];if(bt)s.title=bt.id;
   return `업적 ${s.ach.length} · 칭호 ${s.tit.length}`},P);
  await p.evaluate(()=>{const s=window.__T.st;s.fighting=false});
  await p.click('[data-v="rebirth"]');await p.click('[data-rebirth]');await p.click('[data-rebirth]');}
 const naked=await p.evaluate(()=>{const S=window.__T.stats();return `알몸 Lv1 공격 ${Math.round(S.atk)} HP ${S.hp} 방어 ${Math.round(S.def)} · 환생 ${window.__T.st.rb} · 기억 ${window.__T.st.rbF}`});
 await p.click('[data-v="dungeon"]');await p.evaluate(()=>window.__T.st.autoUp=true);await p.click('[data-fight]');
 const out=[];let t=0,last=0,lastT=0,stuck=[0,0];
 for(const h of (process.env.HS||'1,2,4,8,16').split(',').map(Number)){while(t<h*60){await p.clock.fastForward(240000);t+=4;await bot(p);
   const cl=await p.evaluate(()=>window.__T.st.cleared);if(cl>last){last=cl;lastT=t}else if(t-lastT>stuck[1])stuck=[cl+1,t-lastT];if(cl>=100)break}
  out.push(h+'h:'+await p.evaluate(()=>window.__T.st.cleared+'층/Lv'+window.__T.st.lv));if(last>=100)break}
 console.log(name,'유산',P&&P.her,pre,'|',naked);console.log(out.join(' '),`| 가장 오래 막힘: ${stuck[0]}층 ${Math.round(stuck[1]/60*10)/10}시간`,errs.slice(0,2));
 await b.close()})();
