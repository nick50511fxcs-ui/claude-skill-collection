// 늪의 어미 히드라: 물에 반쯤 잠긴 몸통, 비늘 목(마디를 이어 그린다), 뿔 난 머리, 잘린 그루터기
const HYG=['#062317','#08402a','#1e7651','#2e8f66','#7dcba3'],HYB=['#633a0d','#aa5427','#da9139','#f8d172','#faebaa'],HYH=['#2a2028','#5a4a48','#9a8468','#d8c49a','#fff4d4'],HYR=['#30081c','#510320','#a60749','#ea2577','#ff88a8'];
// 머리: 오른쪽을 본다. m: idle 다문 입, open 벌린 입, spit 볼을 부풀림
function hydHead(m,i=0,k=0){const g=sheet(58,48,24,30,1),{part,ell,cap,poly,raw}=g,D=(x,y,c)=>raw(24+Math.round(x),30+Math.round(y),c),J=m==='open'?6+(i%2):m==='spit'?4:0,C=[HYR,['#101c3a','#24407a','#4a78b8','#86b8e0','#dcf4ff'],['#3a2608','#7a5010','#c08a20','#f0c84a','#fff4a8'],['#200c34','#4a2070','#7c40a8','#b880d8','#f0d0ff']][k%4];
 for(const[a,b,l]of[[-9,-6,15],[-4,-9,13],[-12,0,12]])part(poly([[a+3,b+3],[a-l*.75,b-l*.62-(m==='open'?2:0)],[a+5,b-2]],[-.2,-.25]),HYH,{b:.05});
 for(let q=0;q<4;q++)part(poly([[-14+q*4,-3-q*1.6],[-17+q*4,-11-q*1.5],[-9+q*4,-6-q*1.2]],[-.1,-.2]),C,{b:q%2?-.1:.1});
 part(poly([[-10,3],[4,4+J*.5],[19,5+J],[20,7+J],[6,10+J],[-8,9+J*.4]],[0,.2]),HYG,{b:-.1});part(cap(-2,7+J*.7,16,6.6+J,2,1.4),HYB,{b:-.05,flat:1});
 if(J){part(poly([[-4,2],[18,1],[17,5+J*.8],[-2,6+J*.6]],[0,0]),['#1a0610','#2a0a18','#4a1024','#6a1830','#8a2438'],{flat:1});part(cap(1,5+J*.5,11,3.6+J*.6,1.5,1),HYR,{b:.2});D(12,3+J*.5,HYR[3]);D(13,2+J*.5,HYR[3]);D(13,4+J*.5,HYR[3])}
 part(ell(-5,0,10,8),HYG);part(cap(-2,-1,15,0,7,4),HYG);part(cap(3,-5,13,-3.4,1.8,1.2),HYG,{b:.25});part(ell(17,-1.6,3,2.8),HYG,{b:.1});
 for(const[x,l]of[[1,3],[5,4],[9,3],[13,4],[17,5]]){part(poly([[x-1.2,3],[x+1.3,3],[x+.3,3+l]],[-.2,0]),HYH,{b:.35});if(J)part(poly([[x-1,6+J],[x+1,6+J],[x,6+J-l*.8]],[-.1,0]),HYH,{b:.25})}
 if(!J)for(let x=0;x<18;x++)D(x,4,LINE);
 for(const[a,b]of[[-8,-3],[-5,-5],[-9,2],[-4,3],[-1,-1],[-6,0]]){D(a,b,HYG[4]);D(a+1,b+1,HYG[1])}
 part(ell(4,-3.4,2.8,2.3),['#050a0c','#0a1214','#101c1e','#18282a','#18282a'],{flat:1});D(3,-4,C[3]);D(4,-4,C[4]);D(5,-4,C[4]);D(5,-3,C[3]);D(4,-3,'#0b0910');D(18,-3,LINE);D(17,-3,LINE);
 if(m==='spit')part(ell(-1,7,6,4.4),['#30104a','#5a2478','#9040a8','#d078d0','#ffc8f4'],{b:.1});
 return{w:58,h:48,ox:24,oy:30,c:g.outline()}}
// 목 마디: 윤곽을 따로 깔 수 있게 겉선 없이 그린다
function hydSeg(r,k){const n=Math.ceil(r)*2+8,o=n/2,g=sheet(n,n,o,o,1),{part,ell,poly}=g;part(ell(0,0,r,r),HYG);part(ell(r*.38,r*.45,r*.62,r*.5),HYB,{flat:1,b:-.08});if(k%2)part(poly([[-r*.5,-r*.6],[-r*.9,-r*1.35],[r*.15,-r*.85]],[-.2,-.2]),HYR,{b:.05});g.raw(o-Math.round(r*.45),o-Math.round(r*.35),HYG[4]);g.raw(o-Math.round(r*.1),o-Math.round(r*.6),HYG[4]);return{w:n,h:n,ox:o,oy:o,c:g.c}}
function hydBody(i,dn){const g=sheet(132,84,62,76,1),{part,ell,cap,poly,raw}=g,T=i/12*6.2832,b=Math.sin(T)*(dn?2:1),y=dn?8:0;
 for(const[a,s,r]of[[46,0,5],[52,1,3.6]])part(cap(30,-6,a,-22+Math.sin(T+s)*5+y,7,r),HYG,{b:-.12});part(poly([[52,-22+Math.sin(T+1)*5+y],[62,-32+Math.sin(T+1)*6+y],[56,-16+y]],[0,-.2]),HYR);
 part(ell(4,-16+y,42,26+b),HYG);part(ell(-10,-10+y,27,17+b),HYG,{b:.06});
 for(let q=0;q<7;q++){const x=-22+q*9,h=7+(q%2)*4,Y=-38+Math.abs(q-3)*3.2+y-b;part(poly([[x-4,Y+7],[x-7,Y-h],[x+5,Y+5]],[-.2,-.25]),HYR,{b:q%2?.1:-.05})}
 for(let r=0;r<5;r++)for(let q=0;q<9;q++){const x=-30+q*8+(r%2)*4,Y=-31+r*6+y-b*.6;if(((x-4)/38)**2+((Y+16-y)/22)**2>1)continue;for(const[u,v,c]of[[-2,0,4],[-1,1,3],[0,1,1],[1,1,1],[2,0,0]]){const X=62+x+u,Z=76+Math.round(Y)+v;if(g.c[Z*132+X])raw(X,Z,HYG[c])}}
 for(let q=0;q<5;q++)part(cap(-28+q*3,-16+q*3.4+y,-14+q*2,-13+q*3+y,2.2,2),HYB,{b:.05-q*.04});
 for(const[x,Y,s]of[[-24,-25,1],[-15,-31,.9],[-18,-15,1.1]])part(ell(x,Y+y,8*s,7*s),HYG,{b:.12});
 for(const x of[-30,24]){part(cap(x*.7,-9+y,x,-3,6,5),HYG,{b:.05});for(const q of[-4,0,4])part(poly([[x+q-1.6,-4],[x+q+1.6,-4],[x+q-1,1]],[-.1,0]),HYH,{b:.2})}
 return{w:132,h:84,ox:62,oy:76,c:g.outline()}}
function hydStump(burnt,i){const g=sheet(40,40,20,26,1),{part,ell,cap,poly,raw}=g,C=burnt?['#0c0a0c','#1c1618','#30282a','#4a3c3a','#6a5650']:HYG;part(cap(6,8,-1,-4,7,6),C);part(ell(-3,-6,6.6,4.6),burnt?['#1a0a08','#3a1410','#6a2414','#a8421c','#f08a3a']:HYR,{flat:1});part(ell(-3,-6,2.4,1.8),burnt?['#2a0e08','#6a2010','#d8541c','#ffb04a','#fff0a0']:HYH,{b:.1});
 if(!burnt)for(let q=0;q<3;q++){const s=Math.sin(i*.8+q*2)*2;part(cap(-3+q*3-3,-8,-4+q*3.4-3+s,-13-(q%2)*3,1.6,1),['#103a20','#1f6a34','#48a84a','#90e070','#e0ffb0'],{b:.15})}
 return{w:40,h:40,ox:20,oy:26,c:g.outline()}}
