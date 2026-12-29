// --- PixelLab 형태 그림. 도트 하나가 화면 점 네 칸인 굵은 도트. 모든 별이 같은 그림을 쓰고, 별은 오라로 나타낸다
// 색만 바꾼 몬스터: [바탕 형태, 색상 회전(도), 채도, 밝기]
const NPA={n_moss:['slm',-95,.75,.82],n_rot:['slm',-150,.6,.62],n_sboar:['m_tusker',70,.8,1.25],n_sbat:['m_bat',-160,.8,.95],n_bat2:['m_dusk',0,1.25,1.35],n_frost:['m_wolf',-15,2.6,1.45],n_ice:['gem',12,.55,1.28]};
for(const k in NPA){const[b,H,S,L]=NPA[k],P=NPD[b][0];let o='';for(let i=0;i<P.length;i+=6){const v=parseInt(P.substr(i,6),16),r=(v>>16)/255,g=(v>>8&255)/255,q=(v&255)/255,mx=Math.max(r,g,q),mn=Math.min(r,g,q),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-q)/d+6)%6:mx===g?(q-r)/d+2:(r-g)/d+4;h*=60}h=(h+H+360)%360;s=Math.min(1,s*S);const l2=Math.min(1,l*(l>.8?1:L)),c=(1-Math.abs(2*l2-1))*s,x=c*(1-Math.abs(h/60%2-1)),m=l2-c/2,t=[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][Math.floor(h/60)%6];o+=t.map(e=>Math.round((e+m)*255).toString(16).padStart(2,'0')).join('')}NPD[k]=[o,...NPD[b].slice(1)]}
const NPC=new Map,hasN=k=>!!NPD[k];
// 사냥터 몬스터의 그림
const NMOB={slime:'slm',moss:'n_moss',rotten:'n_rot',wolf:'m_wolf',red:'m_red',black:'m_black',swolf:'m_swolf',boar:'m_boar',tusker:'m_tusker',sboar:'n_sboar',piglet:'m_boar',bat:'m_bat',bat2:'n_bat2',dusk:'m_dusk',sbat:'n_sbat'};
const NID={slime:'slm',skeleton:'skl'};for(const k in NPD)if(k.startsWith('x_'))NID[k.slice(2)]=k; // 주인공만 새 디자인을 쓰는 형태: 필드 몬스터는 옛 그림(x_)
const npK=e=>e.c.art?(hasN(NID[e.c.art[1]]||e.c.art[1])?NID[e.c.art[1]]||e.c.art[1]:null):NMOB[e.kind]||null;
function npF(k,q){const key=k+'|'+q;let f=NPC.get(key);if(f)return f;if(q[0]==='l'&&!NPD[k][1][q])return npL(k,+q[1]);const D=NPD[k],r=D[1][q]||D[1].i,c=[],P=q[0]==='E'&&D[1][q]?D[2].ep:D[0];for(const t of r[4].matchAll(/(\D)(\d*)/g)){const v=PCH.indexOf(t[1]),s=v?'#'+P.substr(v*6-6,6):null;for(let n=+(t[2]||1);n;n--)c.push(s)}
 const w=r[0],h=r[1],dk=s=>{const v=parseInt(s.slice(1),16);return(v>>16)*.3+(v>>8&255)*.59+(v&255)*.11<34};
 // 바깥 테두리의 검은 점은 게임의 선 색으로 맞춘다(금빛 테두리에 쓰인다)
 for(let i=0;i<c.length;i++)if(c[i]&&dk(c[i])){const x=i%w,y=i/w|0;c[i]=(!x||!y||x===w-1||y===h-1||!c[i-1]||!c[i+1]||!c[i-w]||!c[i+w])?LINE:c[i]===LINE?'#101014':c[i]}
 f={w,h,ox:r[2],oy:r[3],c};const X=NPX[key]||NPA[k]&&NPX[NPA[k][0]+'|'+q];if(X)f=X(f,q);NPC.set(key,f);return f}
// 가로세로 늘이고 줄이기. 발 자리는 그대로
function npS(f,sx,sy){const w=Math.max(1,Math.round(f.w*sx)),h=Math.max(1,Math.round(f.h*sy)),c=new Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)c[y*w+x]=f.c[Math.min(f.h-1,Math.floor((y+.5)/h*f.h))*f.w+Math.min(f.w-1,Math.floor((x+.5)/w*f.w))];return{w,h,ox:Math.round(f.ox*sx),oy:Math.round(f.oy*sy),c}}
// 덮치기: 뒤로 웅크렸다가 앞으로 길게 뻗는다. 윗부분을 앞으로 밀어 기울인다
function npL(k,n){const key=k+'|l'+n;let f=NPC.get(key);if(f)return f;const[sx,sy,lean,dx]=[[1.1,.84,-3,-2],[1.2,.72,-5,-4],[1.3,.8,11,9],[1.2,.86,7,6],[1.06,.94,2,2]][n],b=npS(npF(k,'i'),sx,sy),P=14,w=b.w+P*2,c=new Array(w*b.h).fill(null);for(let y=0;y<b.h;y++){const s=Math.round(lean*(1-y/b.h));for(let x=0;x<b.w;x++){const v=b.c[y*b.w+x];if(v)c[y*w+x+P+s]=v}}f={w,h:b.h,ox:b.ox+P-dx,oy:b.oy,c};NPC.set(key,f);return f}
// 숨쉬기: 허리께의 한 줄을 빼서 윗몸만 한 칸 내린다
function npB(f){const r=Math.floor(f.h*.62),c=[...new Array(f.w).fill(null),...f.c.slice(0,r*f.w),...f.c.slice((r+1)*f.w)];return{...f,c}}
const npU=(f,n)=>({...f,oy:f.oy+n});
const npT=(L,n)=>L[Math.max(0,Math.min(L.length-1,n))],npQ=(k,a)=>{const s=(NPD[k][2][a]||{1:'a1 a2|a3 a4 a5 a6 a7',2:'a6 a2|a3 a4 a5 a7 a8',3:'a1 a1 a2|a3 a4 a5 a6 a7 a8',u:'u1 u2|u3 u4 u5 u6 u7 u8'}[a]).split('|').map(q=>q.trim().split(' '));return s.length>1?s:[s[0],s[0]]};
// 고유 스킬에서 때리기 전과 뒤로 나눠 장면을 고른다. d: 이미 때렸는지, q: 앞이나 뒤에서 얼마나 지났는지(0~1)
const npUq=(k,d,q,lp)=>{const L=npQ(k,'u')[d?1:0];return npF(k,lp?L[Math.floor(lp)%L.length]:npT(L,Math.floor(q*L.length)))};
// 포식: 새로 그린 장면을 순서대로. 손에 든 고기는 표시용 네 색을 먹는 상대의 살빛으로 바꾼다. m은 'eat' 또는 'eat:상대'
const MEAT=['#5a1019','#a8283b','#d8606b','#f4dcd1'],npMt=o=>{const f=npF(o,'i'),L=f.c.filter(v=>v&&v!==LINE&&v!=='#101014').map(v=>{const n=parseInt(v.slice(1),16);return[(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11,v]}).sort((a,b)=>a[0]-b[0]);return[.06,.35,.68,.95].map(q=>L[Math.floor(q*(L.length-1))][1])};
if(typeof window!=='undefined')window.__mt=o=>o?npMt(o):MEAT; // 코드로 그린 고블린이 손에 든 고기 색
function npE(k,m,i){const L=NPD[k][2].e.split(' '),q=L[Math.min(L.length-1,Math.floor(i/24*L.length))],o=m.slice(4);if(!o)return npF(k,q);const key=k+'|'+q+'|'+o;let f=NPC.get(key);if(!f){const M=npMt(o),b=npF(k,q);f={...b,c:b.c.map(v=>{const z=MEAT.indexOf(v);return z<0?v:M[z]})};NPC.set(key,f)}return f}
function npP(k,m,i){if(m[0]==='e'&&m[1]==='a'&&NPD[k][2].e)return npE(k,m,i);if(m.length>4&&m.startsWith('eat:'))m='eat';const sl=NPD[k][2].s&&!NPD[k][1].w1,fly=NPD[k][2].fly,I=()=>npF(k,'i'),at=(a,h,n)=>{const[p,q]=npQ(k,a);return npF(k,i<h?npT(p,Math.floor(i/h*p.length)):npT(q,Math.floor((i-h)/(n-h)*q.length*.999)))};
 if(m==='size'){const[z,q]=i;return npS(I(),z*(.55+.45*q),z/(.3+.7*q))}
 if(m==='u'){const[p,q]=npQ(k,'u'),L=[...p,...q];return npF(k,npT(L,Math.floor(i/24*L.length)))}
 if(m==='a1')return at('1',3,10);if(m==='a1c')return at(NPD[k][2]['1c']?'1c':'1',3,10);if(m==='a2')return at('2',3,10);if(m==='a3'||m==='attack')return at('3',7,14);
 if(m==='leap')return sl?npS(npF(k,npQ(k,'1')[0].at(-1)),.92,1.1):npF(k,npQ(k,'3')[0].at(-1));if(m==='fall')return npF(k,npT(npQ(k,'3')[1],i));
 if(/^(cast|spit|throw|grab|split|roll|ram|spin|guard)$/.test(m)){const[p,q]=npQ(k,'u'),L=[...p,...q];return npF(k,npT(L,Math.floor(i/10*L.length)))}
 if(sl){const w=i/(m==='walk'?24:40)*6.2832*(m==='walk'?2:1);
  if(m==='walk'){const s=Math.sin(w);return npU(npS(I(),1-s*.09,1+s*.12),Math.max(0,Math.round(s*3)))}
  if(m==='dead')return npS(I(),1.3,.42);if(m==='hurt')return npS(I(),1.14,.8);if(m==='eat')return npS(I(),i%6<3?1.12:1.02,i%6<3?.84:1);if(m==='bite'){return i<3?npS(I(),1.15,.8):npF(k,npT(npQ(k,'1')[1],Math.floor((i-3)/3)))}
  const s=Math.sin(w);return npS(I(),1-s*.035,1+s*.05)}
 if(m==='walk')return NPD[k][2].bob&&!NPD[k][1].w1?npU(I(),Math.floor(i/3)%2):npF(k,NPD[k][2].w?npT(NPD[k][2].w.split(' '),Math.floor(i/3)%8):'w'+(1+Math.floor(i/3)%8));
 if(m==='hurt')return npF(k,'h');if(m==='dead'||m==='pile')return npF(k,'d');if(m==='eat')return npF(k,i%6<3?'e0':'e1');
 if(m==='bite'){const B=NPD[k][2].b;if(B){const L=B.split(' ');return npF(k,npT(L,Math.floor(i/12*L.length)))}return npF(k,i<3?'b0':i<9?'b1':'i')}
 if(NPD[k][2].n){const L=NPD[k][2].n.split(' ');return npF(k,L[Math.floor(i%40/40*L.length)])}
 if(fly)return npU(I(),Math.round(Math.sin(i/40*6.2832)*2));return i%40>19?npB(I()):I()}
if(typeof module!=='undefined')module.exports={npP};
