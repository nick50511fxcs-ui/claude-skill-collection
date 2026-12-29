// 고블린 도트: 같은 뼈대를 64x64(S=1)와 32x32(S=.5) 격자에 각각 직접 찍는다. 좌표는 64 기준, 발 가운데가 (0,0).
const SKIN=['#1c3024','#33522f','#54793a','#7fa349','#b2cc68'],LEATH=['#24161a','#472a26','#6d4431','#956542','#bf8f5c'],
RED=['#2b0f1c','#581c28','#8a2f2e','#b84d38','#d9784d'],WOOD=['#21161a','#412b26','#674734','#8f6b49','#b99565'],
BONE=['#4d4550','#8d8379','#cfc4a6','#efe8cb','#fffbe6'],GEL=['#142a4a','#1f4c74','#2f7c9c','#58b3b8','#b4ecd6'];
const LINE='#0e1016';
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2;
// 64도트에 맞춰 다시 그리는 큰 형태: id → [비율, 발 x, 발 y]. 완성된 그림을 줄이지 않고 부품을 작은 비율로 새로 그린다
const FIT64=/*FIT*/{"asura":[0.825,35,62],"deathknight":[0.886,36,57],"manticore":[0.925,32,62],"jotun":[0.886,39,61],"archdemon":[0.657,32,62],"reaper":[0.729,39,62],"drake":[0.653,28,62],"asuraking":[0.689,30,62],"necroking":[0.838,34,62],"elder":[0.623,26,62],"demonking":[0.681,31,62],"chaos":[0.608,27,62],"death":[0.62,38,61],"rotswamp":[0.624,32,62],"sunslime":[0.705,32,58],"mimicking":[0.653,32,63],"rotqueen":[0.816,31,64],"endless":[0.721,32,62],"coverall":[0.508,32,64],"centipede":[0.736,34,62],"thousandarm":[0.657,32,62],"conductor":[0.629,32,62],"deadlamp":[0.713,34,59],"eternalflame":[0.602,32,63],"undyingsoul":[0.646,32,63],"frostgiant":[0.969,41,61],"wyvern":[0.736,34,63],"yaksha":[0.969,33,62],"vamplord":[0.729,32,62],"fenris":[0.718,27,62],"mountain":[0.729,32,61],"calamity":[0.738,32,60],"nightreaper":[0.664,31,61],"surashin":[0.596,31,63],"abysseye":[0.646,33,64],"destroyer":[0.596,32,62],"predator":[0.62,35,63],"volcano":[0.816,32,61],"actor":[0.775,31,63],"plaguemother":[0.66,34,62],"lavasea":[0.554,32,61],"mirrorlord":[0.738,27,64],"deepsea":[0.633,32,64],"wolfking":[0.837,32,62],"bonerain":[0.822,22,61],"funeral":[0.747,24,62],"seadragon":[0.71,32,59],"bonecastle":[0.705,32,62],"vanguard":[0.617,28,62],"endlesswar":[0.646,32,60],"nightmare":[0.785,28,63],"hekaton":[0.765,32,61],"archlich":[0.912,32,62],"bonedragon":[0.633,28,63],"basilisk":[0.676,29,63],"wargod":[0.814,31,60],"truevamp":[0.802,32,61],"hydra":[0.62,33,62],"emperor":[0.939,34,62],"worldwolf":[0.614,26,62],"overlord":[0.664,34,60],"thunderhead":[0.667,31,63],"obsidian":[0.775,32,62],"livingnest":[0.785,32,62],"thundersea":[0.554,32,61],"elementmother":[0.585,32,64],"lifesea":[0.512,32,61],"chariot":[0.599,28,60],"marshal":[0.795,32,59],"beacon":[0.738,32,60],"bonestorm":[0.626,32,61],"walkgrave":[0.66,30,62],"bonemountain":[0.561,33,59],"cyclops":[0.925,41,61],"dullahan":[0.911,29,63],"vampire":[0.97,33,63],"chimera":[0.94,32,62],"elemental":[0.898,32,63],"shadowlord":[0.777,32,60],"titan":[0.805,39,61],"demonlord":[0.639,32,62],"abysslord":[0.813,32,63],"oldtitan":[0.716,37,61],"netherking":[0.713,32,61],"colossus":[0.674,38,61],"void":[0.674,32,66],"thousand":[0.756,31,63],"stormeye":[0.564,32,61],"crystalfort":[0.775,32,63],"city":[0.569,32,62],"allmimic":[0.608,33,63],"everything":[0.721,32,67],"beast":[0.837,32,62],"general":[0.94,35,60],"movingtomb":[0.747,32,63],"bonewargod":[0.705,33,59],"requiem":[0.674,32,63],"lastdirge":[0.712,32,64]}/*FIT*/;
// 여백 10칸을 두고 그린 뒤 가운데 64×64만 남긴다. 밖으로 걸친 떠 있는 장식은 잘리지 않게 통째로 뺀다
function crop64(g,ox,oy){const c=g.outline(),w=g.w,h=g.h,id=new Int16Array(w*h),L=[];for(let k=0;k<c.length;k++)if(c[k]&&!id[k]){const q=[k],n=L.length+1;id[k]=n;let out=0;for(let z=0;z<q.length;z++){const x=q[z]%w,y=q[z]/w|0;if(x<10||y<10||x>=74||y>=74)out++;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const X=x+a,Y=y+b,p=Y*w+X;if(X>=0&&Y>=0&&X<w&&Y<h&&c[p]&&!id[p]){id[p]=n;q.push(p)}}}L.push([q.length,out])}
  const m=L.reduce((a,b,k)=>b[0]>(L[a]?.[0]||0)?k:a,0),o=Array(4096).fill(null);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const p=(y+10)*w+x+10;if(c[p]&&(id[p]===m+1||!L[id[p]-1][1]))o[y*64+x]=c[p]}return{w:64,h:64,ox:ox-10,oy:oy-10,c:o,cut:L[m]?.[1]||0,drop:L.filter((q,k)=>k!==m&&q[1]).length}}
// 64도트용 색: 다섯 단계 사이를 한 번 더 나눠 아홉 단계로 음영을 준다
const MIX5={};function ramp9(r){const k=r.join();return MIX5[k]||(MIX5[k]=Array.from({length:9},(_,i)=>{const a=r[i>>1],b=r[Math.min(4,(i>>1)+1)];if(!(i%2))return a;const f=h=>h.length===4?[1,2,3].map(q=>parseInt(h[q]+h[q],16)):[1,3,5].map(q=>parseInt(h.slice(q,q+2),16)),A=f(a),B=f(b);return'#'+A.map((v,q)=>Math.round((v+B[q])/2).toString(16).padStart(2,'0')).join('')}))}
function sheet(w,h,ox,oy,S,fit,hi){const mr=fit?.62/S:0;
  const c=new Array(w*h).fill(null),id=new Int16Array(w*h);let n=0;
  const px=(x,y,col)=>{x=Math.floor(x*S+ox);y=Math.floor(y*S+oy);if(x>=0&&y>=0&&x<w&&y<h)c[y*w+x]=col};
  const raw=(x,y,col)=>{if(x>=0&&y>=0&&x<w&&y<h)c[y*w+x]=col};
  // f(x,y) -> [nx,ny] 안쪽이면 표면 기울기, 바깥이면 null
  function part(f,ramp,o={}){
    n++;const hit=[],B=f.B,X0=B?Math.max(0,Math.floor(B[0]*S+ox)-1):0,X1=B?Math.min(w-1,Math.ceil(B[2]*S+ox)+1):w-1,Y0=B?Math.max(0,Math.floor(B[1]*S+oy)-1):0,Y1=B?Math.min(h-1,Math.ceil(B[3]*S+oy)+1):h-1;// 모양이 알려 준 범위만 훑는다
    for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const q=f((x+.5-ox)/S,(y+.5-oy)/S);if(q)hit.push([x,y,q])}
    for(const[x,y]of hit)id[y*w+x]=n;
    for(const[x,y,q]of hit){
      const nz=Math.sqrt(Math.max(0,1-q[0]*q[0]-q[1]*q[1])),l=-.42*q[0]-.62*q[1]+.62*nz+(o.b||0);
      let k=S<1&&!fit?(l<.12?1:l<.72?2:3):(l<-.12?0:l<.3?1:l<.68?2:l<.93?3:4);
      const R=(a,b)=>{const i=(y+b)*w+x+a;return x+a<0||x+a>=w||y+b<0||y+b>=h?-1:id[i]};
      if(!o.flat){const under=(a,b)=>{const i=R(a,b);return i>0&&i!==n};
        if(under(0,1)||under(1,0)||(S===1&&(under(-1,0)||under(0,-1))&&!o.soft))k=0}
      if(hi&&k&&ramp.length>4){c[y*w+x]=ramp9(ramp)[Math.max(1,Math.min(8,Math.floor((l+.2)/1.2*7.6)+(o.tx?o.tx(x-ox,y-oy,q):0)))];continue}
      c[y*w+x]=ramp[Math.min(k,ramp.length-1)];
    }}
  const ell=(cx,cy,rx,ry,a=0)=>{if(fit){rx=Math.max(rx,mr);ry=Math.max(ry,mr)}const C=Math.cos(a),D=Math.sin(a),m=a?Math.max(Math.abs(rx),Math.abs(ry)):0,bx=m||Math.abs(rx),by=m||Math.abs(ry),f=(x,y)=>{x-=cx;y-=cy;const u=(x*C+y*D)/rx,v=(-x*D+y*C)/ry;return u*u+v*v<=1?[u*C-v*D,u*D+v*C]:null};f.B=[cx-bx,cy-by,cx+bx,cy+by];return f};
  const cap=(x0,y0,x1,y1,r0,r1)=>{if(fit){r0=Math.max(r0,mr);r1=Math.max(r1,mr*.9)}const dx=x1-x0,dy=y1-y0,m=Math.max(Math.abs(r0),Math.abs(r1)),f=(x,y)=>{const t=cl(((x-x0)*dx+(y-y0)*dy)/(dx*dx+dy*dy||1)),r=lerp(r0,r1,t),u=(x-x0-dx*t)/r,v=(y-y0-dy*t)/r;return u*u+v*v<=1?[u,v]:null};f.B=[Math.min(x0,x1)-m,Math.min(y0,y1)-m,Math.max(x0,x1)+m,Math.max(y0,y1)+m];return f};
  const poly=(P,nr=[0,0])=>{const f=(x,y)=>{let i=0;for(let a=0,b=P.length-1;a<P.length;b=a++)if((P[a][1]>y)!==(P[b][1]>y)&&x<(P[b][0]-P[a][0])*(y-P[a][1])/(P[b][1]-P[a][1])+P[a][0])i^=1;return i?nr:null},X=P.map(q=>q[0]),Y=P.map(q=>q[1]);f.B=[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)];return f};
  function outline(){const o=c.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!c[y*w+x]&&((x&&c[y*w+x-1])||(x<w-1&&c[y*w+x+1])||(y&&c[y*w+x-w])||(y<h-1&&c[y*w+x+w])))o[y*w+x]=LINE;return o}
  return{w,h,c,px,raw,part,ell,cap,poly,outline,gx:v=>Math.floor(v*S+ox),gy:v=>Math.floor(v*S+oy)}
}
// 자세: 이미 만든 그림의 팔, 몸통, 무기를 묶음째 돌리고 옮긴다. 행렬은 [a,b,x,c,d,y]
const mMul=(A,B)=>[A[0]*B[0]+A[1]*B[3],A[0]*B[1]+A[1]*B[4],A[0]*B[2]+A[1]*B[5]+A[2],A[3]*B[0]+A[4]*B[3],A[3]*B[1]+A[4]*B[4],A[3]*B[2]+A[4]*B[5]+A[5]];
const mRot=(x,y,d,dx=0,dy=0)=>{const a=d*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[c,-s,x-c*x+s*y+dx,s,c,y-s*x-c*y+dy]},mScale=(x,y,a,b)=>[a,0,x-a*x,0,b,y-b*y];
const mAt=(M,x,y)=>M?[M[0]*x+M[1]*y+M[2],M[3]*x+M[4]*y+M[5]]:[x,y];
function mWrap(M,f){if(!M)return f;const D=M[0]*M[4]-M[1]*M[3],a=M[4]/D,b=-M[1]/D,c=-M[3]/D,d=M[0]/D,h=(x,y)=>{x-=M[2];y-=M[5];const q=f(a*x+b*y,c*x+d*y);if(!q)return null;const u=M[0]*q[0]+M[1]*q[1],v=M[3]*q[0]+M[4]*q[1],l=Math.hypot(q[0],q[1]),m=Math.hypot(u,v)||1;return[u/m*l,v/m*l]};if(f.B){const P=[[0,1],[2,1],[0,3],[2,3]].map(([i,j])=>mAt(M,f.B[i],f.B[j])),X=P.map(p=>p[0]),Y=P.map(p=>p[1]);h.B=[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]}return h}
// 두 마디 팔다리의 가운데 관절
function joint(ax,ay,bx,by,l,s){const dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1,h=Math.sqrt(Math.max(0,l*l-d*d/4));return[(ax+bx)/2-dy/d*h*s,(ay+by)/2+dx/d*h*s]}
const REST={hx:-1,hy:-17,cx:1,cy:-26,kx:6,ky:-38,nf:[-6,0],ff:[6,0],hand:[-11,-13],ang:152,fh:[14,-18],ear:0,blink:0,open:0,smear:0};
const mixP=(a,b,t)=>{const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>lerp(v,b[k][i],t)):lerp(a[k],b[k],t);return o};
const WIND={...REST,hx:-3,hy:-16,cx:-3,cy:-25,kx:1,ky:-37,nf:[-9,0],ff:[8,0],hand:[-9,-34],ang:232,fh:[13,-25],ear:3,open:.4},
HIT={...REST,hx:4,hy:-14,cx:8,cy:-21,kx:14,ky:-31,nf:[-9,0],ff:[13,0],hand:[19,-17],ang:384,fh:[0,-15],ear:-6,open:1},
LAUNCH={...REST,hx:0,hy:-17,cx:3,cy:-27,kx:9,ky:-39,nf:[-9,0],ff:[12,-3],hand:[6,-38],ang:292,fh:[13,-20],ear:4,open:1};
const FR={idle:{n:40,fps:20},walk:{n:24,fps:24},attack:{n:14,fps:30}};
Object.assign(FR,{a1:{n:10,fps:30},a2:{n:10,fps:30},a3:{n:14,fps:30},roll:{n:1,fps:1},bite:{n:12,fps:24},eat:{n:24,fps:26},hurt:{n:1,fps:1},spit:{n:10,fps:24},dead:{n:1,fps:1}});
const UP={...LAUNCH,ang:262,hand:[1,-35],kx:7,open:.5};
const KEYS={a1:[[0,{...WIND,hy:-16}],[1,WIND],[2,LAUNCH],[3,HIT],[6,HIT],[9,mixP(HIT,REST,.7)]],a2:[[0,HIT],[1,{...HIT,hy:-13}],[3,{...HIT,ang:318,hand:[17,-30],hy:-16}],[4,UP],[6,UP],[9,mixP(UP,REST,.7)]]};
function keyed(K,i){let a=0;while(a<K.length-2&&K[a+1][0]<=i)a++;return mixP(K[a][1],K[a+1][1],cl((i-K[a][0])/(K[a+1][0]-K[a][0])))}
const BITE={...REST,hx:3,hy:-13,cx:9,cy:-19,kx:18,ky:-26,nf:[-9,0],ff:[11,0],hand:[-6,-10],ang:165,fh:[20,-12],ear:-6,open:1};
// 먹기: 웅크려 집고, 입에 대고 물고, 고개를 젖혀 뜯고, 한 번 더 물고, 고개를 들어 삼킨다. mt는 손에 든 고기 크기
const EATK=(()=>{const lo={...REST,hx:-3,hy:-12,cx:7,cy:-17,kx:16,ky:-25,nf:[-9,0],ff:[10,0],hand:[-13,-10],ang:158,fh:[27,-3],ear:-6,open:0,mt:0},up={...REST,hx:-1,hy:-16,cx:4,cy:-25,kx:9,ky:-37,nf:[-8,0],ff:[8,0],fh:[25,-27],ear:3,open:1,mt:1},bt={...up,cx:6,cy:-24,kx:13,ky:-35,fh:[24,-23],ear:-5,open:1},tr={...up,hx:-3,cx:-3,cy:-25,kx:-1,ky:-37,fh:[20,-27],ear:7,open:0,blink:1,mt:.7,fh:[19,-24]},cw={...up,kx:5,ky:-37,cx:2,fh:[21,-23],ear:0,open:0,mt:.7},b2={...bt,mt:.7},t2={...tr,mt:0,fh:[17,-25]},sw={...REST,cx:0,cy:-27,kx:4,ky:-42,fh:[13,-17],ear:-4,open:0,blink:1,mt:0};
 return[[0,{...REST,mt:0}],[2,lo],[3,{...lo,mt:1}],[4,{...lo,mt:1,ky:-26}],[6,up],[7,bt],[8,{...bt,open:0}],[10,tr],[11,{...cw,ky:-36}],[12,{...cw,open:1,ky:-38}],[13,cw],[14,b2],[15,{...b2,open:0}],[17,t2],[18,{...cw,mt:0,open:1}],[19,{...cw,mt:0}],[20,{...cw,mt:0,open:1,ky:-38}],[21,sw],[22,sw],[23,{...REST,mt:0}]]})();
function pose(m,i){
  if(m==='a1'||m==='a2'){const o=keyed(KEYS[m],i);o.smear=m==='a1'?(i===2?1:i===3?2:i===4?3:0):(i===3?4:i===4?5:i===5?6:0);return o}
  if(m==='a3')m='attack';
  if(m==='roll')return{...REST,hy:-10,cx:2,cy:-14,kx:5,ky:-20,nf:[-3,0],ff:[4,0],hand:[3,-10],fh:[7,-9],ang:200,ear:-8,blink:1};
  if(m==='bite'){const b={...BITE,open:i<5?1:0};return i<3?mixP(WIND,b,i/3):i<8?b:mixP(b,REST,(i-7)/5)}
  if(m.startsWith('eat'))return keyed(EATK,i);
  if(m==='hurt')return{...REST,hx:-3,cx:-5,cy:-24,kx:-3,ky:-35,nf:[-8,0],ff:[6,-2],hand:[-16,-22],ang:190,fh:[8,-26],ear:7,blink:1,open:1};
  if(m==='spit'){const t=i<4?i/4:0;return i<4?{...WIND,hand:[-11,-13],ang:152,kx:-2,ky:-38}:{...BITE,ky:-30,kx:13,hy:-16,cy:-24}}
  if(m==='dead')return{...REST,hy:-10,cy:-14,ky:-22,blink:1,open:1,ear:6,hand:[-14,-8],ang:178};
  if(m==='idle'){const p=i/40,b=Math.sin(p*TAU),h=Math.sin(p*TAU-.7),tw=i>27&&i<33?Math.sin((i-27)/6*Math.PI)*3:0;
    return{...REST,hy:REST.hy+b*.5,cy:REST.cy-b*.9,ky:REST.ky-h*1.1,kx:REST.kx+h*.4,hand:[-11-b*.3,-13-b*.7],fh:[14,-18-h*.9],ang:152+b*1.5,ear:h*1.2+tw,blink:i>15&&i<19?1:0}}
  if(m==='walk'){const p=i/24*TAU,s=Math.sin(p),foot=q=>[Math.cos(q)*8,Math.min(0,Math.sin(q)*4.5)],b=Math.cos(p*2);
    return{...REST,hy:-17+b*.9,cy:-26+b*1.1,cx:2.5,kx:8,ky:-37.5+Math.cos(p*2-.7)*1.2,nf:foot(p),ff:foot(p+Math.PI),hand:[-10+s*1.5,-14+b*.7],ang:150+s*4,fh:[13+Math.cos(p)*3,-18+b],ear:Math.cos(p*2-1.6)*2.5}}
  const K=[[0,REST],[4,WIND],[5,WIND],[6,LAUNCH],[7,HIT],[9,{...HIT,hy:-13.5,ang:388}],[11,{...LAUNCH,ang:262,open:.2,hand:[2,-33]}],[13,mixP(LAUNCH,REST,.82)]];
  let a=0;while(a<K.length-2&&K[a+1][0]<=i)a++;const t=cl((i-K[a][0])/(K[a+1][0]-K[a][0])),o=mixP(K[a][1],K[a+1][1],a===0?1-(1-t)**2:t);
  o.smear=i===6?1:i===7?2:i===8?3:0;return o}
const S=.5,W0=108,H0=92,OX=46,OY=80;
const PALE=['#26382a','#50662f','#8a9c45','#bcc863','#e4e795'],TEAL=['#142c30','#23504a','#3a7a62','#62a57c','#9bd09a'],OLIVE=['#2b2a1c','#5a4f2a','#8c7a37','#b9a24c','#dcca78'],
RAG=['#241c24','#4a3a42','#75605c','#9c8573','#c2ad90'],NIGHT=['#14121f','#2a2540','#463b63','#6a5a8c','#9485b0'],FUR=['#20161a','#432c26','#6e4831','#99693f','#c79757'],
IRON=['#1c2530','#3f5060','#73899a','#aebfc6','#eef5ee'],GOLD=['#3d2413','#7d4a1c','#bd7f2a','#e9b840','#fff0a0'],BLUE=['#101d35','#1d3a5f','#2f6391','#549bbd','#a5dbe0'],STONE=['#22242c','#4b4f57','#7b8083','#aab0a9','#d9dccc'],CRIM=['#2a0c1c','#5d1730','#972b3c','#cc4c49','#f08a62'];
const HIDE=['#241a1a','#49362f','#745444','#96715a','#b8947a'],PATCH=['#2a1719','#54302c','#7d463a','#a0644f','#c08a6c'],RUST=['#2c1a18','#5c3527','#8d5533','#a98263','#c9b79a'];
const MOSSY=['#1d2a1c','#3a5427','#64803a','#95a74a','#ccd07c'],SHAM=['#1d2436','#37506a','#567d86','#86ab9c','#c2d8b6'],DUSK=['#141420','#2b2c40','#474a62','#6c6f86','#9a9cae'],WINE=['#2a0c1c','#54182f','#822a3c','#b04c48','#dd8a62'],MOLD=['#1b1a2c','#35304c','#574c6c','#7f7090','#ad9cb4'],WISP=['#0f3a4a','#1c7a86','#3cc4b4','#a0f4d2','#f4fff4'];
// 2차 형태. 무기는 1차보다 낫지만 아직 거칠다: 나무와 뼈, 5성에서야 쇠붙이
const DES={
 hob:{base:'club',skin:MOSSY,cloth:[FUR,HIDE,RED],sq:1.12,hr:[10,9],body:[11.6,11.4],arm:1.42,leg:1.28,nose:6,ear:.74,smear:39},
 scout:{base:'hood',skin:TEAL,cloth:[DUSK,NIGHT,WINE],sq:.92,hr:[9.6,8.4],body:[6.4,9.2],arm:.78,leg:.78,nose:7.5,ear:1.1,smear:27},
 sham:{base:'sham',skin:SHAM,cloth:[RAG,MOLD,WINE],sq:.9,hr:[10,8.8],body:[7,9],arm:.78,leg:.78,nose:8.5,ear:.95,smear:0},
 club:{skin:SKIN,cloth:[RED,BLUE,GOLD],sq:1,hr:[10.4,8.6],body:[8.6,10],arm:1,leg:1,nose:6.5,ear:1,smear:34,aura:'#ffb43c'},
 pup:{skin:PALE,cloth:[RAG,HIDE,PATCH],sq:.66,hr:[13,11.2],body:[6.6,7.4],arm:.78,leg:.8,nose:3.2,ear:1.12,smear:25,aura:'#b8f06a'},
 hood:{skin:TEAL,cloth:[NIGHT,CRIM,NIGHT],sq:.9,hr:[10,8.6],body:[7,9.4],arm:.82,leg:.82,nose:7.5,ear:1.05,smear:28,aura:'#a77cff'},
 skull:{skin:OLIVE,cloth:[FUR,RED,GOLD],sq:.96,hr:[10.6,9],body:[9.4,10],arm:1.12,leg:1.05,nose:6,ear:.72,smear:33,aura:'#ff6a3c'}};
function design(id,m,i,star=1){
  const kind=id,D=DES[id],q=D.sq;id=D.base||id;const g=sheet(W0*S,H0*S,OX*S,OY*S,S),{part,ell,cap,poly,px}=g,p={...pose(m,i)},t2=!!D.base,lv=star>=5?2:star>=3?1:0,Q=D.skin,CL=D.cloth[lv];
  p.ky=p.cy*q+(p.ky-p.cy)*(id==='pup'?1.0:1);p.hy*=q;p.cy*=q;p.hand=[p.hand[0]*(q<.8?.95:1),p.hand[1]*(p.hand[1]<-25?q*1.08:q)];p.fh=[p.fh[0]*(q<.8?.85:1),p.fh[1]*q];
  const{hx,hy,cx,cy,kx,ky}=p,a=(id==='sham'?(m==='idle'||m==='walk'?276+(p.ang-152)*.5:m==='hurt'||m==='dead'||m==='roll'?p.ang:Math.min(330,Math.max(250,p.ang))):id==='hood'&&m!=='attack'?p.ang+28:p.ang)*Math.PI/180,A=(l,s=0)=>[p.hand[0]+Math.cos(a)*l-Math.sin(a)*s,p.hand[1]+Math.sin(a)*l+Math.cos(a)*s];
  const leg=(f,x,b)=>{const an=[f[0]*Math.min(1,q+.12)-1,f[1]*q-3.6],k=joint(hx+x,hy+1,an[0],an[1],8.4*q,-1),r=D.leg;part(cap(hx+x,hy+1,...k,4.4*r,3.2*r),Q,{b});part(cap(...k,...an,3.1*r,2.5*r),Q,{b});part(cap(an[0]-.5,an[1]+1.4,an[0]+5.5,an[1]+1.8,2.6,2),Q,{b})};
  const arm=(sx,sy,h,b,s)=>{const e=joint(sx,sy,h[0],h[1],8.6*Math.max(.75,q),s),r=D.arm;part(cap(sx,sy,...e,3.5*r,2.8*r),Q,{b});part(cap(...e,...h,2.8*r,2.6*r),Q,{b});part(ell(h[0],h[1],3.2*Math.max(.9,r),3),Q,{b:b+.05})};
  const e=p.ear,E=D.ear,sy=cy-3*q;
  // 뒤쪽
  if(id==='hood'){const fl=m==='walk'?Math.sin(i/24*TAU*2)*2:e*.5;part(poly([[cx-3,cy-9],[cx+5,cy-7],[hx+4,hy+3],[hx-6,hy+9],[hx-16-fl,hy+8-fl*.6],[hx-12,hy-2]],[-.2,.1]),CL,{b:-.12})}
  part(poly([[kx+1,ky-6],[kx+8*E,ky-12*E-e*.5],[kx+18*E,ky-14*E-e*.8],[kx+14*E,ky-7-e*.3],[kx+8,ky-1]],[.4,.1]),Q,{b:-.12});
  arm(cx+6*q,sy,p.fh,-.28,1);leg(p.ff,3*q,-.28);leg(p.nf,-3*q,0);
  // 몸통
  part(ell(lerp(cx,hx,.4),lerp(cy,hy,.42),D.body[0],D.body[1],-.12),Q);
  const sw=(p.nf[0]+p.ff[0])*.12;
  if(id==='pup'){part(poly([[hx-6,hy-4],[hx+6,hy-4],[hx+6.5,hy+3],[hx+3+sw,hy+6],[hx,hy+3],[hx-4+sw,hy+7],[hx-7,hy+3]]),CL,{b:.05});if(lv>1)part(cap(cx-6,cy-3,cx+6,cy-2,2.2,2.2),RAG)}
  else if(id==='hood'){part(poly([[cx-8,cy-6],[cx+7,cy-6],[hx+8,hy+3],[hx+4+sw,hy+7],[hx-1,hy+4],[hx-5+sw,hy+9],[hx-9,hy+3]],[-.1,0]),CL,{b:.02});part(cap(hx-7,hy-3,hx+7,hy-3,1.5,1.5),lv>1?GOLD:LEATH)}
  else if(id==='skull'){part(poly([[hx-10,hy-4],[hx+9,hy-4],[hx+10,hy+4],[hx+6+sw,hy+9],[hx+3,hy+5],[hx-1+sw,hy+11],[hx-4,hy+5],[hx-9,hy+9]],[.1,-.05]),CL,{b:.08});px(hx+5,hy-3,BONE[3]);px(hx+1,hy-3,BONE[3]);px(hx-3,hy-3,BONE[3])}
  else if(id==='sham'){part(poly([[cx-7,cy-7],[cx+7,cy-7],[hx+9,hy+5],[hx+7+sw,hy+12],[hx+2,hy+9],[hx-3+sw,hy+13],[hx-6,hy+9],[hx-10,hy+11],[hx-9,hy+2]],[-.1,0]),CL,{b:.04});part(cap(hx-8,hy-2,hx+8,hy-2,1.4,1.4),LEATH);for(const[a,b]of[[-5,-6],[0,-4],[5,-6]])part(ell(cx+a,cy+b,1.7,1.7),lv?BONE:LEATH)}
  else{part(poly([[hx-8,hy-3],[hx+8,hy-3],[hx+8.5,hy+5],[hx+4+sw,hy+9.5],[hx+.5,hy+6],[hx-3+sw,hy+10.5],[hx-5,hy+6],[hx-9,hy+7]],[.1,-.05]),CL);part(cap(hx-7.6,hy-3,hx+7.8,hy-3.2,1.9,1.9),LEATH);px(hx+5,hy-3,lv>1?GOLD[4]:BONE[2]);part(cap(cx-6,cy-6,cx+5,cy+4,1.4,1.4),LEATH)}
  // 머리
  const[rx,ry]=D.hr;
  part(ell(kx,ky,rx,ry,.08),Q);if(id!=='pup')part(ell(kx+3.6,ky+4.6,8,5.2,-.06),Q,{flat:1,b:-.04});else part(ell(kx+3,ky+5.5,9,5,0),Q,{flat:1,b:-.06});
  const earF=()=>{part(poly([[kx-3,ky-5.5],[kx-12*E,ky-9*E-e*.5],[kx-25*E,ky-8*E-e],[kx-15*E,ky-1-e*.4],[kx-5,ky+3.5]],[-.1,-.35]),Q);if(id!=='skull')part(poly([[kx-6,ky-3],[kx-12*E,ky-6.2*E-e*.5],[kx-20*E,ky-6.8*E-e*.8],[kx-13*E,ky-2.6-e*.4]],[.2,.2]),['#4a2a33','#6f3d3e','#a0604f','#a0604f','#a0604f'],{flat:1,b:-.1})};
  const X=g.gx(kx),Y=g.gy(ky),r=g.raw,op=p.open>.3;
  const mouth=(x0,n,y)=>{for(let x=0;x<n;x++)r(X+x0+x,Y+y,LINE);if(op)for(let x=1;x<n-1;x++)r(X+x0+x,Y+y+1,'#5a1626')};
  if(id==='sham'){earF();mouth(2,4,4);r(X+3,Y+3,BONE[3]);for(let x=1;x<4;x++)r(X+x,Y-2,Q[0]);if(p.blink){r(X+2,Y-1,Q[0]);r(X+3,Y-1,Q[0])}else{r(X+2,Y-1,WISP[3]);r(X+3,Y-1,WISP[4]);r(X+2,Y,WISP[2])}
    r(X+1,Y+1,BONE[3]);r(X,Y+2,BONE[3]);
    for(const[o,l,b]of[[-6,10,-.15],[-1,13,0],[4,9,.1]].slice(0,lv+1).concat(lv?[]:[[-1,11,0]]))part(poly([[kx+o-1.6,ky-7],[kx+o-4,ky-8-l],[kx+o,ky-10-l],[kx+o+2.4,ky-7]],[-.2,-.2]),lv>1?WINE:lv?MOLD:FUR,{b:b+.15});part(cap(kx-8,ky-6,kx+8,ky-6.4,1.7,1.7),lv?BONE:LEATH)}
  if(id==='club'){earF();mouth(1,5,3);if(kind==='hob'){r(X+4,Y+2,BONE[4]);r(X+4,Y+1,BONE[3]);r(X+1,Y+1,BONE[3])}r(X+2,Y+2,BONE[3]);for(let x=1;x<4;x++)r(X+x,Y-2,Q[0]);if(p.blink){r(X+2,Y-1,Q[0]);r(X+3,Y-1,Q[0])}else{r(X+1,Y-1,'#ffd84a');r(X+2,Y-1,'#ffd84a');r(X+3,Y-1,LINE);r(X+2,Y,'#e09a2b')}}
  if(id==='pup'){earF();mouth(2,3,4);r(X+4,Y+4,BONE[4]);
    if(p.blink){for(let x=0;x<4;x++)r(X+x,Y,Q[0])}else{for(let x=0;x<4;x++)for(let y=-2;y<2;y++)r(X+x,Y+y,y===-2?'#f0a93a':'#ffe45e');r(X,Y-2,Q[2]);r(X,Y+1,Q[2]);r(X+2,Y-1,LINE);r(X+3,Y-1,LINE);r(X+2,Y,LINE);r(X+3,Y,LINE);r(X+2,Y-1,'#ffffff');for(let x=0;x<4;x++)r(X+x,Y-3,m==='attack'?Q[0]:Q[1])}
    r(X-1,Y-6,Q[0]);r(X-2,Y-7,Q[0]);r(X,Y-7,Q[0])}
  if(id==='hood'){
    part(ell(kx+4.5,ky+1,7.4,7.2),[Q[0],Q[0],Q[1],Q[1],Q[2]],{flat:1});mouth(3,3,3);
    part((x,y)=>{const u=(x-kx+1)/12,v=(y-ky+1)/11.4;if(u*u+v*v>1)return null;const a=(x-kx-6)/8.2,b=(y-ky-1.5)/7.8;return a*a+b*b<1||(x>kx+8&&y>ky-4)?null:[u,v]},CL,{b:.08});
    part(poly([[kx-7,ky-9],[kx-1,ky-13],[kx-13,ky-14-e*.4]],[-.3,-.3]),CL);earF();
    if(p.blink)r(X+3,Y-1,Q[1]);else{r(X+2,Y-1,'#fff2a0');r(X+3,Y-1,'#ffcf3a');r(X+3,Y,'#d8772a')}}
  if(id==='skull'){earF();mouth(2,4,4);r(X+3,Y+3,BONE[4]);
    part((x,y)=>{const u=(x-kx-1)/12,v=(y-ky+2.5)/9.2;return u*u+v*v<=1&&y<ky+1.5?[u,v]:null},BONE,{b:.12});
    part(cap(kx+9,ky-2,kx+17,ky+1,3.4,2.4),BONE,{b:.12});r(X+7,Y,LINE);
    for(const[s,b]of[[1,-.2],[-1,.05]]){const x=kx+(s>0?5:-4),G=lv>1?GOLD:BONE;part(cap(x,ky-9,x-3+s*4,ky-15,2.4,1.9),G,{b});part(cap(x-3+s*4,ky-15,x+1+s*4,ky-18.5,1.8,.9),G,{b})}
    for(const[x,y]of[[1,-2],[2,-2],[3,-2],[1,-1],[2,-1],[3,-1]])r(X+x,Y+y,LINE);if(!p.blink){r(X+2,Y-1,'#ff7a2e');r(X+3,Y-1,'#ffd36a')}}
  else part(cap(kx+rx*.72,ky-.5+(id==='pup'?2:0),kx+rx*.72+D.nose,ky+(id==='pup'?3.5:3.4),id==='pup'?2.4:2.9,1.9),Q,{b:.12});
  if(star>=5&&!t2&&!p.blink&&id!=='skull'&&id!=='pup')r(X+(id==='pup'?4:4),Y-2,'#fffbe0');
  // 휘두른 자국
  if(p.smear&&D.smear){const k=p.smear,a0=[0,236,280,330,388,384,320][k],a1=[0,296,384,388,320,268,262][k],c=[p.cx+8,p.cy-6],o=D.smear*(lv&&id!=='pup'?1.08:1),SC={club:['#fff6d8','#efd9a4','#b98f62'],pup:['#fbffe0','#d3dfa0','#8b9c5c'],hood:['#ffffff','#c9c0f0','#7667ac'],skull:['#fff1d8','#f3b489','#b5563e'],hob:['#fff6d8','#e6c894','#a07a52'],scout:['#ffffff','#b8d6e6','#5c7c9c']}[kind];
    for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++){const wx=(x+.5-OX*S)/S-c[0],wy=(y+.5-OY*S)/S-c[1],d=Math.hypot(wx,wy);let t=Math.atan2(wy,wx)*180/Math.PI;while(t<200)t+=360;const u=(t-a0)/(a1-a0),inn=lerp(o-1,(k===3||k===6)?o-4:o-(id==='hood'?7:11),u);
      if(u>0&&u<1&&d<o&&d>inn&&!g.c[y*g.w+x]&&!((k===3||k===6)&&(x+y)%2))g.c[y*g.w+x]=d>o-3.6?SC[0]:u>.6?SC[1]:SC[2]}}
  // 무기: 별이 오르면 재질과 윤곽이 바뀐다
  const z=1+lv*.12;
  if(kind==='hob'){ // 생나무 가지 -> 짐승 이빨을 박은 몽둥이 -> 쇠띠를 두른 몽둥이
    part(cap(...A(-5),...A(10),2,2.6),WOOD);part(cap(...A(9),...A(24),3.4,lv?6.6:5.6),WOOD);
    if(!lv){part(cap(...A(15,3),...A(20,8.5),1.6,1),WOOD);part(ell(...A(20,8.6),2.4,1.8),MOSSY);part(cap(...A(18,-4),...A(20,-8),1.4,.9),WOOD)}
    else for(const[l,s]of[[13,-5],[19,-7],[25,-6.5],[16,6],[23,7]])part(cap(...A(l,s*.6),...A(l+1.5,s*1.5),2,.8),BONE,{b:.1});
    if(lv>1)for(const l of[13,21])part(cap(...A(l,-4.6-l*.07),...A(l,4.6+l*.07),1.7,1.7),IRON,{b:.15})}
  else if(id==='sham'){ // 버섯 달린 막대 -> 새 해골 지팡이 -> 불이 깃든 해골 지팡이
    part(cap(...A(-13),...A(17),1.5,1.7),WOOD);const[tx,ty]=A(20),gl=/^a|spit|attack/.test(m);
    if(!lv){part(ell(tx,ty,5,3.4),MOLD);part(ell(tx-1,ty-1,2,1.2),BONE,{flat:1});part(ell(...A(12,2.4),2.4,1.8),MOLD)}
    else{part(ell(tx,ty,4.6,4.2),BONE,{b:.12});part(cap(tx+2,ty+1,tx+7,ty+2.4,2,1),BONE);px(tx+1,ty-.5,LINE);px(tx+2.6,ty-.5,lv>1||gl?WISP[3]:LINE);part(cap(...A(13,-3.4),...A(13,3.4),1.2,1.2),lv>1?WINE:FUR)}
    if(lv>1||gl){const f=Math.sin(i/(m==='idle'?40:24)*TAU*4)*1.6;part(poly([[tx-4,ty-3],[tx-3-f,ty-9],[tx-.5,ty-6.5],[tx+1+f,ty-13],[tx+3,ty-7],[tx+5-f*.5,ty-8.5],[tx+4,ty-2.5]],[-.2,.1]),WISP,{flat:1,b:.2})}}
  else if(id==='club'){const R=lv>1?IRON:WOOD;part(cap(...A(-4),...A(11),1.7,2.2),WOOD);part(cap(...A(10),...A(21*z),2.8,5*z),R);if(lv)for(const[l,s]of[[13,-6],[20,-8.5],[16,7],[23,7.5]].slice(0,lv>1?4:3))part(cap(...A(l,s*.5),...A(l+1,s*1.1),1.7,.9),lv>1?GOLD:BONE);else for(const[l,s]of[[15,-5.6],[20,6]])px(...A(l,s),BONE[3])}
  // 1차 형태라서 5성이어도 허접하다: 돌조각 -> 부러진 뼈 -> 이 빠진 녹슨 칼
  if(id==='pup'){
    if(lv===0)part(poly([A(1,-2.4),A(6,-3.6),A(11,-.6),A(8,2.8),A(2,2.4)],[-.1,-.4]),STONE,{b:.05});
    if(lv===1){part(cap(...A(-3),...A(12),1.8,1.5),BONE);part(ell(...A(-3.5,1.4),2,2),BONE);px(...A(14,-1.5),BONE[3]);px(...A(2,0),RAG[1])}
    if(lv===2){part(cap(...A(-3),...A(4),1.7,1.7),RAG);part(poly([A(4,-2.6),A(9,-3),A(10,-1),A(12,-3.2),A(17,-3),A(14.5,2.4),A(4,2.4)],[-.15,-.45]),RUST,{b:.12})}}
  if(kind==='scout'){ // 갈아 만든 뼈칼 -> 짧은 쇠칼 -> 휜 쇠칼
    part(cap(...A(-4),...A(3),1.6,1.6),LEATH);if(lv)part(cap(...A(3,-3),...A(3,3),1.1,1.1),lv>1?IRON:BONE);
    part(poly(lv>1?[A(4,-2),A(10,-2.8),A(17,-4.6),A(23,-9),A(18.5,1),A(10,2.6),A(4,2)]:lv?[A(4,-2.2),A(14,-2.4),A(19,.4),A(14,2.4),A(4,2.2)]:[A(3,-2),A(8,-3),A(15,-1.4),A(9,2.4),A(3,2)],[-.15,-.5]),lv?IRON:BONE,{b:.12})}
  else if(id==='hood'){const R=[IRON,IRON,GOLD][lv];part(cap(...A(-4),...A(3),1.6,1.6),LEATH);part(cap(...A(3,-3.4),...A(3,3.4),1.2,1.2),GOLD);part(poly([A(4,-2),A(10,-2.8),A(16*z,-5),A(21*z,-10*z),A(17*z,1),A(10,2.6),A(4,2)],[-.15,-.5]),R,{b:.1})}
  if(id==='skull'){part(cap(...A(-5),...A(19),1.7,1.9),WOOD);part(poly([A(9,-2),A(8,-9*z),A(14,-12*z),A(21*z,-10*z),A(20,-2)],[-.2,-.4]),[STONE,BONE,GOLD][lv],{b:.1});if(lv)part(poly([A(10,2),A(12,8*z),A(18,7*z),A(18,2)],[.2,.1]),[STONE,BONE,GOLD][lv])}
  arm(cx-6*q,sy,p.hand,.04,-1);
  if(kind==='hob'){part(ell(cx-7.5,cy-6,6.4,4.8),lv>1?IRON:FUR,{b:.05});if(lv)for(const o of[-3,1])part(cap(cx-8+o,cy-9,cx-9.5+o,cy-14,1.8,.8),BONE)}
  else if(id==='club')part(ell(cx-6.2,cy-4.4,4.4+lv*.5,3.6+lv*.4),lv>1?IRON:LEATH);
  if(id==='skull'){part(ell(cx-6.5,cy-4.6,5.4,4.2),CL,{b:.1});if(lv)part(cap(cx-7,cy-8,cx-10,cy-13,1.8,.8),BONE)}
  if(id==='hood')part(ell(cx-5.6,cy-3.6,4.6,4),CL,{b:.06});
  // 별 2와 4: 무기와 옷은 그대로 두고 몸에 작은 표시가 하나씩 는다 (3과 5는 무기와 옷이 바뀐다)
  if(star>=2){const e0=joint(cx-6*q,sy,p.hand[0],p.hand[1],8.6*Math.max(.75,q),-1),W2=lerp(e0[0],p.hand[0],.45),V2=lerp(e0[1],p.hand[1],.45),w=D.arm;
   if(kind==='hob')part(cap(W2-3,V2-1.4,W2+3,V2+1.4,2.2,2.2),LEATH,{b:.15});else if(kind==='sham'){part(cap(W2-1.6,V2-1,W2+1.6,V2+1,1.8,1.8),BONE)}else part(cap(W2-1.6*w,V2-1,W2+1.6*w,V2+1,1.9,1.9),kind==='scout'?WINE:['#5a4c44','#8d8379','#cfc4a6','#efe8cb','#fffbe6'],{b:.1})}
  if(star>=4&&m!=='roll'){const N=(a,b,c)=>r(g.gx(cx+a),g.gy(cy+b),c);
   if(id==='pup'){N(-1,-3,BONE[4]);N(3,-2,BONE[3]);N(6,-3,BONE[4]);r(g.gx(kx-15*E),g.gy(ky-6*E-e*.6),'#ffd84a');r(g.gx(kx-15*E),g.gy(ky-6*E-e*.6)+1,'#e0a22a')}
   if(kind==='hob'){for(const a of[-2,2,6]){N(a,-7,BONE[4]);N(a,-5,BONE[2])}r(X-1,Y-3,'#cc4c49');r(X-1,Y-2,'#cc4c49');r(X-1,Y,'#972b3c')}
   if(kind==='scout'){r(g.gx(kx-14*E),g.gy(ky-6*E-e*.6),'#ffd84a');r(g.gx(kx-14*E),g.gy(ky-6*E-e*.6)+1,'#ffd84a');N(-1,-6,'#dd8a62');N(1,-4,'#dd8a62');N(3,-2,'#dd8a62')}
   if(kind==='sham'){r(X+1,Y+2,WISP[2]);r(X+2,Y+2,WISP[3]);r(X,Y-3,WISP[3]);for(const a of[-3,1,5])N(a,-1,WISP[3])}}
  if(p.mt>0){const M=window.__mt?.(m.slice(4))||['#5a1019','#a8283b','#d8606b','#f4dcd1'],C=[M[0],...M],z=p.mt,[a,b]=[p.fh[0]+1,p.fh[1]-3.5];part(ell(a,b,5.6*z,5*z,.3),C,{b:.1});part(cap(a-1,b-1,a+1.5,b-2*z,1.6*z,1.2*z),[M[2],M[2],M[3],M[3],M[3]],{flat:1,b:.2});part(ell(p.fh[0]+1.5,p.fh[1]+1.5,3,2.2),Q,{b:.1})}
  const out=g.outline();
  // 5성 기운: 윤곽 둘레에서 피어오르는 도트
  if(star>=5&&id!=='pup'&&!t2){const w=g.w,f=i/FR[m].n*TAU,rim=parseInt(D.aura.slice(1),16),dk='#'+[16,8,0].map(k=>Math.round((rim>>k&255)*.62).toString(16).padStart(2,'0')).join('');
    for(let q=0;q<out.length;q++)if(out[q]===LINE&&!g.c[q])out[q]=dk;
    for(let x=0;x<w;x++){let y=0;while(y<g.h&&!out[y*w+x])y++;if(y>=g.h)continue;const n=Math.round(1.6*Math.sin(x*1.9-f*2)+1.1*Math.sin(x*.8+f*3));for(let k=1;k<=n&&y-k>=0;k++)out[(y-k)*w+x]=k===n&&n>1?'#fff3b8':D.aura}}
  return{w:g.w,h:g.h,ox:OX*S,oy:OY*S,c:out}
}

// 늑대: 옆모습, 오른쪽을 봄
const WB=['#10121f','#262941','#434866','#6d7699','#c3cce6'],GR=['#241a2c','#45304a','#6d4a62','#9c7078','#dcb49a'],BD=['#101a2c','#21324c','#3c5570','#6a8a9c','#b4d0cc'],WG=['#0e1c20','#1d3a38','#33604f','#5f9270','#b4d89a'],BG3=['#121c24','#24414a','#3c6e6a','#6cab90','#c8ecb0'],BG4=['#141d1a','#2b3a30','#4a5a44','#7a8660','#b8c08a'],BW=['#1e1c26','#3e3a48','#625c6a','#8c8590','#cac2c0'];
const WF=['#1e1a2a','#443c4c','#746878','#a4979c','#e2d6c8'],WE=['#2a0f1c','#5e2030','#96393a','#c8694c','#f2bc84'];
const TOOTH=['#6a5a50','#b8a684','#e6d9b4','#fbf5e0','#ffffff'],GUM=['#3a1020','#6a1c30','#a03448','#c85a60','#e88a80'],HOOF=['#120e14','#241c22','#3c3034','#5c4c4a','#8a7468'];
const INR='#b87a72',INK='#7c4850';
// 겹쳐 찍는 세부: 몸 좌표에 점, 선, 털끝을 z 배율에 맞춰 찍는다. on 은 이미 칠해진 곳에만
function detail(g,z){const Z=Math.max(1,Math.round(z)),S2=2;
  const dot=(x,y,c,only)=>{const X=g.gx(x),Y=g.gy(y);if(only&&!(X>=0&&Y>=0&&X<g.w&&Y<g.h&&g.c[Y*g.w+X]))return;for(let q=0;q<Z*Z;q++){const a=X+q%Z,b=Y+(q/Z|0);if(!only||(a<g.w&&b<g.h&&g.c[b*g.w+a]))g.raw(a,b,c)}};
  const on=(x,y,c)=>dot(x,y,c,true),ln=(x0,y0,x1,y1,c,only)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))/S2*2)||1;for(let k=0;k<=n;k++)dot(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,c,only)};
  // 눈처럼 칸이 딱 맞아야 하는 부분: 기준점에서 칸 단위로
  const at=(x,y)=>{const X=g.gx(x),Y=g.gy(y);return(a,b,c)=>{for(let q=0;q<Z*Z;q++)g.raw(X+a*Z+q%Z,Y+b*Z+(q/Z|0),c)}};
  return{dot,on,ln,at}}
function wolf(m,i,elite,z=1){
  const R=elite===3?WG:elite===2?WB:elite?WE:WF,g=sheet(48*z|0,36*z|0,23*z|0,32*z|0,S*z),{part,ell,cap,poly}=g,{on,ln,at}=detail(g,z),T=TAU;
  let by=-19,hx=17,hy=-27,jaw=0,tail=0,legs,sh=0,ear=0;
  const run=(p,s,l)=>[Math.cos(p*T+s)*l,Math.min(0,Math.sin(p*T+s)*5)];
  if(m==='run'){const p=i/8;by+=Math.sin(p*T*2)*1.2;hy+=Math.sin(p*T*2-.6)*1.4;tail=Math.sin(p*T)*3;ear=2;legs=[run(p,0,8),run(p,.7,8),run(p,Math.PI,8),run(p,Math.PI+.7,8)]}
  else if(m==='tell'){by=-14;hx=18;hy=-16+(i%2);jaw=1;tail=-5;sh=-2;ear=4;legs=[[6,0],[3,0],[-6,0],[-3,0]]}
  else if(m==='dash'){by=-20;hx=22;hy=-23;jaw=2.4;tail=2;ear=5;legs=[[12,-7],[9,-9],[-13,-6],[-10,-9]]}
  else if(m==='down'){by=-7;hx=18;hy=-7;tail=-3;ear=3;legs=[[7,-1],[4,0],[-9,-1],[-6,0]]}
  else if(m==='hurt'){by=-19;hx=12;hy=-32;jaw=2.4;tail=5;ear=5;legs=[[5,-3],[2,0],[-3,0],[-6,0]]}
  else{const b=Math.sin(i/8*T);by+=b*.6;hy+=b;tail=b*2;legs=[[1,0],[-2,0],[1,0],[-2,0]]}
  const leg=(x,f,b,far)=>{const a=[x,by+3],e=[x+f[0],f[1]-2],k=m==='down'?[(a[0]+e[0])/2,-3]:joint(...a,...e,Math.max(4,Math.hypot(e[0]-a[0],e[1]-a[1])/2+.8),x>0?1:-1);
    part(cap(...a,...k,4,2.6),R,{b});part(cap(...k,...e,2.4,1.8),R,{b});part(cap(e[0]-.5,e[1]+.4,e[0]+4,e[1]+.6,2,1.7),R,{b:far?b:b+.2});if(!far){on(e[0]+5,e[1]+1,LINE);on(e[0]+1,e[1]-3,R[4])}};
  leg(10,legs[1],-.4,1);leg(-11,legs[3],-.4,1);
  // 꼬리: 세 뭉치, 끝은 밝다
  const ty=by-3-tail;part(cap(-13,by-1,-20,ty+1,3,4.4),R);part(cap(-20,ty+1,-28,by+3-tail*1.6,5,3.4),R,{flat:1});part(cap(-27,by+3-tail*1.6,-34,by+7-tail*1.8,3.4,.8),R,{b:.5,flat:1});
  part(cap(-11,by,2,by+.5,7,6),R);part(ell(7,by-1+sh*.3,10.5,9.6),R,{flat:1});
  // 등 갈기: 뒤로 누운 큰 털뭉치. 붉은 늑대는 불꽃처럼 솟는다
  const M=elite===1?[[-12,6,5],[-4,9,8],[4,13,9],[11,15,7]]:elite>=2?[[-9,5,6],[1,8,8],[10,11,8]]:[[0,5,6],[9,9,8]];for(const[u,l,w]of M)part(poly([[u-w,by-2],[u-w-l*.7,by-6-l*(elite?.9:.55)],[u-1,by-7],[u+w*.7,by-1]],[-.1,-.2]),R,{b:elite===2?-.35:-.12});
  leg(8,legs[0],.02);leg(-10,legs[2],.02);
  // 배와 가슴 털
  for(const[a,b]of[[-12,5],[-8,6],[-4,6],[0,6]])on(a,by+b,R[3]);
  part(cap(8,by-4,hx-2,hy+2,8.4,7),R,{flat:1});part(poly([[7,by-2],[10,by+10],[13,by+5],[16,by+9],[18,by-3]],[.1,.1]),R,{b:.32,flat:1});on(12,by+3,R[4]);on(15,by+3,R[4]);on(13,by+7,R[4]);
  // 털결
  for(const[a,b]of elite?[]:[[-3,-1]])ln(a,by+b,a-3,by+b+2,R[1],1);
  // 머리
  part(poly([[hx-8,hy-2],[hx-10-ear*.8,hy-13+ear*.8],[hx-2,hy-5]],[.2,.1]),R,{b:-.3});
  part(ell(hx,hy,8.8,7.8),R);part(poly([[hx-6,hy+1],[hx-8,hy+8],[hx-3,hy+6],[hx-1,hy+9],[hx+4,hy+4]],[0,.1]),R,{b:.3,flat:1});
  if(jaw)part(cap(hx+3,hy+5+jaw,hx+10,hy+6+jaw*1.7,2.2,1.5),R,{b:-.1});
  part(cap(hx+4,hy+1,hx+12.5,hy+2,4.6,3.2),R,{b:.18,flat:1});
  part(poly([[hx-5,hy-3],[hx-5-ear,hy-15+ear*.8],[hx+4,hy-4]],[-.2,-.2]),R,{b:.15});ln(hx-3.5-ear*.7,hy-10+ear*.6,hx-1,hy-6,INR,1);
  const f=at(hx,hy),hot=m==='tell'||m==='dash',X=[6,0];
  f(6,0,LINE);f(7,0,LINE);f(6,-1,R[4]);f(3,0,R[4]);f(4,0,R[4]);
  if(jaw){for(let k=3;k<7;k++)f(k,3,GUM[1]);f(3,2,TOOTH[3]);f(6,2,TOOTH[3]);f(6,3,TOOTH[3]);f(4,4,TOOTH[2]);f(5,2,TOOTH[1])}else{for(let k=3;k<7;k++)f(k,2,LINE);f(5,3,TOOTH[3])}
  if(m==='down'){f(0,-1,LINE);f(1,0,LINE);f(2,-1,LINE)}
  else{f(0,-2,LINE);f(1,-2,LINE);f(2,-1,LINE);const E=elite===2?['#7af0ff','#e8ffff']:elite?['#ffd23c','#fff6b0']:hot?['#ffd23c','#fff6b0']:['#ff9a3c','#ffe08a'];f(0,-1,E[0]);f(1,-1,E[1]);f(0,0,R[1])}
  // 붉은 늑대는 흉터, 검은 늑대는 뼈 목걸이
  if(elite===1){f(-1,-2,R[4]);f(-1,-1,R[4]);f(-2,0,R[4]);ln(-8,by-3,-4,by+3,R[4],1)}
  if(elite===2){for(const[a,b]of[[6,-7],[9,-3],[13,0],[17,1]]){on(a,by+b,TOOTH[3]);on(a+1,by+b+2,TOOTH[2])}ln(-13,by-3,-5,by-1,'#5a9ac8',1)}
  return{w:g.w,h:g.h,ox:23*z|0,oy:32*z|0,c:g.outline()}
}
// 슬라임: 세로 비율 sq, 상태별 얼굴. 속이 비쳐 삼킨 것이 보인다
const GM=['#1f3313','#3d5c1f','#6b8f2e','#a0bf4a','#dcea9a'];
const GE=['#2c1240','#5a2468','#93408c','#c86fa8','#f2b3cc'];
function slimeS(sq,mood,elite,size=1){
  const R=elite==='rot'?GR:elite==='moss'?GM:elite?GE:GEL,z=Math.max(1,size),g=sheet(44*z|0,40*z|0,22*z|0,36*z|0,S),{part,ell,cap,poly}=g,s=size,{on,dot,ln}=detail(g,1),Z=Math.max(1,Math.round(size)),W=16/Math.sqrt(sq)*size,H=12.6*sq*size,cy=-H*.88,top=cy-H;
  // 머리 위의 것들 (몸 뒤쪽)
  if(elite===1||elite===true)for(const[a,b]of[[-.62,.5],[0,.9],[.62,.5]])part(poly([[W*a-3*s,cy-H*b],[W*a*1.35,cy-H*b-8*s],[W*a+3*s,cy-H*b]],[0,-.2]),R,{b:.2});
  part(ell(0,cy,W,H),R,{b:-.05});
  part(ell(W*.12,cy+H*.18,W*.74,H*.66),R,{flat:1,b:-.42});part(ell(W*.02,cy+H*.02,W*.62,H*.56),R,{flat:1,b:-.12});
  // 밑단과 흘러내린 방울
  part(ell(0,-3*s,W*1.1,3.6*s),R,{flat:1,b:-.1});for(const[a,r]of[[-.95,3],[-.45,2.4],[.3,2.6],[.98,2.8]])part(ell(W*a,-1.8*s,r*s,2*s),R,{flat:1,b:.05});
  for(let a=-.85;a<.9;a+=.24)on(W*a,-4.6*s,R[3]);
  // 속에 떠 있는 것
  if(sq>.75){const u=-W*.6,v=cy+H*.42;
   if(elite==='moss'){part(poly([[u-3*s,v+2*s],[u,v-4*s],[u+4*s,v]],[0,0]),['#16240e','#2c4a18','#4a7424','#7aa834','#bcd860'],{flat:1,b:-.2});on(u,v,'#dcea9a')}
   else if(elite==='rot'){for(let k=0;k<3;k++)ln(u-1*s+k*3.4*s,v-3*s,u+k*3.4*s,v+3*s,TOOTH[k?2:1],1)}
   else if(elite){part(ell(u+1*s,v-1*s,4*s,4*s),['#c8602c','#e8883a','#ffc85a','#fff2b0'],{flat:1,b:.1})}
   else{ln(u-1*s,v+3*s,u+5*s,v-3*s,TOOTH[2],1);on(u-3*s,v+2*s,TOOTH[3]);on(u,v+5*s,TOOTH[3]);on(u+4*s,v-5*s,TOOTH[3]);on(u+7*s,v-3*s,TOOTH[3])}
   on(W*.72,cy+H*.38,R[4]);on(W*.55,cy+H*.6,R[3])}
  // 빛: 왼쪽 위 초승달과 오른쪽 아래 되비침
  for(let k=0;k<9;k++){const a=3.5+k*.13;for(let q=0;q<Z;q++)on(Math.cos(a)*(W*.8-q*2),cy+Math.sin(a)*(H*.8-q*2),k>1&&k<6?'#ffffff':R[4])}on(-W*.38,cy-H*.42,R[4]);
  for(let k=0;k<5;k++){const a=.25+k*.16;on(Math.cos(a)*W*.86,cy+Math.sin(a)*H*.8,R[3])}
  // 눈코입은 없다. 대신 속에 뜬 모난 핵이 상태를 알린다: 평소엔 흐리고, 덤비기 직전엔 붉게 달아오른다
  {const mad=mood==='mad',dn=mood==='down',C=dn?[R[0],R[1],R[1],R[2],R[2]]:mad?['#7a1424','#d8301c','#ff7a2e','#ffd84a','#fffbe0']:[R[1],R[3],R[4],'#ffffff','#ffffff'],a=W*.2,b=cy+H*.12,r=(mad?6:4.4)*s;
   part(poly([[a-r*.5,b-r],[a+r*.9,b-r*.8],[a+r*1.2,b+r*.4],[a-r*.1,b+r*1.1],[a-r*1.2,b+r*.3]],[0,0]),C,{flat:1,b:-.1});part(poly([[a-r*.5,b-r],[a+r*.9,b-r*.8],[a,b]],[-.3,-.5]),C,{flat:1,b:.3});part(poly([[a+r*1.2,b+r*.4],[a-r*.1,b+r*1.1],[a,b]],[.4,.4]),C,{flat:1,b:-.2});
   if(mad)for(const[u,v]of[[-10,-2],[9,-5],[0,-9],[-5,7],[8,6]])on(a+u*s,b+v*s,'#ff9a4a');if(dn){ln(a-r,b-r,a+r,b+r,LINE,1);ln(a+r,b-r*.6,a-r*.4,b+r*.4,LINE,1)}}
  // 앞쪽에 얹힌 것: 이끼와 버섯, 삼키다 만 해골
  if(elite==='moss'){for(const a of[-.55,-.28,.02,.52]){const b=cy-H*Math.sqrt(1-a*a);part(poly([[W*a-3*s,b+3*s],[W*a-1*s,b-(a===.02?3:5)*s],[W*a+3*s,b+3*s]],[0,-.2]),['#16240e','#2c4a18','#4a7424','#7aa834','#bcd860'],{b:.1})}
    part(cap(W*.2,top+4*s,W*.26,top-5*s,1.9*s,1.6*s),TOOTH,{});part(ell(W*.27,top-7*s,6*s,3.8*s),['#3a1018','#7a2024','#b8402c','#e0703c','#ffc080'],{});dot(W*.27-3*s,top-8*s,'#fff4d8');dot(W*.27+2*s,top-9*s,'#fff4d8');dot(W*.27+4*s,top-6*s,'#fff4d8')}
  if(elite==='rot'){part(ell(-W*.3,top+0*s,7*s,6*s),TOOTH,{b:-.05});part(cap(-W*.3+1*s,top+5*s,-W*.3+4.5*s,top+5*s,2.6*s,2.2*s),TOOTH,{b:-.2});for(const a of[-.6,3.6])for(const b of[-1,1])dot(-W*.3+a*s,top+b*s,LINE);dot(-W*.3+1.6*s,top+3*s,INK);dot(-W*.3-4*s,top-3*s,TOOTH[1]);on(W*.6,cy-H*.45,'#a8c04a');on(W*.45,cy-H*.6,'#d0e07a')}
  return{w:g.w,h:g.h,ox:22*z|0,oy:36*z|0,c:g.outline()}
}
// 박쥐: 날갯짓 4단계. 발밑 그림자에서 떠 있는 모습은 화면 쪽에서 처리
const BT=['#1c1428','#40294f','#6a4a7a','#9a72a0','#d8b2c8'],BV=['#2a0c18','#641c34','#9c3448','#cc645c','#f6bc94'];
function bat(m,i,elite){
  const R=elite===3?BG3:elite===2?BD:elite?BV:BT,g=sheet(48,38,24,28,S),{part,ell,cap,poly}=g,{on,dot,ln,at}=detail(g,1),f=[-13,-5,5,-3][i%4];
  // 날개막: 손가락뼈 셋과 찢어진 끝
  const wing=(s,b)=>{const y=m==='down'?3:m==='dash'?-8:f,x=m==='dash'?15:23,P=[[4,-14],[x*.5,-19+y*.8],[x,-15+y],[x*.98,-6+y*.7],[x*.78,-9+y*.5],[x*.64,-2+y*.4],[x*.48,-6+y*.3],[x*.32,-1+y*.15],[2,-7]].map(q=>[q[0]*s,q[1]]);
    part(poly(P,[s*.1,.1]),R,{b});for(const k of[3,5,7])ln(P[1][0],P[1][1]+1,P[k][0]*.96,P[k][1]-2,R[1],1);ln(P[0][0],P[0][1],P[1][0],P[1][1]+1,R[3],1);ln(P[1][0],P[1][1]+1,P[2][0],P[2][1]+1,R[3],1);dot(P[1][0],P[1][1]-1,TOOTH[3]);
    if(elite===1)on(s*x*.7,-10+y*.6,LINE);if(elite===2){on(s*x*.62,-11+y*.7,'#8af0ff');on(s*x*.42,-9+y*.5,'#8af0ff')}};
  wing(-1,-.12);wing(1,-.34);
  // 발과 몸통, 가슴 털
  for(const a of[-2,3]){dot(a,-4,R[1]);dot(a,-2,TOOTH[2])}
  part(ell(0,-10,6,6.6),R);part(poly([[-4,-12],[-3,-5],[0,-8],[2,-3],[4,-8],[6,-6],[6,-13]],[0,0]),R,{b:.3});on(1,-8,R[4]);on(4,-9,R[4]);
  // 큰 귀
  part(poly([[-5,-18],[-9,-30],[0,-22]],[-.1,-.2]),R);part(poly([[4,-22],[11,-31],[9,-17]],[.1,-.1]),R);ln(-6,-26,-4,-21,INR,1);ln(9,-27,7,-21,INR,1);
  part(ell(1.6,-17,7,6),R,{b:.12});for(const[a,b]of[[-4,-20],[-2,-22],[4,-22]])on(a,b,R[4]);
  const q=at(2,-17),dn=m==='down',E=elite===2?['#7af0ff','#e8ffff']:elite?['#ffe04a','#fffbd0']:['#ffb83c','#fff0a0'];
  if(dn){q(-2,-1,LINE);q(-1,0,LINE);q(2,-1,LINE);q(1,0,LINE)}else{for(const a of[-2,1]){q(a,-1,E[0]);q(a+1,-1,E[1]);q(a,0,E[0]);q(a+1,0,LINE)}q(-3,-2,LINE);q(-2,-2,LINE);q(2,-2,LINE);q(3,-2,LINE)}
  q(0,0,GUM[3]);q(0,1,GUM[1]);for(let a=-1;a<3;a++)q(a,2,m==='dash'?GUM[1]:LINE);q(-1,2,TOOTH[3]);q(2,2,TOOTH[3]);if(elite===1||m==='dash'){q(-1,3,TOOTH[3]);q(2,3,TOOTH[3])}if(elite===1){q(2,4,'#d8283c')}
  return{w:g.w,h:g.h,ox:24,oy:28,c:g.outline()}
}
// 멧돼지: 옆모습. z 로 우두머리 크기를 만든다
const BO=['#21151a','#4c2c2a','#7a4e38','#aa764e','#e0b688'];
function boar(m,i,elite,z=1){
  const R=elite===3?BG4:elite>=2?BW:BO,B=elite===3?['#16201c','#29352c','#46543e','#6a7852','#a2ac74']:elite>=2?['#15131b','#2a2632','#443e4c','#5e5664','#8c8590']:['#1a1016','#33201f','#523126','#744834','#a87a50'],g=sheet(54*z|0,38*z|0,26*z|0,34*z|0,S*z),{part,ell,cap,poly}=g,{on,dot,ln,at}=detail(g,z);let y=-17,hx=16,hy=-16,jaw=0,legs=[[2,0],[-1,0],[2,0],[-1,0]];
  if(m==='run'||m==='dash'){const p=i/6*TAU,l=m==='dash'?9:5;y+=Math.sin(p*2)*1.2;hy+=Math.sin(p*2-.6);legs=[0,.8,Math.PI,Math.PI+.8].map(s=>[Math.cos(p+s)*l,Math.min(0,Math.sin(p+s)*4)]);if(m==='dash'){hx=20;hy=-13;jaw=1}}
  else if(m==='tell'){hx=16;hy=-12;y=-16;jaw=1;legs=[[i%2?5:0,i%2?-2:0],[-1,0],[2,0],[-1,0]]}
  else if(m==='down'){y=-9;hx=17;hy=-8;legs=[[7,-1],[3,0],[-6,-1],[-3,0]]}
  else if(m==='hurt'){hx=13;hy=-22;jaw=1}
  else{const b=Math.sin(i/8*TAU);y+=b*.5;hy+=b*.9}
  const leg=(x,f,b,far)=>{const e=[x+f[0],f[1]-3];part(cap(x,y+4,(x+e[0])/2,(y+4+e[1])/2,4.6,3),R,{b});part(cap((x+e[0])/2,(y+4+e[1])/2,e[0],e[1],2.8,2.2),R,{b});part(cap(e[0]-.4,e[1]+1.4,e[0]+2.4,e[1]+1.6,2.2,2),HOOF,{b:far?-.2:.1});if(!far)on(e[0]-1,e[1]-1,R[3])};
  leg(10,legs[1],-.4,1);leg(-11,legs[3],-.4,1);
  // 말린 꼬리
  ln(-18,y-2,-22,y-4,R[2]);ln(-22,y-4,-24,y-1,R[2]);dot(-24,y+1,R[3]);dot(-23,y+2,B[1]);
  part(ell(-6,y,14,9.8),R);part(ell(7,y-2.5,11.5,10.8),R);
  // 배에 묻은 진흙과 옆구리 털결
  for(const[a,b]of[[-14,6],[-11,8],[-7,8],[-3,8],[1,7]])on(a,y+b,B[2]);for(const[a,b]of[[-12,-1],[-4,1]])ln(a,y+b,a-3,y+b+3,R[1],1);
  leg(8,legs[0],0);leg(-10,legs[2],0);
  // 등줄기 갈기: 뒤로 누운 뻣뻣한 털
  for(let k=0;k<8;k++){const u=-14+k*4,v=y-8-(k>3?3.2:k*.5);part(poly([[u-1,v+4],[u-5,v-4-(k%2)*2.5-(k>3?2:0)],[u+4,v+3]],[-.1,-.1]),B,{b:k%2?.2:-.1})}
  if(elite===3){for(const[a,r]of[[-11,3.4],[-5,4.6],[2,4]])part(poly([[a-r,y-4],[a-r*.6,y-7-r],[a+r*.5,y-8-r*1.1],[a+r,y-4]],[-.3,-.35]),STONE,{b:a%2?.05:-.1});for(const a of[-9,-4,3])on(a,y-9,'#7fc060')}if(elite===2){part(ell(-8,y-7,6,2.8,-.05),['#18221a','#30442c','#4f6b38','#7c9648','#b4c86c'],{b:.1});part(cap(-3,y-7,-9,y-18,1.2,1.1),WOOD,{b:.2});dot(-10,y-19,'#e8e0c8');dot(-11,y-17,'#b84d38');dot(-9,y-20,'#b84d38')}
  // 머리
  part(poly([[hx-7,hy-3],[hx-10,hy-13],[hx-1,hy-6]],[.1,-.1]),R,{b:-.35});
  part(ell(hx-1,hy,9,8),R);part(poly([[hx-7,hy+1],[hx-8,hy+9],[hx-3,hy+7],[hx,hy+10],[hx+4,hy+5]],[0,.1]),R,{b:.22});
  if(jaw)part(cap(hx+3,hy+6.5,hx+10,hy+7.5,2.2,1.8),GUM,{b:-.1});
  part(cap(hx+4,hy+1.5,hx+12,hy+2.5,5,4),R,{b:.18});ln(hx+5,hy-2,hx+6,hy+1,R[1],1);
  part(ell(hx+14.5,hy+2.6,2.4,4),['#4a1c24','#8a4444','#c07868','#e0a088','#f4c8a8'],{b:.1});dot(hx+14,hy+1.4,LINE);dot(hx+14,hy+4,LINE);
  part(poly([[hx-5,hy-4],[hx-5,hy-15],[hx+2,hy-6]],[0,-.2]),R,{b:.12});ln(hx-4,hy-10,hx-2,hy-7,INR,1);
  // 엄니: 정예는 크게 휘어 오른다
  const T=elite===2||z>1.3?1:0;part(cap(hx+6,hy+6,hx+10,hy+6.5,1.8+T*.5,1.7+T*.5),TOOTH,{b:.1});part(cap(hx+10,hy+6.5,hx+12+T,hy-1-T*4,1.7+T*.4,.8),TOOTH,{b:.25});
  const f=at(hx+1,hy-2);
  if(m==='down'){f(0,-1,LINE);f(1,0,LINE);f(2,-1,LINE)}else{const hot=m==='tell'||m==='dash';f(-1,-2,LINE);f(0,-2,LINE);f(1,-1,LINE);f(2,-1,LINE);f(0,-1,hot?'#ff5a3c':'#ffc83a');f(0,0,hot?'#ffd36a':'#fff0a0');f(1,0,LINE)}
  // 묵은 흉터
  if(z>1.3||elite===2){ln(3,y-7,7,y-2,R[4],1);f(-3,1,R[4]);f(-3,2,R[4])}
  return{w:g.w,h:g.h,ox:26*z|0,oy:34*z|0,c:g.outline()}
}
// 큰 어금니: 썩은이빨 숲의 터줏대감. 64칸급. 이끼 낀 등, 부러진 창, 아래턱에서 휘어 오른 두 어금니
const LD=['#17131c','#33293a','#54424c','#7b6260','#a98f7e'],LM=['#18221a','#30442c','#4f6b38','#7c9648','#b4c86c'],LT=['#4a3c3c','#8c7452','#c8ac74','#eedcae','#fffbe6'],LR=['#2a1418','#5a2a2c','#8a4038','#b4604a','#dc9068'];
function lord(m,i,rage){
  const g=sheet(102,66,43,60,.62),{part,ell,cap,poly}=g,T=TAU,raw=(a,b,c)=>g.raw(X+a,Y+b,c);let y=-42,hx=34,hy=-36,jaw=0,tail=0,legs=[[4,0],[-3,0],[4,0],[-3,0]],sq=0;
  if(m==='run'||m==='dash'){const p=i/8*T,l=m==='dash'?20:9;y+=Math.sin(p*2)*2.6;hy+=Math.sin(p*2-.7)*2;legs=[0,.7,Math.PI,Math.PI+.7].map(s=>[Math.cos(p+s)*l,Math.min(0,Math.sin(p+s)*9)]);if(m==='dash'){hx=44;hy=-29;tail=7}}
  else if(m==='tell'){hx=36;hy=-25;y=-39;tail=-4;legs=[[i%2?13:0,i%2?-5:0],[-3,0],[4,0],[-3,0]]}
  else if(m==='up'){hx=40;hy=[-22,-30,-56,-50][i%4];y=-43;jaw=i>1?4:1;legs=[[8,i>1?-4:0],[2,0],[-4,0],[-9,0]]}
  else if(m==='rear'){hx=22;hy=-62;y=-50;jaw=5;sq=-13;legs=[[14,-24],[8,-20],[-4,0],[-10,0]]}
  else if(m==='roar'){hx=36;hy=-44+(i%2);jaw=8;tail=5}
  else if(m==='down'){y=-22;hx=40;hy=-15;legs=[[16,-1],[9,0],[-15,-1],[-7,0]];tail=-5}
  else{const b=Math.sin(i/12*T);y+=b*1.1;hy+=b*1.8;tail=b*3}
  const leg=(x,f,b)=>{const a=[x,y+(x>0?8+sq*.4:10)],e=[x+f[0],f[1]-4],k=joint(...a,...e,Math.max(12,Math.hypot(e[0]-a[0],e[1]-a[1])/2+1.5),x>0?1:-1);part(cap(...a,...k,9,6.4),LD,{b});part(cap(...k,...e,6,4.4),LD,{b});part(cap(e[0]-1,e[1]+1.6,e[0]+5,e[1]+2,3.8,3),LT,{b:b-.35})};
  leg(18,legs[1],-.4);leg(-25,legs[3],-.4);
  part(cap(-40,y-4,-50,y+3-tail,2.6,1.4),LD);part(ell(-52,y+5-tail,3.4,4),LR);
  part(ell(-13,y+1-sq*.3,30,19,-.04),LD);part(ell(14,y-5+sq*.5,24,23),LD);
  leg(12,legs[0],.03);leg(-23,legs[2],.03);
  // 이끼와 갈기
  for(let k=0;k<9;k++){const u=k/8,X0=-36+u*62,Y0=y-15-Math.sin(u*2.5+.3)*10+(k>5?sq*.5:0);part(poly([[X0-6,Y0+6],[X0-6-tail*.3,Y0-9-(k%2)*3],[X0+4,Y0+5]],[-.1,-.2]),k%3===1?LM:LD,{b:-.25})}
  part(ell(-9,y-14,17,6.5,-.08),LM);part(ell(-27,y-8,8,5),LM,{b:-.1});part(ell(5,y-22+sq*.4,9,4.5),LM,{b:.1});
  // 옛 사냥꾼들이 꽂고 간 부러진 창
  part(cap(-14,y-14,-25,y-34,1.5,1.4),WOOD,{b:.2});part(cap(2,y-20,1,y-36,1.5,1.3),WOOD,{b:.1});part(ell(-24,y-32,2.6,2),RED);
  // 머리
  part(cap(18,y-5+sq*.4,hx-4,hy,17,14),LD);part(poly([[hx-14,hy-8],[hx-19,hy-25],[hx-4,hy-13]],[.1,-.1]),LD,{b:-.15});
  if(jaw)part(cap(hx+4,hy+9+jaw,hx+17,hy+9+jaw*1.4,5.5,4),LR,{b:-.2});
  part(ell(hx,hy,15,13),LD);part(cap(hx+9,hy+2,hx+25,hy+4,9.5,7.6),LD,{b:.12});part(ell(hx+30,hy+4,4.6,7),LR,{b:.1});
  part(poly([[hx-5,hy-9],[hx-4,hy-25],[hx+5,hy-10]],[0,-.2]),LD,{b:.1});
  // 두 어금니: 앞쪽은 거대하고 끝이 썩어 있다
  part(cap(hx+17,hy+12,hx+28,hy+13,4,3.6),LT,{b:-.25});part(cap(hx+28,hy+13,hx+35,hy+2,3.4,1.6),LT,{b:-.25});
  part(cap(hx+7,hy+12,hx+20,hy+17,5.6,5.4),LT,{b:.1});part(cap(hx+20,hy+17,hx+33,hy+9,5.2,4),LT,{b:.15});part(cap(hx+33,hy+9,hx+37,hy-10,3.9,1.4),LT,{b:.15});
  part(ell(hx+17,hy+17,2.4,1.6),LM,{flat:1});part(ell(hx+36,hy-6,1.8,2.4),['#8c7452','#8c7452','#8c7452','#8c7452'],{flat:1});
  const X=g.gx(hx+4),Y=g.gy(hy-4),D=m==='down';
  if(D){for(const[a,b]of[[0,0],[2,0],[1,1],[0,2],[2,2]])raw(a,b,LINE)}else{const hot=rage||m==='tell'||m==='dash'||m==='roar';for(let q=-1;q<4;q++)raw(q,-1,LINE);raw(0,0,hot?'#ff5a2e':'#e8b43a');raw(1,0,hot?'#ffd36a':'#ffe27a');raw(2,0,hot?'#ff5a2e':'#e8b43a');raw(1,1,hot?'#c8301e':'#a8741e')}
  g.raw(g.gx(hx+31),g.gy(hy+3),LINE);g.raw(g.gx(hx+31),g.gy(hy+6),LINE);
  for(const[a,b]of[[-6,3],[-5,4],[-4,5],[-6,5]])raw(a,b,LR[3]);
  return{w:g.w,h:g.h,ox:43,oy:60,c:g.outline()}
}
if(typeof module!=='undefined')module.exports={design,wolf,slimeS,bat,boar,lord,FR,LINE};
