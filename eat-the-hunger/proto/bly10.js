// --- 배 속 탈출(굶주림): 살로 된 방, 뛰는 심장, 삼키고 뱉는 이빨. 방, 심장, 이빨은 PixelLab 그림이고 핏줄 빛과 위산은 코드로 움직인다
const inBly=()=>{const e=G.lord();return e&&e.c.hung&&e.st==='belly'?e:null};
let blyB=0,blyW=0;
function blyBack(){const e=inBly();if(!e)return;const t=e.t,T=G.t,L=camC-camS,b=Math.max(0,Math.sin(T*5.2))**6;x.imageSmoothingEnabled=false;fr(L,-TOP,VW,VH,'#120818');bfx('b_belly',0,L,-TOP);x.globalAlpha=b*.12;fr(L,-TOP,VW,VH,'#e070c0');x.globalAlpha=1;
 // 심장에서 벽으로 뻗은 핏줄: 뛸 때마다 빛이 밀려 나간다
 const X0=e.x,Y0=e.y-70;for(let k=0;k<7;k++){const a=-2.85+k*.425,n=52;for(let i=8;i<n;i++){const u=i/n,R=16+u*180,X=X0+Math.cos(a)*R+Math.sin(u*9+k*2)*6*u,Y=Y0+Math.sin(a)*R*.5-Math.sin(u*3.1)*8;if(Y>86||Y<-TOP)break;const p=(T*.83-u*.9)%1;if(p<.16&&p>0){x.globalAlpha=1-u;fr(X-1,Y-1,3,3,u<.4?'#ffffff':'#ffb0e0')}}}x.globalAlpha=1;
 // 위산: 시간이 갈수록 뒤쪽 벽을 타고 차오른다
 const k=Math.min(1,t/BELLY.T),h=4+k*46;for(let i=0;i<VW;i+=2){const w=h+Math.sin(i*.07+T*2)*2+Math.sin(i*.19-T*3)*1.2;x.globalAlpha=.5;fr(L+i,92-w,2,w,k>.7?'#9ad83c':'#5c9a38');x.globalAlpha=1;fr(L+i,92-w,2,2,k>.7&&Math.floor(T*8)%2?'#f4ffb0':'#c8f07a')}
 for(let i=0;i<16;i++){const u=(T*(.3+H(i,985)*.4)+H(i,986))%1;x.globalAlpha=1-u;fr(L+H(i,987)*VW,92-u*h,3,3,'#e8ffb0')}x.globalAlpha=1}
// 심장: 맞을수록 금이 번지고 빛이 샌다(그림 세 벌, 뛰는 장면 여덟 장)
function drawHeart(e){const T=G.t,u=Math.max(0,e.hh/e.hm),n=u>.7?0:u>.35?1:2,hb=G.trik.find(q=>q.hb),ch=hb?Math.min(1,hb.t/hb.T):0,fs=1+(1-u)*.8,b=ch>.1?ch*1.6:Math.max(0,Math.sin(T*5.2*fs))**4*1.6,sk=e.flash>.03?Math.sin(T*80)*2:ch>.5?Math.sin(T*60)*1.5:0,i=ch>.1?Math.floor(T*16)%8:Math.floor(T*5.2*fs/6.283*8)%8,X=e.x+sk,Y=e.y-6;x.globalAlpha=.16+b*.07;ov8(e.x,e.y-56,50+b*6,46+b*6,ch>.1?'#ff9ad0':'#d060b0');x.globalAlpha=1;
 // 천장으로 이어진 굵은 핏줄
 for(const[a,w,C]of[[-22,9,['#2c1238','#6a3a8c','#9a5cc0']],[2,11,['#3c0c18','#8c1c2c','#c83a3c']],[20,8,['#3c0c18','#8c1c2c','#c83a3c']]])for(let y=0;y<150;y+=2){const X1=X+a+Math.sin(y*.05+T*1.6+a)*(1+y*.03),v=y%10<2;fr(X1-w/2-1,Y-94-y,w+2,2,'#14081a');fr(X1-w/2,Y-94-y,w,2,v?C[0]:C[1]);fr(X1-w/2+1,Y-94-y,2,2,v?C[1]:C[2])}
 bfx('b_hrt'+n,i,X,Y);if(e.flash>.05){x.globalCompositeOperation='lighter';x.globalAlpha=.55;bfx('b_hrt'+n,i,X,Y);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
 if(n)for(let k=0;k<n*5;k++){const v=(T*.9+H(k,991))%1;x.globalAlpha=1-v;fr(e.x+(H(k,992)-.5)*50,e.y-40-v*50,2,3,k%2?'#fff3b8':'#ffc24a')}x.globalAlpha=1;
 // 떨어지는 위산 방울: 닿기 직전에 보인다
 }
function acidDrops(){for(const q of G.trik)if(q.ac&&q.T-q.t<.34&&q.T>q.t){const u=(q.T-q.t)/.34;bfx('b_acid',0,q.x,q.y+2-u*u*210)}}
function heartBar(e){const u=Math.max(0,e.hh/e.hm),t=Math.max(0,1-e.t/BELLY.T),X=e.x-34,Y=e.y-100,low=t<.34&&Math.floor(G.t*8)%2;fr(X-1,Y-1,70,8,'#14181c');fr(X,Y,68,6,'#3a1430');fr(X,Y,68*u,6,'#ff7ab0');fr(X,Y,68*u,2,'#ffc4d8');fr(X-1,Y+8,70,6,'#14181c');fr(X,Y+9,68,4,'#20341c');fr(X,Y+9,68*t,4,low?'#ffffff':'#b6f04a')}
// 화면을 덮는 이빨: 삼킬 때 닫히고, 배 속에서 열리고, 뚫고 나올 때 찢긴다
function blyTop(){const e=G.lord();if(!e||!e.c.hung)return;let k=0;if(e.st==='gulpT')k=Math.max(0,(e.t-1.12)/.34);else if(e.st==='belly')k=e.t<.12?1:Math.max(0,1-(e.t-.12)/.34);if(k>0){k=Math.min(1,k)**1.6;const h=(VH/2+1)*k;fr(0,0,VW,h-26,'#0c0410');fr(0,VH-h+26,VW,h,'#0c0410');if(k>.97)fr(0,0,VW,VH,'#0c0410');const S=FX.b_teeth;if(S.img.complete){x.imageSmoothingEnabled=false;const y1=Math.round(h-31),y2=Math.round(VH-h+31);for(const X of[0,256])x.drawImage(S.img,X,y1);x.save();x.translate(0,y2);x.scale(1,-1);for(const X of[-128,128])x.drawImage(S.img,X,0);x.restore()}}if(blyW>0){x.globalAlpha=Math.min(1,blyW*2.2);fr(0,0,VW,VH,'#fff0f8');x.globalAlpha=1}}
