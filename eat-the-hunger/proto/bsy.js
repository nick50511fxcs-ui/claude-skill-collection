// --- 나머지 일곱 보스의 몸에 새기는 디테일. 장면마다 색과 자리표로 기준점을 찾는다. 겉모습만 바뀐다
// 박힌 것들: 창, 화살, 뾰족한 결정과 뿔, 쇠사슬
const bsHole=(g,x,y)=>{for(const[a,b]of[[-1,0],[0,0],[1,0],[0,1]])if(g.was(x+a,y+b))g.set(x+a,y+b,b?'#5a1418':'#1c080c')};
const bsSpr=(g,x,y,a,n,cl)=>{const L=bsRod(x,y,a,n,['#c08a52','#7a4f2a']),c=Math.cos(a),s=Math.sin(a);L.push([x+c*n+c,y+s*n+s,'#e8c48a'],[x+c*(n+1.6),y+s*(n+1.6),'#e8c48a']);for(let i=0;i<3;i++)for(const w of[0,1])L.push([x+c*(n*.55+i)-s*w,y+s*(n*.55+i)+c*w,i%2?'#6a6458':'#a8a08c']);bsPut(g,L);if(cl){const X=x+c*n*.6,Y=y+s*n*.6,F=[];for(let i=1;i<10;i++){const h=i<4?3:i%2?3:1;for(let k=0;k<h;k++)F.push([X-1-i,Y+k+i*.4,k===0?cl[0]:k<h-1?cl[1]:cl[2]])}bsPut(g,F)}bsHole(g,Math.round(x),Math.round(y))};
const bsArw=(g,x,y,a,n,C=['#a87848','#f2f4f8','#b8c0cc'])=>{const c=Math.cos(a),s=Math.sin(a),L=[];for(let i=0;i<n;i++)L.push([x+c*i,y+s*i,C[0]]);for(let i=n-5;i<n+1;i++)for(const w of[-2,2,-1,1])L.push([x+c*i-s*w,y+s*i+c*w,Math.abs(w)>1?C[2]:C[1]]);bsPut(g,L);bsHole(g,Math.round(x),Math.round(y))};
const bsSpk=(g,x,y,a,n,w,C,bend=0,und)=>{const L=[];let X=x,Y=y;for(let i=0;i<n;i+=.5){const b=a+bend*i/n,c=Math.cos(b),s=Math.sin(b),h=w*(1-i/n);X+=c*.5;Y+=s*.5;for(let j=-h;j<=h;j+=.5)L.push([X-s*j,Y+c*j,j<-h*.25?C[0]:j<h*.4?C[1]:C[2]])}if(!und)return bsPut(g,L,C[3]);const m=new Set(L.map(q=>Math.round(q[0])+','+Math.round(q[1])));for(const[X,Y,k]of L)if(!g.was(X,Y))g.set(X,Y,k);for(const q of m){const[X,Y]=q.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!m.has((X+a)+','+(Y+b)))g.und(X+a,Y+b,BSK)}};
// 쇠사슬: 납작한 고리와 옆으로 선 고리가 번갈아 이어진다. ok: 그려도 되는 자리
const bsChn=(g,p,n,ok)=>{const Q=[];for(let i=0;i<=n;i++){const a=p(i/n),b=p(Math.min(1,(i+1)/n)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,h=i%6,F=h<4;for(let j=-3;j<=3;j++){const e=Math.abs(j),X=Math.round(a[0]+nx*j),Y=Math.round(a[1]+ny*j);if(!ok(X,Y))continue;if(F?e<=1:e<1)Q.push([X,Y,F?(j===0&&(h===1||h===2)?'#23262e':j<0?'#dfe6ee':j>0?'#66707c':'#a4aeba'):'#8a949e']);else if(F?e===2:e===1)g.set(X,Y,'#14161c')}}for(const[X,Y,c]of Q)g.set(X,Y,c)};
// 갈라진 금: 꺾인 줄을 따라 몸 색 위에만 새기고 자리를 돌려준다
const bsCrk=(g,x,y,L,S,k)=>{const R=[];for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,d]=L[i],n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let j=0;j<=n;j++){const X=Math.round(x+a+(c-a)*j/n),Y=Math.round(y+b+(d-b)*j/n);if(S.has(g.was(X,Y))){g.set(X,Y,k);R.push([X,Y])}}}return R};
const bsNX=(k,fn)=>{for(const q in NPD[k][1]){const old=NPX[k+'|'+q];NPX[k+'|'+q]=f=>fn(old?old(f,q):f,q)}};
// 붉은 갈기(두 배로 키운 그림 위): 등에 박힌 화살 둘과 부러진 창, 옆구리의 발톱 흉터
const BSRE={i:[13,-21],w1:[13,-21],w8:[13,-21],w2:[13,-22],w3:[13,-22],w7:[13,-22],w4:[13,-23],w5:[13,-23],w6:[13,-23],h:[8,-26],b0:[9,-24],b1:[20,-19],e0:[15,-20],e1:[16,-15],a1:[13,-23],a2:[15,-24],a3:[19,-36],a4:[18,-36],a5:[18,-35],a6:[18,-34],a7:[19,-31],a8:[16,-24]};
function bsRed(f,q){const E=BSRE[q];if(!E)return f;const g=bsG(f),ex=E[0]*2+1,ey=E[1]*2+1,BD=new Set(['#53121c','#2b0b0e']),FL=new Set(['#c72c22','#e94f04','#ee9317','#fad542','#f2ab21','#ef7d0d','#ed6707','#e53a08','#a01d1e']),up=/^a[3-7]$/.test(q),top=X=>{for(let Y=-f.oy;Y<0;Y++){const k=g.was(X,Y);if(k){for(let j=0;j<5;j++)if(BD.has(g.was(X,Y+j)))return Y+j;return null}}return null};
 const at=X=>{for(const d of[0,-2,2,-4,4,-6]){const y=top(X+d);if(y!==null)return[X+d,y+1]}return null},ro=up?-.25:0;
 // 옆구리 흉터: 세 줄
 {const p=at(ex-32);if(p)for(const[x0,y0,n]of[[-8,7,11],[-3,6,14],[2,8,10]])for(let i=0;i<n;i++){const X=p[0]+x0+Math.round(i*.4),Y=p[1]+y0+i;g.on(X,Y,i<2||i>n-3?'#8c3a3c':'#d08078',BD);g.on(X+1,Y,'#1c0608',BD)}}
 const A=at(ex-43),B=at(ex-36),C=at(ex-28);if(C&&(!B||C[0]>B[0]+4))bsSpr(g,C[0],C[1]+1,-1.6+ro,14,null);if(A)bsArw(g,A[0],A[1]+1,-2.02+ro,15);if(B&&(!A||B[0]>A[0]+3))bsArw(g,B[0],B[1]+1,-1.72+ro,18,['#8a6038','#ffe9c0','#d0a060']);
 const rim=[];for(let X=ex-30;X<ex+2;X+=2)for(let Y=-f.oy;Y<ey+6;Y++){const k=g.was(X,Y);if(k){if(FL.has(k))rim.push([X,Y]);break}}
 BSA['alpha|'+q]={ex,ey,rim};return g.end()}
// 히드라의 머리: 머리마다 뿔과 눈빛이 다르다. 0 초록(뼈 뿔, 뺨의 흉터) 1 파랑(얼음 뿔, 눈의 흉터) 2 금(금 뿔) 3 보라(흑요석 뿔)
const BSHE={i:[10,0],c4:[8,-2],c3:[10,-3],b1:[9,-8],b2:[9,-10],b4:[7,-7]},BSHF={i:[27,17,25,6],c4:[25,15,22,3],c3:[28,13,24,2],b1:[28,9,24,-3],b2:[27,6,23,-6],b4:[26,10,22,-2]},BSHC=[['#ffffff','#e8ff9a','#a8e040','#4c8a1c'],['#ffffff','#c8f4ff','#5cc0f0','#1c5c9c'],['#ffffff','#ffe89a','#ff9a30','#a8481c'],['#ffffff','#f0c8ff','#c070f0','#5a209c']],BSHN=[null,['#16324e','#3c78a8','#9cd4f0','#f0fcff'],['#5a3206','#b8740f','#ffce3a','#fff6c0'],['#0e0618','#33204c','#5f4288','#b494dc']];
function bsHyd(f,q,k){const E=BSHE[q];if(!E)return f;const g=bsG(f,12),[ex,ey]=E,C=BSHC[k],HN=BSHN[k],GR=new Set(['#2e8f66','#1e7651','#08402a','#115c3c','#47af82','#7dcba3']);
 f.c.forEach((c,i)=>{if(!c||c[0]!=='#')return;const X=i%f.w-f.ox,Y=(i/f.w|0)-f.oy,n=parseInt(c.slice(1),16),r=n>>16,gg=n>>8&255,b=n&255;
  if(HN&&Y<(q==='b2'?-13:q==='b1'?-11:-7)&&r>gg&&gg>=b&&r-b>18&&!(r>70&&r>gg*2.1&&b>gg*1.05)){const l=r*.3+gg*.59+b*.11;g.set(X,Y,HN[l>210?3:l>140?2:l>70?1:0])}
  if(HN&&Y<(q==='b2'?-13:-9)&&r>240&&gg>240&&b>235)g.set(X,Y,HN[3])});
 // 눈: 흰자와 빛나는 눈동자. 감은 장면에도 실눈을 뜨게 한다
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const c=g.was(ex+a,ey+b);if(!c||c[0]!=='#')continue;const n=parseInt(c.slice(1),16),r=n>>16,gg=n>>8&255,bb=n&255;if(r>110&&r>=gg&&gg>bb*1.6)g.set(ex+a,ey+b,r>200?C[1]:C[2])}
 if(q==='i')for(const[a,b,c]of[[-2,0,2],[-1,0,1],[0,0,0],[1,0,1],[2,1,2],[0,1,1],[1,1,2],[-1,1,2]])g.set(ex+a,ey+b,C[c]);else{g.set(ex,ey,C[0]);g.set(ex+1,ey,C[1]);g.set(ex,ey+1,C[1])}
 const sc=(x,y,L)=>{for(const[a,b]of L){g.on(x+a,y+b,'#c8f0d8',GR);g.on(x+a+1,y+b,'#06301f',GR)}};
 if(k===0)for(const d of[0,5,10])sc(ex-20+d,ey+(d===5?3:5),[[0,0],[1,1],[1,2],[2,3],[2,4],[3,5],[3,6]]);
 if(k===1)sc(ex-3,ey-9,[[0,0],[1,1],[1,2],[2,3],[2,4],[5,9],[6,10],[6,11],[7,12]]);
 return g.end()}
bsNX('m_hbody',f=>{const g=bsG(f),DK=new Set(['#25694c','#20523d','#2e8460','#54bb90','#46a57d']);
 for(const[x0,y0,n]of[[34,-44,16],[40,-42,19],[46,-40,14]])for(let i=0;i<n;i++){g.on(x0+Math.round(i*.45),y0+i,'#a8e0c0',DK);g.on(x0+Math.round(i*.45)+1,y0+i,'#12302a',DK)}
 const ty=X=>{for(let Y=-f.oy;Y<0;Y++)if(DK.has(g.was(X,Y)))return Y+1;return-40};bsSpr(g,-30,ty(-30),-2.2,20,['#c8b48a','#94805a','#5a4a30']);bsSpr(g,3,ty(3),-1.75,24,['#8fa8c0','#5a7490','#34485e']);bsSpr(g,33,ty(33),-1.2,17,null);bsArw(g,-11,ty(-11),-1.95,15);bsArw(g,17,ty(17),-1.4,14);return g.end()});
// 쌍머리 오거: 몸에 감긴 쇠사슬, 어깨받이의 쇠 가시, 몽둥이의 쇠테
{const RD=['#a44247','#f86162','#fa9897','#66112b'],SK=['#d3bfb4','#f3f2e6','#79615e'],FE=['#eef4fa','#9aa6b4','#4e5866'],FL=new Set(['#71885f','#c5d983','#64765a','#98b06c','#424949','#201e28','#323032']);
 bsNX('m_ogre2',(f,q)=>{const g=bsG(f),R=bsC(f,RD),K=bsC(f,SK).find(c=>c.x>1&&c.x<12&&c.y>-46&&c.y<-24&&c.n>120)||{x:7,y:-41,a:-1,b:14,t:-48,d:-32},H=R.filter(c=>c.x>-17&&c.x<4&&c.y<-58&&c.n>3),hb=H.reduce((o,c)=>({a:Math.min(o.a,c.a),b:Math.max(o.b,c.b),t:Math.min(o.t,c.t)}),{a:99,b:-99,t:99}),cx=Math.round((hb.a+hb.b)/2),t=hb.t,P=R.find(c=>c.n>200&&c.x<-15);
  const sx=Math.round(K.x),sy=K.t,ok=(X,Y)=>FL.has(g.was(X,Y))||g.was(X,Y)&&X>sx-24&&X<sx+19&&Y>sy-22&&Y<sy+3&&!SK.includes(g.was(X,Y))&&!RD.includes(g.was(X,Y));
  // 어깨에서 허리로 두 줄이 엇갈려 감긴다. 배의 둥근 살을 따라 휜다
  const ln=(x0,y0,x1,y1,b)=>u=>[sx+x0+(x1-x0)*u,sy+y0+(y1-y0)*u+Math.sin(u*3.14)*b];
  bsChn(g,ln(18,-20,-22,-4,4),44,ok);bsChn(g,ln(-21,-20,21,-2,4),48,ok);bsChn(g,ln(-20,-1,24,-1,3),44,(X,Y)=>ok(X,Y)&&Y<sy+3);
  // 어깨받이의 쇠 가시와 붉은 머리의 칼자국
  if(P){bsSpk(g,P.a+4,P.t+9,-2.75,10,2.4,FE);bsSpk(g,P.a+10,P.t+3,-2.2,12,2.6,FE);bsSpk(g,(P.a+P.b)/2+4,P.t+1,-1.75,11,2.4,FE)}
  {const S=new Set(RD);for(const[a,b]of[[-5,2],[-4,3],[-4,4],[-3,5],[-3,6],[-2,7],[-2,10],[-1,11],[-1,12]]){g.on(cx+a,t+b,'#ffd8cc',S);g.on(cx+a+1,t+b,'#4a0c1c',S)}}
  // 몽둥이: 끝을 두른 쇠테와 박힌 가시. 달아오를 자리를 적어 둔다
  const M=bsC(f,['#93623c','#644226','#412812']).find(c=>c.n>90&&(c.x<-35)),sp=[],bd=[];if(M){const W=M.P;let far=null;const hx=-34,hy=/^[cb][34]|b2/.test(q)?-70:/^s/.test(q)?-14:-40;for(const p of W){const d=(p[0]-hx)**2+(p[1]-hy)**2;if(!far||d>far[2])far=[p[0],p[1],d]}
   const L=Math.sqrt(far[2]),ux=(far[0]-hx)/L,uy=(far[1]-hy)/L,BX=far[0]-ux*9,BY=far[1]-uy*9;
   for(const[x,y]of W){const d=(x-hx)*ux+(y-hy)*uy,v=Math.round(L-d);if(v>=20&&v<=23){g.set(x,y,v===20||v===23?'#2a2e36':(x+y)&1?'#8a949e':'#c4ccd6');}else if(v>=1&&v<=17&&HS(x,y)<.2)bd.push([x,y])}
   f.c.forEach((c,i)=>{if(!SK.includes(c))return;const x=i%f.w-f.ox,y=(i/f.w|0)-f.oy;if(Math.hypot(x-BX,y-BY)<18)sp.push([x,y,Math.hypot(x-BX,y-BY)])});BSA['m_ogre2|'+q]={bx:Math.round(BX),by:Math.round(BY)}}
  Object.assign(BSA['m_ogre2|'+q]||(BSA['m_ogre2|'+q]={bx:0,by:0}),{cx,t,sx,sy,sp,bd,club:!!M});return g.end()})}
// 얼어붙은 거인: 어깨에 솟은 얼음 가시, 눈 덮인 자리마다 고드름, 몸의 갈라진 틈
const BSTE={ax2:[-28,-141],ax3:[-28,-141],ax4:[-29,-139],ax5:[-29,-138],ax8:[-30,-138],a5:[-24,-151],a6:[-27,-151],a7:[-27,-151],a8:[-28,-153],a9:[-28,-152],ab:[-29,-149],ac:[-36,-146],ad:[-37,-144],as2:[-25,-149],as3:[-27,-147],as4:[-28,-143],as5:[-27,-142],as7:[-27,-141],ar3:[-22,-152],ar4:[-15,-166],ar7:[-11,-175],ar8:[-12,-175],i:[-29,-152],n1:[-29,-152],n2:[-29,-151],a2:[-26,-155],a3:[-21,-154],a4:[-18,-156],o2:[-32,-148],o3:[-29,-153],o4:[-26,-158],o5:[-25,-160],d2:[-32,-148],d4:[-36,-143],d6:[-40,-137],d8:[-39,-140]},BSI=['#ffffff','#a8def0','#4c7cac','#1c1a4d'],BSTS={a3:48,a4:40,a5:55,a6:50,a7:42,a8:40,a9:40,ab:44};
// 고드름: 가운데가 가장 길고 끝이 뾰족하다
const bsIce=(g,x,y,n)=>{const L=[];for(const[d,l,c]of[[-1,.45,'#ffffff'],[0,1,'#dff6ff'],[1,.6,'#82b1ca']])for(let i=0;i<Math.max(2,Math.round(n*l));i++)L.push([x+d,y+i,i>n*l-2&&d===0?'#ffffff':c]);const m=new Set(L.map(q=>q[0]+','+q[1]));for(const[X,Y]of L)for(const[a,b]of[[-1,0],[1,0],[0,1]])if(!m.has((X+a)+','+(Y+b)))g.set(X+a,Y+b,'#2a3f74');for(const[X,Y,c]of L)g.set(X,Y,c)};
{const SN=['#fafcfb','#ebf1f5'],BL=new Set(['#628cae','#c4edf4','#3a4d76','#82b1ca','#54749b','#9ac8db','#ebf1f5','#45619a','#fafcfb','#2a3954','#a4bdc0','#c8d6dc']);
 bsNX('m_titan',(f,q)=>{const g=bsG(f),[ex,ey]=BSTE[q],CR=bsC(f,['#2de6e8','#16cae4','#0b70b6','#22a5c5'])[0],cx=CR&&CR.n>30?Math.round(CR.x):null,cy=CR?Math.round(CR.y):0,S=bsC(f,SN).filter(c=>c.x>8&&c.n>60&&c.y<-40).slice(0,4),SX=ex+(BSTS[q]||63),SY=ey+16,cr=[];
  for(const[u,a,n,v]of[[-13,-1.9,17,3],[-3,-1.62,28,4],[8,-1.32,22,3.4],[18,-1.02,15,2.8]]){const px=SX+u;let py=null;for(let y=SY-16;y<SY+24;y++)if(SN.includes(g.was(px,y))||g.was(px,y)&&BL.has(g.was(px,y))){py=y;break}if(py!==null)bsSpk(g,px,py+4,a,n,v,BSI)}
  // 고드름: 눈 덩이의 아래 끝에서 내려온다
  for(const c of S){const lo={};for(const[x,y]of c.P)if(lo[x]===undefined||y>lo[x])lo[x]=y;const K=Object.keys(lo).map(Number).sort((a,b)=>a-b);let last=-99;for(const x of K){if(x-last<7||x<c.a+2||x>c.b-2||x<SX-20)continue;if(lo[x]>=(lo[x-1]??-999)&&lo[x]>=(lo[x+1]??-999)&&lo[x]>c.t+5){bsIce(g,x,lo[x],7+Math.floor(HS(x&7,3)*9));last=x}}}
  // 갈라진 틈
  const K='#0c0634';if(cx!==null){cr.push(...bsCrk(g,cx,cy,[[15,-22],[21,-16],[19,-10],[28,-5],[27,1],[38,5]],BL,K),...bsCrk(g,cx,cy,[[28,-5],[36,-10],[45,-9]],BL,K),...bsCrk(g,cx,cy,[[7,16],[13,24],[9,32],[19,41],[16,52],[23,60]],BL,K),...bsCrk(g,cx,cy,[[19,41],[30,39],[37,45]],BL,K),...bsCrk(g,cx,cy,[[-12,24],[-6,32],[-10,42],[-4,50]],BL,K))}
  if(!/^a[3-9b]/.test(q)){const X=SX,Y=SY+8;cr.push(...bsCrk(g,X,Y,[[-6,6],[0,13],[-3,21],[6,29],[4,38]],BL,K),...bsCrk(g,X,Y,[[34,46],[28,56],[35,66],[29,78],[34,88]],BL,K),...bsCrk(g,X,Y,[[28,56],[20,60],[17,69]],BL,K))}
  cr.push(...bsCrk(g,ex,ey,[[9,-7],[12,-1],[10,5],[14,11]],BL,K));
  BSA['m_titan|'+q]={ex,ey,mx:ex-3,my:ey+19,cr,sx:SX,sy:SY};return g.end()});
 bsNX('m_fist',f=>{const g=bsG(f),x0=-f.ox+f.w/2,cr=[...bsCrk(g,x0,-f.oy,[[-14,20],[-8,28],[-11,37],[-3,46],[-6,56]],BL,'#0c0634'),...bsCrk(g,x0,-f.oy,[[12,26],[18,36],[13,46],[19,58]],BL,'#0c0634')];BSA['m_fist|i']={cr};return g.end()})}
// 화산룡: 찢어진 날개막, 어깨에 박힌 작살, 비늘 틈(빛은 움직이며 그린다)
const BSDE={y1:[-34,-157,-53,-161],y2:[-32,-155,-56,-152],v1:[-36,-154,-61,-149],v2:[-50,-143,-73,-136],v3:[-65,-125,-87,-122],v4:[-81,-92,-101,-82],v5:[-84,-94,-103,-85],v6:[-81,-92,-101,-85],v7:[-72,-95,-94,-86],v8:[-75,-102,-94,-95],g1:[-45,-151,-62,-147],g2:[-47,-150,-67,-145],g3:[-48,-149,-70,-145],g4:[-52,-148,-74,-145],g5:[-46,-151,-68,-145],g6:[-44,-152,-64,-147],b1:[-75,-104,-94,-96],i:[-42,-152,-62,-149],n1:[-44,-150,-64,-148],n2:[-45,-149,-68,-147],n3:[-46,-146,-67,-143],f2:[-51,-148,-70,-145],f3:[-53,-145,-74,-144],f4:[-56,-146],f5:[-57,-143],f6:[-59,-142],h1:[-42,-156,-57,-154],h3:[-30,-156,-50,-156],h5:[-56,-136,-74,-129],h7:[-63,-127,-79,-117],s2:[-45,-152,-66,-149],s3:[-51,-145,-72,-137],s4:[-59,-125,-77,-115],s6:[-60,-128],s8:[-53,-134,-69,-126],o2:[-45,-146,-65,-145],o3:[-59,-126,-70,-122],o4:[-67,-88,-81,-76],o6:[-72,-69,-87,-61],o8:[-64,-85,-87,-81]};
const BSDS={y1:[-14,-100],y2:[-15,-99],v1:[-16,-99],v2:[-20,-94],v3:[-22,-86],v4:[-24,-70],v5:[-20,-79],v6:[-14,-80],v7:[-11,-84],v8:[-11,-85],b1:[-11,-85],i:[-20,-93],n1:[-18,-93],n2:[-19,-95],n3:[-20,-93],f2:[-17,-94],f3:[-21,-92],f4:[-18,-90],f5:[-21,-90],f6:[-20,-90],h1:[-18,-93],h3:[-17,-94],h5:[-21,-88],h7:[-20,-89],s2:[-22,-95],s3:[-24,-92],s4:[-23,-79],s6:[-25,-90],s8:[-22,-90],o2:[-26,-95],o3:[-27,-86],o4:[-18,-78],o6:[-16,-90],o8:[-18,-87]};
{const SC=new Set(['#294459','#496775','#a7c7ba','#66888a','#86a09f']),BE=new Set(['#dc8763','#ad435c','#b31b41','#c9655d','#f3d762','#ff5a6a','#e3190d']),MB=new Set(['#711b40','#3d0b2f','#533647']);
 bsNX('m_dragon',(f,q)=>{const g=bsG(f),W=f.w,at=(x,y)=>g.was(x,y),se=[],be=[],E=BSDE[q];
  // 눈: 눈동자 색에 맞춰 자리를 다듬는다
  let[ex,ey]=E;{let b=null;for(let a=-5;a<=5;a++)for(let d=-5;d<=5;d++){const c=at(ex+a,ey+d);if(!c||c[0]!=='#')continue;const n=parseInt(c.slice(1),16),r=n>>16,gg=n>>8&255,bb=n&255;if(r>215&&gg>90&&bb<130){const l=a*a+d*d*1.4;if(!b||l<b[2])b=[ex+a,ey+d,l]}}if(b){ex=b[0];ey=b[1]}}
  // 비늘과 비늘 사이의 검은 틈
  f.c.forEach((c,i)=>{if(c!=='#070403'&&c!==LINE)return;const X=i%W-f.ox,Y=(i/W|0)-f.oy;let s=0,b=0;for(const[u,v]of[[1,0],[0,1],[1,1],[1,-1]]){const A=at(X+u,Y+v),B=at(X-u,Y-v),A2=at(X+u*2,Y+v*2);if(SC.has(A)&&(SC.has(B)||SC.has(at(X-u*2,Y-v*2))))s=1;if(BE.has(A)&&BE.has(B))b=1}if(s)se.push([X,Y]);if(b)be.push([X,Y])});
  // 몸통과 목, 넓적다리의 갈라진 비늘 줄기: 비늘 덩어리 위를 꺾이며 내려간다
  const vn=[];for(const c of bsC(f,[...SC]).filter(c=>c.n>70&&c.b-c.a>7&&c.d-c.t>7&&Math.hypot(c.x-ex,(c.y-ey)*1.3)>28).slice(0,14)){const x0=(c.a+c.b)/2,s=Math.sign(HS(c.n&31,3)-.5)||1,L=[[-.42*s,-.45],[-.1*s,-.2],[-.3*s,.05],[.12*s,.22],[-.02*s,.48]].map(([u,v])=>[x0+u*(c.b-c.a),(c.t+c.d)/2+v*(c.d-c.t)]);vn.push(...bsCrk(g,0,0,L,SC,'#120608'),...bsCrk(g,0,0,[L[2],[x0+.42*s*(c.b-c.a),(c.t+c.d)/2-.08*(c.d-c.t)]],SC,'#120608'))}
  // 날개막의 구멍 셋
  const M=bsC(f,[...MB]).filter(c=>c.x>8).slice(0,3),hl=[];let n=0;for(const c of M)for(const[u,v,rx,ry]of[[.32,.55,2.6,5],[.62,.4,2.2,4],[.8,.66,2,4.4]]){if(n>3||c.n<260)break;const X=Math.round(c.a+(c.b-c.a)*u),Y=Math.round(c.t+(c.d-c.t)*v);let okk=true;for(let a=-rx-1;a<=rx+1;a++)for(let b=-ry-1;b<=ry+1;b++)if((a/(rx+1))**2+(b/(ry+1))**2<1&&!MB.has(at(X+a,Y+b)))okk=false;if(!okk)continue;n++;for(let a=-5;a<=5;a++)for(let b=-8;b<=8;b++){const e=(a/rx)**2+((b+a*.6)/ry)**2+(HS(a+9,b+9)-.5)*.5;if(e<1)g.set(X+a,Y+b,null);else if(e<2.1){g.set(X+a,Y+b,'#1c0614');hl.push([X+a,Y+b])}}}
  // 어깨에 박힌 용 사냥꾼의 작살
  {const c=BSDS[q];if(c){const x=c[0]+4,y=c[1]-3,a=-.95,L=[...bsRod(x,y,a,31,['#c8d0d8','#6a747e'])];for(let i=0;i<31;i+=.5)L.push([x+Math.cos(a)*i+Math.sin(a)*1,y+Math.sin(a)*i-Math.cos(a)*1,'#eef4fa']);const cc=Math.cos(a),s=Math.sin(a);for(const i of[9,10,11,21,22,23])for(const w of[-2,-1,0,1,2])L.push([x+cc*i-s*w,y+s*i+cc*w,'#e8b840']);for(let k=0;k<13;k++)L.push([x+cc*29+Math.sin(k*.5)*2+k*.35,y+s*29+k,k%3?'#c8a870':'#8a6a3c']);bsPut(g,L);for(const[p,r]of[[-2,0],[-1,1],[0,2],[-2,1],[-1,2],[1,2]])g.set(x+p,y+r,'#ff8a2a');g.set(x-1,y+1,'#ffe27a')}}
  BSA['m_dragon|'+q]={ex,ey,nx:E[2],ny:E[3],se,be,hl,vn};return g.end()})}
// 마지막 용사: 금테 두른 방패, 옷자락과 망토의 금장식, 월계관, 어깨의 별
{const GD=['#8b5906','#c28929','#f4c44b','#fff0a8'],LT=['#e0e9f7','#9eadc9','#c3ccdf','#8694af','#6f7f9c','#586985'],BU=new Set(['#0530bd','#040673','#076df5']),CP=new Set(['#b50302','#790503','#4e0202']),SV=new Set(LT);
 const lum=c=>{const n=parseInt(c.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11},gold=c=>{const l=lum(c);return GD[l>205?3:l>160?2:l>110?1:0]};
 bsNX('m_hero',(f,q)=>{if(/^[xr]/.test(q))return f;const g=bsG(f),SH=bsC(f,['#072c62','#121a31'])[0],W=bsC(f,['#e0e9f7','#9eadc9']).filter(c=>Math.max(c.b-c.a,c.d-c.t)>=34&&c.n>100)[0],FC=bsC(f,['#fbcfb6','#f79878','#dc7054']).filter(c=>c.y<-60&&c.x>-20&&c.x<14).sort((a,b)=>b.n-a.n)[0],sw=W?W.P:[],SW=new Set(sw.map(p=>p[0]+','+p[1])),each=fn=>f.c.forEach((c,i)=>{if(c)fn(i%f.w-f.ox,(i/f.w|0)-f.oy,c)});
  let sc=null;if(SH){const px=(SH.a+SH.b)/2,py=(SH.t+SH.d)/2,rx=(SH.b-SH.a)/2+1.5,ry=(SH.d-SH.t)/2+1.5;sc=[Math.round(px),Math.round(py),rx,ry];each((X,Y,c)=>{if(!SV.has(c)||SW.has(X+','+Y))return;const d=Math.hypot((X-px)/rx,(Y-py)/ry);if(d>.9&&d<1.32&&X>px-rx-3)g.set(X,Y,gold(c))})}
  // 옷자락 끝의 금줄
  each((X,Y,c)=>{if(BU.has(c)&&Y>-46&&Y<-6){const d=g.was(X,Y+1);if(d&&!SV.has(d)&&Y>-34&&![1,2,3,4,5,6].some(j=>BU.has(g.was(X,Y+j)))){g.set(X,Y,'#c28929');if(BU.has(g.was(X,Y-1)))g.set(X,Y-1,X&1?'#fff0a8':'#f4c44b')}}
   // 망토 가장자리의 금실
   if(CP.has(c)&&X<-14){const o=[[-1,0],[0,1]].some(([a,b])=>{const k=g.was(X+a,Y+b);return k===LINE&&!g.was(X+a*2,Y+b*2)});if(o)g.set(X,Y,(X+Y)%3?'#f4c44b':'#c28929')}});
  // 월계관
  if(FC&&!/^h[345]|^p[58]/.test(q)){const x=FC.x,y=FC.t;for(const[a,b,c]of[[-12,3,1],[-10,1,2],[-11,2,1],[-8,0,2],[-9,1,1],[-6,-1,3],[-7,0,1],[-4,-2,2],[-5,-1,1],[-2,-2,3],[-3,-2,1],[0,-2,2],[-1,-1,1],[2,-2,3],[1,-1,1],[4,-1,2],[3,-1,1],[6,0,2],[5,0,1],[-10,0,3],[-6,-2,2],[-2,-3,2],[2,-3,2],[5,-2,2]])if(g.was(x+a,y+b))g.set(x+a,y+b,GD[c]);for(const[a,b]of[[1,-1],[2,-1],[1,0],[2,0]])g.set(x+a,y+b,b?'#0530bd':'#8ac8ff')}
  // 어깨받이의 금별
  const P=bsC(f,['#e0e9f7','#9eadc9','#6f7f9c','#8694af']).filter(c=>c.x<-6&&c.x>-34&&c.y<-54&&c.y>-94&&!W?.P.includes(c.P[0])).sort((a,b)=>b.n-a.n)[0];if(P&&P.n>60&&!/^h[345]/.test(q)){const x=Math.round((P.a+P.b)/2),y=Math.round((P.t+P.d)/2);['...G...','..GWG..','GGWWWGG','.GWWWG.','..GWG..','.GG.GG.'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.'&&g.was(x+i-3,y+j-3))g.set(x+i-3,y+j-3,c==='W'?'#fff6c8':'#e0a020')}))}
  BSA['m_hero|'+q]={sw,sc,hx:FC?Math.round(FC.x):0,hy:FC?FC.t:-104,fy:FC?Math.round(FC.y):-98};return g.end()})}
// 굶주림: 먹은 것들의 뿔과 엄니가 몸을 뚫고 나왔다. 몸속 눈이 뜰 자리를 고른다
{const DK=new Set(['#160b18','#291935','#492f59']);
 bsNX('m_hunger',(f,q)=>{const g=bsG(f),EY=bsC(f,['#505f74']).filter(c=>c.n>5&&c.y<-68&&c.y>-118).sort((a,b)=>a.x-b.x),LP=bsC(f,['#7e4f43','#592026'])[0],RG=bsC(f,['#83294d']).filter(c=>c.y>-70);let r=null;if(RG.length&&!/^c[4-8]/.test(q)){let a=99,b=-99,t=99,d=-99;for(const c of RG){if(c.x<-32||c.x>26)continue;a=Math.min(a,c.a);b=Math.max(b,c.b);t=Math.min(t,c.t);d=Math.max(d,c.d)}if(b-a>18)r=[Math.round((a+b)/2),Math.round((t+d)/2),(b-a)/2]}
  const lx=LP?LP.x:16,ly=LP?LP.t:-106,top=(X,y0=-f.oy)=>{for(let Y=y0;Y<0;Y++)if(g.was(X,Y))return Y;return null},hx=Math.round(lx),dn=/^k[4-8]/.test(q);
  // 이마의 용뿔 둘, 등에 박힌 검, 어깨를 뚫은 엄니
  const HR=['#f0dce0','#b08a94','#5c3c48'],TU=['#fff4d8','#d0b888','#7a5e40'];
  for(const[d,a,n,w,b]of[[-9,-2,19,3.2,.7],[9,-1.2,15,2.7,-.55]]){const X=hx+d,Y=top(X);if(Y!==null)bsSpk(g,X,Y+4,a,n,w,HR,b)}
  {const sx=r?r[0]-19:-24,sy=r?r[1]-34:-67;for(const[d,a,n,w]of[[-7,-2.7,11,2.4],[0,-2.35,17,3],[8,-2,12,2.4]]){const X=sx+d;for(let y=sy-13;y<sy+16;y++)if(DK.has(g.was(X,y))&&DK.has(g.was(X,y+3))){bsSpk(g,X,y+3,a,n,w,TU,.6);break}}}
  // 눈이 뜰 자리: 둘레가 모두 어두운 살인 곳
  const sp=[];for(let Y=-f.oy+6;Y<-8;Y+=2)for(let X=-f.ox+4;X<f.w-f.ox-4;X+=2){let o=true;for(let a=-5;a<=5&&o;a++)for(let b=-3;b<=3;b++)if(!DK.has(g.was(X+a,Y+b))||DK.has(g.was(X+a,Y+b))&&!DK.has(g.at(X+a,Y+b))){o=false;break}if(o&&!EY.some(e=>Math.hypot(e.x-X,e.y-Y)<13)&&!(LP&&X>LP.a-5&&X<LP.b+5&&Y>LP.t-4&&Y<LP.d+4)&&!(r&&Math.hypot(X-r[0],Y-r[1])<r[2]+7)&&!sp.some(p=>Math.hypot(p[0]-X,p[1]-Y)<10))sp.push([X,Y])}
  BSA['m_hunger|'+q]={ey:EY.map(c=>[Math.round(c.x),Math.round(c.y)]).slice(0,2),r,mx:LP?Math.round(LP.x):16,my:LP?LP.d:-80,sp};return g.end()})}
