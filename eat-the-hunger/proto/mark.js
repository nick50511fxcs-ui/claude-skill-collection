// --- 보스 공격 범위. 범위 전체가 먼저 붉게 깔리고, 안쪽이 차올라 테두리에 닿는 순간 맞는다. 바닥 장식 위, 캐릭터 아래에 그린다
let ZQ=[],ZL=[];
const ZP={r:['#14030a','#7a0a10','#ff3420','#ff6a48','#ffe6c0'],v:['#10041c','#4a0c6a','#c044f0','#dc8cff','#ffeaff'],b:['#04081c','#0c2a6a','#2e86f0','#7cc4ff','#ffffff'],g:['#06140a','#1c5a24','#58c84a','#b6f04a','#f4ffd8']};
// 원: 가운데에서 바깥으로 차오른다. 줄: f 쪽으로 차오른다(0이면 위아래로)
const zC=(X,Y,r,k,o={})=>ZQ.push({s:'c',X,Y,r,k:Math.max(0,Math.min(1,k)),...o}),zR=(X0,Y0,X1,Y1,k,f=1,o={})=>ZQ.push({s:'r',X0:Math.min(X0,X1),X1:Math.max(X0,X1),Y0,Y1,k:Math.max(0,Math.min(1,k)),f,...o});
// 앞쪽 줄: 몸에서 f 쪽으로 a부터 b까지
const zF=(e,a,b,h,k,o)=>zR(e.x+e.face*a,e.y-h,e.x+e.face*b,e.y+h,k,e.face,o);
function zDraw(){ZL=ZQ;ZQ=[];const lo=CFG.Y0-10,hi=CFG.Y1+10;
 for(const q of ZL){const C=ZP[q.c||'r'],k=q.k,hot=k>.8&&Math.floor(G.t*22)%2,safe=q.c==='g',A=q.a??1;
  if(q.s==='c'){const R=q.r,H=Math.floor(R/1.5),W=(y,r)=>{const v=r*r-y*y*2.25;return v>0?Math.sqrt(v):0};
   for(let y=-H;y<=H;y++){const w=W(y,R),i=W(y,R-7),n=W(y,R*k),Y=q.Y+y;x.globalAlpha=.34*A;fr(q.X-w,Y,w*2,1,C[1]);if(!safe){x.globalAlpha=.2*A;fr(q.X-w,Y,w-i,1,C[2]);fr(q.X+i,Y,w-i,1,C[2])}if(n){x.globalAlpha=(hot?.62:.4)*A;fr(q.X-n,Y,n*2,1,hot?C[3]:C[2])}}
   x.globalAlpha=A;const E=(r,t,c)=>{const h=Math.floor(r/1.5);for(let y=-h;y<=h;y++){const w=W(y,r),i=W(y,r-t);fr(q.X-w,q.Y+y,Math.max(1,w-i),1,c);fr(q.X+w-Math.max(1,w-i),q.Y+y,Math.max(1,w-i),1,c)}};
   E(R+1.5,1.5,C[0]);E(R,2.2,q.e||C[3]);if(k>.08&&k<.99&&!safe)E(R*k,1.5,C[4])}
  else{const X=q.X0,w=q.X1-q.X0,Y=q.Y0,h=q.Y1-q.Y0;x.globalAlpha=.34*A;fr(X,Y,w,h,C[1]);if(!safe){x.globalAlpha=.2*A;fr(X,Y,w,5,C[2]);fr(X,Y+h-5,w,5,C[2])}
   if(!safe){x.globalAlpha=(hot?.62:.4)*A;const c=hot?C[3]:C[2],n=w*k;if(q.f>0)fr(X,Y,n,h,c);else if(q.f<0)fr(X+w-n,Y,n,h,c);else fr(X,Y+h/2-h/2*k,w,h*k,c)}
   x.globalAlpha=A;fr(X-1.5,Y-1.5,w+3,1.5,C[0]);fr(X-1.5,Y+h,w+3,1.5,C[0]);fr(X,Y,w,2,q.e||C[3]);fr(X,Y+h-2,w,2,q.e||C[3]);fr(X,Y,2,h,q.e||C[3]);fr(X+w-2,Y,2,h,q.e||C[3]);
   if(q.f&&!safe){const L=q.f>0?X+w*k:X+w-w*k;if(k<.99)fr(L-1,Y,2,h,C[4]);// 밀려오는 쪽을 알려 주는 화살촉
    const m=Y+h/2,z=Math.min(8,h/2-4);if(z>2)for(let a=(G.t*70)%30;a<w-6;a+=30){const B=q.f>0?X+a:X+w-a;for(let j=0;j<z;j++){fr(B-q.f*j,m-j,2.5,1,C[4]);fr(B-q.f*j,m+j,2.5,1,C[4])}}}}}
 x.globalAlpha=1}
// 보스마다 어디를 언제 치는지. 숫자는 game.js의 판정과 같다(시험: zonefit.js)
function bossZones(){const c0=camC;
 for(const q of G.trik||[]){const k=q.t/q.T;if(q.k==='mk'){if(q.T-q.t<=1.1)zC(q.x,q.y,q.r+3,1-(q.T-q.t)/Math.min(q.T,1.1))}
  else if(q.k==='col'&&!q.on)zR(q.x-q.w-3,CFG.Y0-8,q.x+q.w+3,CFG.Y1+8,k,0);
  else if(q.k==='row'&&q.t<q.T)zR(q.v<0?c0-4:q.x,q.y-q.w,q.v<0?Math.min(q.x,c0+388):c0+388,q.y+q.w,k,Math.sign(q.v));else if(q.k==='row')zR(q.v<0?c0-4:q.x,q.y-q.w,q.v<0?q.x:c0+388,q.y+q.w,1,Math.sign(q.v),{a:.5})}
 for(const r of G.rocks||[])zC(r.x,r.y,26,r.t/r.T);
 const h=G.herd;if(h&&!h.go)for(let i=0;i<4;i++){const y=CFG.Y0+(6+i*12)*YS;if(i===h.safe)zR(0,y-6*YS,G.map.w,y+6*YS,1,0,{c:'g',a:.7});else zR(0,y-6.2*YS,G.map.w,y+6.2*YS,h.t/1.15,h.d)}
 for(const e of G.es)if(e.c.head&&G.live(e)){if(e.st==='biteTell'&&e.t>0)zC(e.lock.x,e.lock.y,31,e.t/.97);else if(e.st==='bite'&&!e.did)zC(e.lock.x,e.lock.y,31,(e.t+.82)/.97);else if(e.st==='sweepTell')zR(e.lock.x-24,94,330,CFG.Y1+4,e.t/1,0)}
 const e=G.lord();for(const q of G.falls||[])zC(q.x,q.y,27,q.t/q.T,q.keep?{e:'#ffe27a'}:{});
 if(!e||!G.live(e))return;const s=e.st,t=e.t,f=e.face,c=e.c,l=e.lock;
 if(c.lord){const p=e.ph3?1.22:1;if(s==='tell')zR(e.x+f*20,e.y-18,f>0?G.map.w-14:14,e.y+18,t/(c.tell/p),f);else if(s==='stompTell'&&l)zC(l.x,l.y,58,t/(.93/p));else if(s==='upTell')zF(e,-8,84,25,t/(.6/p))}
 else if(c.alpha){const p=(e.ph3?1.16:e.ph2?1.07:1)*(e.rage>0?1.14:1),T=(e.again?.44:.7)/p;if((s==='leapTell'||s==='leap')&&l)zC(l.x,l.y,43,(s==='leap'?T+t:t)/(T+.4));else if(s==='ripTell')zF(e,-20,238,17,t/(.73/p));else if(s==='swipeTell')zC(e.x+f*30,e.y,53,t/((e.left<2?.3:.54)/p))}
 else if(c.duo){const p=e.ph3?1.24:e.ph2?1.12:1,D=DUOP,E={red:{e:'#ff9a7a'},grn:{e:'#b6f04a'}};for(const q of e.rk||[])if(q.t>=0&&q.x!==undefined&&!q.on)zC(q.x,q.y,30,q.t/q.w);
  if(s==='fistTell')zC(e.x+f*D.fist[0],e.y,D.fist[1],t*p/(e.chain?.5:.75),E.grn);if(s==='clubTell')zC(e.x-f*D.club[0],e.y,D.club[1],t*p/(e.chain?.65:.96),E.red);
  if(s==='bothTell'){const n=t*p/(e.again?.84:1.26);zC(e.x+f*D.both[0],e.y,D.both[1],n,E.grn);zC(e.x-f*D.both[0],e.y,D.both[1],n,E.red)}if(s==='rushTell')zR(e.x-f*10,e.y-20,f>0?G.map.w-18:18,e.y+20,t*p/.86,f)}
 else if(c.knight){const p=e.ph3?1.28:e.ph2?1.12:1;if(s==='dashTell')zF(e,-18,222,16,t/(.78/p));else if(s==='slashTell')zC(e.x+f*30,e.y,62,t/((e.left<(e.ph3?3:2)?.38:.6)/p));else if((s==='leapTell'||s==='leap')&&l){const T=.6/p;zC(l.x,l.y,57,(s==='leap'?T+t:t)/(T+.42))}}
 else if(c.titan){if(s==='slamTell'&&l)zC(l.x,l.y,56,t/(e.ci>1?.95:1.1));if(s==='sweepTell')zR(8,e.lane?132:90,TITAN.wall,e.lane?183:140,t/.9,-1)}
 else if(c.dragon){const n=e.ph3?2:e.ph2?1:0;if(s==='pawTell'&&l)zC(l.x,l.y,58,t/(1.05-n*.07));if(s==='laneTell')zR(4,e.lane?133:CFG.Y0-9,DRG.wall,e.lane?CFG.Y1+9:139,t/((e.again?.62:.95)-n*.06),-1);
  if(s==='inhale'&&t>2){zR(0,CFG.Y0-9,DRG.wall,CFG.Y1+9,(t-2)/2.2,-1);for(const q of G.chunks)if(!q.fly)zR(q.x-39,q.y-14,q.x-2,q.y+14,1,0,{c:'g'})}}
 else if(c.hero){const n=e.ph3?2:e.ph2?1:0;if(s==='smashTell'&&l)zC(l.x,l.y,56,t/(1.02-n*.07));if(s==='cutTell')zF(e,-14,e.cN?132:140,e.cN===2?33:25,t/((e.cN?.43:.69)-n*.03));
  if(s==='waveTell')for(let i=0;i<1+n;i++){const y=Math.max(CFG.Y0,Math.min(CFG.Y1,e.y+(n?(i-n/2)*36:0)));zR(e.x+f*22,y-17,f>0?G.map.w:0,y+17,t/(.76-n*.05),f)}if(s==='bashTell')zF(e,-14,296,18,t/(.84-n*.05))}
 else if(c.elder&&!c.hung){const n=e.ph4?3:e.ph3?2:e.ph2?1:0,p=(e.rage>0?1.16:1)*(1+n*.04);if(s==='gT')zC(e.lk.x,e.lk.y,62,t/(1.06/p));if(s==='lT')zC(e.lk.x,e.lk.y,47,t/((e.k9===3||n<3?.7:.53)/p));if(s==='rT')zF(e,-18,132,36,t/(.8/p));if(s==='bT')zF(e,16,230,18,t/(.85/p))}
 else if(c.hung){const n=e.ph3?2:e.ph2?1:0,p=HUF(n),H=G.hg10;if(s==='armT'){const x1=Math.max(20+H.l,Math.min(G.map.w-20-H.r,e.x+f*236)),k=t/((e.k2?.57:.91)/p);zR(e.x,e.y-20,x1,e.y+20,k,f);zC(x1,e.y,25,k)}if(s==='biteT')zC(e.lk.x,e.lk.y,62,t/((e.k2?.67:1.04)/p))}}
// 떨어질 자리에 미리 뜨는 표시: 용사의 검, 먼저 진화한 자의 되돌아온 공격, 기사의 묘비, 히드라의 독
function markZones(){for(const q of G.marks||[]){const k=q.t/q.T,o=q.re?{c:'b'}:{};if(q.lane){const a=q.x0??camC-4,b=q.x1??camC+388;zR(a,q.y-q.w,b,q.y+q.w,k,1,o)}else zC(q.x,q.y,q.r,k,o)}
 for(const q of G.venom){if(q.kn&&q.t>=0)zC(q.x,q.y,23,q.t/q.w);else if(G.map.id==='nest'&&!q.hot&&!q.kn&&q.t>=0&&q.t<.75)zC(q.x,q.y,q.r+2,q.t/.75,{c:'v'})}}
