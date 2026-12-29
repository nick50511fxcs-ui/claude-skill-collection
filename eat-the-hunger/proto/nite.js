// ---- 악몽: 굶주림을 이긴 뒤 시간의 돌로 여는 두 번째 이야기. 사냥터마다 꿈의 법칙이 다르다 ----
const LAWS={echo:['부활','처치한 적이 3초 뒤 한 번 부활합니다. 푸른 원을 밟으면 막을 수 있습니다','처치한 적이 한 번 부활합니다'],starve:['허기','체력이 계속 감소합니다. 적을 처치하면 회복합니다','체력 감소, 처치 시 회복'],glass:['유리몸','나와 적의 공격력이 약 2배로 증가합니다','나와 적의 공격력 증가'],heir:['계승','적이 쓰러지면 가까운 적이 힘을 이어받습니다. 강해진 적일수록 재료를 많이 줍니다','가까운 적이 힘을 이어받음'],dark:['어둠','시야가 좁아집니다. 어둠 속의 눈빛을 확인하세요','시야 감소'],bowl:['충돌','밀려난 적끼리 부딪히면 큰 피해를 입습니다','적끼리 충돌하면 큰 피해'],burst:['폭발','적을 처치한 자리가 폭발합니다. 적과 나 모두 피해를 입습니다','처치한 자리가 폭발'],quake:['낙하','일정 간격으로 붉은 원에 공격이 떨어집니다. 적도 함께 맞습니다','붉은 원에 공격이 떨어짐'],hunt:['그림자','죽지 않는 그림자가 쫓아옵니다. 적을 처치하면 잠시 멈춥니다','그림자가 추격'],haste:['가속','나와 적의 속도가 크게 증가합니다','모두 속도 증가']};
const BOONS={mat:['재료 2배','n:mat'],exp:['경험치 2배','grow'],prey:['포식 가능한 적 3배','eat'],orb:['마핵 드롭','orb'],evt:['이벤트 빈도 2배','evn']};
const AFXS={quick:['날쌘','이동 속도가 매우 빠릅니다'],split:['분열하는','처치하면 둘로 분열합니다'],bomb:['폭발하는','처치한 자리가 크게 폭발합니다'],ward:['보호막을 두른','주기적으로 피해를 거의 받지 않습니다'],mend:['치유하는','주변의 적을 치유합니다'],pull:['끌어당기는','나를 끌어당깁니다']};
const NTP=['rain','cols','rows','ring','chase'],NTB={rain:'하늘에서 낙하',cols:'번갈아 폭발하는 바닥',rows:'안전한 줄 찾기',ring:'안쪽과 바깥쪽',chase:'추적하는 원'};
const NITEX=(G,o)=>{const{P,R,rng,clamp,ev,spawn,hurtE,hurtP,set,live,dn,down,drop,MAPS,MOBS,KINDS,CFG,MY,room,line0}=o,X=G.X,Z=G.Z;
 const N={on:0,seed:1,L:1,c:0,past:{},vr:{},nm:[],ec:[],sh:null,qk:3,meT:0,kn:0,fa:0,pt:0,ps:0};
 const h=(a,b)=>{let n=(N.seed*7919+a*104729+b*1299709)>>>0;n^=n>>>13;n=Math.imul(n,0x5bd1e995)>>>0;n^=n>>>15;return(n>>>0)/4294967296},hp=(L,a,b)=>L[Math.floor(h(a,b)*L.length)%L.length];
 const fld=i=>MAPS[i].cap>0&&!MAPS[i].press1&&i!==3&&MAPS[i].id!=='home',BAD={dark:['hunt'],hunt:['dark','haste'],glass:['burst','quake'],burst:['glass','quake'],quake:['glass','burst'],haste:['hunt'],starve:[]},EASY=['echo','heir','bowl','haste','dark'],mem={};
 // 사냥터마다 법칙. 6차부터는 둘, 겹이 깊어질수록 하나 더. 같은 차수의 두 곳은 서로 다르다
 // 사냥터가 하나뿐인 차수(2차, 10차)는 같은 땅을 두 꿈으로 나눈다. 100대는 앞면, 200대는 뒷면, 그냥 번호는 지금 고른 면
 const one=i=>fld(i)&&MAPS.filter((m,j)=>fld(j)&&(m.tier||1)===(MAPS[i].tier||1)).length===1,side=i=>i>=200?[i-200,1]:i>=100?[i-100,0]:[i,one(i)&&N.vr[i]?1:0];
 N.ways=T=>MAPS.map((m,i)=>i).filter(i=>(MAPS[i].tier||1)===T&&fld(i)).flatMap(i=>one(i)?[i+100,i+200]:[i]);
 N.go=c=>{const[i,v]=side(c),was=side(i)[1];if(c>=100)N.vr[i]=v;if(G.mi!==i||was!==v)G.enter(i);return i};
 N.laws=c=>{const[i,v]=side(c);if(!N.on||!fld(i))return[];const key=N.seed+'|'+N.L+'|'+i+'|'+v;if(mem[key])return mem[key];const T=MAPS[i].tier||1,n=Math.min(3,(T>5?2:1)+(N.L>1?1:0)),O=[],tw=MAPS.findIndex((m,j)=>j<i&&fld(j)&&(m.tier||1)===T),no=v?N.laws(i+100):tw>=0?N.laws(tw):[];let pool=(T<2?EASY:Object.keys(LAWS)).filter(k=>!no.includes(k));for(let q=0;q<40&&O.length<n&&pool.length;q++){const k=hp(pool,i+3+v*500,q+11);if(!O.includes(k)&&!O.some(z=>BAD[z]?.includes(k)||BAD[k]?.includes(z)))O.push(k)}return mem[key]=O};
 N.boon=c=>{const[i,v]=side(c);if(!N.on||!fld(i))return null;const T=MAPS[i].tier||1,K=Object.keys(BOONS),same=MAPS.map((m,j)=>j).filter(j=>fld(j)&&(MAPS[j].tier||1)===T),q=same.indexOf(i)+v;return K[(Math.floor(h(T,77)*K.length)+q*2)%K.length]};
 N.law=k=>N.on&&!room()&&N.laws(G.mi).includes(k);const boon=k=>N.on&&N.boon(G.mi)===k;
 // 다른 땅의 몬스터가 섞여 들어온다. 세기와 재료는 이 땅을 따른다
 const pool0=()=>pool0.L||(pool0.L=[...new Set(MAPS.filter(m=>m.cap&&m.mob).flatMap(m=>m.mob.map(q=>q[0])))].filter(k=>MOBS[k]&&!MOBS[k].nop&&!MOBS[k].man&&k!=='keep9')),ros={};
 N.roster=c=>{const[i,v]=side(c),key=N.seed+'|'+i+'|'+v;if(ros[key])return ros[key];const L=MAPS[i].mob,T=MAPS[i].tier||1,P0=pool0().filter(k=>!L.some(q=>q[0]===k)),U=new Set;return ros[key]=L.map((q,j)=>{if(j%2===0&&L.length>1)return[q[0],q[1],q[0]];for(let z=0;z<9;z++){const k=hp(P0,i*5+j+v*400,z+31);if(!U.has(k)){U.add(k);return[k,q[1],q[0]]}}return[q[0],q[1],q[0]]})};
 N.pick=()=>{let r=rng();const L=N.roster(G.mi),K0=G.map.mob;for(let i=0;i<L.length;i++){if(r<L[i][1])return[L[i][0],L[i][1],K0[i][2]];r-=L[i][1]}return[L[0][0],L[0][1],K0[0][2]]};
 N.mat=k=>{if(!N.on||!G.map.mob?.length)return MOBS[k].mat;const q=N.roster(G.mi).find(q=>q[0]===k);return MOBS[q?q[2]:k].mat};
 N.born=(e,q)=>{if(!N.on||!G.map.mob?.length||e.boss)return;const r=N.roster(G.mi).find(z=>z[0]===e.kind);if(r&&r[2]!==r[0]){const a=MOBS[r[2]],b=e.c;e.c={...b,hp:a.hp,dmg:a.dmg,exp:a.exp,mat:a.mat,po:a.po};const z=a.hp/b.hp;e.hp*=z;e.max*=z;e.po=e.pm=e.po*a.po/(b.po||a.po)}
  if(!e.elite&&!e.fierce&&!q.size&&!q.herd&&!q.pal&&!X.raw()&&rng()<.085+.015*N.L){e.nt=hp(Object.keys(AFXS),e.id,G.kills+5);e.hp=e.max*=1.9;e.po=e.pm=e.po*1.6;e.nT=R(2,4)}};
 const near=(x,y,r,f)=>{let b=null,m=r;for(const e of G.es)if(live(e)&&!e.boss&&!e.cub&&e.side===undefined&&(!f||f(e))){const d=Math.hypot(e.x-x,(e.y-y)*1.5);if(d<m){m=d;b=e}}return b};
 const mark=q=>{if(N.nm.length<44)N.nm.push({t:0,d:.17,...q})};N.mark=mark;
 N.die=e=>{if(!N.on||e.c.head)return;const c=e.child&&!e.ech;if(N.law('starve')&&!c&&P.hp>0)P.hp=Math.min(P.max,P.hp+P.max*.035);if(N.sh&&!c){N.sh.w=Math.max(N.sh.w,.9);const f=Math.sign(N.sh.x-P.x)||1;N.sh.x+=f*16}
  if(e.me){N.meN=(N.meN||0)+1;X.did('ntm');ev('ntMeDie',{x:e.x,y:e.y,k:e.form});for(let i=0;i<3;i++)drop(e,'shard');return}if(e.boss)return;
  if(e.nt){X.did('nt');ev('ntDie',{x:e.x,y:e.y,k:e.nt});for(let i=0;i<2;i++)drop(e,e.c.mat);if(e.nt==='split')for(const s of[-1,1]){const o=spawn(e.kind,e.x+s*14,clamp(e.y+s*5,CFG.Y0,CFG.Y1),{size:.72,aggro:true});o.hp=o.max=e.max*.28}if(e.nt==='bomb')mark({k:'c',x:e.x,y:e.y,r:38,T:.95,both:1,d:.22})}
  if(c)return;if(N.law('echo')&&!e.ech&&!e.elite&&!e.herd)N.ec.push({kind:e.kind,x:e.x,y:e.y,t:0,hp:e.max*.5});
  if(N.law('heir')){const o=near(e.x,e.y,120,o=>(o.hr||0)<4);if(o){o.hr=(o.hr||0)+1+(e.hr||0)*.5;o.hr=Math.min(4,Math.floor(o.hr));o.max*=1.22;o.hp=Math.min(o.max,o.hp+o.max*.3);o.aggro=true;ev('ntHeir',{x:e.x,y:e.y,x1:o.x,y1:o.y,n:o.hr})}for(let i=0;i<(e.hr||0);i++)drop(e,e.c.mat)}
  if(N.law('burst')&&!e.ech)mark({k:'c',x:e.x,y:e.y,r:32,T:.6,both:1,d:.1,em:1.5});
  if(boon('mat')&&rng()<.55)drop(e,e.c.mat);if(boon('orb')&&rng()<.007)drop(e,'orb')};
 // 바닥에 알린 뒤 터지는 자리
 const inM=(q,x,y)=>q.k==='c'?Math.hypot(x-q.x,(y-q.y)*1.5)<q.r:q.k==='x'?x>q.x0&&x<q.x1:q.k==='y'?y>q.y0&&y<q.y1:(d=>d>q.r0&&d<q.r1)(Math.hypot(x-q.x,(y-q.y)*1.7));
 const PAT={rain(o,n){for(let i=0;i<9+n*4;i++)mark({k:'c',x:clamp(P.x+R(-150,150),20,G.map.w-20),y:R(CFG.Y0+4,CFG.Y1-4),r:19,T:1.05+i*.17,t0:i*.17})},
  cols(o,n){const w=46,s=h(o.id,3)<.5?0:1;for(let z=0;z<2+n;z++)for(let i=Math.floor(-G.map.w/w);i<G.map.w/w+1;i++)if(((i+z+s)%2+2)%2===0&&i*w<G.map.w&&(i+1)*w>0)mark({k:'x',x0:Math.max(0,i*w),x1:Math.min(G.map.w,(i+1)*w),T:1.15+z*1.25,t0:z*1.25,d:.16})},
  rows(o,n){const y0=CFG.Y0-3,dh=(CFG.Y1-CFG.Y0+6)/3;let sf=Math.floor(rng()*3);for(let z=0;z<3+n;z++){for(let i=0;i<3;i++)if(i!==sf)mark({k:'y',y0:y0+i*dh,y1:y0+(i+1)*dh,T:1.25+z*1.2,t0:z*1.2,d:.16});sf=(sf+1+Math.floor(rng()*2))%3}},
  ring(o,n){const x=clamp(o.x,90,G.map.w-90),y=MY;for(let z=0;z<2+n;z++)mark(z%2?{k:'o',x,y,r0:78,r1:9e3,T:1.3+z*1.35,t0:z*1.35}:{k:'o',x,y,r0:0,r1:88,T:1.3+z*1.35,t0:z*1.35})},
  chase(o,n){for(let i=0;i<6+n*2;i++)N.cq.push({t:.1+i*.42})}};N.cq=[];
 N.pat=(o,k,n)=>{PAT[k](o,n);ev('ntPat',{k,x:o.x,y:o.y,n})};N.pats=mi=>{const a=Math.floor(h(mi,5)*5),b=(a+1+Math.floor(h(mi,6)*4))%5;return[NTP[a],NTP[b]]};
 // 지난 생의 나: 첫 이야기에서 실제로 거친 모습으로 찾아온다
 N.form=T=>{for(let q=T;q>0;q--)if(N.past[q]&&KINDS[N.past[q]])return N.past[q];return'gob'};
 N.come=()=>{const T=G.map.tier||1,k=N.form(T),L=MAPS[G.mi].mob,b=MOBS[L[0][0]],id='self'+T,s=P.x>G.map.w/2?-1:1;let hpA=0,dA=0;for(const q of L){hpA+=MOBS[q[0]].hp*q[1];dA+=MOBS[q[0]].dmg*q[1]}
  MOBS[id]={...b,name:'과거의 '+KINDS[k].name,base:'wolf',hp:hpA*.82,dmg:dA*.95,exp:b.exp*2.2,art:undefined,shoot:undefined,stomp:undefined,trait:undefined,nop:true,nmk:k,art:[KINDS[k].art||'pupM',KINDS[k].id||k]};const e=spawn(id,clamp(P.x+s*120,40,G.map.w-40),MY,{boss:true,size:1.6,aggro:true});e.me=true;e.form=k;e.nm='과거의 나';e.g='me';e.elite=false;e.cool=1.6;e.gT=4.5;e.brk=0;ev('named',{e,n:'과거의 '+KINDS[k].name,g:'me'});N.meT=150;return e};
 const meStep=(e,dt)=>{if((e.gT-=dt)>0||dn(e)||!/^(move|rest)$/.test(e.st))return;const lo=e.hp<e.max*.5;e.gT=lo?4.4:6.2;const q=(e.q=(e.q||0)+1)%3;if(q===1){const x0=e.x,y0=e.y;e.x=clamp(P.x-P.face*46,30,G.map.w-30);e.y=P.y;e.face=P.x>e.x?1:-1;set(e,'tell');e.t=-.25;ev('ntBlink',{x0,y0,x:e.x,y:e.y})}else if(q===2){for(let i=0;i<(lo?5:3);i++)mark({k:'c',x:clamp(P.x+(i-(lo?2:1))*40,16,G.map.w-16),y:P.y,r:22,T:.95+Math.abs(i-(lo?2:1))*.16,d:.15})}else mark({k:'o',x:e.x,y:e.y,r0:0,r1:lo?74:60,T:1.05,d:.17})};
 N.sp=e=>(N.law('haste')&&!e.boss?1.3:1)*(e.nt==='quick'?1.38:1);N.pp=()=>N.law('haste')?1.2:1;
 N.step=dt=>{if(!N.on||G.tu||G.phase!=='play')return;const rm=room(),W=G.map.w;
  if(N.law('starve')&&P.hp>P.max*.12&&P.st!=='eat')P.hp=Math.max(P.max*.12,P.hp-P.max*.011*dt);
  if(boon('evt')&&!G.evt&&!rm)G.evtT-=dt;
  for(const q of N.ec){q.t+=dt;if(q.t>.5&&Math.hypot(P.x-q.x,(P.y-q.y)*1.4)<17){q.gone=true;ev('ntSeal',{x:q.x,y:q.y})}else if(q.t>3){q.gone=true;const e=spawn(q.kind,q.x,q.y,{size:1,aggro:true});e.ech=true;e.hp=e.max=q.hp;ev('ntEcho',{x:q.x,y:q.y})}}N.ec=N.ec.filter(q=>!q.gone);
  if(N.law('bowl'))for(const a of G.es)if(live(a)&&Math.abs(a.kx)>70&&!a.boss&&!(a.bwT>G.t))for(const b of G.es)if(b!==a&&live(b)&&Math.abs(b.x-a.x)<17&&Math.abs(b.y-a.y)<12&&Math.sign(b.x-a.x)===Math.sign(a.kx)){a.bwT=G.t+.4;b.kx+=a.kx*.8;hurtE(b,G.atk()*1.15,7,Math.sign(a.kx),'bowl');hurtE(a,G.atk()*.5,2,0,'bowl');ev('ntBowl',{x:(a.x+b.x)/2,y:b.y});break}
  if(N.law('quake')&&(N.qk-=dt)<=0){N.qk=6.5;for(let i=0;i<5;i++)mark({k:'c',x:clamp(P.x+(i?R(-120,120):0),16,W-16),y:i?R(CFG.Y0+4,CFG.Y1-4):P.y,r:23,T:1.2+i*.12,both:1,d:.13,em:2.4});ev('ntQuake')}
  if(N.law('hunt')){if(!N.sh)N.sh={x:P.x>W/2?30:W-30,y:MY,w:2.5,t:0,f:1};const s=N.sh;s.t+=dt;if(s.w>0)s.w-=dt;else{const dx=P.x-s.x,dy=P.y-s.y,l=Math.hypot(dx,dy)||1,v=33+Math.min(16,(G.map.tier||1)*1.6);s.f=dx>0?1:-1;s.x+=dx/l*v*dt;s.y+=dy/l*v*.8*dt;if(l<13&&P.st!=='roll'&&P.inv<=0&&P.st!=='eat'){s.w=3.2;s.x-=s.f*46;hurtP(P.max*.15,s.f,null);ev('ntTouch',{x:P.x,y:P.y})}}}else N.sh=null;
  for(const q of N.cq)if((q.t-=dt)<=0){q.gone=true;mark({k:'c',x:P.x,y:P.y,r:24,T:.85,d:.16})}N.cq=N.cq.filter(q=>!q.gone);
  for(const q of N.nm){q.t+=dt;if(q.t>=q.T&&!q.did){q.did=true;ev('ntHit',{q});if(P.hp>0&&inM(q,P.x,P.y))hurtP(P.max*q.d*(1+.1*(N.L-1)),q.k==='c'?Math.sign(P.x-q.x)||1:0,null);if(q.both)for(const e of[...G.es])if(live(e)&&!e.z&&!e.boss&&inM(q,e.x,e.y))hurtE(e,G.atk()*(q.em||2.2),9,Math.sign(e.x-q.x)||1,'nite')}}N.nm=N.nm.filter(q=>q.t<q.T+.28);
  for(const e of G.es){if(!live(e))continue;if(e.me){meStep(e,dt);continue}if(!e.nt||e.boss)continue;if((e.nT-=dt)<=0){if(e.nt==='ward'){e.wd=2.2;e.nT=6}else if(e.nt==='mend'){e.nT=3.2;let n=0;for(const o of G.es)if(o!==e&&live(o)&&!o.boss&&o.hp<o.max&&Math.hypot(o.x-e.x,o.y-e.y)<80&&n<5){n++;o.hp=Math.min(o.max,o.hp+o.max*.16);ev('ntMend',{x:o.x,y:o.y})}}else if(e.nt==='pull'&&Math.abs(P.x-e.x)<150&&Math.abs(P.x-e.x)>34){e.nT=5.2;e.plT=.9;ev('ntPull',{x:e.x,y:e.y,x1:P.x,y1:P.y})}else e.nT=1.2}if(e.wd>0)e.wd-=dt;if(e.plT>0){e.plT-=dt;if(P.st!=='roll'&&P.hp>0){P.x+=Math.sign(e.x-P.x)*Math.min(Math.abs(e.x-P.x),62*dt);P.y+=(e.y-P.y)*.9*dt}}}
  // 보스: 체력이 3분의 2, 3분의 1 아래로 내려가면 꿈의 무늬가 바닥에 겹친다
  const o=rm&&G.lord();if(o&&live(o)&&!/^(intro|enter|sleep|born)/.test(o.st)){N.pt-=dt;const f=o.hp/o.max,T0=G.lordT||0,s=f<.34||T0>95?2:f<.67||T0>40?1:0;if(s>N.ps){N.ps=s;N.pt=0;ev('ntBoss',{n:s})}if(N.ps&&N.pt<=0&&!dn(o)&&!(P.climb>0)){const L=N.pats(G.mi);N.pat(o,L[(N.fa++)%2],N.ps-1);N.pt=N.ps>1?9.5:13}}else if(!rm)N.ps=0;
  if(!rm&&fld(G.mi)&&!G.evt&&P.star>3&&!G.es.some(e=>e.nm)&&(N.meT-=dt)<=0&&P.st!=='eat'&&!X.who)N.come()};
 // 들어갈 때
 N.enter=()=>{N.nm=[];N.ec=[];N.cq=[];N.sh=null;N.ps=0;N.pt=0;N.fa=0;N.qk=4;if(N.on&&N.meT<14)N.meT=14};
 // 규칙에 끼운다
 const w=(ob,k,f)=>{const o0=ob[k];ob[k]=(...a)=>f(o0,...a)};
 w(X,'hit',(o0,e,by,cr)=>{let m=o0(e,by,cr);if(!N.on)return m;m/=1.22+.13*(N.L-1);if(N.law('glass')&&by==='p')m*=2;if(e.wd>0)m*=.12;return m});w(X,'def',o0=>o0()*(N.on?(1.18+.12*(N.L-1))*(N.law('glass')?1.8:1):1));w(Z,'def',(o0,s)=>o0(s)*(N.on&&s?.hr?1+.2*s.hr:1));w(X,'exp',o0=>(o0()+.1*Math.min(3,N.c))*(boon('exp')?2:1));w(X,'mat',o0=>o0()+.1*Math.min(3,N.c));w(X,'prey',o0=>o0()*(boon('prey')?3:1));w(X,'die',(o0,e)=>{o0(e);N.die(e)});w(X,'map',(o0,i)=>{N.enter();o0(i)});
 w(X,'task',(o0,n)=>{if(!N.on)return o0(n);const q={3:['nt',n=>`악몽에 물든 적 ${n}마리`,4],4:['nt','',9],5:['ntm',()=>'과거의 나 처치',1]}[n];if(!q||G.tier()<2&&n<4)return null;const have=Math.min(q[2],X.tk[q[0]]||0);return{k:q[0],n:q[0]==='nt'?`악몽에 물든 적 ${q[2]}마리`:'과거의 나 처치',need:q[2],have,ok:have>=q[2]}});
 w(G,'canReb',o0=>!N.on&&o0());
 // 시작: 시간의 돌 하나를 쓰고, 원래 세계는 그대로 남겨 둔다
 N.can=()=>!!G.full&&!N.on&&(!G.alt||!!G.alt.full)&&G.canReb();
 N.begin=spec=>{if(!N.can())return false;const keep=G.save(),from=P.kind,via=[...line0(from),...G.via,from];if(!G.rebirth(spec))return false;delete keep.alt;keep.inv.stone=Math.max(0,keep.inv.stone-1);keep.mi=0;G.alt=keep;N.past={};N.vr={};for(const k of via)if(KINDS[k])N.past[KINDS[k].tier]=k;N.on=1;N.L=Math.min(3,N.c+1);N.seed=1+Math.floor(rng()*1e6);for(const k of['alpN','lordN','hydN','duoN','kniN','titN','draN','herN','eldN','hunN','key10','full'])G[k]=0;for(const k of['alpBest','lordBest','hydBest','duoBest','kniBest','titBest','draBest','herBest','eldBest','hunBest'])G[k]=0;Object.assign(P,{tusk:false,bsN:0,heart:false,oath:false,titan:false,dh:false,hfoot:false,rew9:false,head2:false});N.meT=40;N.meN=0;G.enter(0);P.inv=4;return true};
 N.win=()=>{N.c++;if(G.alt)G.alt.nt={...(G.alt.nt||{}),on:0,c:N.c}};
 N.save=()=>({on:N.on,seed:N.seed,L:N.L,c:N.c,past:{...N.past},vr:{...N.vr}});
 N.load=s=>{N.on=s?.on?1:0;N.seed=Math.max(1,Math.floor(+s?.seed||1));N.L=clamp(Math.floor(+s?.L||1),1,3);N.c=Math.max(0,Math.floor(+s?.c||0));N.vr={};for(const k in s?.vr||{})if(s.vr[k]===1&&MAPS[k])N.vr[k]=1;N.past={};for(const k in s?.past||{})if(KINDS[s.past[k]])N.past[k]=s.past[k];N.meT=40;N.enter()};
 return N};
if(typeof module!=='undefined')module.exports={LAWS,BOONS,AFXS,NTP,NTB,NITEX};
