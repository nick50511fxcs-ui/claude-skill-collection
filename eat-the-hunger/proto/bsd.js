// --- 보스의 움직이는 디테일: 눈빛, 콧김, 망토, 갑옷 틈의 불, 팔의 기운. 겉모습만이고 규칙은 건드리지 않는다
// st: 거세진 정도 0~2, pre: 공격을 준비하는 동안(장식을 줄여 예고가 잘 보이게)
const bsA=(k,q)=>{npF(k,q);return BSA[k+'|'+q]},bsW=new WeakMap,bsM=e=>{let m=bsW.get(e);if(!m)bsW.set(e,m={L:[],q:''});return m};
const bsF=(X,Y,f)=>{X=Math.round(X);Y=Math.round(Y);return(dx,dy,w,h,c)=>{dx=Math.round(dx);dy=Math.round(dy);x.fillStyle=c;x.fillRect(f>0?X+dx:X-dx-w,Y+dy,w,h)}};
const bsAl=(a,fn)=>{const o=x.globalAlpha;x.globalAlpha=o*Math.max(0,Math.min(1,a));fn();x.globalAlpha=o};
// 눈에서 뒤로 끌리는 불꽃 꼬리
function bsEye(F,ex,ey,st,C,T,pre){const n=pre?7+st*3:st?5+st*4:2;for(let i=n;i>0;i--){const u=i/n,h=Math.max(1,Math.round((1-u)*(2+st*.7)));bsAl(.9-u*.55,()=>F(ex-1-i,ey-i*.38-1+Math.sin(T*13-i*.9)*u*2.2,1,h+(i<3?1:0),C[u<.3?1:u<.65?2:3]))}
 const p=pre||st>1&&Math.sin(T*9)>0;F(ex-1,ey-1,3,2,C[1]);F(ex,ey-1,2,1,C[0]);if(p){F(ex-3,ey-1,2,1,C[2]);F(ex+2,ey-1,3,1,C[2]);F(ex,ey-3,1,2,C[2]);F(ex,ey+1,1,2,C[2])}}
const BSO=['#ffffff','#ffe27a','#ff9a30','#c8541c'],BSB=['#ffffff','#a5f5f8','#58b4ec','#234f8d'];
// 갈라진 땅: 발을 디딘 자리에 남았다가 사라진다. 붉은색은 쓰지 않는다
const bsCk=v=>get('bsck'+v,()=>{const w=52,h=16,c=cv(w,h),g=c.getContext('2d'),P=(X,Y,k,n=1)=>{g.fillStyle=k;g.fillRect(Math.round(X),Math.round(Y),n,1)};for(let k=0;k<6;k++){let X=26,Y=8,a=k*1.047+HS(v,k)*.7;const n=3+Math.floor(HS(k,v)*3);for(let j=0;j<n;j++){const l=4+HS(v*3+j,k)*3;for(let i=0;i<l;i++){X+=Math.cos(a);Y+=Math.sin(a)*.42;P(X,Y+1,'#9a8a6c',j<2?2:1);P(X,Y,'#17100c',j<2?2:1)}a+=(HS(j,k+v)-.5)*1.7}}P(22,7,'#17100c',8);P(21,8,'#0c0806',10);P(23,9,'#17100c',7);c.ox=26;c.oy=8;return c});
function bsFloor(){for(const e of G.es){if(!e.c.lord||!e.c.boss&&!e.boss)continue;const m=bsW.get(e);if(!m)continue;const hid=/[tT]ell$/.test(e.st);for(const q of m.L){const u=(G.t-q.t)/q.n;if(u<0||u>=1)continue;bsAl((u<.6?1:1-(u-.6)/.4)*(hid?.35:.9),()=>x.drawImage(bsCk(q.v),Math.round(q.x-26),Math.round(q.y-8)));if(u<.16&&!hid)for(let k=0;k<5;k++)fr(q.x-14+k*7,q.y-2-Math.sin(u/.16*3.14)*(5+k*7%5),k%2?2:1,k%2?2:1,k%2?'#8a7a5c':'#5f573f')}}}
// 달아오른 엄니: lv 1은 끝만, 2는 뿌리까지. 여섯 장을 한 번만 그려 두고 돌려 쓴다
const BSHT=['#7a2410','#b83c12','#e8641a','#ff962c','#ffc648','#fff0a0','#ffffff'];
const bsTuskH=(q,lv,p,ha)=>get('bstk'+q+lv+p+(ha?'h':''),()=>{const L=bsA('m_tusk',q).tk,W=120,H=130,ox=30,oy=112,c=cv(W,H),g=c.getContext('2d'),S=new Set(L.map(z=>z[0]+','+z[1])),h0=lv>1?-.02:.5;c.ox=ox;c.oy=oy;const hot=new Map;
 for(const[a,b,u,sh,far,cr]of L){let t=(u-h0)/(1-h0);if(t<0)continue;if(lv>1)t=t*.7+.3*t*t;t+=.09*Math.sin((p/6-u*1.3)*6.283);const i=t*(lv>1?5.6:4.6)-sh*.75-far*.7+(cr?(lv>1?1.3:2):0)+((a+b)&1?.1:-.1);if(lv<2&&i<.35)continue;const n=Math.max(0,Math.min(6,Math.round(i)));g.fillStyle=BSHT[n];g.fillRect(a+ox,b+oy,1,1);hot.set(a+','+b,n)}
 // 테두리는 검정 대신 검붉게, 둘레의 얼굴과 갈기에는 빛이 비친다
 if(ha)for(const[k,n]of hot){if(n<2)continue;const[a,b]=k.split(',').map(Number);for(let r=1;r<=(lv>1?3:2);r++)for(const[u,v]of[[r,0],[-r,0],[0,r],[0,-r],[r-1,r-1],[1-r,r-1],[r-1,1-r],[1-r,1-r]]){const z=(a+u)+','+(b+v);if(S.has(z))continue;S.add(z);g.globalAlpha=r===1?.62:r===2?.3:.15;g.fillStyle=r===1?'#8a2c10':'#ff8a2a';g.fillRect(a+u+ox,b+v+oy,1,1);g.globalAlpha=1}}
 return c});
// 큰 어금니: 몸 뒤, 몸 앞
function bsTusk(e,q,X,Y,f){const s=e.st;if(s==='dying')return;const A=bsA('m_tusk',q);if(!A)return;const live=G.live(e)&&s!=='down',st=e.ph3?2:e.ph2?1:0,pre=/[tT]ell$/.test(s),T=G.t,F=bsF(X,Y,f),m=bsM(e);
 // 발 디딜 때마다 땅이 갈라진다
 if(q!==m.q){const run=live&&/^g[37]$/.test(q)&&(s==='move'&&e.run||s==='act');if(run||q==='s7'&&m.q!=='s7'){m.L=m.L.filter(c=>G.t-c.t<c.n&&G.t>=c.t).slice(-5);m.L.push({x:X+f*(q==='g3'?-20:q==='g7'?26:14),y:Y+1,t:G.t,n:1.5+st*.5,v:Math.floor(HS(G.t*7,3)*4)})}m.q=q}
 // 성나면 엄니가 달아오른다. 쓰러지면 끝에만 식은 불빛이 남는다
 const fl=e.flash>0&&Math.floor(e.t*30)%2,ds=s==='down';if(st&&!fl&&(live||ds))put(bsTuskH(q,ds?1:st,pre||ds?0:Math.floor(T*(4+st*3))%6,!pre&&!ds),Math.round(X),Math.round(Y),f);
 if(!live)return;
 bsEye(F,A.ex,A.ey,st,BSO,T,pre);
 if(pre)return;
 // 달아오른 끝에서 불티와 아지랑이가 오른다
 if(st)for(const fa of[0,1]){let t=null;for(const z of A.tk)if(z[4]===fa&&(!t||z[2]>t[2]))t=z;if(t)for(let k=0;k<1+st*2;k++){const v=(T*(1.1+st*.2)+HS(k,17+fa))%1;bsAl(1-v*.7,()=>F(t[0]-1+Math.sin(T*6+k*2.3)*(1+v*2)-(e.run||s==='act'?v*12:0),t[1]-1-v*(7+st*5),1,v<.35?2:1,v<.3?'#fff0a0':v<.65?'#ffb03a':'#c8541c'))}}
 // 콧김: 두 줄기가 뿜어 나왔다가 피어오른다
 const P=1.5-st*.35,u=(T%P)/P;if(u<.62){const w=u/.62;for(let k=0;k<7+st*3;k++){const z=w-k*.055;if(z<=0||z>=1)continue;const g=k%2,R=2+z*(4+st*1.5),dx=A.nx+z*(20+st*7)*(1-z*.35)+HS(k,1)*3,dy=A.ny+(g?3:0)-z*z*(10+k%3*3)+HS(k,2)*2;bsAl((1-z)*.8,()=>{F(dx-R/2,dy-R/2,Math.max(1,Math.round(R)),Math.max(1,Math.round(R*.8)),k%3?'#ded6c8':'#fffaf0')})}}
 if(st>1)for(let k=0;k<4;k++){const v=(T*1.7+k*.25)%1;F(A.nx+v*13,A.ny-v*9+Math.sin(T*8+k*2)*2,1,1,k%2?'#ffe27a':'#ff9a30')}
 // 성나면 갈기 끝이 달아오른다
 if(st)for(let i=0;i<A.rim.length;i++){const[a,b]=A.rim[i],v=Math.sin(T*(3+st)-a*.22)+Math.sin(a*1.7+T*5)*.35,lo=i&1;if(v>(st>1?-.55:.55)+lo*.45)F(a,b,1,1,v>.95?'#ffe27a':v>.4?'#ff9a30':'#a84a1c')}
 if(st)for(let k=0;k<5+st*4;k++){const v=(T*(.8+st*.25)+HS(k,5))%1,a=A.mx-24+HS(k,6)*52;bsAl(1-v,()=>F(a+Math.sin(T*3+k)*2,A.my-18-HS(k,7)*12-v*(12+st*7),1,v<.4?2:1,v<.35?'#ffe27a':'#e0802c'))}}
// 이름 잃은 기사의 찢어진 망토. 모양마다 여덟 장을 한 번만 그려 두고 돌려 쓴다
const BSCP={i:[.3,.12,41,9,15],r:[1.0,.24,44,7,11],d:[1.4,.2,50,7,10],u:[-.5,.2,36,8,12],k:[1.05,.08,27,8,9]};
const bsCape=(m,p,st)=>get('bscp'+m+p+st,()=>{const[a0,am,L,w0,w1]=BSCP[m],W=132,H=112,ox=96,oy=46,c=new Array(W*H).fill(null),I=(X,Y)=>Math.round(Y+oy)*W+Math.round(X+ox),ph=p/8*Math.PI*2;let X=0,Y=0;for(let i=0;i<=L;i+=.5){const u=i/L,a=a0*(.45+.75*u)+Math.sin(ph-i*.17)*am*(.3+u*1.3),w=w0+u*w1;X-=Math.sin(a)*.5;Y+=Math.cos(a)*.5;for(let j=-w;j<=w;j+=.5){const n=j/w,s=Math.round((n+1)*4.5),lim=.66+.34*HS(s,7)+.05*Math.sin(ph+s);if(u>lim)continue;const hole=u>.45&&(Math.hypot((u-.62)*L,j-3)<2.2||Math.hypot((u-.74)*L,j+w*.45)<2.8);if(hole)continue;const fo=Math.sin(j*.95+ph*.5+u*3),q=I(X+Math.cos(a)*j,Y+Math.sin(a)*j),near=lim-u<.05+st*.03;c[q]=near&&HS(s,p)<.35+st*.3?(lim-u<.03?'#a5f5f8':'#58b4ec'):near?'#234f8d':fo>.55?'#8a2c3c':fo>-.25?'#5e1a2c':'#360a18'}}
 const o=c.slice();for(let i=W+1;i<c.length-W-1;i++)if(!c[i]&&(o[i-1]||o[i+1]||o[i-W]||o[i+W])&&![o[i-1],o[i+1],o[i-W],o[i+W]].some(v=>v==='#a5f5f8'||v==='#58b4ec'))c[i]=LINE;return toC({w:W,h:H,ox,oy,c})});
function bsKnB(e,q,X,Y,f){const s=e.st;if(s==='dying'||s==='born')return;const A=bsA('m_knight',q);if(!A)return;const st=e.ph3?2:e.ph2?1:0,T=G.t,live=G.live(e)&&!/^(down|corpse|eatme|intro)$/.test(s),m=/^k/.test(q)?'k':s==='dash'?'d':s==='move'&&e.run||s==='slash'?'r':s==='leap'?(e.t<.3?'r':'u'):'i',ax=A.hx-3,ay=A.hy+2;
 put(bsCape(m,Math.floor(T*(m==='d'?16:m==='r'?11:6))%8,live||s==='intro'?st:0),Math.round(X)+f*ax,Math.round(Y)+ay,f);
 // 성나면 머리의 불이 더 크게 탄다
 if(live&&st){const F=bsF(X,Y,f),n=st>1?3:2;for(let k=0;k<n;k++)flame4(Math.round(X)+f*(A.hx-6+k*(12/(n-1))),Y+A.hy-6,4+st,22+st*7+Math.sin(T*8+k*2)*4,['#a5f5f8','#72b6f3','#3a78c4','#234f8d'],T*1.1+k)}}
function bsKnF(e,q,X,Y,f){const s=e.st;if(s==='dying'||s==='born')return;const A=bsA('m_knight',q);if(!A)return;const st=e.ph3?2:e.ph2?1:0,cr=e.crack||0,T=G.t,F=bsF(X,Y,f),pre=/Tell$/.test(s),down=s==='down',live=G.live(e)&&s!=='intro';if(!G.live(e))return;
 // 금과 틈으로 푸른 불이 샌다. 갑옷이 깨질수록 많아진다
 const lv=Math.min(3,Math.max(st,cr));for(let i=0;i<A.ch.length;i++){const[a,b]=A.ch[i],v=Math.sin(T*(3+lv)-i*.45);if(v>.7-lv*.5)F(a,b,1,1,v>.8-lv*.15?'#d8f8ff':v>.3?'#72b6f3':'#2f6cb8')}
 for(let i=0;i<A.ga.length;i++){const h=HS(i,3);if(h<.22+lv*.2){const v=Math.sin(T*(4+h*5)+i);if(v>-.2)F(A.ga[i][0],A.ga[i][1],1,1,v>.75?'#a5f5f8':v>.3?'#58b4ec':'#234f8d')}}
 if(lv>0&&!pre)for(let k=0;k<lv*3;k++){const v=(T*1.5+HS(k,9))%1,p=A.ch[Math.floor(HS(k,8+Math.floor(T*1.5+HS(k,9)))*A.ch.length)];if(p)bsAl(1-v,()=>F(p[0]+Math.sin(T*6+k)*2,p[1]-v*13,1,v<.5?2:1,v<.4?'#d8f8ff':'#58b4ec'))}
 // 불꽃 속의 눈
 if(!down&&!/^s[236]$/.test(q)&&(st||pre)){const y=A.hy-8,X0=A.hx+A.side;for(const a of[-2,2]){F(X0+a,y,1,1,'#ffffff');const n=pre?6:2+st*2;for(let i=1;i<=n;i++)bsAl(1-i/(n+1),()=>F(X0+a-i,y-Math.round(i*.35),1,1,i<3?'#ffffff':'#d8f8ff'))}}
 // 서리 낀 검: 찬 김이 흘러내리고, 이따금 날이 번뜩인다
 const B=A.sw;if(B.length&&!down){if(!pre)for(let k=0;k<6+st*4;k++){const c=T*.8+HS(k,11),v=c%1,p=B[Math.floor(HS(k,Math.floor(c)+20)*B.length)];bsAl((1-v)*.75,()=>F(p[0]-v*4+Math.sin(T*3+k)*1.5,p[1]+3+v*13,v<.5?2:1,1,k%3?'#a5d8f4':'#f2fdff'))}
  const c=T*(pre?2.2:1)+.3,v=c%1;if(v<.32){const p=B[Math.floor(HS(Math.floor(c),13)*B.length)],n=v<.1||v>.22?1:3;F(p[0],p[1]-n,1,n*2+1,'#ffffff');F(p[0]-n,p[1],n*2+1,1,'#ffffff')}}
 // 발밑의 서리
 if(live&&!down&&!pre)for(let k=0;k<7+st*3;k++){const a=HS(k,15)*6.283,r=.5+HS(k,16)*.5,v=.5+.5*Math.sin(T*2+k*1.7);bsAl(.25+v*.5,()=>F(Math.cos(a)*24*r-1,Math.sin(a)*7*r+1,v>.6?2:1,1,k%2?'#c8f4ff':'#7cc4e8'))}}
// 먼저 진화한 자: 네 팔마다 다른 기운, 꿰맨 자국의 빛, 떠오르는 돌
const BSV=['#f6e2ff','#c98aff','#8a3ae0','#3c1660'];
// 보스가 나타나는 동안 장면을 한 번에 하나씩 미리 만들어 둔다(싸울 때 멈칫하지 않게)
const bsWm={};function bsWarm(k,mk){const n=bsWm[k]||0,L=Object.keys(NPD[k][1]);if(n<L.length){mk(L[n]);bsWm[k]=n+1}}
