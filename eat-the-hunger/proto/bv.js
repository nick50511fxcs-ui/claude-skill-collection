// --- 보스 그림(PixelLab): 큰 어금니, 히드라
const npC=(k,q,w)=>get('bs'+k+q+(w||''),()=>toC(npF(k,q),w)),seqA=(L,v)=>L[Math.max(0,Math.min(L.length-1,Math.floor(v)))],seqL=(L,v)=>L[Math.floor(v)%L.length];
// 맞은 번쩍임은 흰 실루엣을 반투명하게 겹친다
function putB(k,q,X,Y,f,fl){if(fl==='#fff3d6'){put(npC(k,q),X,Y,f);FA=.34;put(npC(k,q,fl),X,Y,f);FA=1}else put(npC(k,q,fl),X,Y,f)}
const starsAt=(X,Y,R,n)=>{for(let k=0;k<n;k++){const a=G.t*4+k*6.283/n;fr(X+Math.cos(a)*R,Y+Math.sin(a)*R*.3,3,3,k%2?'#fff3b8':'#ffd84a')}};
const eatTip=(X,Y)=>{const y=Math.round(Y+Math.sin(G.t*6)*2);X=Math.round(X);fr(X-3,y,6,4,'#ffd84a');fr(X-5,y+4,10,2,'#ffd84a');fr(X-3,y+6,6,1,'#ffd84a');fr(X-1,y+7,2,1,'#ffd84a')};
function drawLord(e){bsWarm('m_tusk',q=>npC('m_tusk',q));const T=e.t,s=e.st,fl=e.flash>.041?'#fff3d6':s==='corpse'&&Math.floor(G.t*4)%2?'gold':'';let q=seqL(['i','n2','n4','n6','n4','n2'],G.t*5),ox=0;
 if(s==='down'){q=seqA(['d3','d4','d5','d6','d7','d8'],T*11);if(T>(e.ph3?2.5:3.1))ox=Math.sin(T*70)*1.4}else if(s==='corpse'||s==='eatme'||s==='dying')q='d8';else if(s==='tell'){q='u2';ox=Math.sin(T*60)}else if(s==='act')q=seqL(['y1','y2','y3','y4','y5','y6','y7','y8'],T*22);else if(s==='upTell'||s==='tossTell'){q=T<.1?'u2':'v6';ox=Math.sin(T*70)}else if(s==='up'||s==='toss')q=T<.04?'v7':T<.38?'v8':T<.46?'v2':'v3';else if(s==='stompTell')q=T<.1?'s3':T<.2?'v7':Math.floor(T*6)%2?'v8':'v1';else if(s==='stomp')q=T<.03?'v2':T<.06?'v3':T<.12?'v4':T<.34?'v5':T<.46?'v6':'i';else if(s==='roar'||s==='herdCall'||(s==='intro'&&T>1.1)){q=T<.1?'o2':T<.2?'o3':seqL(['o5','o6'],T*14);ox=Math.sin(T*50)}else if(s==='move'&&e.run)q=seqL(['y1','y2','y3','y4','y5','y6','y7','y8'],G.t*(e.ph3?14:12));
 putB('m_tusk',q,e.x+ox,e.y+1,e.face,fl);bsTusk(e,q,e.x+ox,e.y+1,e.face);
 if(s==='down')starsAt(e.x+e.face*38,e.y-46,15,5);
 // 콧김과 발밑 먼지
 if(s==='tell')for(let k=0;k<6;k++){const u=(T*2.4+k/6)%1;x.globalAlpha=1-u;fr(e.x+e.face*(64+u*16),e.y-34+(k%2?u*9:-u*3),3,2,'#efe6d8');x.globalAlpha=1}
 if(s==='act'||s==='tell')for(let k=0;k<8;k++){const u=(G.t*3+k/8)%1;x.globalAlpha=.6*(1-u);fr(e.x-e.face*(30+u*46)+H(k,4)*20,e.y-u*16,3+u*4,3+u*3,k%2?'#8a7a5c':'#5f573f');x.globalAlpha=1}
 if(s==='corpse'&&G.food()===e)eatTip(e.x,e.y-88)}
// 히드라: 몸통은 물속에, 목은 마디를 이어 그린다(윤곽 먼저, 속 나중). 머리마다 가시 색이 다르다
const hyC=(k,f,w)=>get('hy'+k+(w||''),()=>toC(f(),w)),HYS=[null,['#0a1c44','#1c4c9c','#3c8ce0','#a8dcff'],['#3c2406','#94600c','#f0b424','#fff0a0'],['#200a40','#5a209c','#a454ec','#e8c4ff']];
function hhead(q,k){const f=npF('m_hhead',q),R=HYS[k%4];if(!R)return bsHyd(f,q,0);return bsHyd({...f,c:f.c.map(v=>{if(!v||v[0]!=='#')return v;const n=parseInt(v.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return r>70&&r>g*2.1&&b>g*1.05&&b>24?R[r>210?2:r>150?1:0]:v})},q,k%4)}
// 원본 그림에서 잘려 나간 아래턱을 이어 그린다: [시작 줄, 왼쪽, 오른쪽]. 이빨 줄 하나, 살 네 줄, 겉선 한 줄
const HCH={b1:[56,48,64],b2:[58,48,64],c3:[52,55,71],c4:[55,61,75],i:[54,64,74]},hchin=(q,f)=>{const[y0,L,R]=HCH[q],o='#0e1016',k='#08402a',g='#2e8f66',m='#1e7651',W=f.w,H=y0+(q==='i'?1:q==='c4'?3:6),c=f.c.slice();while(c.length<H*W)c.push('');const S=(x,y,v)=>{if(x>=0&&x<W)c[y*W+x]=v};
 if(q==='i'){for(let x=67;x<=68;x++)S(x,y0,o);return{...f,h:H,c}}
 if(q==='c4'){for(let r=0;r<3;r++){const l=L+r*2,e=R-r*2-(r?1:0);for(let x=l;x<=e;x++)S(x,y0+r,r===2||x===l||x===e?o:r?k:x<l+4?k:x>e-3?m:g)}return{...f,h:H,c}}
 const T=['#fdfdfa','#faebaa','#060301','#f8d172','#ebb852','#060301'];for(let x=L;x<W;x++)S(x,y0,'');
 for(let r=0;r<6;r++){const l=L+[0,1,2,3,5,7][r],e=R-[0,0,1,2,4,6][r];for(let x=l;x<=e;x++)S(x,y0+r,r===5||x===l||x===e?o:r===0?x<l+3?k:x<l+5?g:T[(x-l)%6]:r===4?k:x<l+3-(r>2?1:0)?k:r===1&&x>l+5?m:r===3&&x>e-5?m:g)}return{...f,h:H,c}};
const hheadN=(q,k)=>{const f=hhead(q,k);if(q[0]==='o')return f;const c=f.c.slice();for(let y=f.h-2;y<f.h;y++)for(let X=0;X<34;X++)c[y*f.w+X]='';return hchin(q,{...f,c})};
// 잘린 단면: 살과 뼈, 불에 탄 자리는 숯. 새 머리가 꿈틀거린다
function hydCut(X,Y,T,b,i){const L=b?[[1,0x060301],[.9,0x30282a],[.68,0x6a2414],[.42,0xd8541c],[.18,0xffb04a]]:[[1,0x060301],[.9,0x510320],[.74,0xa60749],[.5,0xea2577],[.24,0xfff4d4]];X=Math.round(X);Y=Math.round(Y);for(let y=-13;y<=13;y++)for(let v=-13;v<=13;v++){const a=(v*T[0]+y*T[1])/5.4,l=(-v*T[1]+y*T[0])/12.6,r=Math.sqrt(a*a+l*l);let c;for(const q of L)if(r<=q[0])c=q[1];if(c!==undefined)fr(X+v,Y+y,1,1,'#'+c.toString(16).padStart(6,'0'))}
 if(!b)for(let q=0;q<3;q++){const s=Math.sin(i*.8+q*2)*2,h=5+q%2*3,ox=(q-1)*5*-T[1],oy=(q-1)*5*T[0];for(let k=0;k<h;k++){const px=X+ox-T[0]*k*.7+s*k/h,py=Y+oy-Math.abs(T[1])*k*.6-k*.4;fr(px-1,py,3,1,'#103a20');fr(px,py,1,1,k>h-3?'#e0ffb0':'#90e070')}}}
/*HNECK*/
// 마디: 등(가시) 쪽 방향 d(0~11)에 맞춰 배와 가시를 돌려 그린다
function hseg(r,k,sk,d){const n=Math.ceil(r)*2+16,o=n/2,g=sheet(n,n,o,o,1),{part,ell,poly}=g,A=d*Math.PI/6,X=Math.cos(A),Y=Math.sin(A),S=sk%4?[HYS[sk%4][0],HYS[sk%4][0],HYS[sk%4][1],HYS[sk%4][2],HYS[sk%4][3]]:['#30081c','#510320','#a60749','#ea2577','#ff88a8'],P=(a,b)=>[X*a-Y*b,Y*a+X*b];if(k%2)part(poly([P(r*.7,-r*.45),P(r*1.55,r*.1),P(r*.7,r*.5)],[.1,-.3]),S);part(ell(0,0,r,r),HYG);part(ell(-X*r*.5,-Y*r*.5,r*.58,r*.58),HYB,{flat:1,b:k%2?-.12:.06});return{w:n,h:n,ox:o,oy:o,c:g.c}}
const segC=(r,k,sk,d,w)=>hyC('g'+r+'_'+(k%2)+'_'+(sk%4)+'_'+d,()=>hseg(r,k,sk,d),w);
function drawHyd(e){const D=e.st==='down',C=e.st==='corpse',fl=e.flash>0||e.st==='dying'?'#fff3d6':C&&Math.floor(G.t*4)%2?'gold':'',ox=e.flash>0?Math.sin(e.t*90)*1.5:0,low=D||C||e.st==='dying',b=low?5:Math.round(Math.sin(G.t*(D?9:2.2))*1.2);
 putB('m_hbody','i',e.x+ox+6,e.y+12+b,1,fl);for(let k=0;k<13;k++){const X=e.x-64+k*11,u=Math.sin(G.t*2.4+k*1.3);fr(X+u*2,e.y+9+(k%3)*2,8+u*3,2,k%2?'#2e6a68':'#5aa898');if(k%3===0)fr(X+3,e.y+8,4,1,'#b8ecd0')}
 if(D)starsAt(e.x-34,e.y-58,24,6);if(C&&G.food()===e)eatTip(e.x-20,e.y-66)}
// 밑동: 첫째는 몸통 뒤, 둘째는 가슴, 나머지는 몸 앞 물속에서 솟는다
const HNB=[[334,112,.15,1],[323,120,.62,.78],[332,172,.1,1],[350,162,-.1,1]],HSPK=k=>k%4?[HYS[k%4][2],HYS[k%4][0]].map(c=>parseInt(c.slice(1),16)):[0xea2577,0x510320];
function drawHead(e){const[sx,sy]=SLOT[e.slot],fl=e.flash>0?'#fff3d6':'',nb=HNB[e.slot],wet=e.slot>1;if(e.st==='born'){const a=e.sear?0:Math.sin(G.t*2+e.slot)*1.5,CX=sx+(wet?19:e.slot?13:8)+a,CY=sy-(wet?14:e.slot?6:-2),CT=wet?[.3,.95]:[.86,-.5];neck(e.slot,[CX,CY],CT,wet?[sx+30,sy+4]:nb,[nb[2],nb[3]],{f:-1,wet,sp:HSPK(e.slot),r0:11,r1:14,up:0,cut:1,k0:wet?16:34,k1:20,burn:e.sear?9:0});hydCut(CX,CY,CT,e.sear,Math.floor(G.t*8)%8);if(e.sear){for(let k=0;k<5;k++){const q=(G.t*.6+k*.2)%1;x.globalAlpha=1-q;x.fillStyle=q<.3?'#ff9a4a':'#5a5658';x.fillRect(Math.round(CX+Math.sin(k*2+q*4)*4),Math.round(CY-4-q*24),2+q*2|0,2+q*2|0)}x.globalAlpha=1}else{const k=e.cutT/13;if(k>.65&&Math.floor(G.t*(k>.85?12:6))%2)ring(CX,CY-2,12,'#b6f04a')}return}
 const f=e.face,low=/^(bite|sweep|sweepTell|tired)$/.test(e.st)?0:1;e.vl=(e.vl??1)+(low-(e.vl??1))*(low?.08:.45);
 const hx=Math.round(e.x+f*6+[14,-6,8,30][e.slot]*e.vl),hy=Math.round(e.y-e.z-14-[58,40,16,34][e.slot]*e.vl);
 const s=e.st,q=s==='bite'?(e.t<.12?'o1':e.t<.4?'o2':'c4'):s==='biteTell'?(e.t<.15?'b1':e.t<.3?'b2':'o1'):s==='sweep'||s==='sweepTell'?'b1':s==='spitTell'?(e.did?'b2':'i'):s==='tired'?'c3':Math.floor(G.t*.6+e.ph)%4===0?'c4':'i',ck='hd'+q+e.slot;
 const jx=hx+f*(20.5-NKJ[q]),jy=hy+18;e.vl2=1;const [P0,D]=neck(e.slot,[jx,jy],[-.12*f,.99],nb,[nb[2],nb[3]],{f,wet,sp:HSPK(e.slot),fl,bow:(jy<nb[1]-30?-f*7:12*e.vl2)+Math.sin(G.t*1.3+e.ph)*3});bsHyN(e,P0,D,P0.length-1);put(hyC(ck,()=>hheadN(q,e.slot)),hx,hy,f);if(fl){FA=.34;put(hyC(ck,()=>hheadN(q,e.slot),fl),hx,hy,f);FA=1}
 bsHyH(e,q,hx,hy,f);if(s==='spitTell'&&!e.did){const r=3+e.t*9;for(let a=0;a<10;a++)fr(hx+f*24+Math.cos(a*.63+G.t*9)*r,hy+4+Math.sin(a*.63+G.t*9)*r,2,2,a%2?'#d48ae0':'#8a3c9c')}}
