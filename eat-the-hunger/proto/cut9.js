// --- 9차 보스 컷씬: 말을 걸면 인간 왕이 시간의 군주로 변하고, 쓰러뜨리면 붉은 배경에서 무릎이 꺾이고 별이 꺼진다
// 장면: [그림, 길이, 순간]. 그림은 cs9(A~F)와 보스 그림(k, r, c)
// '*'는 이어지는 실루엣 장면(C9F, 변신 초당 24장, 처치 15장)
const C9={in:[['A0',.8],['A1',.55],['A2',.5,'str0'],['A3',.3,'crk0'],['A4',.42],['A3',.16],['A4',.3,'str0'],['A5',.14,'crk0'],['A6',.13],['A7',.13],['A8',.95,'tear0'],['-',.6,'black'],['*i',11.15,'red']],out:[['*o',9.5,'slash']]};
// 이어지는 장면 안의 순간: 살이 갈라지고 뼈가 어긋나는 때와 소리, 흔들림
const C9E={in:[[0.677,'bone',0.55],[0.917,'bend',0.55],[1.792,'pop',1],[2.177,'bone',0.8],[2.417,'bend',0.8],[2.677,'bone',0.6],[2.917,'bend',0.6],[3.833,'slam',1],[4.917,'pop',1],[5.593,'bone',0.7],[5.833,'bend',0.7],[6.667,'slam',0.8],[7.292,'pop',1],[7.593,'bone',1],[7.833,'neck',1],[8.468,'bone',0.9],[8.708,'neck',0.9],[9.208,'pop',1],[9.343,'bone',0.8],[9.583,'bend',0.8],[10.0,'lock',1],[10.35,'eye',1],[10.6,'dark',1]],
out:[[1,'cut',1],[1.5,'gash',.7],[2.05,'gash',.8],[2.75,'gash',.9],[3.3,'groan',1],[4.12,'fall',1],[5.3,'last',1],[6.3,'last',.8],[6.95,'out',1],[7.25,'bow',1]]};
const C9L={};for(const k in C9){let t=0;C9L[k]=C9[k].map(q=>{const r=[t,...q];t+=q[1];return r});C9L[k].T=t}
let c9=null,c9F=0,c9C='#000000';const c9On=()=>!!c9;
function c9Go(k,fn){c9={k,t:0,i:-1,fn,p:[],sh:0,fl:0,fc:'#ffffff',red:0,z:k==='in'?2:1,cx:0,hold:0,sk:!!tut['C9:'+k],dk:0,ev:{},ei:0,an:0,av:0,crk:0,sl:0};while(AC&&fleshWarm());if(k==='out')c9.red=1;held.clear();press.clear()}
function c9End(){const q=c9;c9=null;tut['C9:'+q.k]=true;tutSave();c9F=q.k==='in'?.35:.8;c9C='#000000';held.clear();press.clear();q.fn?.()}
const c9R=(a,b)=>a+Math.random()*(b-a);
function c9Sp(n,X,Y,v,o={}){for(let i=0;i<n;i++){const a=o.a===undefined?c9R(0,6.283):o.a+c9R(-1,1)*(o.w??.6),s=v*c9R(.35,1);c9.p.push({x:X+c9R(-1,1)*(o.r||4),y:Y+c9R(-1,1)*(o.r||4),vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:o.g??240,l:c9R(.4,1)*(o.l||.8),t:0,s:c9R(o.s0||1,o.s||4)|0,c:o.c||'#0e0b10',k:o.k||0,a:c9R(0,6.28)})}}
// 변신 중에는 음악도 울음도 없다. 고요하다가 뼈가 꺾이고 살이 터질 때만 짧고 세게 난다. 몸이 커질수록 낮고 무겁다
function c9Ev(k,v=1,X=0,Y=0,A=0){const q=c9,S=(n,f)=>{if(!calm)q.sh=Math.max(q.sh,n);if(f){q.fl=calm?0:f;q.fc='#ff6a58'}},L=C9L[q.k][q.i],big=q.k==='in'?Math.min(1,(L?.[1]==='*i'?q.t-L[0]:0)/8.5):1,r=1.1-.34*big,pn=c9R(-.22,.22);q.ev[k]=q.t;
 if(k==='str0'&&!q.ev.h0){q.ev.h0=1;fles('heart',.95)}if(k==='crk0')S(1.5);if(k==='tear0'){fles('heart',1.05,1.06);S(2.5)}
 if(k==='red'){q.red=1;S(6)}
 if(k==='bone')fles('bone',.85*v,r,{pan:pn})
 if(k==='slash')q.red=1;

 if(k==='bend')S(3+2*big)
 if(k==='neck')S(5)
 if(k==='lock'){S(4);punch(74,28,.34,.4)}
 // 팍! 한 번에 튀어나온다
 if(k==='pop'){S(12,.05);fles('pop',1.05,1.04-.12*big,{pan:pn})}
 if(k==='slam'){S(8);punch(92,28,.3,.8*v)}
 // 처치
 if(k==='cut'){S(13,.12);q.fc='#ffffff';q.sl=.5;punch(100,24,.7,1,{rev:.3});fles('pop',1,.8);c9Sp(34,4,-88,210,{r:14,s:5,a:-.5,w:1.2})}
 if(k==='gash'){fles('bone',.7*v,.78,{pan:pn});punch(78,30,.22,.5*v);S(4);c9Sp(12,c9R(-20,24),-80,120,{r:8,s:4})}
 if(k==='groan'){tone('sawtooth',70,38,1.9,.2,{at:.22,form:[210,430],vib:4,dep:.015,rev:.35});tone('sine',55,30,2.1,.4,{at:.2,rev:.3})}
 if(k==='fall'){S(13);punch(62,20,.95,1,{rev:.35});fles('bone',.6,.7);c9Sp(34,6,-2,170,{a:-1.57,w:1.45,r:48,s:5,g:300})}
 if(k==='last'){tone('sine',50,30,.26,.6*v,{rev:.2});tone('sine',44,27,.3,.42*v,{del:.2,rev:.2})}
 if(k==='out'){q.ev.ash=q.t+.75;tone('sine',58,24,2.6,.5,{at:.02,rev:.4});tone('triangle',87,82,2.8,.1,{at:.3,rev:.4});tone('triangle',92.5,87,2.8,.08,{at:.3,rev:.4})}
 if(k==='bow'){fles('bone',.3,.8);punch(54,24,.4,.4,{rev:.2});S(3)}}
function c9Step(dt){const q=c9,L=C9L[q.k];q.t+=dt;while(q.i+1<L.length&&L[q.i+1][0]<=q.t){q.i++;if(L[q.i][3])c9Ev(L[q.i][3])}{const E=C9E[q.k],u=q.t-L[q.i][0];if(L[q.i][1][0]==='*')while(q.ei<E.length&&E[q.ei][0]<=u)c9Ev(...E[q.ei++].slice(1))}
 q.sh=Math.max(0,q.sh-dt*22);q.fl=Math.max(0,q.fl-dt);q.stk=Math.max(0,(q.stk||0)-dt);q.sl=Math.max(0,q.sl-dt);const f=L[q.i][1];
 q.z=f[0]==='*'?1:2;q.cx=0;q.an+=(q.k==='in'?q.ev.red&&q.t-q.ev.red<9?-.8:-.32:q.ev.out?0:.22)*dt;
 if(q.red&&!q.ev.out&&Math.random()<dt*22)q.p.push({x:c9R(-190,190),y:c9R(-10,8),vx:c9R(-6,6),vy:-c9R(14,44),g:-8,l:c9R(1.4,3),t:0,s:c9R(1,3)|0,c:Math.random()<.3?'#c01a20':'#0e0b10',k:1,a:c9R(0,6)});
 // 상처에서 떨어지는 검은 피, 꺼진 뒤 몸에서 날리는 재
 if(q.ev.cut&&!q.ev.out&&Math.random()<dt*20)q.p.push({x:c9R(-34,44),y:q.ev.fall?-c9R(18,60):-c9R(50,96),vx:c9R(-8,12),vy:c9R(0,20),g:260,l:.8,t:0,s:c9R(1,3)|0,c:Math.random()<.35?'#d8202a':'#0e0b10',k:0,a:0});
 if(q.ev.ash<q.t&&Math.random()<dt*70){const u=Math.random();q.p.push({x:-120+u*190,y:-6-Math.max(0,1-Math.abs(u-.75)*1.5)*104*c9R(.5,1),vx:-c9R(10,34),vy:-c9R(8,30),g:-5,l:c9R(1,2.2),t:0,s:c9R(1,3)|0,c:'#0e0b10',k:1,a:c9R(0,6)})}
 for(const p of q.p){p.t+=dt;p.x+=(p.vx+(p.k?Math.sin(p.t*3+p.a)*8:0))*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;if(p.y>0&&p.vy>0&&p.g>0){p.y=0;p.vy*=-.3;p.vx*=.5}}q.p=q.p.filter(p=>p.t<p.l);
 const h=keyDn.has('Space')||keyDn.has('Enter')||[...keyDn].some(c=>keyset.b[c]==='atk');if(q.sk&&q.t>.4){q.hold=h?q.hold+dt:0;if(q.hold>.7)return c9End()}
 if(q.t>=L.T)c9End()}
// 배경: 거꾸로 도는 거대한 시계
function c9Bg(q,v){const W=VW,H=VH;x.setTransform(PX,0,0,PX,0,0);x.fillStyle=v.b;x.fillRect(0,0,W,H);if(v.d){const cx=W/2,cy=104,R=94;x.drawImage(get('c9ri'+v.d,()=>{const c=cv(W,H),g=c.getContext('2d');g.fillStyle=v.d;for(let i=0;i<240;i++){const a=i*Math.PI/120;for(const r of[R,R-13])g.fillRect(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r),2,2)}for(let i=0;i<12;i++){const a=i*Math.PI/6;for(let r=R-10;r<R-2;r++)g.fillRect(Math.round(cx+Math.cos(a)*r-1),Math.round(cy+Math.sin(a)*r-1),i%3?2:4,i%3?2:4)}return c}),0,0);x.fillStyle=v.d;
  for(const[a,l,w]of[[q.an-1.571,R-22,3],[q.an/12-1.571,R-48,5]])for(let r=-10;r<l;r++)x.fillRect(Math.round(cx+Math.cos(a)*r-w/2),Math.round(cy+Math.sin(a)*r-w/2),w,w)}
 // 가장자리로 갈수록 점이 촘촘해지며 어두워진다
 if(v.e){x.drawImage(get('c9vg'+v.e,()=>{const c=cv(W,H),g=c.getContext('2d'),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];g.fillStyle=v.e;for(let y=0;y<H;y+=2)for(let X=0;X<W;X+=2){const d=Math.hypot((X-W/2)/(W*.56),(y-104)/(H*.66)),k=(d-.62)*1.9;if(k*16>B[(y/2%4)*4+X/2%4]+.5)g.fillRect(X,y,2,2)}return c}),0,0)}
 // 검은 화면: 왕의 발밑에만 옅은 빛이 고인다
 if(v.l>0){x.globalAlpha=v.l;x.drawImage(get('c9sp',()=>{const c=cv(W,H),g=c.getContext('2d'),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(const[C,r]of[['#120c1e',1],['#1c132c',.62]]){g.fillStyle=C;for(let y=0;y<H;y+=2)for(let X=0;X<W;X+=2){const d=Math.min(Math.hypot((X-W/2)/(130*r),(y-206)/(22*r)),Math.hypot((X-W/2)/(74*r),(y-120)/(110*r)));if((1.05-d)*22>B[(y/2%4)*4+X/2%4]+.5)g.fillRect(X,y,2,2)}}return c}),0,0);x.globalAlpha=1}}
function c9Zig(X,Y,a,n,l,c,w){x.fillStyle=c;for(let i=0;i<n;i++){const b=a+(H(i,X|0)-.5)*2.1;for(let r=0;r<l;r+=.5)x.fillRect(Math.round(X+Math.cos(b)*r),Math.round(Y+Math.sin(b)*r),w,w);X+=Math.cos(b)*l;Y+=Math.sin(b)*l}}
// 실루엣 한 장 풀기: 위 줄과 달라진 곳만 적혀 있다
const C9I={};{for(let i=0;i<C9C.length;i++)C9I[C9C[i]]=i}
function c9Dec(k,i){const N=C9C.length,M=N-C9H,W=384,H=204,I=new ImageData(W,H),D=new Uint32Array(I.data.buffer);C9F[k][i].split(' ').forEach((s,l)=>{if(!s)return;const b=new Uint8Array(W*H);let p=0,on=0;for(let j=0;j<s.length;){let n=C9I[s[j++]];if(n>=M)n=M+(n-M)*N+C9I[s[j++]];if(on)for(let e=p+n;p<e;p++)b[p]=1;else p+=n;on^=1}
  const C=[0xff100b0e,0xff221ec8,0xff587aff][l];for(let q=0;q<W*H;q++){if(q>=W)b[q]^=b[q-W];if(b[q])D[q]=C}});return I}
const C9R={i:24,o:15},c9S={k:'',c:null};
function c9Sil(k,u){const n=C9F[k].length,i=Math.max(0,Math.min(n-1,Math.floor(u*C9R[k]))),id=k+i;if(!c9S.c)c9S.c=cv(384,204);if(c9S.k!==id){c9S.k=id;c9S.c.getContext('2d').putImageData(c9Dec(k,i),0,0)}return c9S.c}
function c9Draw(){const q=c9,L=C9L[q.k],[t0,f,d]=L[Math.max(0,q.i)],u=q.t-t0,cal=calm?0:1,GY=204;x.imageSmoothingEnabled=false;
 const run9=f[0]==='*',lerp=(a,b,k)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join()+')',ST=v=>Math.round(v*6)/6,cl=v=>Math.min(1,Math.max(0,v)),dk=q.ev.dark?cl((q.t-q.ev.dark)/.7):q.ev.out?cl((q.t-q.ev.out)/2.2)*.5:0;
 const sh=q.sh*cal,sx=Math.round(c9R(-.5,.5)*sh),sy=Math.round(c9R(-.5,.5)*sh*.7),z=q.z,tf=()=>x.setTransform(PX*z,0,0,PX*z,Math.round((VW/2+sx)*PX),Math.round((GY+sy)*PX));
 if(!q.red&&q.k==='in')c9Bg(q,{b:'#050308',l:f==='-'?0:cl((q.t-.4)/.5)});else{q.red=1;const k=ST(dk),E=[10,3,6];c9Bg(q,{b:lerp([126,13,20],E,k),d:k<.95?lerp([108,10,17],E,k):0,e:lerp([92,8,15],E,k)})}
 tf();let E=null;const dots=w=>{for(const p of q.p){if(w>=0&&p.k!==w)continue;const s=p.s;x.globalAlpha=p.k?Math.min(1,(p.l-p.t)*2):1;x.fillStyle=p.c;x.fillRect(Math.round(p.x-s/2),Math.round(p.y-s/2),s,p.k?s+1:s)}x.globalAlpha=1};
 if(run9&&q.k==='in')dots(1);// 불티는 몸 뒤로 지나간다
 if(run9){x.drawImage(c9Sil(f[1],u),-VW/2,18-GY);
  // 다 자란 몸에 눈과 별이 켜진다. 처치에서는 별이 뛰다가 꺼진다
  if(q.k==='in'&&q.ev.eye){const a=q.t-q.ev.eye,p=cl(a*5)*(.75+.25*Math.sin(q.t*14)),X=14;x.globalAlpha=p;x.fillStyle='#ff2a22';x.fillRect(X+25,-130,8,1);x.fillRect(X+26,-129,7,2);x.fillStyle='#ffe0c0';x.fillRect(X+29,-129,3,1);x.fillStyle='#ffb43a';x.fillRect(X+17,-107,9,2);x.fillRect(X+20,-110,2,9);x.globalAlpha=1;x.fillStyle='#fff6d0';x.fillRect(X+20,-107,3,3)}
  if(q.k==='out'&&!q.ev.out&&u>.02){const b=q.ev.last?Math.max(0,1-(q.t-q.ev.last)*2):0,p=(q.ev.fall?.3+.7*b:.8+.2*Math.sin(q.t*20))*(q.ev.gash&&!q.ev.fall?(Math.sin(q.t*47)>-.2?1:.25):1),fk=q.ev.fall?1:cl((u-2.2)/1.9),X=Math.round(35+fk*17),Y=Math.round(-107+fk*42);x.globalAlpha=p;x.fillStyle='#ffb43a';x.fillRect(X-4,Y,9,2);x.fillRect(X-1,Y-3,2,9);x.fillStyle='#fff6d0';x.fillRect(X-1,Y,3,3);x.globalAlpha=1}
 }else if(f!=='-'){const a=cl((q.t-.45)/.4),c=npC('cs9','q'+f),tr=q.ev.tear0?Math.round(Math.sin(q.t*70)*.8*cal):0;x.globalAlpha=a;x.drawImage(c,tr-c.ox,-c.oy);x.globalAlpha=1;const s=CSS9[f]||[11,-45];E=[tr+s[0],s[1]];
   const g=cl((q.t-1.8)/3);/* 몸이 갈라지며 새어 나오는 빛 */if(g>0){const m=get('c9crk',()=>cv(110,90)),b=m.getContext('2d'),ox=x;b.globalCompositeOperation='source-over';b.clearRect(0,0,110,90);x=b;for(let i=0;i<9;i++){const a=i*.7+.2,n=Math.floor(g*7*(.6+H(i,2)*.6));c9Zig(55+s[0],85+s[1],a,n,5,i%3?'#d8202a':'#ff8a5a',1)}x=ox;/* 몸 위의 금만 남긴다 */b.globalCompositeOperation='destination-in';b.drawImage(c,55-c.ox,85-c.oy);x.globalAlpha=.75+.25*Math.sin(q.t*19);x.drawImage(m,tr-55,-85);x.globalAlpha=1}}
 // 별: 어둠 속에서 혼자 빛난다
 if(!q.red){const g=Math.max(0,(q.t-.8)/4),E2=E||[16,-40],s=f==='-'?1+u*3:1+g*2+Math.sin(q.t*9)*.5*g;x.globalAlpha=f==='-'?Math.max(0,1-u*1.4):Math.min(1,g*2);x.fillStyle='#ffb43a';x.fillRect(E2[0]-s*2,E2[1],s*4+1,1);x.fillRect(E2[0],E2[1]-s*2,1,s*4+1);x.fillStyle='#fff6d0';x.fillRect(E2[0]-1,E2[1]-1,3,3);x.globalAlpha=1}
 dots(run9&&q.k==='in'?0:-1);
 x.setTransform(PX,0,0,PX,0,0);
 // 마지막 일격이 화면을 가른다
 if(q.sl>0){const k=q.sl/.5,w=k>.6?10:10*k/.6;for(let i=-230;i<=230;i++){const v=Math.abs(i)/230,h=w*(1-v);if(h<.5)continue;const a=VW/2+i,b=112-i*.42;x.fillStyle='#ff5a48';x.fillRect(a,b-h,2,h*2);x.fillStyle='#ffffff';x.fillRect(a,b-h/2,2,h)}}
 if(q.fl>0){x.globalAlpha=Math.min(.9,q.fl*9);x.fillStyle=q.fc;x.fillRect(0,0,VW,VH);x.globalAlpha=1}
 // 끝은 검게 이어진다. 처치 장면은 검은 화면에서 열린다
 const T=L.T,a=Math.max(0,(q.t-T+(q.k==='in'?.25:.9))/(q.k==='in'?.25:.9),q.k==='out'?1-q.t/.3:0);if(a>0){x.globalAlpha=Math.min(1,a);x.fillStyle='#000';x.fillRect(0,0,VW,VH);x.globalAlpha=1}
 const b=Math.min(1,q.t*4)*18;x.fillStyle='#000';x.fillRect(0,0,VW,b);x.fillRect(0,VH-b,VW,b);blit([0,0,VW*PX,VH*PX])}
function c9Top(){if(c9F<=0||!run)return;x.setTransform(PX,0,0,PX,0,0);x.globalAlpha=Math.min(1,c9F/.35);x.fillStyle=c9C;x.fillRect(0,0,VW,VH);x.globalAlpha=1}
function c9UI(){c9Tip();X.imageSmoothingEnabled=false;X.drawImage(U,0,0,UW*uk,UH*uk)}
function c9Tip(){const q=c9;if(!q.sk||q.t<.8)return;const w=128,X=UW-w-10,Y=UH-26;T('스페이스 길게 눌러 건너뛰기',UW-12,Y+4,{f:9,a:'r',c:'#b8a8a8'});if(q.hold>0){box(X,Y+18,w,3,'#2a1a1e');box(X,Y+18,Math.round(w*Math.min(1,q.hold/.7)),3,'#ffd84a')}}
// 싸우기 전에는 인간 왕으로 서 있다
let c9W=null;function c9Warm(){if(!c9W)c9W=[...new Set(C9.in.map(q=>q[0]).filter(f=>f[0]==='A'))];/* 대화하는 동안 그림과 소리를 하나씩 미리 만든다 */const f=c9W.shift();if(f)npC('cs9','q'+f);else fleshWarm()}
function c9King(e){c9Warm();const c=npC('cs9',Math.sin(G.t*1.6)>.3?'qA1':'qA0');shadow(e.x,e.y,15);put(c,e.x,e.y,e.face)}
// 쓰러진 뒤: 컷씬에서 꺼진 별 그대로, 가슴의 별을 식은 돌빛으로
function c9Dead(){return get('c9dead',()=>{const o=npC('m_elder','k7'),c=cv(o.width,o.height),g=c.getContext('2d');c.ox=o.ox;c.oy=o.oy;g.drawImage(o,0,0);const I=g.getImageData(0,0,c.width,c.height),d=I.data;for(let i=0;i<d.length;i+=4){const X=(i>>2)%c.width,Y=(i>>2)/c.width|0,r=d[i],b=d[i+2];if(d[i+3]&&X>=108&&X<=146&&Y>=21&&Y<=58&&(r>b+45||r>225&&Math.hypot(X-131,Y-37)<11)){const v=r>225?66:46;d[i]=v;d[i+1]=v-8;d[i+2]=v+4}}g.putImageData(I,0,0);return c})}
