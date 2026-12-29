const BSF=['#72b6f3','#a5f5f8','#234f8d'];
// --- 보스 몸에 새기는 디테일: 장면마다 색으로 자리를 찾아(이끼, 엄니, 눈, 목) 같은 곳에 붙인다. 겉모습만 바뀐다
// 여백을 넉넉히 둔 판. at/set/und(빈 자리에만)/on(고른 색 위에만), 끝나면 빈 줄을 잘라 낸다
const bsG=(f,m=40)=>{const w=f.w+m*2,h=f.h+m*2,c=new Array(w*h).fill(null),ox=f.ox+m,oy=f.oy+m;for(let i=0;i<f.c.length;i++)if(f.c[i])c[((i/f.w|0)+m)*w+i%f.w+m]=f.c[i];const o=c.slice(),I=(x,y)=>(Math.round(y)+oy)*w+Math.round(x)+ox,G={o,at:(x,y)=>c[I(x,y)],was:(x,y)=>o[I(x,y)],set:(x,y,k)=>{c[I(x,y)]=k},und:(x,y,k)=>{const i=I(x,y);if(!c[i])c[i]=k},on:(x,y,k,S)=>{const i=I(x,y);if(c[i]&&S.has(c[i]))c[i]=k},
 end:()=>{let l=w,r=0,t=h,b=0;for(let i=0;i<c.length;i++)if(c[i]){const x=i%w,y=i/w|0;if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}const W=r-l+1,H=b-t+1,q=new Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)q[y*W+x]=c[(y+t)*w+x+l];return{w:W,h:H,ox:ox-l,oy:oy-t,c:q}}};return G};
// 같은 색 덩어리 찾기: 큰 순서. 덩어리마다 가운데, 끝, 점 목록
const bsC=(f,set)=>{const S=new Set(set),n=f.c.length,v=new Uint8Array(n),R=[];for(let i=0;i<n;i++){if(v[i]||!S.has(f.c[i]))continue;const q=[i],P=[];v[i]=1;let sx=0,sy=0,a=999,b=-999,t=999,d=-999;while(q.length){const j=q.pop(),x=j%f.w,y=j/f.w|0,X=x-f.ox,Y=y-f.oy;P.push([X,Y]);sx+=X;sy+=Y;if(X<a)a=X;if(X>b)b=X;if(Y<t)t=Y;if(Y>d)d=Y;for(let u=-1;u<2;u++)for(let w=-1;w<2;w++){const g=x+u,h=y+w;if(g<0||h<0||g>=f.w||h>=f.h)continue;const m=h*f.w+g;if(!v[m]&&S.has(f.c[m])){v[m]=1;q.push(m)}}}R.push({n:P.length,x:sx/P.length,y:sy/P.length,a,b,t,d,P})}return R.sort((a,b)=>b.n-a.n)};
const bsAx=P=>{let x=0,y=0;for(const[a,b]of P){x+=a;y+=b}x/=P.length;y/=P.length;let u=0,v=0,w=0;for(const[a,b]of P){u+=(a-x)**2;v+=(b-y)**2;w+=(a-x)*(b-y)}return Math.atan2(2*w,u-v)/2};
const BSK=LINE,BSA={},BSM=['#999936','#5e5c1b','#727321'],BST=['#e8dfbc','#998b74','#f3f2f0'],BSE=['#ea7607','#9c3008'];
// 점 묶음을 검은 테두리와 함께 얹는다. T: 그 위에 다시 덮을 색(몸에 박힌 쪽)
const bsPut=(g,L,K=BSK)=>{const m=new Map(L.map(q=>[Math.round(q[0])+','+Math.round(q[1]),q[2]]));for(const k of m.keys()){const[x,y]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!m.has((x+a)+','+(y+b)))g.set(x+a,y+b,K)}for(const[k,c]of m){const[x,y]=k.split(',').map(Number);g.set(x,y,c)}};
// 엄니의 점마다 [x, y, 끝에 가까운 정도 0~1, 어두운 쪽, 먼 엄니]. 가장 높은 점이 끝이다
const bsTkP=(C,far,at)=>{const K=(a,b)=>a+','+b,S=new Map(C.P.map(p=>[K(p[0],p[1]),-1])),t=C.P.reduce((a,b)=>b[1]<a[1]||b[1]===a[1]&&b[0]>a[0]?b:a);let q=[t],d=0;S.set(K(t[0],t[1]),0);while(q.length){const n=[];d++;for(const[a,b]of q)for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const k=K(a+u,b+v);if(S.get(k)===-1){S.set(k,d);n.push([a+u,b+v])}}q=n}const m=Math.max(1,d-1);return C.P.map(([a,b])=>{const c=at(a,b);return[a,b,1-S.get(K(a,b))/m,c==='#998b74'?1:c==='#f3f2f0'?-1:0,far]})};
// 막대: (x,y)에서 각도 a로 길이 n. 두 줄(밝은 쪽, 어두운 쪽)
const bsRod=(x,y,a,n,C,s0=0)=>{const L=[],c=Math.cos(a),s=Math.sin(a),nx=-s,ny=c;for(let i=s0;i<n;i+=.5){L.push([x+c*i,y+s*i,C[0]]);L.push([x+c*i+nx,y+s*i+ny,C[1]])}return L};
{const S=(k,fn)=>{for(const q in NPD[k][1]){const old=NPX[k+'|'+q];NPX[k+'|'+q]=f=>fn(old?old(f,q):f,q)}};
 // 큰 어금니: 등에 꽂힌 부러진 창 둘과 화살, 칼자루, 옆구리의 흉터, 금 간 엄니와 쇠테
 const ref={x:-5,y:-74,a:null};
 S('m_tusk',(f,q)=>{const M=bsC(f,BSM),T=bsC(f,BST)[0];if(!M.length||!T)return f;const mp=M.flatMap(c=>c.n>3?c.P:[]);let mx=0,my=0;for(const[a,b]of mp){mx+=a;my+=b}mx/=mp.length;my/=mp.length;const g=bsG(f),dn=/^d[4-8]/.test(q),ro=dn?.16:/^(u[346]|s[345])/.test(q)?-.3:/^(g[5-7]|u8|s[27]|d3)/.test(q)?-.14:0,R=(x,y)=>[mx+x*Math.cos(ro)-y*Math.sin(ro),my+x*Math.sin(ro)+y*Math.cos(ro)],wd=['#c08a52','#7a4f2a'],
  hole=(x,y)=>{for(const[a,b]of[[-1,0],[0,0],[1,0],[2,0],[-1,1],[0,1],[1,1],[0,2]])g.set(x+a,y+b,b?'#5a1418':'#2c080c');g.on(x,y+3,'#8a2024',new Set(['#7e4e4e','#522c2c','#999936','#5e5c1b','#2a202c']));g.on(x,y+4,'#8a2024',new Set(['#7e4e4e','#522c2c','#999936','#5e5c1b','#2a202c']))},
  spear=(p,a,n,cl)=>{a+=ro;const L=bsRod(p[0],p[1],a,n,wd),c=Math.cos(a),s=Math.sin(a),X=p[0]+c*n,Y=p[1]+s*n;L.push([X+c,Y+s,'#e8c48a'],[X+c*2-s,Y+s*2+c,'#e8c48a'],[X+c*2.6,Y+s*2.6,'#e8c48a']);for(let i=0;i<4;i++)for(const w of[0,1])L.push([p[0]+c*(n*.55+i)-s*w,p[1]+s*(n*.55+i)+c*w,i%2?'#6a6458':'#a8a08c']);bsPut(g,L);if(cl){const x=p[0]+c*n*.58,y=p[1]+s*n*.58,F=[];for(let i=1;i<12;i++){const h=i<4?3:i<8?4:i%2?3:1;for(let k=0;k<h;k++)F.push([x-1-i,y+k+i*.45,k===0?cl[0]:k<h-1?cl[1]:cl[2]])}bsPut(g,F)}hole(Math.round(p[0]),Math.round(p[1]))};
  spear(R(-24,-1),-2.15,27,['#8fa8c0','#5a7490','#34485e']);spear(R(-6,-13),-1.72,22,null);
  // 화살: 흰 깃
  {const p=R(-33,14),a=-2.5+ro,c=Math.cos(a),s=Math.sin(a),L=[];for(let i=0;i<15;i++)L.push([p[0]+c*i,p[1]+s*i,'#a87848']);for(let i=10;i<16;i++)for(const w of[-2,2,-1,1])L.push([p[0]+c*i-s*w,p[1]+s*i+c*w,Math.abs(w)>1?'#c8ccd4':'#f2f4f8']);bsPut(g,L)}
  // 박힌 칼: 칼자루와 날밑만 보인다
  {const p=R(13,-11),a=-1.2+ro,c=Math.cos(a),s=Math.sin(a),L=[];for(let i=0;i<5;i++)for(const w of[0,1])L.push([p[0]+c*i-s*w,p[1]+s*i+c*w,w?'#7c8a94':'#dfe8ee']);for(let w=-4;w<=5;w++)for(const i of[5,6])L.push([p[0]+c*i-s*w,p[1]+s*i+c*w,i<6?'#8a6414':'#e8b840']);for(let i=7;i<12;i++)for(const w of[0,1])L.push([p[0]+c*i-s*w,p[1]+s*i+c*w,i%2?'#5a2c20':'#8a4a30']);for(const[i,w]of[[12,0],[12,1],[13,0],[13,1]])L.push([p[0]+c*i-s*w,p[1]+s*i+c*w,'#f4d060']);bsPut(g,L)}
  // 옆구리 흉터 셋
  const fl=new Set(['#7e4e4e','#522c2c']);for(const[x0,y0,n]of[[-27,21,17],[-21,20,20],[-15,22,14]])for(let i=0;i<n;i++){const p=R(x0+i*.42,y0+i);g.on(p[0],p[1],i<2||i>n-3?'#a86468':'#dca0a0',fl);g.on(p[0]+1,p[1],'#4a2024',fl)}
  // 엄니: 금과 쇠테
  const bt=new Set(BST),cx=T.x,cy=T.y;for(const[x,y]of[[-6,-9],[-5,-8],[-5,-7],[-4,-6],[-5,-5],[-4,-4],[-3,-4],[-6,-4],[4,3],[5,4],[5,5],[6,6],[4,6],[7,4],[8,5]])g.on(cx+x,cy+y,'#4a3a2c',bt);
  {const ps=T.P.filter(([x])=>x>=Math.round(cx-3)&&x<=Math.round(cx+1));for(const[x,y]of ps){const e=x===Math.round(cx-3)||x===Math.round(cx+1);g.set(x,y,e?'#2c3238':(y&1)?'#8a98a4':'#b8c4cc')}for(const[x,y]of ps)if(!bt.has(f.c[(y-1+f.oy)*f.w+x+f.ox])&&x>Math.round(cx-3)&&x<Math.round(cx+1))g.set(x,y,'#eef4f8')}
  {const E=f.c.reduce((a,c,i)=>(BSE.includes(c)&&a.push([i%f.w-f.ox,(i/f.w|0)-f.oy]),a),[]).filter(([x,y])=>Math.abs(x-cx)<14&&y<cy);let ex=cx-1,ey=cy-11;if(E.length){ex=E.reduce((a,b)=>a+b[0],0)/E.length;ey=E.reduce((a,b)=>a+b[1],0)/E.length}
   const rim=[],MN=new Set(['#2a202c','#190f19','#4a444e','#050302','#101014']);for(let X=Math.round(mx-30);X<ex-3;X++)for(let Y=-f.oy;Y<my+20;Y++)if(g.was(X,Y)){if(MN.has(g.was(X,Y+1)))rim.push([X,Y+1],[X,Y+2]);break}
   const X2=[...BST,'#cdbfa8','#bbae95'],sx=new Set([...X2,'#4a3a2c']),at=(a,b)=>f.c[(b+f.oy)*f.w+a+f.ox],B2=bsC(f,X2),n2=B2.find(c=>c.n>90&&Math.abs(c.x-cx)<4)||T,tk=[...bsTkP(n2,0,at),...B2.filter(c=>c!==n2&&c.n>45&&c.x>cx+4).slice(0,1).flatMap(c=>bsTkP(c,1,at))].filter(([a,b])=>sx.has(g.at(a,b))).map(p=>[...p,g.at(p[0],p[1])==='#4a3a2c']);
   BSA['m_tusk|'+q]={tk,rim,ex:Math.round(ex),ey:Math.round(ey),see:E.length>0,tx:Math.round(cx),ty:Math.round(cy),nx:Math.round(cx+18),ny:Math.round(cy+(/^o[3-6]/.test(q)?6:14)),mx:Math.round(mx),my:Math.round(my),ro,cr:[[-6,-9],[-5,-8],[-5,-7],[-4,-6],[-5,-5],[-4,-4],[4,3],[5,4],[5,5],[6,6],[7,4],[8,5]].map(([x,y])=>[Math.round(cx+x),Math.round(cy+y)]).filter(([x,y])=>bt.has(g.was(x,y)))}}
  return g.end()});
 // 이름 잃은 기사: 검에 서리가 끼고, 불꽃 속에 눈이 뜨인다
 const FRO={'#dbd9f2':'#f2fdff','#807f8d':'#8fc4e4','#525166':'#4680b4','#383648':'#234f8d'};
 S('m_knight',(f,q)=>{const g=bsG(f),B=bsC(f,['#807f8d','#dbd9f2','#525166'])[0],H=bsC(f,BSF)[0];
  if(B&&B.n>30&&!/^s7/.test(q)){const wide=B.b-B.a>B.d-B.t,D=new Set(B.P.map(p=>p[0]+','+p[1]));for(const[x,y]of B.P){g.set(x,y,FRO[g.at(x,y)]||g.at(x,y))}
   // 날 둘레의 성에: 테두리를 군데군데 얼음빛으로, 뾰족한 결정이 솟는다
   for(const[x,y]of B.P)for(const[a,b]of[[0,-1],[-1,0],[1,0],[0,1]]){if(D.has((x+a)+','+(y+b))||g.was(x+a,y+b)!==LINE)continue;const u=wide?x:y,h=(u*7+3)%11,up=wide?b<0:a<0;if(!g.was(x+a*2,y+b*2))g.set(x+a,y+b,h<5?'#a5e8ff':'#3f8cc8');if(up&&h%4===1&&!g.was(x+a*2,y+b*2)){g.und(x+a*2,y+b*2,'#c8f4ff');if(h===1)g.und(x+a*3+(wide?-1:0),y+b*3+(wide?0:-1),'#8fd4f4')}}}
  if(H&&H.n>140&&!/^s[236]/.test(q)){const side=/^(t[67]|s[78]|k)/.test(q)?3:1,x=Math.round((H.a+H.b)/2)+side,y=Math.round(H.d-8);for(const[a,b]of[[-4,-2],[-3,-1],[-2,-1],[-3,0],[-2,0],[4,-2],[3,-1],[2,-1],[3,0],[2,0]])g.set(x+a,y+b,'#0c1e44');for(const a of[-2,2])g.set(x+a,y,'#ffffff')}
  // 갑옷의 갈라진 금과 틈: 자리만 적어 두고 새어 나오는 불빛은 움직이며 그린다
  const AR=new Set(['#8e5630','#532810','#d8a076','#c5895c','#773e1c']),ch=[],ga=[];if(H){const X=Math.round((H.a+H.b)/2)-1,Y=H.d;for(const[a,b]of[[3,10],[2,11],[2,12],[1,13],[0,13],[-1,14],[-1,15],[-2,16],[1,15],[2,16],[3,17],[-10,6],[-11,7],[-11,8],[-12,9],[-11,10],[-13,8],[9,7],[10,8],[10,9],[11,10],[-7,28],[-6,29],[-7,30],[-6,31],[7,30],[8,31],[8,32]])if(AR.has(g.was(X+a,Y+b))){g.set(X+a,Y+b,'#0c1430');ch.push([X+a,Y+b])}}
  {const D=new Set(B?B.P.map(p=>p[0]+','+p[1]):[]);f.c.forEach((c,i)=>{if(c!=='#383648'&&c!=='#1c1a25'&&c!=='#525166')return;const x=i%f.w-f.ox,y=(i/f.w|0)-f.oy;if(!D.has(x+','+y)&&H&&y>H.d&&Math.abs(x-(H.a+H.b)/2)<20)ga.push([x,y])})}
  BSA['m_knight|'+q]={hx:H?Math.round((H.a+H.b)/2):0,hy:H?H.d:-46,ht:H?H.t:-72,sw:B&&B.n>30?B.P:[],ch,ga,side:/^(t[67]|s[78]|k)/.test(q)?3:1};
  return g.end()});
 // 먼저 진화한 자: 먹은 것들의 뼈로 만든 관과 목걸이, 허리의 해골
 const SKL=['..#######..','.#WWWWWWS#.','#WWWWWWWSS#','#WooWWooSS#','#WooWWooWS#','.#WWoWWWS#.','..#WWWWS#..','..#W#W#S#..','...#.#.#...'],SKC={'#':LINE,W:'#efe6cc',S:'#b8a47c',o:'#2a1014'},pat=(g,L,X,Y,C,ok)=>L.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.'&&(!ok||ok(X+i,Y+j)))g.set(X+i,Y+j,C[c])}));
 const fang=(g,x,y,n,ok,C=['#fff8e4','#e0d2ac','#a8946c'])=>{for(let j=-1;j<=n;j++){const w=j<0?1:Math.max(0,Math.round(1.6*(1-j/n)));for(let i=-w-1;i<=w+1;i++){if(ok&&!ok(x+i,y+j))continue;const e=j<0||Math.abs(i)>w||j===n;if(e){if(Math.abs(i)<=w+1)g.set(x+i,y+j,LINE)}else g.set(x+i,y+j,C[i<0?0:i===0?1:2])}}};
}
