// 보스 난이도 고르기 점검: 층마다 같은 기준 캐릭터(그 층 Lv 장비, 등급·강화 고정, 레벨 = 층+15)로 보스와 N번 싸워 승률·평균 시간을 출력.
// 특정 보스만 유독 어려운 곳(벽이 한 곳에 몰리는 곳)을 찾는 용도. 실행: node games/lampkeeper/tools/boss-check.js [등급=3] [강화=6] [횟수=20]
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(500);
const [R,E,N]=[+(process.argv[2]||3),+(process.argv[3]||6),+(process.argv[4]||20)];
const out=await p.evaluate(([R,E,N])=>{const T=window.__T,s=T.st,res=[];
 for(let f=10;f<=100;f+=10){let win=0,tt=0,hp=0;for(let n=0;n<N;n++){
  s.eq={};for(let i=0;i<60&&Object.keys(s.eq).length<7;i++){const it=T.makeItem(f-1,R,0);if(it.r>R)continue;if(!s.eq[it.s]){it.en=E;s.eq[it.s]=it}}
  Object.assign(s,{lv:f+15,floor:f,cleared:f-1,rb:0,fighting:true,pot:5,ach:[],tit:[],title:'',pets:{},pet:'',mas:{},rq:[],up:{}});T.dirty();s.hp=T.stats().hp;
  const cb=T.cb;cb.m=null;cb.dead=0;cb.wait=0;cb.sk=0;cb.bf={};cb.ps={};cb.ms={};T.spawn();let t=0;const k0=s.rec.bk,d0=s.rec.d;
  while(t<300000){T.update(100,{items:[],myth:[],ach:[],tt:[],un:[],auto:0,lv:0,k:0,g:0,x:0,s:0,c:0,d:0,pot:0,ab:0,rel:[]});t+=100;if(s.rec.bk>k0){win++;tt+=t;break}if(s.rec.d>d0){hp+=cb.m?1-cb.mhp/1:0;break}}}
  res.push(`${f}층 ${T.mon(f).n}: 승률 ${Math.round(win/N*100)}% · 평균 ${win?Math.round(tt/win/1000):'-'}초`)}return res},[R,E,N]);
console.log(out.join('\n'));await b.close()})();
