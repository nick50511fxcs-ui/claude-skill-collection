// --- 내 편은 푸른 영체로 그린다: 몸을 푸른 빛으로 물들이고, 밝은 테두리를 두르고, 발끝은 흐려지며 빛 조각이 떠오른다
const SPW=150,SPH=124,SPA=[0,1,2].map(()=>{const c=cv(SPW*PX,SPH*PX);return[c,c.getContext('2d')]});let spOn=false;
function spirit(e,f){const[A,a]=SPA[0],[B,b]=SPA[1],[C,c]=SPA[2],W=SPW*PX,H0=SPH*PX,ox=Math.round(e.x)-SPW/2,oy=Math.round(e.y)-SPH+22,x0=x;
 for(const[,g]of SPA){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H0);g.imageSmoothingEnabled=false}
 a.setTransform(PX,0,0,PX,-ox*PX,-oy*PX);x=a;spOn=true;try{f()}finally{x=x0;spOn=false}a.setTransform(1,0,0,1,0,0);
 // 밝고 어두움은 남기고 색만 푸르게
 b.drawImage(A,0,0);b.globalCompositeOperation='color';const cold=/^(berg|throne|ice|froz|snow|glac)/.test(G.map.id);b.fillStyle=cold?'#18e8a8':'#38b8ff';b.fillRect(0,0,W,H0);b.globalCompositeOperation='screen';b.fillStyle=cold?'#0c4038':'#123c5c';b.fillRect(0,0,W,H0);b.globalCompositeOperation='destination-in';b.drawImage(A,0,0);
 // 테두리
 for(const[i,j]of[[2,0],[-2,0],[0,2],[0,-2]])c.drawImage(A,i,j);c.globalCompositeOperation='source-in';c.fillStyle=cold?'#c8ffe8':'#aef2ff';c.fillRect(0,0,W,H0);c.globalCompositeOperation='destination-out';c.drawImage(A,0,0);
 // 발끝으로 갈수록 옅어진다
 const fy=(e.y-oy-(e.z||0))*PX;for(const[g,k]of[[b,.6],[c,.45]]){g.globalCompositeOperation='destination-out';const q=g.createLinearGradient(0,fy-34,0,fy+4);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(0,0,0,${k})`);g.fillStyle=q;g.fillRect(0,fy-34,W,H0)}
 // 얼음 땅에서는 청록빛으로, 어디서나 바깥에 어두운 선을 둘러 배경과 떼어 놓는다
 a.globalCompositeOperation='source-over';a.clearRect(0,0,W,H0);for(const[i,j]of[[4,0],[-4,0],[0,4],[0,-4],[2,2],[-2,2],[2,-2],[-2,-2]])a.drawImage(C,i,j);a.globalCompositeOperation='source-in';a.fillStyle='#06202c';a.fillRect(0,0,W,H0);a.globalCompositeOperation='destination-out';a.drawImage(C,0,0);
 const t=G.t,h=Math.sin(t*2.6+(e.ph||0))*.5+.5;x.save();const g0=x.globalAlpha;x.globalAlpha=g0*.6;x.drawImage(A,ox,oy,SPW,SPH);x.globalAlpha=g0*(cold?.84:.74)+.1*h*g0;x.drawImage(B,ox,oy,SPW,SPH);x.globalAlpha=.7+.3*h;x.drawImage(C,ox,oy,SPW,SPH);x.globalCompositeOperation='lighter';x.globalAlpha=.1+.08*h;x.drawImage(B,ox,oy,SPW,SPH);x.restore();
 for(let i=0;i<5;i++){const z=t*.7+i*.2+(e.ph||0)*.37,u=z%1,s=Math.floor(z)*3+i;x.globalAlpha=Math.sin(u*3.14)*.9;fr(e.x+(H(s,3)-.5)*24+Math.sin(z*6)*2,e.y-2-(e.z||0)*.6-u*38,1.5,i%2?2.5:1.5,i%3?'#7cdcff':'#e8fbff')}x.globalAlpha=1}
// 그림자 대신 발밑에 도는 푸른 고리
function spRing(X,Y,r=11){const t=G.t;x.globalAlpha=.22;ov8(X,Y,r,r/2,'#2a9ae8');for(let i=0;i<14;i++){const a=t*1.1+i*.449;x.globalAlpha=i%2?.9:.45;fr(X+Math.cos(a)*r-1,Y+Math.sin(a)*r*.5-.5,i%2?2:1,1,'#8ae8ff')}x.globalAlpha=1}
