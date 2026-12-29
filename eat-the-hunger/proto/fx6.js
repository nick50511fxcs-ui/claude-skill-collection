// --- 6차 이펙트와 얼어붙은 거인
Object.assign(PAL4,{lich:['#f4e8ff','#c684ff','#7a30c0','#2c1050'],ifrit:['#fffbd0','#ffc83a','#f0601c','#7a1c14'],priest:['#f4ffff','#96e8f8','#3cb0dc','#1c5a90'],obs:['#ecc8ff','#9a48ec','#3c1660','#140820'],nuc:['#ffffff','#ffd0f0','#e060b0','#6a1c60']});
let shaken=0,bites=[],cryB=[];const clear6=()=>{shaken=0;bites=[];cryB=[]};
const SFX6={beam(){tone('sawtooth',210,620,1,.3,{form:[700,2200],vib:30,dep:.08,rev:.5});tone('sine',55,48,1,.45);grit('bandpass',2600,1400,2,1,.22,{rev:.4})},
 boom(){grit('lowpass',1200*vr(),80,1.1,.55,.7,{rev:.5});tone('sine',105*vr(),28,.5,.6)},
 ice(){grit('highpass',5200*vr(),2400,2.5,.28,.4,{rev:.6,crackle:true});tone('triangle',1650*vr(),700,.3,.16,{rev:.7});tone('sine',96,40,.25,.4)},
 fire(){grit('lowpass',1700*vr(),240,1.2,.7,.55,{crackle:true,rev:.35});tone('sine',90,38,.4,.4)},
 dark(){[147,175,220].forEach((f,i)=>tone('sine',f*vr(.02),f*1.5,.7,.11,{del:i*.06,vib:6,dep:.08,rev:.8}));grit('bandpass',500,1500,2,.7,.16,{rev:.6})},
 cut(){grit('highpass',4600*vr(),1800,1.6,.09,.3);tone('triangle',2100*vr(),800,.08,.1)},
 reap(){grit('bandpass',900*vr(),3200,1.4,.24,.42,{rev:.5});tone('sawtooth',260*vr(),70,.35,.24,{form:[400,1100],rev:.6})},
 gallop(){for(let i=0;i<4;i++){tone('sine',130*vr(),52,.07,.4,{del:i*.075});grit('lowpass',800*vr(),200,1.4,.06,.35,{del:i*.075})}},
 needle(){for(let i=0;i<6;i++)grit('highpass',(4200+i*260)*vr(),2600,2.4,.045,.2,{del:i*.018})},
 roar(){tone('sawtooth',120*vr(),62,.7,.4,{form:[320,760],vib:24,dep:.2,rev:.5});tone('sawtooth',180*vr(),96,.6,.2,{form:[500,1100],vib:31,dep:.15})},
 acid(){grit('bandpass',900*vr(),420,2.5,.45,.35,{crackle:true,rev:.3});tone('sine',260*vr(),90,.3,.2,{vib:14,dep:.3})},
 wing(){for(let i=0;i<3;i++)grit('lowpass',700*vr(),220,1.2,.12,.4,{del:i*.13})},
 pop(){for(let i=0;i<6;i++)tone('sine',(320+i*90)*vr(),760+i*60,.09,.14,{del:i*.022,rev:.3})},
 glass(){for(let i=0;i<9;i++)tone('triangle',(2400+i*330)*vr(),1500,.12,.09,{del:i*.022,rev:.6});grit('highpass',5600,2000,1.4,.4,.5,{rev:.5});tone('sine',88,30,.5,.6)},
 horn(){[196,294,392].forEach((f,i)=>tone('sawtooth',f,f,.65-i*.08,.16,{del:i*.12,form:[600,1500],vib:5,dep:.03,rev:.6}))},
 volley(){for(let i=0;i<9;i++){grit('bandpass',2600*vr(),900,2,.07,.22,{del:i*.05});tone('triangle',380*vr(),170,.06,.1,{del:i*.05})}},
 dig(){grit('lowpass',560*vr(),110,1.6,.32,.65,{crackle:true,rev:.3});tone('sine',84*vr(),34,.25,.45)},
 bell(o){const f=[294,262,220][(o.n||1)-1];for(const[m,g,d]of[[1,.4,1.8],[2.01,.22,1.2],[2.98,.14,.8],[4.2,.08,.5]])tone('sine',f*m,f*m*.998,d,g,{rev:.8});grit('bandpass',1800,900,3,.05,.3)}};
function onEv6(e){const p=G.p;switch(e.k){
 case'fx':F5(e.n,e.x,e.y,e.f||1,{low:e.low,d:e.d,r:e.r,...(e.s?{s:e.s}:{}),...(e.n==='eyebeam'?{on:p,ox:e.f*12,dy:-3}:{})});break;
 case's6':SFX6[e.s]?.(e);break;
 case'fall4':if(e.f4==='icic'){F5('icebr',e.x,e.y+3);burst(e.x,e.y,8,['#ffffff','#b0e4f8','#5a9cc4'],110,90);SFX6.ice()}break;
 case'icic':F5(BD()?'l_ices':'icebr',e.x,e.y+3);burst(e.x,e.y,8,['#ffffff','#b0e4f8','#5a9cc4'],110,90);if(!(shaken>G.t)){shaken=G.t+.07;grit('highpass',4800*vr(),2200,2.5,.16,.28,{rev:.5,crackle:true});tone('triangle',1500*vr(),600,.16,.1,{rev:.6})}break;
 case'iceBurst':F5('icebr',e.x,e.y+3);if(!(shaken>G.t)){shaken=G.t+.08;SFX6.ice()}break;
 case'encore':nums.push({x:e.x,y:e.y-44,n:'!',c:'#ffd84a',z:3,t:0});[523,659,784].forEach((f,i)=>tone('triangle',f,f,.18,.14,{del:i*.05,rev:.4}));break;
 case'skullBite':bites.push({x:e.x,y:e.y,f:e.f,t:0});F5('clawb',e.x-e.f*14,e.y+4,e.f);grit('bandpass',1400*vr(),500,2.4,.08,.35);tone('sawtooth',190*vr(),110,.09,.16,{form:[500,1100]});break;
 case'moonDrain':drains.push({L:e.L,t:0,red:1});tone('sine',330*vr(.03),220,.3,.12,{vib:8,dep:.1,rev:.6});break;
 case'lance':grit('lowpass',620*vr(),180,1.3,.14,.2);if(e.y<130)SFX6.gallop();break;
 case'titRoar':G.shake=Math.max(G.shake,e.lite?5:11);for(let i=0;i<(e.lite?1:4);i++)waves.push({x:e.x-34,y:e.y-20,q:1.5+i*.5,t:-i*.1});tone('sawtooth',62*vr(),40,e.lite?.6:1.5,.6,{form:[210,520,1200],vib:17,dep:.22,rev:.8});tone('sawtooth',94*vr(),58,e.lite?.5:1.3,.3,{form:[300,760],vib:23,dep:.16,rev:.7});grit('lowpass',700,110,1.1,e.lite?.5:1.4,.5,{rev:.7});break;
 case'titSlam':F5('l_ice',e.x,e.y+2);waves.push({x:e.x,y:e.y,q:1.2,t:0});burst(e.x,e.y,22,['#ffffff','#b0e4f8','#6a94b0'],150,130);SFX6.boom();SFX6.ice();break;
 case'titSweep':grit('lowpass',900*vr(),200,1,.5,.7,{rev:.5});tone('sawtooth',110,50,.45,.3,{form:[260,620],rev:.4});break;
 case'titWind':grit('bandpass',600,1300,1.3,3.4,.4,{rev:.7});tone('sine',300,420,3.2,.08,{vib:3,dep:.25,rev:.8});break;
 case'climb':tut.climb=true;burst(e.x,e.y,10,['#ffffff','#b0e4f8'],90,120);for(let i=0;i<4;i++){grit('bandpass',1300*vr(),600,2.4,.06,.35,{del:i*.07});tone('triangle',(240+i*70)*vr(),200,.06,.12,{del:i*.07})}break;
 case'hop':burst(p.x,p.y,12,['#ffffff','#b0e4f8'],100,60);grit('lowpass',700,160,1.3,.14,.5);tone('sine',110,45,.15,.4);break;
 case'shakeTell':nums.push({x:e.x+6,y:e.y-40,n:'!',c:'#ff5a3c',z:3,t:0});tone('square',620,620,.08,.1);tone('square',620,620,.08,.1,{del:.12});break;
 case'fling':G.shake=8;SFX6.boom();F5('slam',p.x,p.y+2);break;
 case'crysBreak':for(let i=0;i<3;i++)F5('icebr',e.x-14+i*14,e.y+14-i*6,i%2?-1:1,{d:i*.05});F5('diamond',e.x,e.y+22);burst(e.x,e.y,40,['#ffffff','#9beaff','#3cc4e4','#1c5a90'],230,190);cryB.push({x:e.x,y:e.y,t:0});SFX6.glass();SFX6.boom();nums.push({x:e.x,y:e.y-20,n:e.n+'/3',c:'#9beaff',z:3,t:0});break;
 case'titDie':G.stop=.35;G.shake=16;bubble={s:'따뜻하구나… 이제야… 봄인가.',t:0};{const[a,b]=[TITAN.x+TITAN.cry[2][0],136-TITAN.cry[2][1]];burst(a,b,50,['#ffffff','#9beaff','#3cc4e4'],260,210);F5('diamond',a,b+24);F5('frost',a,b+30);for(let i=0;i<6;i++)F5(i%2?'icebr':'slam',TITAN.x-70+i*18,150,i%2?1:-1,{d:.1+i*.14})}SFX6.glass();SFX6.boom();tone('sawtooth',58,30,2.2,.5,{form:[190,420],vib:9,dep:.2,rev:.9});banner('얼어붙은 거인 처치',`${Math.floor(e.time/60)}분 ${Math.floor(e.time%60)}초`,3.4,bossFace('titan'));[196,247,294,392,494,587].forEach((f,i)=>snd(f,f,.36,'triangle',.07,.3+i*.14));persist();break;
 case'boneGet':banner(BONE.name,BONE.d,3.6,bossFace('titan'));[262,330,392,523].forEach((f,i)=>tone('triangle',f,f,.4,.14,{del:i*.12,rev:.5}));break}}
const step6=dt=>{for(const q of bites)q.t+=dt;for(const q of cryB)q.t+=dt;bites=bites.filter(q=>q.t<.2);cryB=cryB.filter(q=>q.t<.5)};
const loopFx=(n,X,Y,q,f=1)=>{const s=FX[n],i=q.t<.25?Math.floor(q.t*16)%s.n:Math.floor(q.t*s.fps*.8)%s.n;x.save();x.translate(Math.round(X),Math.round(Y));if(f<0)x.scale(-1,1);x.drawImage(s.img,i%s.c*s.w,Math.floor(i/s.c)*s.h,s.w,s.h,-s.ox,-s.oy,s.w,s.h);x.restore()};
// 늪: 바닥에 깔린다. 소용돌이치는 줄과 거품
const BOG6=n=>get('bog6'+n,()=>paint(202,108,P=>{const C=['#141e0c','#22340f','#38521a','#567424','#86a634','#c8e060'];for(let y=0;y<108;y++)for(let X=0;X<202;X++){const u=(X-101)/97,v=(y-54)/50,a=Math.atan2(v,u),d=Math.hypot(u,v)+(vn(Math.cos(a)*2.4+5,Math.sin(a)*2.4+5,7)-.5)*.2;if(d>1)continue;if(d>.955){P.rect(X,y,1,1,C[0]);continue}const s=Math.sin(a*3+d*9-n*1.571)*.5+.5,h=vn(X*.055+d*2,y*.1,3)*.62+vn(X*.13,y*.22,9)*.38;P.tone(X,y,C.slice(0,5),Math.max(.05,Math.min(.8,d>.9?.24:h*.62+s*.2-.04)))}const B=(X,y,r,k)=>{for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r+.5-j*j);P.rect(Math.round(X-w),Math.round(y+j*.7),Math.round(w*2),1,j<-r*.3?C[5]:j<r*.4?C[4]:C[k])}};for(let k=0;k<16;k++){const a=k*2.4,r=.25+H(k,3)*.6,z=((H(k,5)*4+n)%4)/4;B(101+Math.cos(a)*r*90,54+Math.sin(a)*r*44,1.5+z*4,2)}for(let k=0;k<5;k++){const a=k*1.3+.6,X=Math.round(101+Math.cos(a)*62),y=Math.round(54+Math.sin(a)*28)+(n>1?1:0);if(k%2){P.rect(X-4,y-4,8,6,'#2a2618');P.rect(X-3,y-4,6,5,'#c8c49a');P.rect(X-2,y-2,2,2,'#2a2618');P.rect(X+1,y-2,2,2,'#2a2618')}else{P.rect(X-6,y-1,12,3,'#2a2618');P.rect(X-5,y-1,10,1,'#c8c49a');P.rect(X-6,y-2,2,3,'#c8c49a');P.rect(X+4,y-2,2,3,'#c8c49a')}}}));
function under6(){for(const q of G.fields)if(q.k==='bog'){const o=Math.max(0,Math.min(1,q.t*4,(q.life-q.t)*3)),R=96*o,C=['#1c2a10','#2f4418','#4a6420','#7c9a30','#c8e060'];{const c=BOG6(Math.floor(q.t*5)%4);x.drawImage(c,Math.round(q.x-101*o),Math.round(q.y-54*o),202*o,108*o)}for(let k=0;k<4;k++)for(let j=0;j<46;j++){const u=j/46,a=k*1.571+u*4.2+q.t*2.2,r=R*(.94-u*.86);fr(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r*.5,4-u*2,2,u<.3?C[3]:u<.7?C[1]:C[0])}fr(q.x-9*o,q.y-3,18*o,6,C[0]);for(let k=0;k<14;k++){const u=(q.t*.9+H(k,3))%1,a=H(k,5)*6.28,r=Math.sqrt(H(k,8))*R*.85,z=1+u*3;if(u<.86)fr(q.x+Math.cos(a)*r-z/2,q.y+Math.sin(a)*r*.48-z,z,z,u>.6?C[4]:C[3]);else fr(q.x+Math.cos(a)*r-3,q.y+Math.sin(a)*r*.48-3,7,1,C[4])}}
 const e=G.lord();
 for(const q of G.ice){const k=Math.min(1,q.t/q.T);ring(q.x,q.y,22,'#ff5a3c');ring(q.x,q.y,22*k,'#ffb27a')}}
function rows6(){return G.fields.map(q=>[q.k==='ftor'?myY(q.y+2):q.y+(q.k==='moon'?-60:2),()=>{const o=Math.max(0,Math.min(1,q.t*5,(q.life-q.t)*3));x.globalAlpha=o;
 if(q.k==='ftor'){shadow(q.x,q.y,13);loopFx('ftor',q.x,q.y+5,q)}
 if(q.k==='skull')headF(q);
 if(q.k==='moon'){const X=Math.round(q.x),Y=6,r=24*Math.min(1,q.t*2.2);for(let k=0;k<3;k++){x.globalAlpha=o*(.10-k*.025);for(let y=-r*2;y<=r*2;y+=2){const w=(r+8+k*9)**2-y*y;if(w>0)fr(X-Math.sqrt(w),Y+y,Math.sqrt(w)*2,2,'#ff3040')}}x.globalAlpha=o;for(let y=-r;y<=r;y++){const w=Math.sqrt(r*r-y*y);fr(X-w,Y+y,w*2,1,'#8a1228');fr(X-w,Y+y,w*1.55,1,'#c0243a');fr(X-w+1,Y+y,w*.9,1,'#ec5058');if(y<-r*.2)fr(X-w*.8,Y+y,w*.5,1,'#ff9a8a')}for(const[a,b,z]of[[8,-9,5],[-9,9,6],[12,5,3],[-4,-2,2]])if(r>20){fr(X+a-z,Y+b-1,z*2,3,'#8a1228');fr(X+a-z+1,Y+b-2,z*2-2,5,'#8a1228');fr(X+a-z+1,Y+b+2,z*2-2,1,'#ff8a80')}}
 if(q.k==='flag'){const h=Math.round(46*Math.min(1,q.t*7)),X=Math.round(q.x-q.face*12),Y=Math.round(q.y);fr(X-1,Y-h,3,h,'#14181c');fr(X,Y-h,1,h,'#d8c890');fr(X-1,Y-h-3,3,3,'#ffd84a');if(h>30)for(let k=0;k<24;k++){const w=Math.sin(G.t*9-k*.5)*k*.09,l=17-(k>18?(k-18)*(k%2?2:1):0);fr(X+q.face*(2+k)-(q.face<0?1:0),Y-h+2+w,1,l,k%8===0?'#5a1226':'#b02a34');fr(X+q.face*(2+k)-(q.face<0?1:0),Y-h+2+w,1,1,'#ff8a7a');if(k>7&&k<15)fr(X+q.face*(2+k),Y-h+6+w,1,k%2?6:5,'#f0e6cc')}}
 x.globalAlpha=1}])}
// 듀라한의 머리: 투구 쓴 해골. 턱을 여닫고 초록 불꼬리를 끈다
const HEADC=j=>get('dhead'+j,()=>{const s=sheet(34,34,17,18,1),{part,poly,ell}=s,I=['#0e1018','#262a38','#454c60','#7a849c','#c4ccdc'],B=['#4a3c34','#8a7860','#c8b890','#ece0c0','#fffbe6'],D=(a,b,c)=>s.raw(17+a,18+b,c);part(ell(1,3+j,7,4.5),B);part(ell(1,-1,8.5,8),B,{b:.2});part(poly([[-10,2],[-10,-6],[-5,-12],[5,-12],[9,-6],[9,-3],[-2,-3],[-4,5]],[-.3,-.3]),I);part(poly([[-1,-12],[-10,-15],[-13,-9],[-6,-10]],[-.2,-.2]),['#4c0f22','#80203a','#b8324a','#e86a6a','#ffc0b0'],{b:.2});for(const a of[1,6])for(let k=0;k<3;k++)for(let l=0;l<3;l++)D(a+k,-1+l,'#0c0a14');for(const a of[1,3,5,7]){D(a,5,'#fffbe6');D(a,6+j,'#ece0c0')}return toC({w:s.w,h:s.h,ox:17,oy:18,c:s.outline()},'')});
function headF(q){const z=16+Math.sin(G.t*7)*3;shadow(q.x,q.y,7);for(let k=0;k<12;k++){const u=(G.t*2.2+k/12)%1;flame4(q.x-q.face*(5+u*24)+Math.sin(k*3)*4,q.y-z+4+Math.sin(k*2.1)*6,3.4*(1-u)+.6,7*(1-u)+2,['#f0ffe0','#a8f060','#3cb040','#145a34'],G.t+k)}put(HEADC(q.bit>0?0:Math.sin(G.t*9)>0?4:2),q.x,q.y-z,q.face)}
const lanC=(i,w)=>get('lan'+i+w,()=>toC(npP('chariot','walk',i),w));
function bolt6(b){const f=b.v<0?-1:1,l=Math.hypot(b.v,b.vy||0)||1,u=b.v/l,w=(b.vy||0)/l,al=Math.max(0,Math.min(1,(b.life-b.t)*9));
 if(b.lance){const i=Math.floor(G.t*30+b.y)%24;x.globalAlpha=al*.35;put(lanC(i,'#3cb0dc'),b.x-f*12,b.y+3,f);x.globalAlpha=al*.85;put(lanC(i,'#9bdcff'),b.x,b.y+3,f);x.globalAlpha=1;return true}
 if(b.obs||b.ven){const C=b.obs?PAL4.obs:['#f4ffd0','#b6f04a','#5a8a24','#1f3a14'],L=b.obs?7:8;x.globalAlpha=al;for(let k=-L;k<=L;k++){const h=b.obs?Math.max(1,Math.round(3.4*(1-Math.abs(k-1)/L))):k>L-4?1:2;fr(b.x+u*k,b.y-12+w*k-h/2,2,h,b.obs?(k%3?C[1]:C[0]):k>4?C[0]:k>-2?C[1]:C[2]);if(b.obs)fr(b.x+u*k,b.y-12+w*k+h/2,2,1,C[2])}for(let k=1;k<4;k++)fr(b.x-u*(L+k*4),b.y-12-w*(L+k*4),2,1,C[1]);x.globalAlpha=1;return true}
 if(b.nuc){const C=PAL4.nuc,r=b.big?6:5;x.globalAlpha=al;for(let k=3;k;k--){fr(b.x-u*k*6-1,b.y-11-w*k*6-1,4-k,4-k,C[2])}for(let y=-r;y<=r;y++){const q=Math.round(Math.sqrt(r*r-y*y));fr(b.x-q-1,b.y-11+y,q*2+3,1,'#2c0c2c');fr(b.x-q,b.y-11+y,q*2+1,1,y<-r*.3?C[1]:y<r*.4?C[2]:C[3])}const s=1+Math.floor(G.t*10+b.y)%2;fr(b.x-s,b.y-11-s,s*2+1,s*2+1,C[0]);x.globalAlpha=1;return true}
 return false}
// 고드름: 끝이 뾰족한 얼음이 떨어진다
function icicle(X,Y,h){for(let k=0;k<26;k++){const w=Math.max(.6,(26-(25-k))*.19);const y=Y-h-k;fr(X-w-1,y,w*2+2,1,'#16243c');fr(X-w,y,w*2,1,'#6ea4c4');fr(X-w,y,w,1,'#d8f4ff');fr(X+w*.4,y,Math.max(.5,w*.6),1,'#3a6a90')}}
function over6(){const p=G.p;for(const q of G.ice){const d=q.T-q.t;if(d<.3)bfx('r_icicle',0,q.x,q.y+2-d*620)}for(const b of G.rain)if(b.kind4==='icic'&&b.t<.3){ring(b.x,b.y,16,'#9beaff');icicle(b.x,b.y,b.t*620)}
 for(const q of cryB)for(let k=0;k<16;k++){const a=k*.3927,r=8+q.t*150;x.globalAlpha=1-q.t*2;fr(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r,q.t<.2?4:2,q.t<.2?4:2,k%2?'#ffffff':'#3cc4e4');x.globalAlpha=1}
 if(G.wind>0)for(let k=0;k<46;k++){const v=.7+H(k,2)*.9,u=(G.t*v*1.5+H(k,4))%1,X=camC+VW+30-u*(VW+80),Y=-40+H(k,6)*230+u*24;x.globalAlpha=.35+H(k,8)*.5;fr(X,Y,10+v*16,1,k%3?'#d8f0fa':'#ffffff');if(k%4===0)fr(X,Y+3,2,2,'#ffffff');x.globalAlpha=1}}
// 거인. 팔 휘두르기는 옆모습 두 장, 나머지는 정면
const TG=16,FIST=()=>npC('m_fist','i');
// 결정은 가슴의 그림에서 오려 어깨와 이마에도 쓴다. 가슴 결정이 부서지면 그 자리만 어둡게 바꾼다
const CYAN=v=>{if(!v||v[0]!=='#')return false;const n=parseInt(v.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return b>95&&b-r>90};
const cryC=w=>get('cryT'+(w||''),()=>{const f=npF('m_titan','i'),W=20,H=30,X0=f.ox-34-10,Y0=f.oy-96-15,c=new Array((W+2)*(H+2)).fill(null),at=(a,b)=>a<0||b<0||a>=W||b>=H?null:f.c[(Y0+b)*f.w+X0+a];for(let b=-1;b<=H;b++)for(let a=-1;a<=W;a++){const v=at(a,b);if(CYAN(v))c[(b+1)*(W+2)+a+1]=v;else if([[1,0],[-1,0],[0,1],[0,-1]].some(d=>CYAN(at(a+d[0],b+d[1]))))c[(b+1)*(W+2)+a+1]=v&&w!=='#ffffff'?'#120a30':'#120a30'}return toC({w:W+2,h:H+2,ox:11,oy:16,c},w||'')});
const titC=(q,br,w)=>get('tit'+q+br+w,()=>{let f=npF('m_titan',q);if(br)f={...f,c:f.c.map((v,k)=>{const y=f.oy-(k/f.w|0);if(y>118||y<70||!CYAN(v))return v;return parseInt(v.slice(3,5),16)>150?'#3c5470':'#1a2440'})};return toC(f,w)});
function drawTitan(e){bsWarm('m_titan',q=>titC(q,0,''));const s=e.st,t=e.t,X=TITAN.x,Y=136+TG,die=s==='corpse'||s==='eatme'||s==='dying',fl=e.flash>.041?'#fff3d6':'';let q=seqL(['i','n1','n2','n1'],G.t*2.6),ox=0,oy=0;
 if(s==='intro'){q=t<1.2?'d8':seqA(['o2','ar3','ar4','ar7','ar8','ar7','ar8'],(t-1.2)*8);oy=t<1.2?10-t*8:0}else if(s==='roar'||s==='icef')q=seqA(['ar3','ar4','ar7','ar8','ar7','ar8','ar7','ar4'],t*10),ox=t>.3?Math.sin(t*50):0;else if(s==='down'){q=seqA(['d2','d4','d6','d8'],t*8);oy=Math.min(14,t*50);if(t>3.3)ox=Math.sin(t*60)}else if(die){q='d8';oy=Math.min(26,t*26);ox=t<1?Math.sin(t*70)*2:0}else if(s==='slamTell'){q=seqA(['as2','as3','as4','as5','as7'],t*11);ox=t>.5?Math.sin(t*54):0}else if(s==='stuck'||s==='hold'&&P0())q=s==='stuck'?seqA(['ax2','ax3','ax4','ax5'],t*26):'d2';else if(s==='sweepTell'){q=seqA(['as2','as3','as4','as5'],t*8);ox=Math.sin(t*50)}else if(s==='sweep')q=t<.08?'as5':t<.16?'as4':'a3';else if(s==='twin'){q=seqA(['ar3','ar4','ar7','ar8'],t*9);ox=t>.4?Math.sin(t*50):0}else if(s==='bliz')q=seqL(['ar7','ar8'],t*7);else if(s==='rise')q=t<.45?seqA(['as2','as3','as4','as5'],t*10):seqA(['ax2','ax3','ax4','ax5'],(t-.45)*22);else if(s==='wind')q=seqA(['ar3','ar4','ar7','ar8'],t*9);if(s==='hold'&&G.p.climb<1)ox=Math.sin(G.t*46)*2.4;
 x.save();x.beginPath();x.rect(X-220,-130,480,Y+130);x.clip();{const br=e.ci>0||die?1:0;put(titC(q,br,''),X+ox,Y+oy,1);if(fl){FA=.4;put(titC(q,br,fl),X+ox,Y+oy,1);FA=1}bsTiF(e,q,X+ox,Y+oy)}x.restore();
 // 언 몸에서 새는 김
 if(G.live(e))for(let k=0;k<8;k++){const u=(G.t*.35+k/8)%1;x.globalAlpha=.3*Math.sin(u*3.14);fr(X-60+k*17+Math.sin(G.t+k)*5-u*14,Y-90-H(k,3)*50-u*20,10+u*12,2,'#e8f8ff');x.globalAlpha=1}
 // 약점 결정: 지금 부술 것만 빛난다
 for(let n=0;n<3;n++){const[a,b]=TITAN.cry[n],cx=X+a+ox,cy=136-b+oy,on=n===e.ci&&!die;if(q[0]==='a'){if(n===2){}else continue}if(n<e.ci||die){if(n)for(let k=0;k<5;k++)fr(cx-5+k*2.4,cy-3+H(k,n)*7,2,3,k%2?'#120a30':'#2c4c70');continue}if(n||on&&e.flash>0&&G.p.climb>0){x.globalAlpha=on?1:.8;put(cryC(on&&e.flash>0&&G.p.climb>0?'#ffffff':''),cx,cy,1);x.globalAlpha=1}if(on){for(let k=0;k<12;k++){const w=k*.5236+G.t*1.4,r=14+Math.sin(G.t*6)*2;fr(cx+Math.cos(w)*r,cy+Math.sin(w)*r*1.1,2,2,k%2?'#ffffff':'#3cd0ec')}if(Math.floor(G.t*8)%5===0){fr(cx-3,cy-6,2,5,'#ffffff');fr(cx-5,cy-4,6,1,'#ffffff')}}}
 // 앞에 쌓인 눈더미
 for(let y=0;y<34;y++)for(const[a,w,h]of[[-86,34,20],[-48,40,15],[0,52,18],[56,48,24],[104,40,20]]){if(y>h)continue;const v=w*Math.sqrt(1-(y/(h+1))**1.6);fr(X+a-v,Y+6-y,v*2,1,y>h-3?'#ffffff':y>h*.55?'#d8ecf4':y>h*.25?'#b0d0e0':'#88b0c8')}
 if(s==='down')starsAt(X-30,136-172+oy,18,6);if(s==='corpse'&&G.food()===e)eatTip(e.x-6,e.y-34)}
const P0=()=>G.p.climb>0;
function drawFist(e){const s=e.st==='dying'?1:0,l=G.lord(),up=e.t>e.len?-Math.min(1,(e.t-e.len)/.25)*140:0,sh=e.t<.18?Math.sin(e.t*90)*2:0,Y=e.y+6+up;putB('m_fist','i',e.x+sh,Y,1,e.flash>0?'#fff3d6':'');bsFiF(e,Y);if(!up){for(let k=0;k<9;k++){const a=-34+k*9;fr(e.x+a,e.y+3+H(k,4)*4,8,4,k%2?'#d8ecf4':'#ffffff')}
  // 위로 오르라는 화살표
  if(!s&&l&&G.live(l)){const y=Math.round(e.y-100+Math.sin(G.t*8)*3),near=Math.abs(G.p.x-e.x)<34;for(let r=0;r<2;r++)for(let k=0;k<7;k++){fr(e.x-k-1,y+k+r*9,k*2+3,1,'#14181c');fr(e.x-k,y+k+r*9,k*2+1,1,near?'#8ee07a':'#ffd84a')}const k=1-e.t/e.len;fr(e.x-15,e.y-76,30,4,'#14181c');fr(e.x-14,e.y-75,28*Math.max(0,k),2,'#9beaff')}}}
function titArm(e){if(e.st==='slamTell'&&(e.ci>1?.86:1)-e.t<.16){const u=((e.ci>1?.86:1)-e.t)/.16;put(FIST(),e.lock.x,e.lock.y+6-u*170,1)}
 if(e.st==='sweep'){const X=TITAN.wall-e.t/.42*330,Y=e.lane?164:122;put(FIST(),X,Y+6,1);for(let k=0;k<12;k++)fr(X+20+k*13,Y-H(k,3)*46,14,2,k%2?'#ffffff':'#9bdcff')}}
