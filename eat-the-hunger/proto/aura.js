// 별 오라: 불꽃 하나를 별마다 색과 높이만 바꿔 모든 형태에 똑같이 씌운다. 8장 반복
const AUC={2:['#2c5a78','#5fa8d0','#c8f0ff'],3:['#2a6a3c','#5cc060','#d8ffb0'],4:['#4a2a80','#9a5ce0','#e8c8ff'],5:['#a04a10','#f0a020','#fff0a0']},AUH={2:.3,3:.55,4:.82,5:1.12};
function auraS(star,f,W,H){const w=W+10,h=Math.round(H*AUH[star])+6,oy=h+5,C=AUC[star],p=f/8*Math.PI*2,out=new Array(w*(oy+6)).fill(0),set=(x,y,c)=>{x+=w>>1;y+=oy;if(x>=0&&y>=0&&x<w&&y<oy+6)out[y*w+x]=c};
 // 바닥 고리
 for(let a=0;a<72;a++){const q=a/72*Math.PI*2;if(star<4&&(a+f)%9>5)continue;set(Math.round(Math.cos(q)*(w/2-3)),Math.round(Math.sin(q)*3.4),(a+f*2)%18<6?C[2]:C[1])}
 // 불꽃 혀: 바깥쪽일수록 낮고 저마다 따로 흔들린다. 사이는 비워 뒤가 보인다
 const N=star+3;for(let k=0;k<N;k++){const u=(k+.5)/N*2-1,ph=((f/8)+k*.37)%1,X=u*(w/2-4),t=h*(1-u*u*.55)*(.55+.45*Math.sin(ph*6.283)),r0=2.6-Math.abs(u)*.8;for(let y=0;y<t;y++){const q=y/t,r=r0*(1-q)**.6,s=Math.sin(ph*6.283+y*.32)*q*2.6-u*q*3;for(let x=-Math.round(r);x<=Math.round(r);x++)set(Math.round(X+s+x),-y,q<.35&&!x?C[2]:Math.abs(x)>=r-.6?C[0]:C[1])}}
 // 떠오르는 불티
 for(let k=0;k<star*2-1;k++){const q=((f/8)+k*.37)%1,x=Math.round((((k*.618)%1)-.5)*w*.86+Math.sin(p+k)*1.4),y=-Math.round(q*(h+2));set(x,y,C[2]);if(k%2)set(x,y-1,C[1])}
 return{w,h:oy+6,ox:w>>1,oy,c:out}}
if(typeof module!=='undefined')module.exports={auraS,AUC};
