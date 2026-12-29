// 히드라 목: 머리 그림에 있는 목 단면(등의 짙은 테, 밝은 줄, 초록, 배의 마디)을 그대로 이어 몸통이나 물속까지 한 줄기로 그린다
const NKS='deefffeeeeecvvvvvvmmmmm',NKC={d:[0x08402a,0x062317],e:[0x2e8f66,0x1e7651],f:[0xa0dbbc,0x47af82],c:[0x060301,0x060301],v:[0xf8d172,0xda9139],m:[0xba8142,0x8a5a2c]},NKW=430,NKH=270,NKB=[],NKJ={i:52,c4:54,b1:51,b2:52,c3:53,o1:52,o2:53},NKY=[8,2,10,0,12,4,14,6,11,1,9,3,15,7,13,5].map(v=>v/16);
const nkP=c=>0xff000000|(c&255)<<16|c&0xff00|c>>16&255,NKT=[0,1].map(d=>[...NKS].map(k=>nkP(NKC[k][d])>>>0)),NKL=nkP(0x060301)>>>0,NKM=nkP(0x1e7651)>>>0,NKU=nkP(0x2b0e07)>>>0;
// C: 머리 쪽 끝, T: 나가는 방향, B: 밑동, U: 밑동에서의 방향, o: {f 보는 쪽, wet 물속 밑동, r0,r1 굵기, sp 가시 색 둘, fl 번쩍임, cut 잘린 단면}
function neck(id,C,T,B,U,o){const S=NKB[id]||(NKB[id]=(()=>{const c=document.createElement('canvas');c.width=NKW;c.height=NKH;const g=c.getContext('2d'),im=g.createImageData(NKW,NKH);return{c,g,im,d:new Uint32Array(im.data.buffer)}})()),d=S.d;
 const L0=Math.hypot(B[0]-C[0],B[1]-C[1])||1,k0=o.k0??Math.min(100,16+L0*.78),k1=o.k1??Math.min(84,12+L0*.8),bw=o.bow||0,nx=(B[1]-C[1])/L0*bw,ny=-(B[0]-C[0])/L0*bw,M=Math.max(12,Math.ceil(L0/3)),Q=[];let s=0;
 for(let i=0;i<=M;i++){const t=i/M,a=t*t*(3-2*t),h=t*(1-t)*(1-t)*k0,g=-t*t*(1-t)*k1,z=Math.sin(t*Math.PI)**2,X=C[0]+(B[0]-C[0])*a+T[0]*h+U[0]*g+nx*z,Y=C[1]+(B[1]-C[1])*a+T[1]*h+U[1]*g+ny*z;if(i)s+=Math.hypot(X-Q[i-1][0],Y-Q[i-1][1]);Q.push([X,Y,s])}
 const L=s,E=o.wet?9:0,A=[],n=Math.ceil((L+E+(o.up??4))*2);let j=0;const s0=-(o.up??4);
 // 반 점 간격으로 다시 나눈 중심선: 자리, 등 쪽 방향, 굵기
 for(let i=0;i<=n;i++){const q=s0+i*.5;while(j<M-1&&Q[j+1][2]<q)j++;const a=Q[j],b=Q[j+1],l=b[2]-a[2]||1,k=(q-a[2])/l,p=Q[Math.max(0,j-(k<.5?1:0))],r=Q[Math.min(M,j+(k<.5?1:2))];let tx=r[0]-p[0],ty=r[1]-p[1];if(q<1.5){tx=T[0];ty=T[1]}const m=Math.hypot(tx,ty)||1;tx/=m;ty/=m;
  const e=Math.max(0,q)/Math.max(1,L);A.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,o.f>0?-ty:ty,o.f>0?tx:-tx,(o.r0||11.5)+((o.r1||14)-(o.r0||11.5))*e*e,q])}
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const a of A){x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);y0=Math.min(y0,a[1]);y1=Math.max(y1,a[1])}x0=Math.floor(x0)-26;y0=Math.floor(y0)-26;const w=Math.min(NKW,Math.ceil(x1-x0)+27),h=Math.min(NKH,Math.ceil(y1-y0)+27);for(let y=0;y<h;y++)d.fill(0,y*NKW,y*NKW+w);
 const WY=B[1],WR=(o.r1||14)+2,set=(X,Y,c)=>{const a=X-x0|0,b=Y-y0|0;if(a<1||b<1||a>=w-1||b>=h-1)return;if(o.wet){const v=(X-B[0])/WR;if(Math.abs(v)<1.6&&Y>WY+(Math.abs(v)<1?3.5*Math.sqrt(1-v*v):-1))return}d[b*NKW+a]=c},SP=o.sp.map(c=>nkP(c)>>>0);
 // 등 가시: 머리 그림의 가시와 같은 간격으로 이어진다
 for(let k=o.cut?2:1;k*11<L-(o.wet?2:8);k++){const q0=Math.round((k*11-7.5-s0)*2),q1=Math.round((k*11+.5-s0)*2),z=(8+(k%2))*Math.max(0,Math.min(1,1.5-1.6*(A[Math.min(A.length-1,q1)]?.[3]||0)));if(z<3)continue;for(let i=q0;i<=q1&&i<A.length;i++){if(i<0)continue;const a=A[i],u=(i-q0)/(q1-q0),H=z*(u<.74?Math.pow(u/.74,.8):(1-u)/.26)+1;for(let v=-2;v<H;v+=.5)set(a[0]+a[2]*(a[4]+v),a[1]+a[3]*(a[4]+v),v>H-3.2&&u<.8?SP[0]:SP[1])}}
 let e0=1e9,e1=0,e2=0,e3=0,pv=null;const sec=(x0,y0,nx,ny,r,q)=>{const dk=o.dark??Math.max(0,1-(L-q)/(o.wet?16:26)),I=Math.floor(q);for(let v=-r;v<=r;v+=.5){const X=x0-nx*v,Y=y0-ny*v,ix=Math.min(22,Math.max(0,Math.floor((v/r+1)*11.5)));let c;const ds=dk>0&&NKY[(Math.floor(Y)&3)*4+(Math.floor(X)&3)]<dk?1:0;
   if(ix>11){const u=(ix-12)/10,z=((q-4.5*u)%7+7)%7;c=z<1?NKU:NKT[ds][ix]}else{c=NKT[ds][ix];if(ix>5&&ix<11){const z=((I%7)+7)%7,odd=Math.floor(I/7)&1;if(odd?(z===0&&ix>6&&ix<10||z===6&&(ix===6||ix===10)):(z===3&&ix>7||z===2&&ix===7))c=ds?NKT[1][0]:NKM}}
   if(o.burn&&q<o.burn)c=nkP(q<o.burn*.6||(I&1)?ix>11?0x4a3c3a:0x1c1618:0x30282a)>>>0;set(X,Y,c)}};
 // 꺾이는 곳의 바깥쪽은 마디 사이가 벌어지므로 그 사이를 부채꼴로 촘촘히 채운다
 for(let i=A.length-1;i>=0;i--){const a=A[i],r=a[4],c0=a[0]+a[2]*r,c1=a[1]+a[3]*r,c2=a[0]-a[2]*r,c3=a[1]-a[3]*r,g=Math.max(Math.abs(c0-e0)+Math.abs(c1-e1),Math.abs(c2-e2)+Math.abs(c3-e3));if(i&&g<.3)continue;
  if(pv&&g>.9){const n=Math.min(40,Math.ceil(g/.7));for(let k=1;k<n;k++){const t=k/n,m=(z)=>pv[z]+(a[z]-pv[z])*t,l=Math.hypot(m(2),m(3))||1;sec(m(0),m(1),m(2)/l,m(3)/l,m(4),m(5))}}e0=c0;e1=c1;e2=c2;e3=c3;pv=a;sec(a[0],a[1],a[2],a[3],r,a[5])}
 // 겉선: 물속이나 몸통에 닿는 쪽은 긋지 않는다
 for(let y=1;y<h-1;y++)for(let X=1;X<w-1;X++){const i=y*NKW+X;if(d[i])continue;const t=d[i-1]||d[i+1]||d[i-NKW]||d[i+NKW];if(!t||t===1)continue;if(o.wet&&y+y0>=WY&&Math.abs(X+x0-B[0])<WR+3)continue;if(d[i-1]>1||d[i+1]>1||d[i-NKW]>1||d[i+NKW]>1)d[i]=1}
 for(let y=1;y<h-1;y++)for(let i=y*NKW+1,e=i+w-2;i<e;i++)if(d[i]===1)d[i]=NKL;
 if(o.fl)for(const a of[0])for(let y=1;y<h-1;y++)for(let X=1;X<w-1;X++){const i=y*NKW+X,c=d[i];if(!c)continue;const k=.36*Math.max(0,1-Math.hypot(X+x0-C[0],y+y0-C[1])/70);if(k<=0)continue;const m=(c&255)+(255-(c&255))*k,g=(c>>8&255)+(243-(c>>8&255))*k,b=(c>>16&255)+(214-(c>>16&255))*k;d[i]=(0xff000000|(b|0)<<16|(g|0)<<8|m|0)>>>0}
 S.g.putImageData(S.im,0,0,0,0,w,h);x.drawImage(S.c,0,0,w,h,x0,y0,w,h);
 const P=[],D=[];for(let i=A.length-1-(o.wet?18:0),k=0;i>=8;i-=13,k++){const a=A[i];covR(a[0],a[1]+a[4],a[4]*2,a[4]*2);P.push([a[0],a[1],a[4]]);D.push(Math.atan2(a[3],a[2])/(Math.PI/6))}
 if(o.wet){const R=WR+3,t=G.t*3+id;for(let k=-R;k<=R;k++){const y=WY+3.5*Math.sqrt(Math.max(0,1-(k/R)**2));if(Math.sin(k*.9+t)>-.55)fr(B[0]+k,y,1,1,Math.sin(k*.7-t)>.3?'#e4fff0':'#8fd8c4')}const R2=R+4+Math.sin(t*.7)*1.5;for(let k=-R2;k<=R2;k+=1)if(Math.sin(k*.55-t*.8)>.35)fr(B[0]+k,WY+1+5*Math.sqrt(Math.max(0,1-(k/R2)**2)),1,1,'#5aa898')}
 return[P,D]}
