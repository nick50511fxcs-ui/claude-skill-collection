// --- 4차의 이펙트. 게임과 같은 굵은 도트로 그린다
const PAL4={imp:['#fff4b0','#ffb43a','#f0601c','#7a1c14'],lava:['#fff4b0','#ffb43a','#f0601c','#7a1c14'],ogremage:['#ffe8ff','#d890f4','#8a3cc0','#3c1660'],soulmage:['#f4ffff','#96e8f8','#3cb0dc','#1c5a90'],bolt:['#ffffff','#fff08a','#f0b83a','#6a5ac8'],gem:['#ffffff','#c4fff0','#5cd8d0','#2a7aa0'],blood:['#ffd0c0','#f06a5a','#b02a34','#4c0f22'],shade:['#c8a8f0','#6a4a9c','#2c1c4c','#0c0818'],wight:['#e8fff8','#94e0d0','#3c98a0','#1a4458']};
const fr=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
const oval=(X,Y,r,k,n,f)=>{for(let i=0;i<n;i++){const a=i/n*6.2832;f(X+Math.cos(a)*r,Y+Math.sin(a)*r*k,a,i)}};
// 톱니처럼 꺾이는 번개 줄기
function zapLine(X0,Y0,X1,Y1,w,al=1,se=0){const N=Math.max(4,Math.hypot(X1-X0,Y1-Y0)/7|0),t=Math.floor(G.t*30)+se;let px=X0,py=Y0;const nx=-(Y1-Y0),ny=X1-X0,L=Math.hypot(nx,ny)||1;x.globalAlpha=al;for(let i=1;i<=N;i++){const k=i/N,j=i===N?0:(H(i+se,t)-.5)*11,a=X0+(X1-X0)*k+nx/L*j,b=Y0+(Y1-Y0)*k+ny/L*j,m=Math.max(1,Math.ceil(Math.hypot(a-px,b-py)*2));for(let q=0;q<=m;q++){const u=px+(a-px)*q/m,v=py+(b-py)*q/m;fr(u-w,v-w,w*2,w*2,PAL4.bolt[2])}for(let q=0;q<=m;q++){const u=px+(a-px)*q/m,v=py+(b-py)*q/m;fr(u-w*.45,v-w*.45,w,w,PAL4.bolt[0])}if(i%3===1&&w>.9)for(let q=0;q<9;q++)fr(a+(H(i,t+3)-.5)*q*2.4,b+q*.9,.5,.5,PAL4.bolt[1]);px=a;py=b}x.globalAlpha=1}
let tombs=[],spikes=[],drains=[],hooks=[],zaps=[],flares=[];
const step4=dt=>{step6(dt);step7v(dt);stepV(dt);stepW(dt);stepX(dt);stepP16(dt);for(const L of[tombs,spikes,drains,hooks,zaps,flares])for(const q of L)q.t+=dt;tombs=tombs.filter(q=>q.t<1.3);spikes=spikes.filter(q=>q.t<.6);drains=drains.filter(q=>q.t<.6);hooks=hooks.filter(q=>q.t<.38);zaps=zaps.filter(q=>q.t<.24);flares=flares.filter(q=>q.t<q.d)},clear4=()=>{notes=[];tombs=[];spikes=[];drains=[];hooks=[];zaps=[];flares=[]};
// 불길 하나: 아래는 넓고 위로 갈라지며 흔들린다
function flame4(X,Y,w,h,C,ph){for(let v=0;v<h;v+=.5){const k=v/h,q=w*(1-k)**.7*(1+.22*Math.sin(ph*9+v*.6)),s=Math.sin(ph*7+v*.35)*k*w*.6;fr(X+s-q,Y-v,q*2,.5,C[k<.25?2:3]);if(k<.8)fr(X+s-q*.62,Y-v,q*1.24,.5,C[k<.4?1:2]);if(k<.45)fr(X+s-q*.3,Y-v,q*.6,.5,C[0])}}
// 용암 웅덩이: 식은 껍질 사이로 불빛이 새고, 가장자리에서 불꽃이 인다
function hotPool(q,al=1){const C=q.vio?PAL4.ogremage:PAL4.lava,X=q.x,Y=q.y,r=q.r;x.globalAlpha=al;for(let y=-r*.5;y<=r*.5;y+=.5){const w=r*Math.sqrt(Math.max(0,1-(y/(r*.5+.3))**2))+Math.sin(y*2+q.x)*.8;fr(X-w,Y+y,w*2,.5,C[3]);fr(X-w+1,Y+y,Math.max(0,w*2-2),.5,C[2])}for(let i=0;i<r*2.2;i++){const a=H(i,q.x|0)*6.283,d=Math.sqrt(H(i,7))*r*.82,s=Math.sin(G.t*2+i);if(q.vio){fr(X+Math.cos(a)*d,Y+Math.sin(a)*d*.48,1.5+s*.5,.5,C[s>0?1:0])}else{fr(X+Math.cos(a)*d-1,Y+Math.sin(a)*d*.48,3,1,C[3]);if(s>.1)fr(X+Math.cos(a)*d+1.5,Y+Math.sin(a)*d*.48+.5,1.5,.5,C[s>.7?0:1])}}for(let i=0;i<3+(r>18?2:0);i++){const a=H(i,3+(q.x|0))*6.283;flame4(X+Math.cos(a)*r*.7,Y+Math.sin(a)*r*.32,1.6,5+Math.sin(G.t*11+i*2)*2,C,G.t+i)}x.globalAlpha=1}
// 묘비: 둥근 머리, 금, 이끼, 새겨진 십자
const tombC=(v,w)=>get('tomb'+v+(w||''),()=>{const s=sheet(46,60,23,54,1,0,1),{part,ell,cap,poly}=s,D=(a,b,c)=>s.raw(s.gx(a),s.gy(b),c),R=['#1c2026','#40484e','#6a7474','#98a49c','#cdd6c6'],hh=v===1?-36:-32;part(ell(0,-1,19,4),['#17131c','#241e2a','#362e38','#4a4048','#5a5054'],{flat:1});part(poly([[-12,0],[12,0],[11,hh+10],[-11,hh+10]],[-.25,-.1]),R);part(ell(0,hh+10,11.4,11),R);part(poly([[-14,1],[14,1],[13,-5],[-13,-5]],[-.2,-.25]),R,{b:.1});for(let k=0;k<13;k++){D(0,hh+7+k,R[0]);D(1,hh+7+k,R[4]);if(k<8){D(-4+k,hh+11,R[0]);D(-4+k,hh+12,R[4])}}for(const[a,b]of v===2?[[4,-24],[5,-22],[4,-20],[6,-18],[5,-16],[7,-14]]:[[-7,-28],[-6,-26],[-8,-24],[-6,-22],[-7,-20]])for(let k=0;k<2;k++)D(a+k,b,R[0]);for(let k=0;k<26;k++){const a=-12+H(k,v+4)*24,b=-H(k,v+9)*8-(a<-6?H(k,5)*14:0);D(a,b,['#38521c','#5c7c28','#94ac40'][k%3])}const o=s.outline(),c=[];for(let y=0;y<30;y++)for(let x=0;x<23;x++){const q=[o[y*2*46+x*2],o[y*2*46+x*2+1],o[(y*2+1)*46+x*2],o[(y*2+1)*46+x*2+1]].filter(Boolean);c.push(q.length>1?(q.includes(LINE)?LINE:q[0]):null)}return toC({w:23,h:30,ox:11,oy:27,c},w)});
const half=(c,X,Y,h=1)=>{const H0=Math.max(1,Math.round(c.height*h));x.drawImage(c,0,0,c.width,H0,Math.round(X)-c.ox,Math.round(Y)-c.oy+(c.height-H0),c.width,H0)};
// 수정 기둥: 세 면과 밝은 모서리
function crystal(X,Y,h,C){const w=h*.24;for(let v=0;v<h;v+=.5){const q=v<h*.72?w:w*(1-(v-h*.72)/(h*.28)),f=v/h;fr(X-q-.5,Y-v,q*2+1,.5,'#0e2430');fr(X-q,Y-v,q*.8,.5,C[1]);fr(X-q*.2,Y-v,q*.7,.5,f>.6?C[0]:C[2]);fr(X+q*.5,Y-v,q*.5,.5,C[3])}fr(X-w*.6,Y-h*.6,.5,h*.35,C[0])}
// 구울의 손처럼 바닥에 붙는 것
function under4(){for(const q of G.venom)if(q.hot){if(q.t<.75){ring(q.x,q.y,q.r,'#ff8a3a')}else hotPool(q,Math.min(1,(q.life-q.t)*3))}
 const v=G.vort,p=G.p;if(v){const C=PAL4.ogremage,k=Math.min(1,v.t*4)*(v.t>1.6?Math.max(.2,(1.9-v.t)/.3):1);for(let y=-19;y<=19;y+=.5){const w=40*k*Math.sqrt(1-(y/19.5)**2);x.globalAlpha=.55;fr(v.x-w,v.y+y*k,w*2,.5,'#1a0830')}x.globalAlpha=1;for(let a=0;a<4;a++)for(let i=0;i<56;i++){const u=i/56,r=44*k*(1-u),b=a*1.571+u*5-v.t*9;fr(v.x+Math.cos(b)*r,v.y+Math.sin(b)*r*.5,2.4*(1-u)+.5,1.5-u,C[u<.25?2:u<.6?1:0])}}
 if(p.maw>0){const k=Math.min(1,(2.1-p.maw)*5,p.maw*3),C=PAL4.shade;for(let y=-38;y<=38;y+=.5){const w=(72*Math.sqrt(1-(y/38.5)**2)+Math.sin(y*.9+G.t*6)*3)*k;x.globalAlpha=.8;fr(p.x-w,p.y+y*k,w*2,.5,C[3]);if(w>8)fr(p.x-w+4,p.y+y*k,w*2-8,.5,'#150d28')}x.globalAlpha=1;for(let i=0;i<22;i++){const a=i*2.4,r=(66-((G.t*40+i*13)%62))*k,l=5+H(i,2)*5;for(let j=0;j<l;j+=.5)fr(p.x+Math.cos(a+j*.03)*(r+j),p.y+Math.sin(a+j*.03)*(r+j)*.52,1,.5,C[1])}
  // 가장자리에서 안으로 굽는 검은 가시
  for(let i=0;i<26;i++){const a=i/26*6.283,h=(10+Math.sin(G.t*7+i*1.7)*4)*k,X=p.x+Math.cos(a)*70*k,Y=p.y+Math.sin(a)*37*k;for(let j=0;j<h;j+=.5){const q=1.7*(1-j/h);fr(X-Math.cos(a)*j*j*.06-q,Y-j,q*2,.5,j>h*.6?C[1]:C[2])}}}
 if(p.kind==='warden'&&p.st!=='dead')oval(p.x,p.y,62,.7,96,(a,b,q,i)=>{if((i+Math.floor(G.t*10))%8<4){x.globalAlpha=.5;fr(a,b,1,.5,'#ffd070');x.globalAlpha=1}})}
function drawSpike(q){const k=q.t<.1?q.t/.1:q.t>.42?(.6-q.t)/.18:1;crystal(q.x,q.y,q.h*Math.max(.05,k),PAL4.gem)}
const rows4=()=>[...tombs.map(q=>[q.y,()=>{x.globalAlpha=q.t>1?(1.3-q.t)/.3:1;half(tombC(q.v,q.t<.06?'#ffffff':''),q.x+(q.t<.2?Math.sin(q.t*90):0),q.y);x.globalAlpha=1}]),...spikes.filter(q=>q.t>0).map(q=>[q.y,()=>drawSpike(q)])];
// 공중과 위쪽 층
function over4(){const p=G.p;over5();for(const b of G.rain)if(b.kind4){const k=Math.max(0,1-b.t/b.T);if(b.kind4==='rock'){ring(b.x,b.y,19,'#e8c890');ring(b.x,b.y,19*k,'#fff3d6');const c=ROCK();x.save();x.translate(b.x0+(b.x-b.x0)*k,b.y0+(b.y-b.y0)*k-14*(1-k)-Math.sin(k*3.14)*62-6);x.rotate(Math.floor(G.t*12)*.785);x.drawImage(c,-c.width*.6,-c.height*.6,c.width*1.2,c.height*1.2);x.restore()}
  if(b.kind4==='lava'&&b.t<.34){const u=b.t/.34,X=b.x+(p.x-b.x)*u*.25,Y=b.y-u*110;for(let j=0;j<9;j++)fr(X+(p.x-b.x)*.004*j-(4-j*.4),Y-j*3,(4-j*.4)*2,3,PAL4.lava[Math.min(3,1+j/3|0)]);fr(X-4,Y-3,8,7,'#3a1418');fr(X-3,Y-2,6,5,'#6a2c22');fr(X-1,Y-1,3,1,PAL4.lava[0]);fr(X+1,Y+1,2,1,PAL4.lava[1])}
  if(b.kind4==='zap'&&b.t<.16)ring(b.x,b.y,14*b.t/.16+2,'#fff08a');
  if(b.kind4==='tomb'&&b.t<.3){ring(b.x,b.y,17,'#96e8f8');half(tombC(b.x%3|0),b.x,b.y-b.t*330)}}
 for(const q of[]){zapLine(q.x+(H(q.s,1)-.5)*26,-4,q.x,q.y,2-q.t*5,1-q.t*3,q.s);oval(q.x,q.y,7+q.t*70,.55,18,(a,b,c,i)=>fr(a,b,1.5,1,PAL4.bolt[i%2+1]))}
 for(const q of drains){const k=q.t/.6;q.L.forEach(([a,b],i)=>{const n=Math.max(1,Math.hypot(a-p.x,b-p.y)*.5|0);for(let j=0;j<=n;j++){const u=j/n,on=(u*3+k*4+i*.3)%1;if(u<k*1.6-.6)continue;const X=a+(p.x-a)*u,Y=b-12+(p.y-b)*u-Math.sin(u*3.14)*12+Math.sin(u*9+G.t*12+i)*2,w=on<.3?1.5:.75;fr(X-w,Y-w,w*2,w*2,(q.red?PAL4.blood:PAL4.wight)[on<.3?0:on<.6?1:2])}})}
 for(const q of hooks){const k=q.t/.38,l=q.l*(k<.25?k*4:1-(k-.25)*1.33),X=q.x+q.f*l,Y=q.y-13;for(let j=6;j<l;j+=3)fr(q.x+q.f*j,Y+(j%6?0:.5),2,1,j%2?'#c8b088':'#7a6248');for(let j=0;j<14;j+=.5){const a=-1.2+j*.2;fr(X+q.f*Math.cos(a)*7,Y+Math.sin(a)*8,1.5,1.5,j<4?'#fffbe6':'#b8c8d0')}for(let j=0;j<24;j++)fr(q.x+q.f*l*H(j,3),q.y-26+H(j,5)*30,8,.5,'rgba(255,240,210,.55)')}
 for(const f of flares){const k=f.t/f.d,C=PAL4[f.c]||PAL4.imp;if(f.k==='burst'){oval(f.x,f.y,f.r*(.35+k*.75),.62,f.r*1.6|0,(a,b,c,i)=>{const h=(1-k)*(f.r*.3+(i%3)*3);for(let j=0;j<h;j+=1)fr(a-(1-j/h),b-j,2*(1-j/h)+.5,1,C[Math.min(3,(k*2+j/h*2)|0)])});if(k<.18){const r=Math.min(13,f.r*.42)*(1-k*2.5);for(let y=-r*.6;y<=r*.6;y+=.5){const w=r*Math.sqrt(1-(y/(r*.6+.1))**2);fr(f.x-w,f.y+y-6,w*2,.5,C[k<.15?0:1])}}}
  if(f.k==='howl'){for(let r=0;r<3;r++){const R0=(k*1.3-r*.16)*f.r;if(R0<4)continue;x.globalAlpha=Math.max(0,1-k);oval(f.x,f.y-10,R0,.6,90,(a,b,c,i)=>{const h=2+(i%3);fr(a,b-(i%2?h/2:0),1,i%2?h:1,i%4?'#c8d8f8':'#ffffff')});x.globalAlpha=1}}
  if(f.k==='ark'){for(let i=0;i<46;i++){const u=i/45,a=(-1.9+u*3.1),r=f.r,w=Math.sin(u*3.14)*9*(1-k);for(let j=0;j<w;j++){const q=r-j;fr(f.x+f.f*Math.cos(a+k*.5)*q,f.y-10+Math.sin(a+k*.5)*q*.62,1.2,1.2,C[j<w*.25?0:j<w*.55?1:j<w*.8?2:3])}}}
  if(f.k==='fang'){const o=k<.35?1-k/.35:0;x.globalAlpha=k>.6?(1-k)/.4:1;for(const s of[-1,1])for(let i=-3;i<=3;i++){const h=9-Math.abs(i)*1.3;for(let j=0;j<h;j+=.5){const q=1.8*(1-j/h);fr(f.x+i*4.4-q,f.y-12+s*(3+o*15+(h-j)*.0)+(s<0?-h+j:h-j)*1,q*2,.5,j<h*.4?'#fffbe6':'#e0ccA0')}}x.globalAlpha=1}
  if(f.k==='ray'){x.globalAlpha=1-k;const l=f.r*Math.min(1,k*5);for(let q=0;q<l;q+=2){const w=6*(1-k)*(1-(q/l)**4);fr(f.x+f.f*q,f.y-14-w,2,w*2,'#8a9aa8');fr(f.x+f.f*q,f.y-14-w*.5,2,w,'#ffffff')}for(let i=0;i<14;i++)oval(f.x+f.f*(20+i*24),f.y-14,0,1,1,(a,b)=>{if(i*24<l)for(let j=-7;j<=7;j++)fr(a-f.f*Math.abs(j)*.7,b+j*(.5+k),1,1,'#e8f0f0')});x.globalAlpha=1}}
 for(const b of G.darts)dartAt(b);
 // 몸에 붙는 기운
 if(p.st==='dead')return;const Y=p.y-p.z;
 if(p.ward>0)oval(p.x,Y-16,19,1.05,60,(a,b,c,i)=>{const s=(i+Math.floor(G.t*20))%20;if(i%5<3)fr(a,b,1,1,s<4?'#ffffff':'#94e0d0')});
 if(p.moon>0){const o=p.moon<1&&Math.floor(p.moon*10)%2?.3:1;x.globalAlpha=o;for(let y=-7;y<=7;y+=.5){const w=7*Math.sqrt(1-(y/7.3)**2);fr(p.x-w,Y-56+y,w*2,.5,y<2?'#fff6d0':'#ecd8a0')}fr(p.x-3,Y-58,2,1.5,'#d8c088');fr(p.x+2,Y-54,2.5,1.5,'#d8c088');for(let k=0;k<12;k++){const q=(G.t*1.6+k/12)%1;x.globalAlpha=o*(1-q);fr(p.x+Math.sin(k*2.3)*13,Y-3-q*36,.5,4,k%3?'#c8d8f8':'#fff6d0')}x.globalAlpha=1}
 if(p.red>0&&p.kind==='redcap')for(let k=0;k<7;k++){const q=(G.t*1.8+k/7)%1;x.globalAlpha=(1-q)*.9;fr(p.x-p.face*(4+q*13)+Math.sin(k*3)*3,Y-28+q*20+k,1.5,1,k%2?'#f06a5a':'#b02a34');x.globalAlpha=1}
 if(p.kind==='troll'&&p.hp<p.max)for(let k=0;k<5;k++){const q=(G.t*.8+k/5)%1,X=p.x+Math.sin(k*2.6)*12,Z=Y-6-q*28;x.globalAlpha=1-q;fr(X-1.5,Z,3.5,1,'#b6f04a');fr(X-.25,Z-1.25,1,3.5,'#b6f04a');x.globalAlpha=1}
 if(p.kind==='giant')for(let k=0;k<G.pile;k++){const a=G.t*1.4+k*6.283/G.pile;fr(p.x+Math.cos(a)*24-2,Y-16+Math.sin(a)*10,4.5,1,'#fffbe6');fr(p.x+Math.cos(a)*24-2.5,Y-17+Math.sin(a)*10,1.5,3,'#e2d6b0');fr(p.x+Math.cos(a)*24+2,Y-17+Math.sin(a)*10,1.5,3,'#e2d6b0')}
 for(const e of G.es)if(e.chill>.25&&G.live(e))for(let k=0;k<3;k++){const q=(G.t*1.2+k/3+e.ph)%1;x.globalAlpha=1-q;fr(e.x+Math.sin(k*2.2+e.ph)*9,e.y-4-q*16,1.5,1.5,p.maw>0?'#6a4a9c':p.kind==='warden'?'#ffd070':'#c4f4f0');x.globalAlpha=1}}
// 군체가 쏘는 알: 얇은 막, 속의 핵, 뒤로 늘어지는 점액
function egg4(b){const C=b.gel?['#12305a','#1f5a86','#3590b4','#6cc8cc','#c4f4e0','#ffffff']:['#4a1840','#80305e','#bc5486','#e88cac','#ffd0d4','#ffffff'],f=b.v<0?-1:1,Y=b.y-9+Math.sin(G.t*22+b.x*.1);for(let j=0;j<16;j+=.5){const w=2.6*(1-j/16);fr(b.x-f*(4+j),Y-w+Math.sin(j*.7+G.t*30)*.8,.5,w*2,C[j<6?2:1])}for(let y=-6;y<=6;y+=.5){const w=7.5*Math.sqrt(1-(y/6.3)**2);fr(b.x-w-.5,Y+y,w*2+1,.5,'#14181c');fr(b.x-w,Y+y,w*2,.5,y>3?C[1]:y>-1?C[2]:C[3]);fr(b.x-w+1,Y+y,Math.max(0,w-2),.5,y>2?C[2]:y>-3?C[3]:C[4])}for(let y=-2.5;y<=2.5;y+=.5){const w=2.8*Math.sqrt(1-(y/2.8)**2);fr(b.x+f*1.5-w,Y+y+1,w*2,.5,y<0?'#f8d060':'#d89a34')}fr(b.x-4,Y-4,2.5,1,C[5]);fr(b.x-5,Y-2.5,1,1,C[5])}
// 고유 스킬의 자세
function pose4(k,p,t){const T=(a,b,f)=>Math.max(0,Math.min(b,Math.floor((t-a)*f)));
 if(k==='ogre')return['a3',p.did?7+T(.42,6,14):Math.min(6,T(0,6,15))];
 if(k==='troll')return p.did?['throw4',0]:['grab',Math.min(6,T(0,6,20))];
 if(k==='gladiator')return p.did?['a3',7+T(.44,6,18)]:t<.34?['guard',0]:['a3',5];
 if(k==='gnoll')return p.two?['a3',7+T(.52,6,18)]:p.did?['a2',4]:['a2',Math.min(2,T(0,2,12))];
 if(k==='imp')return['leap',0];if(k==='redcap')return p.hop?['leap',0]:['fall',2];if(k==='beast')return p.hop?['leap',0]:['bite',4];
 if(k==='wight')return['grab',Math.min(9,T(0,9,15))];if(k==='werewolf')return['spit',Math.min(9,T(0,9,14))];
 if(k==='giant')return p.hop?['leap',0]:[Math.floor((t-.18)/.29+.45)%2?'hurtX':'walk',Math.floor(((t-.04)/.29)*12)%24];
 if(k==='bonearcher')return['a3',t<.46?Math.min(5,T(0,5,12)):6];if(k==='warden')return['a3',p.did?7+T(.24,6,14):Math.min(6,T(0,6,25))];
 if(k==='colony')return[t<.7&&p.did?'split':'cast',0];if(k==='lava'||k==='gem')return p.did?['fall',2]:['leap',0];return['cast',Math.min(9,T(0,9,22))]}
const DART={
 lichm:{c:{o:'#0b2219',k:'#2a8a62',l:'#7ce8aa',w:'#f0fff2',e:'#0b2219'},t:['#7ce8aa','#2a8a62','#17513c'],p:['........ooooo..','...o..ookklllo.','.oko.okkllwwwlo','okkkookklweewlo','..kkkkkklwwwwlo','.okoookkklwewo.','...o..okkkllo..','........oooo...']},
 fangel:{c:{o:'#120c22',v:'#46367a',l:'#8d7cc6',w:'#efeaff'},t:['#c9bdf0','#7a68b4','#3a2c66'],fl:1,p:['....ooooooo......','.oovvvllllwwoo...','ovvvvlllwwwwwwwo.','wwwwwwwwwwwwwwwwo','ovvvvlllwwwwwwwo.','.oovvvllllwwoo...','....ooooooo......']},
 eeye10:{c:{o:'#12071c',h:'#6a2a8a',w:'#f0e2ff',r:'#d8385a',k:'#1a0612'},t:['#d8385a','#8a3aa8','#3a1450'],p:['.......ooooo..','.o...oowwwwwo.','oho.ohwwrrrwwo','.ohohwwrrkkrwo','..ohhwwrrkkrwo','.ohohwwrrkkrwo','oho.ohwwrrrwwo','.o...oowwwwwo.','.......ooooo..']}},DC={};
function dartCv(k){if(DC[k])return DC[k];const D=DART[k],c=DC[k]=document.createElement('canvas');c.width=Math.max(...D.p.map(r=>r.length));c.height=D.p.length;const g=c.getContext('2d');D.p.forEach((r,y)=>[...r].forEach((q,X)=>{if(D.c[q]){g.fillStyle=D.c[q];g.fillRect(X,y,1,1)}}));return c}
// 쏘는 이에 따라 다르게: 리치는 혼불 해골, 천사는 깃털 셋, 먹힌 눈은 눈알, 사람은 나무 화살, 뼈는 뼈 화살
function dartAt(b){const k=b.src?.kind,f=b.v<0?-1:1,X=Math.round(b.x),Y=Math.round(b.y-14),D=DART[k];if(!D)return arrowAt(b.x,b.y-14,f,false,b.src?.c?.man?0:1);const c=dartCv(k);
 for(let i=0;i<9;i++){const u=(b.t*3.2+i/9)%1,h=H(i,3)-.5;x.globalAlpha=.8*(1-u);fr(X-f*(c.width/2+u*22),Y+h*9*(1-u*.4)+Math.sin(b.t*18+i*2)*1.5,u<.4?2:1,u<.4?2:1,D.t[Math.floor(u*2.99)])}x.globalAlpha=1;
 const dr=(px,py,s,a)=>{x.save();x.globalAlpha=a;x.translate(Math.round(px),Math.round(py));x.scale(f*s,s);x.drawImage(c,-Math.floor(c.width/2),-Math.floor(c.height/2));x.restore()};
 if(D.fl)for(const q of[-1,1])dr(X-f*(13+q*2),Y+q*(7+Math.sin(b.t*14+q)*1.5),.75,.85);dr(X,Y+Math.sin(b.t*16)*.8,1,1)}
function onEv4(e){const p=G.p,fl=(k,X,Y,r,c,d=.4,f=1)=>flares.push({k,x:X,y:Y,r,c,d,f,t:0});switch(e.k){
 case'fall4':if(e.f4==='rock'){addFx('blunt',e.x,e.y+1);burst(e.x,e.y,18,['#6a5a50','#93a097','#4a3a34'],130,110);waves.push({x:e.x,y:e.y,q:.75,t:0});grit('lowpass',800*vr(),100,1.2,.3,.7,{rev:.3});tone('sine',110,40,.25,.5)}
  if(e.f4==='lava'){fl('burst',e.x,e.y,20,'lava',.36);burst(e.x,e.y,8,PAL4.lava,90,110);grit('lowpass',1400*vr(),200,2,.2,.35);tone('sine',160*vr(),55,.16,.25)}
  if(e.f4==='zap'){zaps.push({x:e.x,y:e.y,t:0,s:Math.random()*99|0});burst(e.x,e.y,7,PAL4.bolt,110,90);grit('highpass',3600*vr(),900,1,.14,.35,{crackle:true,rate:1.6,rev:.4});tone('sawtooth',900*vr(),90,.12,.12)}
  if(e.f4==='tomb'){tombs.push({x:e.x,y:e.y,t:0,v:e.x%3|0});burst(e.x,e.y,12,['#6a7474','#98a49c','#4a4048'],100,80);grit('lowpass',900*vr(),120,1.4,.2,.6,{rev:.35});tone('triangle',190*vr(),80,.16,.3)}break;
 case'heave':burst(p.x+p.face*12,p.y,16,['#6a5a50','#8a7a5c','#4a3a34'],70,120);grit('lowpass',500*vr(),220,1.6,.3,.5,{crackle:true});tone('sawtooth',105*vr(),70,.45,.35,{form:[330,760],vib:20,dep:.15});break;
 case'vort':tone('sine',90,340,1.8,.22,{vib:13,dep:.3,rev:.6});grit('bandpass',400,1600,3,1.8,.14,{rev:.5});break;
 case'vortEnd':fl('burst',e.x,e.y,58,'ogremage',.5);burst(e.x,e.y,26,PAL4.ogremage,170,150);grit('lowpass',1500,120,1.2,.5,.6,{rev:.6});tone('sine',210,42,.5,.5,{rev:.4});break;
 case'maw':tone('sine',160,55,1.6,.35,{vib:7,dep:.15,rev:.6});grit('lowpass',400,900,2,1.8,.22,{rev:.5});break;
 case'mawEnd':fl('burst',e.x,e.y,72,'shade',.5);burst(e.x,e.y,26,PAL4.shade,160,150);grit('lowpass',1100,90,1.4,.45,.65,{rev:.5});tone('sine',130,34,.5,.5);break;
 case'drain':drains.push({L:e.L,t:0});fl('burst',p.x,p.y,34,'wight',.45);[196,233,294].forEach((f,i)=>tone('sine',f*vr(.02),f*1.5,.7,.1,{del:i*.07,vib:6,dep:.05,rev:.7}));grit('bandpass',900,2600,3,.6,.14,{rev:.6});break;
 case'clone':burst(p.x,p.y,22,PAL4.shade,120,90);tone('triangle',260,900,.3,.14,{rev:.6});grit('bandpass',1800,600,2,.3,.2,{rev:.5});break;
 case'cloneHit':fl('ark',e.x-e.f*14,e.y,24,'shade',.22,e.f);break;
 case'howl':fl('howl',e.x,e.y,120,'',.7);G.shake=7;tone('sawtooth',260,620,.35,.4,{form:[620,1200,2400],vib:7,dep:.04,rev:.7});tone('sawtooth',620,380,.9,.4,{del:.32,form:[620,1200,2400],vib:6,dep:.05,rev:.8});break;
 case'hook':hooks.push({...e,t:0});grit('highpass',3000*vr(),1300,1.2,.18,.3);for(let i=0;i<5;i++)tone('sawtooth',(300+i%2*140)*vr(.04),(420+i%2*90),.07,.2,{del:i*.09,form:[800,1700],vib:25,dep:.1});break;
 case'erupt':fl('burst',e.x,e.y,44,'lava',.5);burst(e.x,e.y,26,PAL4.lava,130,190);G.shake=7;grit('lowpass',700,160,1.2,.6,.7,{rev:.4,crackle:true});tone('sine',95,38,.5,.6);break;
 case'lavaPop':fl('burst',e.x,e.y,e.r+6,'lava',.34);grit('lowpass',1100*vr(),180,2,.16,.24);break;
 case'ember':fl('burst',e.x,e.y,26,'imp',.32);grit('bandpass',1300*vr(),400,1.5,.15,.2,{crackle:true});break;
 case'cutE':fl('ark',e.x-e.f*16,e.y,e.r*.9,p.kind==='doppel'?'shade':'blood',.26,e.f);swingSound('a2');break;
 case'spikes':{const n=Math.round(e.r/3.6);oval(e.x,e.y,e.r,.55,n,(a,b,c,i)=>spikes.push({x:a+(H(i,e.r)-.5)*5,y:b,h:12+H(i,e.r+3)*12+e.r*.08,t:-H(i,2)*.05}));for(let i=0;i<4;i++)tone('triangle',(1200+i*260)*vr(),900,.12,.1,{del:i*.025,rev:.6});grit('highpass',4200,2000,2,.2,.3,{rev:.4});break}
 case'shatter':burst(e.x,e.y-8,14,PAL4.gem,130,110);grit('highpass',5200,2800,3,.2,.3,{rev:.5});tone('triangle',2300*vr(),1500,.2,.12,{rev:.6});break;
 case'brood':fl('burst',e.x,e.y,50,'gem',.42);burst(e.x,e.y,22,['#e88cac','#6cc8cc','#f8d060','#a8e460'],150,140);grit('lowpass',1500*vr(),220,5,.35,.45);break;
 case'ribshot':fl('ray',e.x+e.f*14,e.y,330,'',.4,e.f);waves.push({x:e.x,y:e.y,q:.9,t:0});grit('highpass',2600,700,1,.3,.6,{rev:.4});tone('triangle',240,60,.3,.5,{rev:.3});tone('sawtooth',1500,300,.12,.12);break;
 case'souls':fl('burst',e.x,e.y,36,'soulmage',.5);[440,554,659].forEach((f,i)=>tone('sine',f,f*1.5,.8,.09,{del:i*.08,vib:7,dep:.06,rev:.7}));break;
 case'hop':grit('bandpass',500,1500,1.2,.12,.18);break;
 case'maul':fl('fang',e.x,e.y,30,'',.34);burst(e.x,e.y,8,['#fffbe6','#e2d6b0','#8a7a5c'],90,80);grit('highpass',2300*vr(),700,1.4,.1,.45);tone('triangle',180*vr(),55,.18,.4);break;
 case'ward':tone('triangle',660,990,.35,.12,{rev:.6});burst(e.x,e.y-6,12,PAL4.wight,70,70);break;
 case'wardHit':fl('burst',e.x,e.y,30,'wight',.35);burst(e.x,e.y-8,18,PAL4.wight,130,110);tone('triangle',1700,1200,.35,.2,{rev:.6});grit('highpass',4600,2400,3,.25,.35,{rev:.4});break}}
