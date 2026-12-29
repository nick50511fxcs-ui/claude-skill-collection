// --- 새 사건 넷의 그림과 소리: 바위 굴리기, 새끼 떼 몰기, 먹기 시합, 북소리 맞추기
const oval9=(X,Y,a,b,f)=>{for(let y=-b;y<=b;y++)fr(X-a*Math.sqrt(1-(y/(b+.5))**2),Y+y,2*a*Math.sqrt(1-(y/(b+.5))**2),1,f(y))};
let drumB=0,drumK=0;
function under9(E){const p=G.p;
 if(E.k==='ball'){const[a,b]=E.at,k=(G.t*.9)%1;oval9(a,b,22,10,y=>y<-7?'#7a6244':y>7?'#4a3826':'#5a4632');oval9(a,b+1,18,7,y=>y<-4?'#2a1c14':'#080406');ring(a,b,24+k*16,'#ffd84a');ring(a,b,24,'#ffe27a');
  const B=E.b,s=a>B.x?1:-1,n=Math.min(6,Math.floor((Math.abs(a-B.x)-30)/22));for(let i=0;i<n;i++){const u=((G.t*1.4+i/6)%1),X=B.x+(a-B.x)*(.12+.76*(i+.5)/n),Y=B.y+(b-B.y)*(.12+.76*(i+.5)/n);x.globalAlpha=.25+.45*(1-Math.abs(u-.5)*2);for(let q=0;q<5;q++)fr(X+s*q,Y-4+q,2,9-q*2,'#ffd84a')}x.globalAlpha=1}
 if(E.k==='pen'){const[a,b]=E.at,T=THEME[G.map.id]?.soil||['#2a2018','#4a3826','#6a5236','#8a7048'];oval9(a,b,40,31,y=>'#6a5230');for(let i=0;i<70;i++){const u=H(i,3)*6.28,r=Math.sqrt(H(i,5));fr(a+Math.cos(u)*r*38,b+Math.sin(u)*r*28,3+H(i,7)*3,1,i%3?'#c8a050':'#e8cc80')}}
 if(E.k==='drum'){const[a,b]=E.at;if(!E.on){ring(a,b+12,40+Math.sin(G.t*4)*3,'#ffd84a')}else{ring(a,b+12,40,'#8a5a2a')}}}
function rows9(E,o){const p=G.p;
 if(E.k==='ball'){const B=E.b;o.push([B.y,()=>{const v=Math.abs(B.vx);shadow(B.x,B.y,14);if(v>90)for(let k=1;k<4;k++){x.globalAlpha=.3/k;fr(B.x-Math.sign(B.vx)*(k*11+8),B.y-22,8,20,'#c8b890')}x.globalAlpha=1;const c=ROCK();covR(B.x,B.y,c.width*1.05,c.height*1.05);x.save();x.translate(Math.round(B.x),Math.round(B.y-14-Math.abs(Math.sin(B.a*2))*Math.min(3,v/80)));x.rotate(Math.round(B.a/.3927)*.3927);x.imageSmoothingEnabled=false;x.drawImage(c,-c.width*.62,-c.height*.62,c.width*1.24,c.height*1.24);x.restore();if(v<14&&Math.abs(p.x-B.x)>50)pin(B.x,B.y-44)}])}
 if(E.k==='pen'){const[a,b]=E.at,s=E.s,N=22,full=E.in>=E.all;for(let i=0;i<N;i++){const u=i/N*6.283,X=a+Math.cos(u)*42,Y=b+Math.sin(u)*33;if(Math.cos(u)*-s>.62)continue;o.push([Y,()=>{fr(X-2.5,Y-17,6,18,'#14181c');fr(X-1.5,Y-16,4,16,'#8a6440');fr(X-1.5,Y-16,1.5,16,'#c89c64');fr(X-1.5,Y-16,4,1.5,'#f0dcb0');const w=(i+1)/N*6.283;if(Math.cos(w)*-s<=.62){const X2=a+Math.cos(w)*42,Y2=b+Math.sin(w)*33;for(let q=0;q<=6;q++)for(const h of[12,6])fr(X+(X2-X)*q/6-1,Y+(Y2-Y)*q/6-h,3,2,h>6?'#a87a4c':'#7a5634')}}])}
  o.push([b-34,()=>{fr(a-1,b-70,3,38,'#14181c');fr(a,b-69,1.5,36,'#c89c64');const w=Math.sin(G.t*5)*1.5;for(let y=0;y<14;y++)fr(a+2,b-69+y,20-Math.abs(y-7)*.6+w*(y%4<2?1:0),1,y===0||y===13?'#14181c':full?'#8adf6a':'#e8a02c');txt(E.in+'/'+E.all,a+11,b-58,'#fffbe6',1)}]);
  for(const id of E.ids){const e=G.es.find(e=>e.id===id&&!e.gone);if(e&&!e.pen&&Math.hypot(e.x-p.x,(e.y-p.y)*1.3)<64&&Math.floor(G.t*8)%2)o.push([e.y+.5,()=>{fr(e.x-1.5,e.y-32,4,9,'#14181c');fr(e.x-.5,e.y-31,2,4,'#ffd84a');fr(e.x-.5,e.y-26,2,2,'#ffd84a')}])}}
 if(E.k==='race'){for(const q of E.f)if(!q.d)o.push([q.y,()=>{const h=q.t<.3?(1-q.t/.3)*60:Math.abs(Math.sin(G.t*3+q.x))*2.5;shadow(q.x,q.y,7);x.drawImage(icon22('food'),q.x-10,q.y-19-h,20,20)}]);const c=G.es.find(e=>e.id===E.id&&!e.gone);if(c)o.push([c.y+1,()=>{const Y=c.y-c.z-(c.type==='slime'?38:58);if(c.stn>0)starsAt(c.x,Y+6,14,4);else bub(c.x,Y-14+Math.sin(G.t*4),20,17,()=>x.drawImage(icon22('eat'),c.x-7,Y-13+Math.sin(G.t*4),15,15))}])}
 if(E.k==='drum'){const[a,b]=E.at;o.push([b,()=>{const k=Math.max(0,drumB),j=Math.round(k*18);shadow(a,b,20);
   for(let y=0;y<26;y++){const w=19-Math.abs(y-13)*.18+(y>8&&y<18?j*.3:0);fr(a-w-1,b-26+y,w*2+2,1,'#14181c');fr(a-w,b-26+y,w*2,1,y<3||y>22?'#d8b060':y%6<3?'#9a3a2a':'#82301f');fr(a-w,b-26+y,5,1,y<3||y>22?'#ffe8a8':'#c85a3c')}for(let i=0;i<6;i++){const X=a-15+i*6;fr(X,b-22+(i%2)*3,1.5,14,'#e8cc80')}
   oval9(a,b-26+j*.3,19,7,y=>'#14181c');oval9(a,b-26+j*.3,17.5,6,y=>drumK>0?'#fff3b8':y<-2?'#c8b088':'#ecdcb4');
   // 북 뒤의 해골 가락꾼
   }]);o.push([b+3,()=>{const hop=Math.round(Math.abs(Math.sin(G.t*(E.on?6:2.4)))*3);drawE(fake('sold',{x:a+29,y:b+3,z:hop,face:-1,ph:2,run:false}))}])}}
// 맨 위: 북으로 모이는 고리
function over9(E){if(E.k!=='drum'||!E.on)return;const[a,b]=E.at,Y=b-26;const C=(r,c,w=2)=>{const n=Math.max(16,Math.round(r*2.6));for(let i=0;i<n;i++){const u=i/n*6.283;fr(a+Math.cos(u)*r-w/2,Y+Math.sin(u)*r*.62-w/2,w,w,c)}};C(22,'#14181c',4);C(22,drumK>0?'#ffffff':'#ffd84a',2);
 for(const q of E.q){const d=q.T-E.tt;if(q.r||d>1||d<-.2)continue;const r=22+Math.max(-.1,d)*92,n=Math.abs(d)<.09;x.globalAlpha=Math.min(1,(1-d)*2.4);C(r,n?'#c8f07a':'#fffbe6',n?3:2);x.globalAlpha=1}
 E.q.forEach((q,i)=>{const X=a-E.q.length*3.5+i*7,c=q.r===3?'#c8f07a':q.r===2?'#ffd84a':q.r===1?'#ff5a3c':'#4a5153';fr(X-.5,b-102,6,6,'#14181c');fr(X+.5,b-101,4,4,c)})}
function step9(dt){drumB=Math.max(0,drumB-dt*5);drumK=Math.max(0,drumK-dt)}
function onEv9(e){switch(e.k){
 case'ballHit':F5('blunt',e.x-e.f*8,e.y+2,e.f);burst(e.x,e.y-8,10,['#b4bcc0','#868e98','#5f6672'],90,70);grit('lowpass',900*vr(),160,1.6,.2,.5);tone('sine',120,60,.18,.35);break;
 case'ballWall':G.shake=5;burst(e.x,e.y-10,12,['#868e98','#5f6672'],80,60);grit('lowpass',700,110,1.4,.22,.4);break;
 case'bowl':nums.push({x:e.x,y:e.y-44,n:e.n+'!',c:'#ffd84a',z:2,t:0});F5('hit',e.x,e.y,1);tone('triangle',420+e.n*60,700+e.n*80,.14,.14);G.shake=Math.max(G.shake,3);break;
 case'ballIn':F5('dirt',e.x,e.y+3);burst(e.x,e.y-6,26,['#ffd84a','#fff3b8','#8a6440'],110,140);G.shake=8;grit('lowpass',600,60,1.2,.5,.6,{rev:.3});break;
 case'penIn':nums.push({x:e.x,y:e.y-50,n:e.n+'',c:'#c8f07a',z:2,t:0});tone('triangle',440+e.n*70,660+e.n*90,.16,.14);burst(e.x,e.y-6,8,['#c8a050','#e8cc80'],50,60);break;
 case'bite7':burst(e.x,e.y-8,8,e.r?['#8a5a4a','#c88a6a']:['#ffd84a','#ffffff','#e07a4a'],50,70);grit('bandpass',(e.r?500:900)*vr(),400,2,.09,e.r?.16:.3,{crackle:true});if(!e.r){tone('triangle',520+e.n*24,760+e.n*30,.09,.12);nums.push({x:e.x,y:e.y-26,n:e.n+'',c:'#ffd84a',z:1,t:0})}break;
 case'trip':F5('hit',e.x,e.y,1);nums.push({x:e.x,y:e.y-54,n:'!!',c:'#ffd84a',z:2,t:0});G.shake=4;tone('square',300,90,.2,.08);break;
 case'drumGo':banner('북소리 맞추기','원이 북에 닿는 순간 공격 키',1.6,icon22('atk'));break;
 case'beat7':drumB=.5;tone('sine',e.i%4?150:190,60,.16,.34);grit('lowpass',500,120,1,.08,.16);break;
 case'drumHit':drumK=.12;drumB=1;nums.push({x:e.x,y:e.y-58,n:e.o?'!!':'!',c:e.o?'#c8f07a':'#ffd84a',z:2,t:0});F5(e.o?'crit':'hit',e.x,e.y-20,1);{const f=[392,440,494,587,659,784][e.i%6];tone('triangle',f,f,.16,.16,{rev:.3});tone('sine',110,50,.2,.4)}break;
 case'drumMiss':burst(e.x,e.y-26,6,['#ff5a3c','#8a2a20'],40,30);tone('square',150,110,.1,.05);break}}
