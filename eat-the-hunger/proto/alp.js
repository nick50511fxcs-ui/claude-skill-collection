// --- 붉은 갈기: 붉은 늑대 그림을 도트 크기는 그대로 두고 두 배로 키운다(Scale2x). 갈기의 불씨와 눈빛은 코드로 그린다
function npX2(f){const{w,h,c}=f,W=w*2,H2=h*2,o=new Array(W*H2),g=(x,y)=>x<0||y<0||x>=w||y>=h?null:c[y*w+x];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=g(x,y),a=g(x,y-1),b=g(x+1,y),d=g(x-1,y),e=g(x,y+1),i=(y*2)*W+x*2;o[i]=d===a&&d!==e&&a!==b?a:p;o[i+1]=a===b&&a!==d&&b!==e?b:p;o[i+W]=e===d&&e!==b&&d!==a?d:p;o[i+W+1]=b===e&&b!==a&&e!==d?b:p}return{w:W,h:H2,ox:f.ox*2,oy:f.oy*2,c:o}}
const alC=(q,w,p)=>get('al'+q+(w||'')+(p?'p':''),()=>{if(p)return toC(npX2(npF('m_red',q)),w);const A=ALPT[q]||ALPT.i,E=A.e||ALPT.i.e;BSA['alpha|'+q]={ex:E[0],ey:E[1],rim:A.rim};return toC(npF('m_alpha',q),w)});
function drawAlpha(e){bsWarm('m_alpha',q=>alC(q));const T=e.t,s=e.st,fl=e.flash>.041||s==='dying'?'#fff3d6':s==='corpse'&&Math.floor(G.t*4)%2?'gold':'';let q=['i','i1','i2','i3'][Math.floor(G.t*5)%4],ox=0;const run=v=>'g'+(1+Math.floor(G.t*v)%8);/* 온몸을 뻗었다 모으는 질주 */
 if(s==='down')q=T<.08?'d0':T<.16?'d1':T<.24?'d2':T>3.1?'d1':'d',ox=T>2.8?Math.sin(T*70)*1.2:0;else if(s==='corpse'||s==='eatme'||s==='dying')q='d';else if(s==='move')q=run(e.rage>0?18:14);
 else if(s==='leapTell'){q=T<.12?'a1':'z1';ox=Math.sin(T*70)-e.face*Math.min(8,T*26)}else if(s==='leap')q=T<.04?'y1':T<.09?'y2':T<.14?'y3':T<.34?'y4':'v6';else if(s==='ripTell'){q='z1';ox=Math.sin(T*70)}else if(s==='rip')q=T<.07?'y3':run(22);else if(s==='swipeTell'){q=T<.07?'a1':T<.14?'y1':Math.floor(T*7)%2?'v0':'v1';ox=T>.14?Math.sin(T*60)*.7:0}else if(s==='swipe')q=T<.03?'v2':T<.06?'v3':T<.09?'v4':T<.13?'v5':'v6';
 else if(s==='howl'||s==='intro'&&T>.5){q=T%5<.12&&s==='howl'?'h0':Math.floor(T*9)%2?'h':'h1';ox=Math.sin(T*46)*.8}else if(s==='open')q=['i3','i1','i','i1'][Math.floor(T*6)%4];
 const X=e.x+ox,Y=e.y-e.z+1;
 bsAlB(e,q,X,Y,e.face);if(fl==='#fff3d6'){put(alC(q),X,Y,e.face);FA=.34;put(alC(q,fl),X,Y,e.face);FA=1}else put(alC(q,fl),X,Y,e.face);bsAlF(e,q,X,Y,e.face);
 // 갈기에서 떨어지는 불씨. 사나울수록 많아진다
 if(G.live(e)&&s!=='down')for(let k=0;k<(e.rage>0?16:e.ph3?11:e.ph2?7:4);k++){const h=(G.t*(.7+H(k,3)*.6)+k*.37)%1;x.globalAlpha=1-h;fr(X+e.face*(-6+H(k,5)*34)-e.face*h*16,Y-66-H(k,7)*22-h*24,2,2,k%3?'#ff7a3a':'#ffd070');x.globalAlpha=1}
 if(s==='down')starsAt(X+e.face*40,Y-46,15,5);
 // 울부짖기: 갈라지는 고리와 끊기까지 남은 만큼을 알리는 띠
 if(s==='howl'){const n=Math.min(1,e.brk/e.need),w=54,X0=Math.round(e.x-w/2),Y0=Math.round(e.y-124);for(let k=0;k<3;k++){const h=(T*1.1+k/3)%1;x.globalAlpha=.8*(1-h);const r=10+h*58,sx=e.x+e.face*50,sy=e.y-82;for(let j=-9;j<=9;j++){const u=j*.095-.35;fr(sx+e.face*Math.cos(u)*r-1.5,sy+Math.sin(u)*r-1.5,3,3,Math.abs(j)<4?'#fff3b8':Math.abs(j)<7?'#ffd070':'#ff7a3a')}x.globalAlpha=1}
  fr(X0-1,Y0-1,w+2,7,'#14181c');fr(X0,Y0,w,5,'#4a1c14');fr(X0,Y0,w*n,5,'#ffd84a');fr(X0,Y0,w*n,1,'#fff3b8');fr(X0,Y0+5,w*(1-T/2.6),1,'#ff5a3c')}
 if(s==='corpse'&&G.food()===e)eatTip(e.x,e.y-84)}
// 바닥의 예고: 덮칠 자리와 물고 달릴 길
// 진화의 씨앗: 보스에게서 솟아올라 맴돌다가 나에게 날아온다
let seedF=null;const SEEDT=2.5;
function drawSeed(){const q=seedF;if(!q)return;const p=G.p,t=q.t,k=Math.max(0,(t-1.7)/.8),e=k*k,h=Math.min(1,t/.5),X=q.x+(p.x-q.x)*e,Y=q.y-(18+Math.sin(h*1.57)*62+Math.sin(t*4)*3)*(1-e)-20*e;
 for(let i=0;i<8;i++){const a=i*.785+t*.9,r=9+Math.sin(t*5+i)*2;x.globalAlpha=.5*h;for(let j=0;j<6;j++)fr(X+Math.cos(a)*(r+j*3),Y+Math.sin(a)*(r+j*3),1.5,1.5,j<3?'#fff3b8':'#b6f04a')}x.globalAlpha=1;
 for(let i=0;i<10;i++){const u=(t*1.3+i*.1)%1;x.globalAlpha=1-u;fr(X+Math.sin(i*2.4+t*3)*(6+u*12),Y+u*22,1.5,1.5,i%2?'#c8f07a':'#ffe27a')}x.globalAlpha=1;
 const c=icon16('seed'),z=1;x.drawImage(c,Math.round(X-8*z),Math.round(Y-8*z),16*z,16*z)}
function stepSeed(dt){if(!seedF)return;const q=seedF;q.t+=dt;if(q.t>=SEEDT){const n=q.n;seedF=null;F5('stb',G.p.x,G.p.y+4,1,{low:1});F5('heal',G.p.x,G.p.y,1);burst(G.p.x,G.p.y-14,26,['#c8f07a','#ffe27a','#ffffff'],120,120);[523,659,784,1047].forEach((f,i)=>snd(f,f,.26,'triangle',.07,i*.08));tone('sine',130,260,.7,.35);banner('진화의 씨앗',n>6?'다음 차수가 열리면 씁니다':G.evos().some(e=>e.ok)?'이제 진화할 수 있습니다':`5성이 되면 ${n+1}차로 진화할 수 있습니다`,3.2,icon16('seed'))}}
function onEv7(e){const p=G.p;switch(e.k){
 case'map':seedF=null;break;
 case'seed':seedF={x:e.x,y:e.y,n:e.n,t:-.7};evoAt=Math.max(evoAt,G.t+6.5);[392,494,587].forEach((f,i)=>snd(f,f,.4,'sine',.06,.7+i*.12));break;
 case'alpHowl':{F5('ring',e.x,e.y,1,{low:1});G.shake=e.lite?4:7;tone('sawtooth',210,430,.4,.32,{form:[480,1000,2000],vib:6,dep:.05,rev:.8});tone('sawtooth',430,300,1.4,.36,{del:.38,form:[480,1000,2000],vib:5.5,dep:.06,rev:.9});break}
 case'alpLeap':grit('bandpass',420,1300,1.1,.16,.3);tone('sawtooth',120*vr(),75,.22,.22,{form:[380,900],vib:26,dep:.2});burst(e.x,e.y,10,['#8a7a5c','#5f573f'],90,60);break;
 case'alpLand':F5('l_rock',e.x,e.y+3);burst(e.x,e.y,16,['#8a7a5c','#c8301e','#5f573f'],130,80);tone('sine',90,30,.34,.55);grit('lowpass',700,110,1.1,.26,.5);break;
 case'alpRip':F5('l_claw',e.x+e.f*70,e.y,e.f);grit('bandpass',700,2200,1.1,.22,.32);tone('sawtooth',105*vr(),62,.34,.3,{form:[340,820],vib:30,dep:.22});break;
 case'alpClaw':F5(e.n>1?'l_claw':'l_claw2',e.x-e.f*24,e.y,e.f);grit('bandpass',1300,3200,1.2,.12,.34);tone('sawtooth',130*vr(),84,.16,.18,{form:[420,980],vib:28,dep:.2});break;
 case'alpBrk':tut.brk=true;F5('crit',e.x,e.y-30);F5('poof',e.x,e.y+2,1,{low:1});burst(e.x,e.y-34,24,['#ffd84a','#fff3b8','#ff7a3a'],150,120);tone('sawtooth',300,90,.4,.34,{form:[520,1200],vib:18,dep:.2});tone('sine',110,36,.4,.6);banner('울부짖음을 끊었습니다','',1.4);break;
 case'alpCall':F5('ring',e.x,e.y,1,{low:1});burst(e.x,e.y-20,20,['#ff7a3a','#c8301e','#ffd070'],140,120);tone('sawtooth',150,90,.6,.4,{form:[360,880],vib:24,dep:.22,rev:.5});break;
 case'alpDie':G.stop=.25;G.shake=12;F5('poof',e.x,e.y);F5('reap',e.x,e.y-14);for(let i=0;i<3;i++)burst(e.x-18+i*18,e.y-10,14,['#ff7a3a','#ffd070','#c8301e'],140,150);tone('sawtooth',240,70,1.3,.4,{form:[400,900,1800],vib:7,dep:.1,rev:.8});banner('붉은 갈기 처치',`${Math.floor(e.time/60)}분 ${Math.floor(e.time%60)}초`,2.6,bossFace('alpha'));[262,330,392,523].forEach((f,i)=>snd(f,f,.3,'triangle',.07,.3+i*.12));persist();break}}
