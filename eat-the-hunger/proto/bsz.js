// --- 나머지 일곱 보스의 움직이는 디테일. 규칙은 bsd.js와 같다: 체력이 줄수록 세 단계로 거세지고, 공격을 준비하는 동안에는 장식을 줄인다
const bsSt=e=>e.ph3?2:e.ph2?1:0,bsTl=s=>/[tT]ell$|T$/.test(s);
// 숨: 입에서 (dx,dy) 쪽으로 뿜어 나왔다가 흩어진다. P: 한 번 쉬는 시간, on: 언제나 뿜는다
const bsBr=(F,x0,y0,dx,dy,n,P,C,off=0,on,big=1)=>{const T=G.t+off,u=(T%P)/P;for(let k=0;k<n;k++){const z=on?(T*1.5/P+k/n)%1:u/.62-k*.05;if(z<=0||z>=1)continue;const R=(1.6+z*4.6)*big,a=x0+dx*z*(1.25-z*.3)+(HS(k,1)-.5)*(3+z*7*big),b=y0+dy*z-z*z*7+(HS(k,2)-.5)*(2+z*6*big);bsAl((1-z)*.72,()=>F(a-R/2,b-R/2,Math.max(1,Math.round(R)),Math.max(1,Math.round(R*.75)),C[k%C.length]))}};
// 붉은 갈기: 갈기의 불이 살아 움직이고, 눈에서 불꼬리가 끌리고, 달린 자리가 그을린다
const BSRO=['#ffffff','#ffe27a','#ff9a30','#d8481c'];
function bsAlB(e,q,X,Y,f){if(!G.live(e)||q==='d')return;alC(q);const A=BSA['alpha|'+q];if(!A)return;const st=e.rage>0?2:bsSt(e),T=G.t,F=bsF(X,Y,f),pre=bsTl(e.st),R=A.rim,n=R.length;if(!n)return;
 for(let i=0;i<n;i+=st>1?2:3){const[a,b]=R[i],h=(5+st*4+Math.sin(T*9+i*1.3)*(2.5+st))*(pre?.7:1),w=2+st*.5;flame4(Math.round(X)+f*(a-2-st),Y+b+3,w,h,['#ffe27a','#ff9a30','#e94f04','#a83018'],T*1.2+i)}}
function bsAlF(e,q,X,Y,f){if(!G.live(e)||q==='d')return;const A=BSA['alpha|'+q];if(!A)return;const s=e.st,st=e.rage>0?2:bsSt(e),T=G.t,F=bsF(X,Y,f),pre=bsTl(s),m=bsM(e);
 if(q!==m.q){if((s==='move'&&/^w[26]$/.test(q)||s==='rip'||q==='h'&&m.q!=='h')&&e.z<4){m.S=(m.S||[]).filter(c=>G.t-c.t<c.n&&G.t>=c.t).slice(-11);m.S.push({x:X+f*(q==='w2'?-14:14),y:e.y+(HS(T*9,2)-.5)*5,t:G.t,n:1.6+st*.7})}m.q=q}
 if(s==='howl'||s==='down')return;bsEye(F,A.ex,A.ey,st,BSRO,T,pre);if(pre)return;
 // 입김에 섞인 불티
 bsBr(F,A.ex+7,A.ey+9,13+st*5,-2,7+st*3,1.2-st*.25,st?['#ffd070','#8a4a34','#c8703c']:['#a89a94','#7c6a68'],0,0,1.3);
 for(let k=0;k<2+st*3;k++){const v=(T*(1.2+st*.3)+HS(k,5))%1,p=A.rim[Math.floor(HS(k,Math.floor(T*(1.2+st*.3)+HS(k,5)))*A.rim.length)];if(p)bsAl(1-v,()=>F(p[0]-v*13,p[1]-4-v*(14+st*6),v<.4?2:1,v<.4?2:1,v<.35?'#ffe27a':'#ff8a2a'))}}
// 바닥: 그을린 발자국(붉은색 없이 숯빛과 노란 불씨), 번지는 어둠
function bsFlo2(){for(const e of G.es){if(e.c.hung){bsDark(e);continue}const m=bsW.get(e);if(!m||!m.S)continue;const hid=bsTl(e.st);for(const q of m.S){const u=(G.t-q.t)/q.n;if(u<0||u>=1)continue;const X=Math.round(q.x),Y=Math.round(q.y);bsAl((1-u*u)*(hid?.35:.8),()=>{for(const[a,b,w]of[[-4,-1,8],[-5,0,10],[-3,1,7],[-6,-2,2],[-2,-3,2],[3,-3,2],[5,-1,2]])fr(X+a,Y+b,w,1,b===0?'#0c0a08':'#1a1410')});if(!hid&&u<.75)for(let k=0;k<3;k++)if(Math.sin(G.t*11+k*2+q.t*7)>u*1.6-.4)fr(X-4+k*3,Y-1+k%2,1,1,u<.3?'#ffe27a':'#c8903c')}}}
function bsDark(e){const s=e.st;if(s==='dying'||s==='corpse'||s==='eatme')return;const st=bsSt(e),T=G.t,X=Math.round(e.x),Y=Math.round(e.y),k0=bsTl(s)?.45:1,R=40+st*12;x.fillStyle='#0a0412';
 bsAl(.6*k0,()=>{for(let b=-13-st*3;b<=13+st*3;b+=1){const v=b/(14+st*3),w=R*Math.sqrt(Math.max(0,1-v*v))*(.86+.14*Math.sin(b*1.1+T*1.6)+.07*Math.sin(b*2.7-T*2.3));x.fillRect(Math.round(X-w),Y+b,Math.round(w*2),1)}});
 // 바깥으로 뻗었다 오므라드는 손가락 같은 어둠
 for(let i=0;i<7+st*3;i++){const a=i*6.283/(7+st*3)+Math.sin(T*.5+i)*.2,l=(7+st*7)*(.55+.45*Math.sin(T*1.3+i*2.1));for(let j=0;j<l;j+=2){const r=R*.9+j,w=Math.max(1,3.2*(1-j/l)),dx=Math.cos(a+Math.sin(j*.25+T)*.05)*r,dy=Math.sin(a)*r*.36;bsAl(.6*k0,()=>fr(X+dx-w/2,Y+dy-1,Math.ceil(w)+1,2,'#0a0412'))}}
 if(k0===1)for(let i=0;i<5+st*4;i++){const v=.5+.5*Math.sin(T*2+i*1.7),a=HS(i,31)*6.283,r=(.4+HS(i,32)*.6)*R;if(v>.45)fr(X+Math.cos(a)*r,Y+Math.sin(a)*r*.36,v>.8?2:1,1,i%3?'#5a3680':'#b070e8')}}
// 히드라: 머리마다 다른 눈빛, 이빨에서 듣는 독, 목을 타고 오르는 비늘의 빛
function bsHySt(){const o=G.lord();if(!o)return 0;const n=G.es.filter(h=>h.c.head&&h.sear).length;return Math.min(2,n+(o.hp<o.max*.5?1:0))}
function bsHyN(e,P,D,N){if(!G.live(e)||e.st==='born')return;const st=bsHySt(),T=G.t,C=BSHC[e.slot%4],sp=e.st==='spitTell'||e.st==='biteTell',v0=sp?9:2.4+st;for(let k=1;k<N;k++){const v=Math.sin(k*.62-T*v0+e.ph*2),th=sp?.1:.62-st*.4;if(v<th)continue;const[X,Y,r]=P[k],A=D[k]*Math.PI/6,cx=X-Math.cos(A)*r*.55,cy=Y-Math.sin(A)*r*.55,w=v>.85?4:3;bsAl(.9,()=>{fr(cx-w/2,cy-1,w,2,v>.85?C[1]:C[2]);if(v>.85)fr(cx-.5,cy-.5,2,1,C[0]);if(st>1||sp)fr(cx-w/2-1,cy,1,1,C[3])})}}
function bsHyH(e,q,X,Y,f){if(!G.live(e)||e.st==='born')return;const s=e.st,E=BSHE[q],M=BSHF[q];if(!E)return;const st=bsHySt(),T=G.t+e.slot*1.7,C=BSHC[e.slot%4],F=bsF(X,Y,f),pre=bsTl(s);
 bsEye(F,E[0],E[1],pre?Math.max(1,st):st,C,T,pre);
 // 독 방울: 이빨 끝에 맺혔다가 떨어져 튄다
 const PS=['#f4ffd0','#b6f04a','#5a8a24'],fy=Math.max(14,Math.min(70,e.y-Y));for(let k=0;k<2+st;k++){const P=1.5-st*.25,c=(T/P+k*.37)%1,x0=M[0]-[0,9,4,13][k],y0=M[1]-[0,2,-1,3][k];if(c<.42){const z=c/.42;F(x0,y0+1,1,Math.max(1,Math.round(z*3)),PS[1]);if(z>.6)F(x0,y0+2+Math.round(z*2),2,2,PS[0])}else{const z=(c-.42)*P,y1=y0+5+z*z*120;if(y1<fy){F(x0,y1-3,1,3,PS[2]);F(x0,y1,2,3,PS[1]);F(x0,y1,1,1,PS[0])}else{const h=(c-.42)*P-Math.sqrt((fy-y0-5)/120);if(h<.22)for(const d of[-1,1])F(x0+d*(2+h*26),fy-Math.sin(h/.22*3.14)*5,1,1,PS[1])}}}
 // 콧김
 if(!pre)bsBr(F,M[2]+4,M[3],10+st*5,-3,5+st*2,1.7-st*.3,[C[1],C[2],'#7ab89a'],e.slot,0,1.25)}
// 쌍머리 오거: 두 머리의 눈빛과 콧김, 달아오르는 몽둥이, 허리에서 흔들리는 쇠사슬
function bsDuF(e,q,X,Y,f){if(!G.live(e))return;const A=bsA('m_ogre2',q);if(!A)return;const s=e.st,st=bsSt(e),T=G.t,F=bsF(X,Y,f),pre=bsTl(s),low=s==='down'||s==='open',red=/^club|^both|^rush|^rock/.test(s),grn=/^fist|^both|^rush/.test(s);
 // 쇠사슬 끝 두 가닥
 for(const[a,b,n]of[[15,3,5],[-12,4,4]]){let px=A.sx+a,py=A.sy+b;const sw=Math.sin(T*(s==='move'&&e.run?6:2.2)+a)*(s==='move'&&e.run?.5:.16+st*.05);for(let i=0;i<n;i++){const g=sw*(1+i*.35);const nx=px+Math.sin(g)*4,ny=py+Math.cos(g)*4;F(px-2,py-1,5,5,'#14161c');if(i%2)F(px,py,1,4,'#a4aeba');else{F(px-1,py,3,3,'#a4aeba');F(px,py+1,1,1,'#14161c');F(px-1,py,1,1,'#eef4fa')}px=nx;py=ny}F(px-2,py-1,5,4,'#14161c');F(px-1,py,3,2,'#66707c')}
 if(low)return;
 // 눈: 빨간 머리는 붉은 불, 초록 머리는 풀빛 불. 공격할 머리의 눈이 더 거세다
 const RC=['#ffffff','#fff3a0','#ffb43a','#ff6a2a'],GC=['#ffffff','#f8ffd0','#d8ff5a','#7ad03a'],x0=A.cx,y0=A.t,ey=(a,b,C,on,d)=>{F(a,b,2,1,C[0]);if(!d)return;const n=on?16:st?7+st*4:0;for(let i=1;i<=n;i++){const u=i/n,w=u<.3?2:1;bsAl(1-u*.55,()=>F(a+d*i*.85+(d<0?-w+1:1),b-1-i*.55-u*u*3+Math.sin(T*11-i*.6)*u*1.8,w,u<.55?2:1,C[u<.35?1:u<.7?2:3]))}};
 ey(x0-3,y0+8,RC,pre&&red,-1);ey(x0+4,y0+8,RC,pre&&red,0);ey(x0+16,y0+9,GC,pre&&grn,0);ey(x0+21,y0+9,GC,pre&&grn,1);
 // 달아오른 가시: 천천히 물결치고, 몽둥이를 들어 올리면 하얗게 단다
 const hot=/^club|^both/.test(s)?2.4:st*.8;if(hot>0){for(const[a,b,d]of A.sp){const v=Math.sin(T*3-d*.35)*.5+hot*.55+(d>11?-.35:.1);if(v>.15)F(a,b,1,1,v>1.25?'#ffffff':v>.8?'#ffe27a':v>.45?'#ff9a30':'#b8562c')}
  for(let i=0;i<A.bd.length;i++){const[a,b]=A.bd[i],v=Math.sin(T*4+i*1.9)*.5+hot*.4;if(v>.62)F(a,b,1,1,v>1.1?'#ffe27a':'#e0701c')}
  for(let k=0;k<3+hot*4;k++){const v=(T*1.1+HS(k,5))%1;bsAl(1-v,()=>F(A.bx-10+HS(k,6)*20+Math.sin(T*4+k)*2,A.by-6-v*(14+hot*8),v<.4?2:1,v<.4?2:1,v<.35?'#ffe27a':'#e0802c'))}}
 if(pre)return;
 bsBr(F,x0-9,y0+14,-14-st*5,3,6+st*2,1.7-st*.35,['#fff0e0','#ffcfae','#d89a80'],0,0,1.35);bsBr(F,x0+27,y0+16,14+st*5,3,6+st*2,1.9-st*.35,['#f8ffe0','#d8ecb0','#a8c080'],.8,0,1.35)}
// 얼어붙은 거인: 틈에서 새는 빛, 차가운 입김, 눈에서 흐르는 푸른 불. 왼쪽을 본다
const BSCI=['#ffffff','#c8f8ff','#5cd0f0','#2c7cb8'];
function bsTiF(e,q,X,Y){if(!G.live(e))return;const A=bsA('m_titan',q);if(!A)return;const s=e.st,st=Math.max(bsSt(e),Math.min(2,e.ci||0)),T=G.t,F=bsF(X,Y,1),L=bsF(X,Y,-1),pre=bsTl(s);
 for(let i=0;i<A.cr.length;i++){const[a,b]=A.cr[i],v=Math.sin(T*(1.8+st*.8)-i*.16+b*.05);if(v>.5-st*.55){if(st&&v>.35){F(a-1,b,3,1,st>1?'#5cd0f0':'#7cc0e0')}F(a,b,1,1,v>.55?'#ffffff':v>.1?'#c8f0ff':'#7cc0e0')}}
 // 틈에서 피어오르는 얼음 가루
 if(!pre)for(let k=0;k<3+st*4;k++){const c=T*.7+HS(k,41),v=c%1,p=A.cr[Math.floor(HS(k,Math.floor(c)+42)*A.cr.length)];if(p)bsAl(1-v,()=>F(p[0]+Math.sin(T*2+k)*3-v*5,p[1]-v*15,v<.4?2:1,v<.4?2:1,k%2?'#ffffff':'#a8e4ff'))}
 if(s!=='down')bsEye(L,-A.ex,A.ey,st,BSCI,T,pre);
 const roar=/^(roar|icef|bliz|wind)$/.test(s)||s==='intro'&&e.t>1.2;if(s!=='down'&&(!pre||roar))bsBr(F,A.mx-3,A.my,-(roar?54:26+st*6),roar?16:12,roar?22:9+st*3,roar?.8:2.5-st*.45,['#ffffff','#dff4fc','#b8dcec'],0,roar,roar?1.7:1.25)
 // 어깨의 얼음 가시가 번뜩인다
 ;const c=T*.8,v=c%1;if(v<.3){const k=Math.floor(HS(Math.floor(c),17)*4),a=A.sx+[-18,-5,14,26][k],b=A.sy+[-27,-42,-34,-21][k],n=v<.08||v>.22?1:3;F(a,b-n,1,n*2+1,'#ffffff');F(a-n,b,n*2+1,1,'#ffffff')}}
function bsFiF(e,Y){const A=BSA['m_fist|i'];if(!A||e.st==='dying')return;const T=G.t;for(let i=0;i<A.cr.length;i++){const[a,b]=A.cr[i],v=Math.sin(T*3-i*.2);if(v>-.1)fr(Math.round(e.x)+a,Math.round(Y)+b,1,1,v>.6?'#ffffff':'#a8e4ff')}}
// 화산룡: 비늘 틈으로 용암 빛이 가슴에서 꼬리로 흐르고, 콧구멍에서 불씨가, 뿔에서 연기가 난다. 왼쪽을 본다
function bsDrF(e,q,X,Y){if(!G.live(e))return;const A=bsA('m_dragon',q);if(!A)return;const s=e.st,st=bsSt(e),T=G.t,F=bsF(X,Y,1),L=bsF(X,Y,-1),pre=bsTl(s),dn=s==='down',hot=s==='inhale'?Math.min(1,e.t/3):0;
 if(!dn){const lv=st*.42+hot*.6;for(let i=0;i<A.se.length;i++){const[a,b]=A.se[i];if(HS(a+90,b+190)>.34+lv*.45)continue;const v=Math.sin((a*.05-b*.035)*1.6-T*(2+st*.7))+lv-.25;if(v>.45)F(a,b,1,1,v>1.15?'#ffe27a':v>.8?'#ff9a30':'#c84a1c')}
  for(const[a,b]of A.vn){const v=Math.sin((a*.05-b*.035)*1.6-T*(2+st*.7))*.7+lv+.25;if(v<.05)continue;const k=v>1.15?'#fff3b8':v>.75?'#ffc23a':v>.4?'#ff8a2a':'#b8441c';F(a,b,1,1,k);if(v>.75){F(a+1,b,1,1,'#ff8a2a');if(v>1.15)F(a-1,b,1,1,'#ff8a2a')}}
  for(let i=0;i<A.be.length;i+=2){const[a,b]=A.be[i],v=Math.sin(b*.07-T*3)+lv-.2;if(v>.55)F(a,b,1,1,v>1.1?'#fff3b8':'#ff9a30')}
  if(st)for(let i=0;i<A.hl.length;i++){const v=Math.sin(T*3+i*.6);if(v>.4-st*.35)F(A.hl[i][0],A.hl[i][1],1,1,v>.7?'#ffb43a':'#b8441c')}
  bsEye(L,-A.ex,A.ey,st,BSRO,T,pre)}
 if(A.nx&&!pre&&!dn){for(let k=0;k<3+st*3;k++){const v=(T*(1.2+st*.3)+HS(k,5))%1;bsAl(1-v,()=>F(A.nx-v*(14+st*6)-HS(k,6)*3,A.ny-1-v*9+Math.sin(T*7+k*2)*2,v<.35?2:1,v<.35?2:1,v<.3?'#fff3b8':v<.65?'#ffb43a':'#c85a24'))}
  bsBr(F,A.nx-1,A.ny-1,-13-st*4,-6,5+st*2,2-st*.4,['#8a8088','#6a6068','#4a444c'],.4)}
 // 뿔 끝의 연기
 if(!dn)for(let k=0;k<4+st*3;k++){const v=(T*.45+HS(k,9))%1,R=2+v*5;bsAl((1-v)*.6,()=>F(A.ex+16+k%3*8+Math.sin(T*1.4+k)*3+v*8,A.ey-10-k%2*3-v*(18+st*8),Math.round(R),Math.round(R*.8),k%2?'#5a5058':'#3c363e'))}}
// 마지막 용사: 어깨에서 길게 날리는 망토, 날을 따라 흐르는 빛, 방패 별의 맥박, 단계가 오르면 등 뒤에 솟는 빛살
const BSHP={i:[.62,.13,50,9,14],r:[1.12,.24,54,7,11],u:[-.35,.2,42,8,13]};
const bsCpH=(m,p,st)=>get('bscph'+m+p+st,()=>{const[a0,am,L,w0,w1]=BSHP[m],W=140,H=122,ox=104,oy=54,c=new Array(W*H).fill(null),I=(X,Y)=>Math.round(Y+oy)*W+Math.round(X+ox),ph=p/8*Math.PI*2;let X=0,Y=0;for(let i=0;i<=L;i+=.5){const u=i/L,a=a0*(.45+.75*u)+Math.sin(ph-i*.15)*am*(.3+u*1.3),w=w0+u*w1;X-=Math.sin(a)*.5;Y+=Math.cos(a)*.5;for(let j=-w;j<=w;j+=.5){const n=j/w,s=Math.round((n+1)*4.5),lim=.8+.2*HS(s,17)+.04*Math.sin(ph+s);if(u>lim)continue;const fo=Math.sin(j*.8+ph*.5+u*3),q=I(X+Math.cos(a)*j,Y+Math.sin(a)*j),ed=Math.abs(n)>.9||lim-u<.045;c[q]=ed?((i|0)+(j|0))%3?'#f4c44b':'#c28929':fo>.5?'#b50302':fo>-.3?'#790503':'#4e0202'}}
 const o=c.slice();for(let i=W+1;i<c.length-W-1;i++)if(!c[i]&&(o[i-1]||o[i+1]||o[i-W]||o[i+W]))c[i]=LINE;return toC({w:W,h:H,ox,oy,c})});
function bsHeB(e,q,X,Y,f){const s=e.st;if(/^r[0-3x]?|^[xn]$/.test(q)&&q.length<3||s==='dying')return;const A=bsA('m_hero',q);if(!A)return;const st=bsSt(e),T=G.t,live=G.live(e),pre=bsTl(s),low=/^k/.test(q);
 // 등 뒤의 빛살: 2단계부터 솟고 3단계에는 길어진다
 if(live&&st&&!low&&!pre&&s!=='drink'&&s!=='last8'){const cx=Math.round(X)+f*A.hx,cy=Math.round(Y)+A.hy+4,n=st>1?12:8;for(let k=0;k<n;k++){const a=k*6.283/n+T*.35,l=(k%2?9:15)*(st>1?1.35:1)+Math.sin(T*4+k*2)*2;for(let j=17;j<17+l;j+=2)bsAl(.75*(1-(j-17)/l*.7),()=>fr(cx+Math.cos(a)*j-1,cy+Math.sin(a)*j-1,j<17+l*.5?3:2,j<17+l*.5?3:2,j<17+l*.4?'#fff3b8':'#f4c44b'))}for(let k=0;k<34;k++){const a=k*.1848;fr(cx+Math.cos(a)*15-.5,cy+Math.sin(a)*15-.5,2,2,(k+Math.floor(T*10))%7?'#e0a020':'#fff6c8')}}
 if(!low&&!/^h[78]|^[yvz]/.test(q))put(bsCpH(s==='move'&&e.run||/^(cut|wave|bash)$/.test(s)?'r':s==='hop8'||e.z>4?'u':'i',Math.floor(T*(s==='move'&&e.run?11:6))%8,0),Math.round(X)+f*(A.hx-15),Math.round(Y)+A.hy+25,f)}
function bsHeF(e,q,X,Y,f){const s=e.st;if(!G.live(e)||/^r[0-3]|^[xn]$/.test(q))return;const A=bsA('m_hero',q);if(!A)return;const st=bsSt(e),T=G.t,F=bsF(X,Y,f),pre=bsTl(s)||s==='last8',low=/^k/.test(q),B=A.sw;
 // 칼날을 따라 빛이 밀려 올라간다. 준비 동작에는 날 전체가 달아오른다
 if(B.length&&!low){const x0=-10,y0=-52,sp=pre?150:58+st*22,w=pre?26:12+st*5,P=pre?.55:1.7-st*.4,hd=(T%P)*sp;for(const[a,b]of B){const d=Math.hypot(a-x0,b-y0),z=hd-d;if(z>0&&z<w)F(a,b,1,1,z<w*.35?'#ffffff':z<w*.7?'#fff6c8':'#ffe27a')}
  if(st||pre)for(let k=0;k<4+st*4;k++){const c=T*1.2+HS(k,11),v=c%1,p=B[Math.floor(HS(k,Math.floor(c)+20)*B.length)];bsAl(1-v,()=>F(p[0]+Math.sin(T*4+k)*2,p[1]-v*(12+st*5),v<.4?2:1,v<.4?2:1,v<.4?'#ffffff':'#ffe27a'))}
  const c=T*(pre?2.4:.9),v=c%1;if(v<.3){const p=B[Math.floor(HS(Math.floor(c),13)*B.length)],n=v<.08||v>.22?2:5;F(p[0],p[1]-n,1,n*2+1,'#ffffff');F(p[0]-n,p[1],n*2+1,1,'#ffffff');F(p[0]-1,p[1]-1,3,3,'#fff6c8')}}
 // 방패의 별: 심장처럼 두 번 뛰고 고리가 퍼진다
 if(A.sc&&!low){const[a,b,rx,ry]=A.sc,P=1.5-st*.3,u=(T%P)/P,k=Math.max(0,Math.sin(u*12.6))*(u<.5?1:0);if(k>.25){const n=Math.round(2+k*(3+st));F(a,b-n,1,n*2+1,'#ffffff');F(a-n,b,n*2+1,1,'#ffffff');F(a-1,b-1,3,3,'#fff6c8')}if(st&&!pre&&u<.6)for(let j=0;j<18;j++){const z=j*.349,r=.25+u*1.1;bsAl(1-u/.6,()=>F(a+Math.cos(z)*rx*r-.5,b+Math.sin(z)*ry*r-.5,2,1,j%2?'#8ac8ff':'#ffffff'))}}
 // 발밑에서 떠오르는 금빛 가루
 if(!pre&&!low)for(let k=0;k<3+st*4;k++){const v=(T*.5+HS(k,51))%1;bsAl(Math.sin(v*3.14),()=>F(-32+HS(k,52)*64+Math.sin(T*2+k)*3,2-v*(44+st*18),v<.5?2:1,v<.5?2:1,k%3?'#ffe27a':'#ffffff'))}}
// 굶주림: 몸 여기저기서 눈이 떴다 감기며 나를 쫓고, 배의 입에서 숨과 침이 새어 나온다
function bsHuF(e,q,X,Y,f){if(!G.live(e))return;const A=bsA('m_hunger',q);if(!A)return;const s=e.st,st=bsSt(e),T=G.t,F=bsF(X,Y,f),pre=bsTl(s),P0=G.p,lk=(P0.x-X)*f;
 const n=pre?1+st:3+st*3;for(let k=0;k<n;k++){const P=2.3-st*.25,c=T/P+k*.37,i=Math.floor(c),u=c-i,p=A.sp[Math.floor(HS(k*3+1,i%97+7)*A.sp.length)];if(!p)continue;const o=u<.12?u/.12:u>.82?(1-u)/.18:Math.abs(u-.5)<.035?.15:1,[a,b]=p,C=[['#ffce3a','#a8641c'],['#8ce04a','#2c7a2c'],['#ff6a4a','#8c1c1c'],['#5cd0f0','#1c5c9c'],['#e08cff','#6a2aa0']][Math.floor(HS(k,i%89)*5)];
  // 먹힌 것들의 눈이라 저마다 빛깔이 다르다. 눈꺼풀이 위아래로 벌어진다
  if(o<.3){F(a-4,b,9,1,'#0a0410');F(a-5,b-1,2,1,'#6a4884');F(a+4,b-1,2,1,'#6a4884');F(a-3,b+1,7,1,'#6a4884');continue}
  F(a-5,b-1,11,3,'#0a0410');F(a-4,b-3,9,7,'#0a0410');F(a-3,b-3,7,1,'#7a5494');F(a-5,b-2,2,1,'#7a5494');F(a+4,b-2,2,1,'#7a5494');F(a-3,b+3,7,1,'#3c2450');const h=o>.75?2:1,d=Math.max(-1,Math.min(1,Math.round((lk-a)/40)));F(a-4,b,9,1,'#a89098');F(a-3,b-h+(h>1?1:0),7,h>1?3:2,'#d8c8b0');F(a-2,b-h,5,h*2+1,'#f4ead0');F(a+d-1,b-h,3,h*2+1,C[0]);F(a+d-1,b+h,3,1,C[1]);F(a+d,b-h,1,h*2+1,'#0a0410');F(a+d-1,b-h,1,1,'#ffffff')}
 // 큰 두 눈의 빛
 if(s!=='stag')for(const[a,b]of A.ey){const C=['#ffffff','#d8f0ff','#9a8ae8','#5a3680'],m=pre?7:1+st*3;for(let i=m;i>0;i--){const u=i/m;bsAl(.9-u*.55,()=>F(a-1-i*.6+Math.sin(T*10-i)*u*1.6,b-2-i,Math.max(1,Math.round((1-u)*3)),1,C[u<.35?1:u<.7?2:3]))}F(a,b,2,1,C[0])}
 // 침: 배의 입과 얼굴의 입에서 늘어졌다 끊긴다
 const dr=(a,b,k,L,c1,c2)=>{const P=2.1-st*.35+k*.23,u=((T+k*1.3)%P)/P;if(u<.6){const l=Math.round(L*(u/.6)**1.5);F(a,b,1,l,c2);F(a,b+l,2,2,c1);F(a,b,1,Math.min(2,l),c1)}else{const z=(u-.6)*P,y=b+L+z*z*150;if(y<0)F(a,y,2,3,c1);else if(z-Math.sqrt(-(b+L)/150)<.16)for(const d of[-1,1])F(a+d*(2+(z-Math.sqrt(-(b+L)/150))*22),-2,1,1,c1)}};
 if(A.r){const[a,b,r]=A.r;for(const[k,d]of[[0,-.45],[1,.1],[2,.5],[3,-.15]].slice(0,2+st))dr(a+d*r,b+r*Math.sqrt(1-d*d)-1,k,8+k*2+st*3,'#e8d8ff','#9a7ac8')}
 if(!pre)dr(A.mx+9,A.my-1,4,7+st*3,'#ffffff','#c8b8d8');
 // 배의 입에서 새는 숨
 if(A.r&&!pre&&s!=='inhale'){const[a,b,r]=A.r;for(let k=0;k<8+st*5;k++){const v=(T*(.45+st*.12)+HS(k,61))%1,g=HS(k,62)*6.283,z=2+v*5;bsAl((1-v)*.7,()=>F(a+Math.cos(g)*r*(.5+v*.5)+v*16,b+Math.sin(g)*r*.5-v*(26+st*10)+Math.sin(T*2+k)*2,Math.round(z),Math.round(z*.8),k%3?'#3a2058':'#7a4cb0'))}}
 // 등에서 피어오르는 어둠
 if(st&&!pre)for(let k=0;k<st*5;k++){const v=(T*.7+HS(k,71))%1;bsAl(1-v,()=>F(-30+HS(k,72)*56+Math.sin(T*3+k)*3,-70-HS(k,73)*30-v*26,v<.5?3:2,v<.5?4:2,k%2?'#1c0c30':'#5a3680'))}}
