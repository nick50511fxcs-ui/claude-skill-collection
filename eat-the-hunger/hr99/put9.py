import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
B=ROOT+'proto79/'
def ed(f,L):
    s=open(B+f).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:90]);s=s.replace(a,b)
    open(B+f,'w').write(s)
ed('build.py',[("+r('bsm2.js')+","+r('bsm2.js')+r('two2.js')+")])
ed('view.js',[
("golH=f=>1-(1-Math.min(1,(f+1)/HVN*1.5))**2;","""golH=f=>1-(1-Math.min(1,(f+1)/HVN*1.5))**2;
// 양손 무기 큰 동작: [궤적 가운데의 앞쪽, 높이, 반지름, 무기 머리가 땅에 닿는 앞쪽]. 차수가 오를수록 자취, 갈라진 땅, 파편, 흔들림, 멈춤, 소리가 함께 커진다
const TWA={ogrelord:[4,42,60,70],cyclops:[4,62,82,86],titan:[4,74,92,88]};for(const k in TWA)delete GOL[k];let twF=[];
const twP=()=>Math.max(1,Math.min(6,G.tier()-4));
function twHit(q){const p=G.p,A=TWA[p.kind],w=twP(),h=q.n===3,P=AP[q.pl],X=p.x+q.f*A[3],Y=p.y+2;if(q.n===2){for(let i=0;i<6+w*4;i++){const a=Math.random();bits.push({x:p.x+q.f*(A[3]*(.95-a*.5)),y:Y+Math.random()*6-3,z:6+a*30,vx:-q.f*(10+Math.random()*30),vy:0,vz:90+w*16+Math.random()*60,c:P[i%3],t:0,l:.22+Math.random()*.2})}G.shake=Math.max(G.shake,1+w*.6);return}
 twF.push({t0:G.t,x:X,y:Y,f:q.f,w,h,P,s:Math.random()*99|0,l:(h?.62:.4)+w*.05});G.shake=Math.max(G.shake,(h?3.5:1.6)+w*(h?1.1:.6));
 for(let i=0;i<(h?8:4)+w*(h?5:2);i++){const a=Math.random()*6.283,v=(h?46:30)+w*9;bits.push({x:X+Math.cos(a)*8,y:Y+Math.sin(a)*4,z:2,vx:Math.cos(a)*v*(.5+Math.random()),vy:Math.sin(a)*v*.35,vz:(h?80:50)+Math.random()*(40+w*18),c:i%3?['#8a7a5c','#5f573f','#b8a880'][i%3]:P[1],t:0,l:.35+Math.random()*(.2+w*.05)})}}
function twDraw(){if(!twF.length)return;twF=twF.filter(q=>G.t>=q.t0&&G.t-q.t0<q.l);for(const q of twF){const t=G.t-q.t0,u=t/q.l,g=1-(1-Math.min(1,t/.09))**2,n=(q.h?5:3)+q.w,R=(q.h?20:13)+q.w*(q.h?8:4.5);
  // 갈라진 땅: 닿는 순간 밝게 터지고 어둡게 식는다
  for(let i=0;i<n;i++){const a=i/n*6.283+H(i,q.s)*.7,L=R*(.6+H(i,q.s+3)*.6)*g;let X=q.x,Y=q.y;for(let r=0;r<L;r+=3){const z=(H(i*31+(r|0),q.s+7)-.5)*3.2;X=q.x+Math.cos(a)*r-Math.sin(a)*z;Y=q.y+(Math.sin(a)*r+Math.cos(a)*z)*.42;if(u>.55&&H(i*7+(r|0),q.s)<(u-.55)*2.2)continue;const e=1-r/L,W=e>.6?3:2;fr(X-1,Y,W,e>.75?2:1,'#120e14');if(t<.16+q.w*.012&&H(r|0,i)<e+.35)fr(X-1,Y-1,W-1,1,t<.06?'#ffffff':q.P[1])}}
  // 얇은 고리: 앞선 고리와, 6차부터 뒤따르는 고리
  for(let k=0;k<(q.w>1&&q.h?2:1)+(q.w>3?1:0);k++){const v=(t-k*.055)/(.2+q.w*.012);if(v<=0||v>=1)continue;const r=(R*1.25+6)*(1-(1-v)**3)*(1-k*.16),m=Math.round(r*2.4);x.globalAlpha=(1-v)*.95;for(let i=0;i<m;i++){if(v>.45&&H(i,k+q.s)<(v-.45)*1.7)continue;const a=i/m*6.283;fr(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r*.36,v<.4?2:1,1,k?q.P[2]:v<.3?'#ffffff':q.P[1])}}x.globalAlpha=1;
  // 8차부터 땅에서 치솟는 빛줄기
  if(q.w>3&&q.h)for(let i=0;i<4+q.w;i++){const v=(t-.02-H(i,q.s)*.07)/.26;if(v<=0||v>=1)continue;const a=H(i,q.s+5)*6.283,d=R*(.25+H(i,q.s+6)*.7),hh=(14+q.w*5)*(1-(1-v)**2)*(1-v*.4),X=q.x+Math.cos(a)*d,Y=q.y+Math.sin(a)*d*.36;x.globalAlpha=1-v;fr(X,Y-hh,1,hh,q.P[1]);fr(X,Y-hh*.55,2,hh*.5,'#ffffff')}x.globalAlpha=1}}
function twArc(q,u,front){const p=G.p,A=TWA[p.kind],w=twP(),f=v=>Math.min(HVN-1,Math.floor(v*HVN)),go=(v,z,al)=>{if(v<0||v>=1)return;const R=Math.round(A[2]*z*(q.n===3?1.04:1)),c=hvArcC(q.pl,R,q.n,f(v),front,q.hv,q.c,0);x.save();x.globalAlpha*=al;x.translate(Math.round(p.x+q.f*A[0]),Math.round(p.y-A[1]-(p.z||0)));x.scale(q.f,1);x.drawImage(c,-(c.width>>1),-(c.height>>1));x.restore()};go(u,1,1);if(w>1)go(u-.1,.84,.5);if(w>3)go(u-.18,1.13,.4)}"""),
("function hvArc(q,u,front){","function hvArc(q,u,front){if(TWA[G.p.kind])return twArc(q,u,front);"),
("hvPush(q,st)}\n for(const q of hvG)","hvPush(q,st);if(TWA[p.kind])twHit(q)}\n for(const q of hvG)"),
("function hvBack(m,i,st){const p=G.p,T=G.tier();","function hvBack(m,i,st){const p=G.p,T=G.tier();twDraw();"),
("tone('sine',(h?96:120)*vr(),h?42:58,h?.3:.18,h?.2:.12,{del:d})}","tone('sine',(h?96:120)*vr(),h?42:58,h?.3:.18,h?.2:.12,{del:d});if(TWA[G.p.kind]){const k=twP(),b=1-k*.055;/* 차수가 오를수록 낮고 길게 울린다 */tone('sine',(h?84:104)*b*vr(),(h?34:46)*b,(h?.34:.2)+k*.035,(n===2?.05:h?.16:.1)+k*.014,{del:d+.03});if(n!==2)grit('lowpass',(h?520:680)*vr(),120,1.1,(h?.26:.16)+k*.03,(h?.1:.06)+k*.012,{del:d+.03,rev:h&&k>2?.35:0})}}"),
("case'hit':addFx('hit',e.x,e.y+1,e.f);break;","case'hit':addFx('hit',e.x,e.y+1,e.f);if(TWA[G.p.kind]&&/^a[123]$/.test(G.p.st))G.stop=Math.max(G.stop||0,(G.p.st==='a3'?.055:.026)+twP()*(G.p.st==='a3'?.012:.006));break;"),
])
