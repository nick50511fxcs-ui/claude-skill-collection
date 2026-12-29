// --- 주인공의 빛(6차부터): 몸에 박힌 보석, 불꽃, 룬, 무기 날이 숨 쉬듯 밝아지고 그 자리에서 불티가 흘러나온다. 필드 몬스터에는 없다
// 형태마다 색판에서 빛나는 색을 스스로 고른다. 고르지 못하는 형태만 HLO에 색을 적는다
const HLO={plaguemother:/^(28[0-9]|29\d|30\d)$/},HLS={},HLT={fire:'up',lava:'up',soul:'up',void:'up',poison:'up',goo:'up',blood:'up',ice:'dn',water:'dn',bone:'dn',earth:'dn',steel:'tw',gold:'tw',light:'tw',moon:'tw',star:'tw',elec:'zp'};
const hlH=v=>{const n=parseInt(v.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,M=Math.max(r,g,b),d=M-Math.min(r,g,b);let h=0;if(d)h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[h*60,M?d/M:0,M/255]};
function hlSet(k){if(HLS[k])return HLS[k];const S=new Set,f=npF(k,'i'),N={},O=HLO[k];let T=0,n=0;for(const v of f.c)if(v){N[v]=(N[v]||0)+1;T++}
 const th=ATK[k]?hlH(AP[ATK[k][1]][2])[0]:-1;for(const[mv,ms,mx]of[[.62,.38,.1],[.4,.3,.07]]){const L=[];for(const v in N){const[h,s,V]=hlH(v);if(S.has(v)||V<mv||s<ms||O&&!O.test(String(Math.round(h))))continue;const d=th<0?180:Math.min(Math.abs(h-th),360-Math.abs(h-th));L.push([V*s*(1-N[v]/T*4)+(d<34?.45:0),v])}
  L.sort((a,b)=>b[0]-a[0]);for(const[,v]of L){if(n+N[v]>T*mx&&n>8)continue;S.add(v);n+=N[v];if(n>T*mx*.85)break}if(n>T*.02)break}return HLS[k]=S}
// 빛 한 장: 빛나는 점과 그 둘레 한 칸. 원래 그림 위에 더해서(lighter) 그린다
function hlC(k,m,i){return get('hl'+k+m+i,()=>{const f=npP(k,m,i),S=hlSet(k),c=cv(f.w+2,f.h+2),g=c.getContext('2d'),P=[];c.ox=f.ox+1;c.oy=f.oy+1;const on=(X,Y)=>X>=0&&Y>=0&&X<f.w&&Y<f.h&&f.c[Y*f.w+X]&&S.has(f.c[Y*f.w+X]);
 for(let Y=-1;Y<=f.h;Y++)for(let X=-1;X<=f.w;X++){if(on(X,Y)){g.globalAlpha=1;g.fillStyle=f.c[Y*f.w+X];g.fillRect(X+1,Y+1,1,1);P.push([X-f.ox,Y-f.oy])}else{const q=on(X-1,Y)?Y*f.w+X-1:on(X+1,Y)?Y*f.w+X+1:on(X,Y-1)?(Y-1)*f.w+X:on(X,Y+1)?(Y+1)*f.w+X:-1;if(q>=0){g.globalAlpha=.42;g.fillStyle=f.c[q];g.fillRect(X+1,Y+1,1,1)}}}
 if(P.length<6)for(let q=0;q<f.c.length;q+=7)if(f.c[q]&&(q/f.w|0)<f.h*.7)P.push([q%f.w-f.ox,(q/f.w|0)-f.oy]);c.pts=P;return c})}
let hlW=[];
function hlOn(p){return KINDS[p.kind].tier>5&&hasN(p.kind)&&ATK[p.kind]&&p.st!=='dead'&&!COV}
// 발밑: 8차부터는 지나간 자리에 제 기운이 잠깐 남는다
function hlBack(p){if(!hlOn(p)){hlW.length=0;return}const T=KINDS[p.kind].tier;if(T<8)return;hlW=hlW.filter(q=>G.t-q.t<.6&&G.t>=q.t);const L=hlW.at(-1);if((p.st==='walk'||p.st==='roll')&&(!L||G.t-L.t>.085))hlW.push({x:p.x-p.face*4,y:p.y,t:G.t,s:hlW.length?(L.s+1)%97:0});
 const P=AP[ATK[p.kind][1]];for(const q of hlW){const u=(G.t-q.t)/.6,w=Math.round((T-3)*(1-u*.7));x.globalAlpha=.5*(1-u);fr(q.x-w,q.y+(q.s%3)-1,w*2,1,P[2]);fr(q.x-w*.5,q.y+(q.s%3),w,1,P[1]);if(T>8&&q.s%2){x.globalAlpha=.8*(1-u);fr(q.x+(q.s%5)-2,q.y-u*7,1,2,P[1])}}x.globalAlpha=1}
function hlDraw(p,m,i,X,Y,F,rot,lean){if(!hlOn(p))return;const k=p.kind,T=KINDS[k].tier,A=ATK[k][1],P=AP[A],c=hlC(k,m,i),big=p.st==='uq'||p.st==='ult',b=.5+.5*Math.sin(G.t*3.1);
 x.save();x.globalCompositeOperation='lighter';x.globalAlpha=(.2+.05*(T-6))+(.28+.05*(T-6))*b;put(c,X,Y,F,rot,lean);x.restore();
 const n=big?4:[4,5,7,9,12][T-6],pts=c.pts,L=pts.length;if(!L)return;const Q=HLT[A]||'up',sp=Q==='tw'?1.1:Q==='zp'?2.2:.85,wk=p.st==='walk'||p.st==='roll';
 for(let j=0;j<n;j++){const z=G.t*sp+j/n+H(j,5)*.5,u=z%1,s=Math.floor(z)*7+j*13,[a,d]=pts[Math.floor(H(s%89,3)*L)%L],bx=X+F*a,by=Y+d;let ex=bx-(wk?F*u*13:0)+Math.sin(z*5+j)*1.6*u,ey=by;x.globalAlpha=Math.min(1,(1-u)*1.6);
  if(Q==='tw'){const r=Math.round(2.4*Math.sin(u*3.14159)*(j%3?.8:1.25));fr(bx-r,by,r*2+1,1,P[1]);fr(bx,by-r,1,r*2+1,P[1]);fr(bx,by,1,1,P[0]);continue}
  if(Q==='zp'){if(u>.45)continue;const g=H(s%89,9)<.5?-1:1;for(let e=0;e<4;e++)fr(bx+g*(e*2),by+[0,-2,0,-3][e]+(H(s%89,e)-.5)*2,2,1,P[e?1:0]);continue}
  ey+=Q==='up'?-u*(11+(T-6)*2):u*(9+(T-6))+u*u*4;fr(ex,ey,u<.5&&j%2?2:1,u<.5?2:1,P[u<.3?0:u<.6?1:2])}
 x.globalAlpha=1}
