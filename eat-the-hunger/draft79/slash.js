// 속성 검격: 한 덩어리로 크게 휘두르고, 불꽃처럼 갈라지고, 그 속성의 조각만 남는다.
// 색은 세 가지(머리, 가운데, 꼬리). 몸은 가늘고 비치며 바깥 날만 또렷하다. 끝날 때는 꼬리부터 알갱이로 풀려 흩어진다.
// 가장자리: fl 불꽃, sh 결정, bo 번개, wv 물결, rk 돌, ws 긴 결
const SLK={yaksha:'gfl',dullahan:'gfl',deathknight:'bfl'},SLE={gfl:['fl','#efffc8','#46dc5e','#1a5c54','flame'],bfl:['fl','#eaffff','#38bef0','#2442b0','flame'],fire:['fl','#fff3b8','#ff9226','#d22c1e','flame'],lava:['rk','#ffe06a','#ff5a1e','#4c2622','rock'],ice:['sh','#ffffff','#a4e6ff','#3f7ff0','crys'],elec:['bo','#fffde0','#ffe030','#3a62f4','bolt'],gold:['fl','#fff4cc','#ffba30','#3f5fe0','spark'],blood:['wv','#ffe0e0','#f0324a','#6c1234','drop'],void:['ws','#f3c4ff','#8a38f0','#2c1858','eye'],soul:['ws','#eafff8','#50e2cc','#2c58b4','skull'],poison:['wv','#f4ffb4','#9ade2c','#5c2e94','bub'],light:['sh','#ffffff','#ffe884','#f0924c','cross'],bone:['sh','#fffbea','#e2cf9e','#7c5a48','bone'],steel:['sh','#ffffff','#bcd2e4','#4e639c','shard'],water:['wv','#f2ffff','#5cd4ec','#2252c0','curl'],earth:['rk','#ffecb8','#cc8c40','#5c463a','rock'],moon:['ws','#eef0ff','#b8c0ff','#5844cc','cres'],goo:['wv','#f2ffdc','#7ee67a','#1c968a','bub'],star:['fl','#fff8d8','#ff96dc','#4a46dc','star']},
SLM={flame:['..1..','.11..','.111.','11121','11221','.122.'],rock:['.111.','11121','11221','.222.'],crys:['..1..','.112.','11122','.112.','..1..'],bolt:['..11','.11.','1111','..1.','.1..','1...'],spark:['..1..','.111.','11211','.111.','..1..'],drop:['..1.','.11.','1112','1122','.22.'],eye:['..111..','.13131.','1331331','.13131.','..111..'],skull:['.1111.','111111','121121','111111','.1111.','.1.1..'],bub:['.11.','1..1','1..2','.12.'],cross:['...1...','...1...','..111..','1111111','..111..','...1...','...1...'],bone:['11...','111..','.111.','..111','...11'],shard:['1....','111..','.1122','...22'],curl:['.111.','1...1','1.1.1','1.11.','.1...'],cres:['..11.','.11..','11...','11...','.11..','..11.'],star:['..1..','..1..','11211','.111.','11.11']},
slH=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.55;return v-Math.floor(v)};
// el 속성, R 반지름, n 타, f 장면(0~18), gy 가운데에서 땅까지, w 힘(1~6), part 0 뒤쪽, 1 앞쪽, 2 모두
function slashC(el,R,n,f,gy,w,part){return get('sl'+[el,R,n,f,gy,w,part],()=>{
 const[ed,c0,c1,c2,mo]=SLE[el],W=Math.ceil(R*1.3)+14,N=W*2,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),M=new Uint8Array(N*N),O=new Uint8Array(N*N),pi=Math.PI,p=Math.min(1,f/11),big=n===3?1:0,sd=n>3,tk=n===4?-.1:n===5?.1:0,
 set=(X,y,i,o=235,raw)=>{if(!raw&&tk)y+=X*tk;X=Math.round(X+W);y=Math.round(y+W);if(X>=0&&y>=0&&X<N&&y<N&&y<W+gy&&o>0){M[y*N+X]=i;O[y*N+X]=o}},
 rev=n===2,As=n===4?1.16*pi:n===5?-.4*pi:n===3?.86*pi:.98*pi,Ae=n===4?-.4*pi:n===5?1.16*pi:(rev?2.44:2.5)*pi,lo=Math.min(As,Ae),ry=sd?.4:.96,
 hd=Math.min(1,[.42,.86,1][f]??1),er=Math.max(0,(f-2)/6),// 머리는 세 장면에 다 지나가고 넷째부터 갈라진다
 wm=(.185+.012*w+big*.03)*(f>3?1-(f-3)*.07:1),K=ed==='ws'?4.2:ed==='fl'?5.5:ed==='sh'?6:ed==='bo'?6.5:ed==='wv'?6:7,amp=ed==='ws'?1.15:ed==='wv'?.42:ed==='rk'?.42:ed==='bo'?.8:1.25,
 facet=(a,m)=>{const q=2*pi/m,b=((a%q)+q)%q-q/2;return Math.cos(q/2)/Math.cos(b)},
 L=ed==='ws'?5:4;
 const cut0=s=>er*1.1-.1;
 if(f<8)for(let y=-W;y<Math.min(W,gy);y++)for(let X=-W;X<W;X++){let xx=X,yy=(y-X*tk)/ry;if(ed==='rk'){xx=Math.floor(X/3)*3+1;yy=Math.floor((y-X*tk)/3)*3/ry+1}
  const r=Math.hypot(xx,yy);if(r<R*.2||r>R*1.12)continue;let a=Math.atan2(yy,xx);while(a<lo)a+=2*pi;while(a>=lo+2*pi)a-=2*pi;let s=(a-As)/(Ae-As);if(s>1||s<0)continue;if(rev)s=.12+.88*(1-s)*1.0;if(rev&&s<.12)continue;
  if(s>hd)continue;
  const Ro=R*(ed==='sh'?facet(a,11)*1.03:ed==='bo'?1+.035*(Math.abs((s*13)%1-.5)*4-1):1),sh=s<.72?Math.pow(s/.72,1.7):Math.max(0,1-Math.pow((s-.72)/.28,rev?1.6:2.4)*(rev?1:.8)),wd=R*wm*sh*(sd?1+1.1*Math.abs(Math.sin(a)):1)*(hd<1?Math.min(1,(hd-s)/.16):1);if(wd<.7&&s>.03)continue;
  const d=(Ro-r)/Math.max(1,wd);// 0 바깥, 1 안쪽
  // 안쪽 가장자리: 꼬리 쪽으로 누운 가시
  const spike=(e,sd,k)=>{const q=s*k+e*(ed==='sh'?.62:ed==='bo'?.3:ed==='wv'?.35:1.35)+sd,i=Math.floor(q),t=q-i,H0=.3+.7*slH(i,sd+3);let v;if(ed==='wv')v=Math.sqrt(Math.max(0,1-(t*2-1)**2));else if(ed==='rk')v=slH(i,sd+9)>.4?1:.2;else if(ed==='sh')v=t<.5?t*2:2-t*2;else if(ed==='bo')v=t<.7?t/.7:(1-t)/.3;else v=t;return v*H0};
  let ok=d>=0&&d<=1;const gr=Math.max(0,Math.min(1,(s-.22)*2.4))*(.75+er*.6);
  if(d>1){const e=(d-1)/(amp*gr+.01);ok=e<1&&e<spike(e,1,K)}
  else if(d<0){const e=-d/(amp*.34*gr+.01);ok=s>.45&&e<1&&e<spike(e,5,K*.9)}
  if(!ok)continue;
  // 결: 꼬리부터 결을 따라 길게 갈라진다
  const dl=d*(L-1.4)+s*1.6,j=Math.floor(dl),jt=Math.abs(dl-j-.5)*2,cut=er*(.72+.42*slH(j,n))-.08;
  if(er>0){const z=(s-cut)/.3;if(z<0||z<1&&jt>z)continue;if(er>.5&&jt>1.62-er*.95&&s<.8)continue}
  // 세 가지 색: 머리는 밝고 꼬리로 갈수록 진하다. 경계는 결을 따라 뾰족하게 물린다
  const v0=d*2.3+s*2.1+.2,st=Math.abs(v0%1-.5)*2,ln=Math.floor(v0),b=s+(st-.5)*.42+(slH(ln,4)-.5)*.16;
  let i=f<1?1:b>.98-er*.1?1:b>.4?2:3;if(ed==='rk'&&slH(xx,yy)<.1&&i<3)i++;
  // 꼬리부터 점으로 풀린다
  if(er>0&&slH(X>>1,y>>1)<(cut0(s)+.34-s)*1.5)continue;
  const edge=(Ro-r)<(R>60?2.4:1.6)&&s>.12;set(X,y,edge?(i===3?2:1):i,Math.round((edge?250:i===1?190:i===2?196:184)*(1-er*.35)),1)}
 const A=s=>{const t=rev?1-s:s;return As+(Ae-As)*t},dir=rev||n===4?-1:1,
 stamp=(X,Y,big2,sw)=>{const S=SLM[mo],z=big2?2:1,H=S.length,B=S[0].length;S.forEach((l,yy)=>[...l].forEach((ch,xx)=>{if(ch!=='.')for(let u=0;u<z;u++)for(let v=0;v<z;v++)set(X+(xx-B/2)*z+u,Y+(yy-H/2)*z+v,ch==='1'?(sw?3:1):ch==='2'?(sw?1:2):sw?1:3)}))},
 sliver=(s,r,l,t,i)=>{for(let k=0;k<l;k++){const u=k/l,a=A(s)-dir*u*l/r,h=t*(1-Math.abs(u*2-1));for(let q=0;q<=h;q++)set(Math.cos(a)*(r-q),Math.sin(a)*(r-q)*ry,i)}};
 // 곁가지: 몸과 나란한 얇은 줄
 if(f>0&&f<10)for(let k=0;k<4+w;k++){const s=.1+slH(k,n)*.86,out=k%3!==0;if(s>hd)continue;const r=R*(out?1.07+slH(k,2)*.08+p*.07:1-wm*1.25-slH(k,3)*.12);sliver(s,r,(6+R*.17*slH(k,5))*(1-p*.6),f>7?0:1+(k%2),1+k%3)}
 // 알갱이 잔상: 검격이 지나간 자리에서 떨어져 나와 휘두른 쪽으로 밀리며 퍼지고, 작아지며 사라진다
 const up={fl:-1,ws:-.7,bo:-.2,sh:.5,wv:.75,rk:1.1}[ed],pn=Math.round(R*(1.05+.16*w+big*.3));
 for(let k=0;k<pn;k++){const s=.06+.92*slH(k,31),b=1.5+s*4.2+slH(k,32)*2.2,l=6.5+slH(k,33)*8.5,v=(f-b)/l;if(v<0||v>=1)continue;const e=1-(1-v)**2,a=A(s)+dir*e*(.08+.5*slH(k,34)),r=R*(1-wm*slH(k,35)*1.1+e*(slH(k,36)*.46-.13)),X=Math.cos(a)*r,Y=Math.min(gy-2,Math.sin(a)*r*ry+up*v*v*R*.2*(.4+slH(k,37))),z=v<.25&&slH(k,38)<.16&&R>56?3:(v<.45&&slH(k,38)<.6)||(v<.75&&slH(k,38)<.3)?2:1,i=v<.16?1:v<.72?2:3,o=Math.round(240*(1-v*v*.75));
  if(slH(k,39)<.22&&v<.7&&ed!=='rk'){const l2=2+4*(1-v);for(let q=0;q<l2;q++){const a2=a-dir*q/r;set(Math.cos(a2)*r,Y+(Math.sin(a2)-Math.sin(a))*r*ry,i,o)}}else for(let u=0;u<z;u++)for(let q=0;q<z;q++)set(X+u,Y+q,i,o)}
 // 속성 조각: 몸에 박혀 있다가 마지막까지 남아 흩어진다
 const m=2+(w>>1)+big;for(let k=0;k<m;k++){const s=.22+.74*((k+.5)/m)+(slH(k,21)-.5)*.08;if(s>hd-.06||f<2)continue;const on=f<6,a=A(s),fly=Math.max(0,f-5),r=R*(on?1-wm*(.35+.4*slH(k,22)):1-wm*.4+fly*(.018+.024*slH(k,23))),Y=Math.sin(a)*r*ry-(on?0:fly*fly*(mo==='flame'||mo==='bub'||mo==='skull'||mo==='spark'||mo==='star'?.35:-.3));if(f>7+slH(k,24)*7)continue;const YY=Math.min(gy-5,Y);stamp(Math.cos(a)*r,YY,R>48&&f<9&&k%3!==1,on)}
 const P=[c0,c1,c2].map(h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16))),im=g.createImageData(N,N),D=im.data;
 for(let y=0;y<N;y++)for(let X=0;X<N;X++){if(part<2){const xx=X-W,yy=y-W,fr=sd?(yy-xx*tk>=0?1:0):xx>-R*.1&&!(yy<-R*.5&&xx<R*.2)||yy>gy*.55?1:0;if(fr!==part)continue}const v=M[y*N+X],o=(y*N+X)*4;if(v){const q=P[v-1];D[o]=q[0];D[o+1]=q[1];D[o+2]=q[2];D[o+3]=O[y*N+X]}else if(X<N-2&&y>1&&O[(y-1)*N+X+1]>200){D[o]=14;D[o+1]=10;D[o+2]=22;D[o+3]=95}}
 g.putImageData(im,0,0);return c})}
