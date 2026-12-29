// --- 쌍머리 오거: 초록 머리는 앞 주먹, 빨간 머리는 뒤 몽둥이. 땅의 고리도 머리 색을 따른다
const DUC={grn:['#9ad84a','#dcff9a'],red:['#ff5a3c','#ffb27a']};
const duoQ=(L,v)=>L[Math.max(0,Math.min(L.length-1,Math.floor(v)))];
function angry(X,Y,c,z=1){for(const[a,b,w,h]of[[-4,-2,3,1],[-2,-4,1,3],[1,-4,1,3],[1,-2,3,1],[-4,1,3,1],[-2,1,1,3],[1,1,1,3],[1,1,3,1]])fr(X+a*z-.5,Y+b*z-.5,w*z+1,h*z+1,'#1c0c10');for(const[a,b,w,h]of[[-4,-2,3,1],[-2,-4,1,3],[1,-4,1,3],[1,-2,3,1],[-4,1,3,1],[-2,1,1,3],[1,1,1,3],[1,1,3,1]])fr(X+a*z,Y+b*z,w*z,h*z,c)}
function drawDuo(e){bsWarm('m_ogre2',q=>get('og'+q,()=>toC(npF('m_ogre2',q))));const s=e.st,t=e.t,sp=e.ph3?1.24:e.ph2?1.12:1,fl=e.flash>.041||s==='dying'?'#fff3d6':s==='corpse'&&Math.floor(G.t*4)%2?'gold':'';let q='i',ox=0,oy=0;
 if(s==='intro')q=duoQ(['i','a2','a3','a4','a5','a3'],G.t*5%6);else if(s==='move'||s==='rock')q=s==='move'&&e.run?'y'+(1+Math.floor(G.t*10*sp)%8):s==='rock'&&t<.4?(t<.05?'q4':t<.1?'q6':'q8'):'i';
 else if(s==='rush')q='y'+(1+Math.floor(G.t*20)%8);else if(s==='rushTell'){q=duoQ(['v1','v2'],t*7%2);ox=Math.sin(t*66)*1.2}
 else if(s==='fistTell'){const T=(e.chain?.46:.68)/sp;q=duoQ(['v2','v3','v4','v5','v5'],t/T*5);ox=t>T*.6?Math.sin(t*62):0}else if(s==='fist')q=t<.04?'v6':t<.08?'v7':'v8';
 else if(s==='clubTell'){const T=(e.chain?.6:.88)/sp;q=duoQ(['c3','q1','q2','q3','q3'],t/T*5);ox=t>T*.6?Math.sin(t*62):0}else if(s==='club')q=t<.035?'q4':t<.09?'q6':'q8';
 else if(s==='rockTell')q=t<.2?'c3':'q0';else if(s==='bothTell'){const T=(e.again?.78:1.2)/sp;q=t<T*.2?'b2':'q0';ox=t>T*.55?Math.sin(t*66)*1.2:0;oy=t>T*.86?-3:0}else if(s==='both')q=t<.035?'q4':t<.09?'q6':'q8';
 else if(s==='argue')q=duoQ(['a2','a3','a4','a5','a4','a3'],G.t*8%6);else if(s==='bonk'){q='a3';ox=Math.sin(t*80)*2}else if(s==='down')q=t<.34?duoQ(['s2','s3','s4'],t*9):t>(e.ph3?3.45:4.05)?'s3':'s8';else if(s==='open')q=e.wall?(t<1.6?'s4':'s2'):'i';else if(s==='roar')q=duoQ(['a4','a5'],G.t*9%2);else if(s==='corpse'||s==='eatme'||s==='dying')q='s8';
 const c=w=>get('og'+q+(w||''),()=>toC(npF('m_ogre2',q),w)),X=e.x+ox,Y=e.y+1+oy,sit=s==='down'||s==='corpse'||s==='dying'||s==='eatme';
 if(fl==='#fff3d6'){put(c(),X,Y,e.face);FA=.5;put(c(fl),X,Y,e.face);FA=1}else put(c(fl),X,Y,e.face);bsDuF(e,q,X,Y,e.face);
 // 머리 위: 말다툼하는 동안 누가 화났는지, 둘이 함께 칠 때는 몸 아래가 빈다는 표시
 const hy=Y-101,hR=X-e.face*12,hG=X+e.face*6;
 if(s==='argue'){const b=Math.floor(G.t*6)%2;for(const[n,H,k]of[[e.ba,hR,'red'],[e.fa,hG,'grn']]){for(let i=0;i<2;i++){fr(H-6+i*7,hy-7,6,4,'#14181c');fr(H-5+i*7,hy-6,4,2,i<n?DUC[k][1]:'#4a4a50')}if(n>1)angry(H+(k==='red'?-3:4),hy-17+b,DUC[k][0],1.7)}}
 if(e.mad&&s==='bothTell'){angry(hR-3,hy-9,DUC.red[0],1.7);angry(hG+6,hy-9,DUC.grn[0],1.7)}
 if(s==='down'||s==='open'&&e.wall)starsAt(X,Y-(sit?92:96),24,e.wall?4:7);
 if(s==='corpse'&&G.food()===e)eatTip(e.x,e.y-104)}
function duoRing(X,Y,r,k,n){x.globalAlpha=.16+.22*n;for(let y=-Math.floor(r*.66);y<=r*.66;y+=1){const w=Math.sqrt(Math.max(0,r*r-(y*1.5)**2));fr(X-w,Y+y,w*2,1,DUC[k][0])}x.globalAlpha=1;for(let a=0;a<48;a++)if(a%4<3)fr(X+Math.cos(a*.131)*r-1,Y+Math.sin(a*.131)*r*.66-.5,2,1,a/48<n?DUC[k][1]:DUC[k][0])}
function duoMarks(){const e=G.lord();if(!e||!e.c.duo)return;const sp=e.ph3?1.24:e.ph2?1.12:1,D=DUOP;
 if(!G.live(e))return;if(e.st==='bothTell'){// 비어 있는 몸 아래로 모이는 화살표
  const k=(G.t*2.2)%1;for(const s of[-1,1])for(let i=0;i<4;i++){const a=e.x+s*(22-k*9+i),w=8-i*2;fr(a,e.y+13-w/2,1,w,'#fffbe6')}fr(e.x-12,e.y+19,24,1,'#fffbe6');fr(e.x-9,e.y+20,18,1,'#fffbe6')}}
// 떨어지는 바위
function duoOver(){const e=G.lord();if(!e||!e.c.duo)return;for(const q of e.rk||[])if(q.t>=0&&q.x!==undefined&&!q.on&&q.t>q.w-.42){const k=(q.t-q.w+.42)/.42,c=FX.r_boulder;x.save();x.translate(Math.round(q.x),Math.round(q.y-16-(1-k)*190));x.rotate(Math.floor(q.t*12)*Math.PI/2);x.imageSmoothingEnabled=false;x.drawImage(c.img,-c.ox,-c.oy);x.restore()}}
function onEv8(e){const p=G.p;switch(e.k){
 case'duoHit':F5('l_rock',e.x,e.y+2,e.f);burst(e.x,e.y-4,e.who==='red'?20:13,['#8a7a5c','#5f573f',DUC[e.who][0]],140,100);grit('lowpass',620*vr(),70,1.2,.4,.7,{rev:.4,crackle:true});tone('sine',e.who==='red'?82:104,24,.42,.62);break;
 case'duoAngry':nums.push({x:e.x,y:e.y,n:'!',c:DUC[e.who][1],z:2,t:0});tone('sawtooth',(e.who==='red'?130:190)*vr(),90,.26,.3,{form:[420,900],vib:24,dep:.2});break;
 case'duoMad':G.shake=6;for(const f of[88,132])tone('sawtooth',f*vr(),f*.7,.7,.36,{form:[300,760,1500],vib:20,dep:.2,rev:.4});break;
 case'duoBonk':tut.bonk=true;F5('pow',e.x-2,e.y-84);G.shake=12;burst(e.x,e.y-88,26,['#ffd84a','#fff3b8','#ff7a3a'],170,120);tone('square',330,90,.16,.3);tone('triangle',1320,660,.3,.24,{rev:.6});tone('sine',120,40,.36,.6);grit('bandpass',1400,300,1.6,.14,.6,{rev:.5});break;
 case'duoDown':F5('dirt',e.x,e.y+4,1,{low:1});G.shake=9;tone('sine',70,26,.5,.6);grit('lowpass',500,80,1,.4,.6,{rev:.4});banner('둘 다 쓰러졌습니다','지금 집중 공격하기',1.8,bossFace('duo'));break;
 case'duoThrow':burst(e.x,e.y,8,['#8a7a5c','#5f573f'],80,40);tone('sawtooth',150*vr(),230,.3,.3,{form:[400,900],vib:22,dep:.2});break;
 case'duoRock':F5('l_rocks',e.x,e.y+2);burst(e.x,e.y-4,12,['#8a7a5c','#b3a27c','#5f573f'],120,90);G.shake=Math.max(G.shake,4);grit('lowpass',900*vr(),110,1.2,.22,.5,{crackle:true});tone('sine',110*vr(),36,.22,.4);break;
 case'duoWall':F5('l_rock',e.x,e.y+2);F5('crit',e.x,e.y-60);burst(e.x,e.y-50,22,['#ffd84a','#8a7a5c','#fff3b8'],150,120);tone('sine',78,24,.5,.7);grit('lowpass',800,80,1.3,.4,.7,{rev:.5,crackle:true});break;
 case'duoDie':bubble={s:'"배고파…." "나도…."',t:0};G.stop=.25;G.shake=13;F5('pow',e.x,e.y-70);F5('dirt',e.x-26,e.y+4);F5('dirt',e.x+26,e.y+4);for(let i=0;i<3;i++)burst(e.x-22+i*22,e.y-30,14,['#ffd84a','#ff5a3c','#9ad84a'],150,150);for(const f of[92,138])tone('sawtooth',f,f*.45,1.5,.36,{form:[300,760],vib:6,dep:.1,rev:.8});banner('쌍머리 오거 처치',`${Math.floor(e.time/60)}분 ${Math.floor(e.time%60)}초`,2.8,bossFace('duo'));[196,262,330,392,523].forEach((f,i)=>snd(f,f,.32,'triangle',.07,.3+i*.13));persist();break;
 case'twoGet':banner(TWOH.name,TWOH.d,3.6,bossFace('duo'));[262,330,392,523].forEach((f,i)=>tone('triangle',f,f,.4,.14,{del:i*.12,rev:.5}));persist();break;
 case'two':nums.push({x:e.x,y:e.y-44,n:'!',c:'#dcff9a',z:2,t:0});tone('triangle',660*vr(),990,.14,.14);break}}
