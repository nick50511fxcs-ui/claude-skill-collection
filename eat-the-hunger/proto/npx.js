// --- 그림 보정: 뽑은 그림의 얼룩을 지우고, 장면마다 달라진 부분을 같은 형태의 다른 장면에서 옮겨 온다
// 여러 장면을 발 자리에 맞춰 겹친다. 뒤에 온 것이 위. [장면, 고를 자리(x,y,색), 옮김x, 옮김y]
function npM(...L){let l=0,r=0,t=0,b=0;const G=[];for(const[f,ok,dx=0,dy=0,tint]of L)for(let i=0;i<f.c.length;i++){let c=f.c[i];if(!c)continue;const X=i%f.w-f.ox,Y=(i/f.w|0)-f.oy;if(ok&&!ok(X,Y,c))continue;if(tint)c=tint(c,X,Y);const x=X+dx,y=Y+dy;G.push([x,y,c]);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}const w=r-l+1,h=b-t+1,c=new Array(w*h).fill(null);for(const[x,y,k]of G)c[(y-t)*w+x-l]=k;return{w,h,ox:-l,oy:-t,c}}
const npV=c=>{const v=parseInt(c.slice(1),16);return[v>>16,v>>8&255,v&255]},npLum=c=>{const[r,g,b]=npV(c);return r*.3+g*.59+b*.11},npDim=k=>c=>'#'+npV(c).map(v=>Math.round(v*k).toString(16).padStart(2,'0')).join('');
// 흰 얼룩 지우기: 고른 자리에서 밝은 점을 지운다
const npW=(x0,x1,y0,y1,l=165)=>f=>npM([f,(x,y,c)=>!(x>=x0&&x<=x1&&y>=y0&&y<=y1&&npLum(c)>l)]);
const NPX={};{const S=(k,qs,fn)=>{for(const q of qs.split(' '))NPX[k+'|'+q]=(f,q)=>fn(f,q)};
 // 걷기 얼룩
 S('lich','w1 w2',npW(8,15,-42,-35,175));S('direwolf','w1 w2',npW(-6,14,-36,-20,185));S('chimera','w1 w2',npW(-3,5,-32,-20,195));
 S('manticore','w1 w2',f=>npM([f,(x,y,c)=>{const[r,g,b]=npV(c);return!(x>-9&&x<8&&y<-20&&(g>105||npLum(c)>140||y<-28&&r>175))}]));
 S('m_lizard','w1',npW(-6,8,-34,-24,150));S('m_ash','w1 w2 w3',npW(-6,8,-44,-33,150));
 // 뼈 짐승: 머리 위에 엉뚱한 귀가 솟았다 (장면마다 머리가 한 칸씩 오르내린다)
 // 하이 샤먼: 첫걸음만 머리 장식이 어두웠다
 S('highshaman','w1',f=>npM([f,(x,y)=>y>-17],[npF('highshaman','w2'),(x,y)=>y<=-17]));
 // 머리 위로 치켜든 손에 엉뚱한 무기가 붙어 있었다
 S('hundred','w1 w2 w3 w4 w5 w6 w7',f=>npM([f,(x,y)=>!(x>7&&y<-23)],[npF('hundred','w8'),(x,y)=>x>7&&y<-23]));
 S('thousandhand','w1 w2 w3 w4 w5 w6 w7',f=>npM([f,(x,y)=>!(x>6&&y<-17)],[npF('thousandhand','w8'),(x,y)=>x>6&&y<-17]));
 S('lighthouse','w2 w3 w4 w5',(f,q)=>npM([npF('lighthouse',{w2:'w1',w3:'w6',w4:'w7',w5:'w8'}[q])]));
 // 불꽃 사냥개: 등의 불이 위에서 잘려 네모났다
 S('m_fhound','w1 w2 w3 w4',(f,q)=>npM([f,(x,y,c)=>{const[r,g,b]=npV(c);return!(x>-8&&x<9&&y<-19&&r>150&&b<120)}],[npF('m_fhound',{w1:'w7',w2:'w6',w3:'w8',w4:'w6'}[q]),(x,y,c)=>{const[r,g,b]=npV(c);return x>-10&&x<7&&y<-17&&r>150&&b<120}]));
 // 때린 뒤에 등불과 꼬리 불이 꺼지고 흰 점만 남았다
 const fire=(x,y,c)=>{const[r,g,b]=npV(c);return r>150&&b<130&&r>b+60&&y<-11&&x<8};
 S('m_fhound','a4 a5 a6 a7 a8',(f,q)=>npM([f,(x,y,c)=>!(x<-6&&npLum(c)>170)],[npF('m_fhound',{a4:'w7',a5:'i',a6:'w8',a7:'w7',a8:'i'}[q]),fire]));
 // 얼음 거미, 설인: 머리 위가 흰 덩어리로 뭉개졌다. 덮치는 끝 장면의 거미는 다른 짐승으로 바뀌었다
 const top=(k,q,n,y0)=>S(k,q,f=>npM([f,(x,y)=>y>=y0-n],[npF(k,'i'),(x,y)=>y<y0,0,-n]));
 top('m_spider','w1',1,-28);top('m_spider','w2',2,-28);top('m_spider','w3',2,-28);top('m_yeti','w1',1,-31);top('m_yeti','w2',2,-31);
 S('m_spider','a5 a6 a7',(f,q)=>npM([npF('m_spider',{a5:'a3',a6:'a4',a7:'a8'}[q])]));
 // 가고일의 날개, 리퍼의 낫: 위에서 잘렸다
 S('m_garg','w2 w3 w4 w5 w6',()=>npM([npF('m_garg','w7')]));
 const sc=(x,y)=>y<=-29&&!(y>=-32&&x>-10&&x<6);S('reaper','w1 w2 w3 w4 w5 w6 w7',f=>npM([f,(x,y)=>!sc(x,y)],[npF('reaper','i'),sc]));
 S('m_tusker','w1',f=>npM([f,(x,y,c)=>!(y<=-28&&(x>=1||npV(c)[0]>npV(c)[2]+60))]));S('m_tusker','w2',f=>npM([f,(x,y)=>y>-33]));S('m_wolf','w1',f=>npM([f,(x,y)=>!(y<=-27&&x<7)]));S('m_lizard','a2',npW(10,40,-40,-8,175));
 // 여러 팔: 때릴 때 뒤쪽 팔이 사라졌다. 서 있는 그림의 팔을 조금 어둡게 뒤에 깐다
 const arms=(k,qs,in_,dx)=>S(k,qs,f=>npM([npF(k,'i'),in_,dx,0,npDim(.78)],[f]));
 arms('asura','a3 a4 a5 a6 a7 a8 u5 u6 u7 u8',(x,y)=>y<-11&&Math.abs(x)>6,2);
 arms('asuraking','a2 a3 a4 a5 a6 u3 u4 u5 u6 u7',(x,y)=>y<-10&&(Math.abs(x)>6||y<-33),2);
 arms('hundred','a2 a3 a4 a5 a6 u4 u5 u6 u7',(x,y)=>y<-12&&Math.abs(x)>6,1);
 // 푸른 불 해골: 스킬 뒷부분에서 얼굴이 투구 쓴 사람으로 바뀌었다
 S('bluefire','u3 u4 u5 u6 u7 u8',f=>npM([npF('bluefire','u2')],[f,(x,y,c)=>x>12&&npV(c)[2]>120&&npV(c)[0]<npV(c)[2]]));
 // 뱀파이어 로드: 검은 막대가 핏빛 창이 되게
 const dark=(x,y,c)=>npLum(c)<60,sp=(v)=>(c,x,y)=>['#ff7a6a','#e02038','#a00c24','#a00c24'][Math.min(3,Math.abs(v?y:x)%4)];
 S('vamplord','u2 u3 u4',f=>npM([f,(x,y,c)=>!(y<-37&&dark(x,y,c))],[f,(x,y,c)=>y<-37&&dark(x,y,c),0,0,sp(0)]));
 S('vamplord','u7 u8',f=>npM([f,(x,y,c)=>!(x>13&&y>-20&&y<-8&&dark(x,y,c))],[f,(x,y,c)=>x>13&&y>-20&&y<-8&&dark(x,y,c),0,0,sp(1)]));
 // 군체 여왕: 때릴 때 땅에서 떠 있었다
 S('queen','a4 a5 a6 a7 a8',f=>{let b=0;f.c.forEach((c,i)=>{if(c)b=Math.max(b,(i/f.w|0)-f.oy)});let m=-99;f.c.forEach((c,i)=>{if(c&&Math.abs(i%f.w-f.ox)<12)m=Math.max(m,(i/f.w|0)-f.oy)});return npU(f,m)});
 // 옥좌·오르간·묘탑·성채·등대·대포: 통째로 기울지 않고 눌렸다 펴진다
 for(const k of['requiemchoir','deadking','walkingtomb','bonefort','siege','lighthouse']){const I=()=>npF(k,'i');for(const[q,a,b]of[['h',1.07,.92],['b0',1.06,.92],['b1',.94,1.08],['e0',1.06,.93],['e1',1.01,.99],['d',1.2,.55]])NPX[k+'|'+q]=()=>npS(I(),a,b)}
}
{const t=NPD.x_thousandhand||(typeof NPNEW!=='undefined'&&NPNEW.has('thousandhand')?null:NPD.thousandhand);if(t)t[2][1]='i u1|u3 u4 u5 i'}
// 새 디자인으로 바뀐 형태의 옛 보정은 옛 그림(x_)에만 쓴다
for(const q of Object.keys(NPX)){const[k,s]=q.split('|');if(NPD['x_'+k])NPX['x_'+q]=NPX[q];if(NPD['x_'+k]||typeof NPNEW!=='undefined'&&NPNEW.has(k))delete NPX[q]}
// 백팔수라: 주먹을 내지르는 장면에서 팔이 둘만 남아, 서 있는 장면의 여러 팔을 몸 뒤에 이어 붙인다
if(NPD.x_hundred||typeof NPNEW!=='undefined'&&NPNEW.has('hundred')){const arm=(x,y)=>y<-13&&Math.abs(x)>(y<-38?11:8);for(const[q,dx,dy]of[['A4',0,4],['A5',0,4],['A6',3,4],['A7',5,5],['A8',3,4]])NPX['hundred|'+q]=f=>npM([npF('hundred','i'),arm,dx,dy,npDim(.75)],[f])}
// 심연의 눈: 고유 스킬 여섯째 장면의 끊긴 긴 촉수를 잘라 내고, 가시가 터지는 장면과 번갈아 쓴다
if(NPD.x_drake){const S=(k,qs,fn)=>{for(const q of qs.split(' '))NPX[k+'|'+q]=(f,q)=>fn(f,q)};
 // 뽑을 때 하나 더 생긴 무기와 떨어져 나온 조각
 const big=(f,n)=>{const w=f.w,c=f.c.slice(),sn=new Uint8Array(c.length);for(let i=0;i<c.length;i++)if(c[i]&&!sn[i]){const q=[i];sn[i]=1;for(let h=0;h<q.length;h++){const X=q[h]%w,Y=q[h]/w|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const x=X+a,j=(Y+b)*w+x;if(x>=0&&x<w&&j>=0&&j<c.length&&c[j]&&!sn[j]){sn[j]=1;q.push(j)}}}if(q.length<n)for(const j of q)c[j]=null}return npM([{...f,c}])};
 {const HM=(l)=>f=>big(npM([f,(x,y,c)=>{const[r,g,b]=npV(c);if(x<-29&&g>200&&b>200)return false;if(x>=l)return true;return y>-22&&g<60&&b<60&&(r>60||y>-9)}]),24);S('titan','U6',HM(-35));S('titan','U7',HM(-33));S('titan','U8',HM(-35))}
 S('titan','E6 E7 E8',f=>npM([f,(x,y,c)=>{const[r,g,b]=npV(c);return!(x<-10&&y<-38&&b>=r-14)}]));
 S('berg','U5',f=>npM([f,(x,y)=>!(x<-20&&y<-70)]));S('rotqueen','A7',f=>big(npM([f,x=>x>-44]),6));
 S('endlesswar','U3',f=>npM([f,(x,y,c)=>{const[r,g,b]=npV(c);return!(x>3&&y<(x>12?-42:-44)&&y>-60&&(r>150&&g<120||x>8))}]));
 S('firegiant','U2',f=>npM([f,(x,y)=>!(x>16&&y>-70&&y<-38)]));S('gobemperor','U1',()=>npM([npF('gobemperor','i')]));}
if(NPD.abysseye){NPX['abysseye|U6']=f=>npM([f,(x,y)=>!(Math.abs(x)>25&&y<-56)&&!(x>13&&y>-31)]);if(NPD.abysseye[1].U6)NPD.abysseye[2].u='U1 U2 U3 U4|U5 U5 U6 U5 U6 U5 U6 U7 U7'}
// 쓰러진 모습(새 디자인): 짐승은 다리를 접고 엎드리고, 슬라임과 큰 덩어리는 녹아 가라앉는다. 사람 모습만 옆으로 눕는다
if(typeof NPNEW!=='undefined'){const top=f=>{let t=0;for(let i=0;i<f.c.length;i++)if(f.c[i]){t=(i/f.w|0)-f.oy;break}return t},low=(k,q,n,d)=>{if(!NPD[k])return;if(!NPD[k][1][q])q='i';NPX[k+'|d']=()=>{const f=npF(k,q),cut=Math.round(-top(f)*n),B={};for(let i=0;i<f.c.length;i++)if(f.c[i]){const X=i%f.w-f.ox,Y=(i/f.w|0)-f.oy;if(Y<=-cut)B[X]=Math.max(B[X]??-999,Y)}return npM([f,(x,y)=>y<=-cut,0,cut,(c,x,y)=>B[x]===y&&y>-cut-4?'#0d0a12':npDim(d)(c)])}};
 // 필드 짐승은 배를 보이고 눕는다. 설인과 얼음 골렘은 물구나무 대신 주저앉는다
 for(const k of['x_wyvern','x_drake','x_moonwolf','x_worldwolf','x_elderdragon','x_bonedragon'])if(NPD[k])NPX[k+'|d']=()=>{const f=npF(k,'i');let t=1e9,b=-1;f.c.forEach((c,i)=>{if(c){const y=i/f.w|0;t=Math.min(t,y);b=Math.max(b,y)}});const c=Array(f.c.length).fill(null);f.c.forEach((v,i)=>{if(v)c[(t+b-(i/f.w|0))*f.w+i%f.w]=v});return{...f,c}};
 for(const k of['m_yeti','m_golem'])low(k,'i',.34,.8);
 for(const e of'wyvern:.2 drake:.24 moonwolf:.3 elderdragon:.24 worldwolf:.28 bonedragon:.2 firstbeast:.3 bonemount:.26 bonefort:.2 basilisk:.2 seadragon:.14 nightmare:.32 manticore:.27 chimera:.27 centipede:.24 direwolf:.32 chaosdragon:.3 beast:.26 wolfking:.28'.split(' ')){const[k,n]=e.split(':');low(k,'E8',+n,.72)}
 for(const k of'lifesea coverall onceall elementmother swarmhand mimicgod deepslime lavasea thundersea rotqueen slimecity mirrorlord bonestorm sunslime stormeye plaguemother livingnest mimicking crystalfort volcano thunderhead rotbog thousand faceless abysseye eternalflame graveyard chariot requiemchoir walkingtomb lighthouse deadking'.split(' '))low(k,'i',.46,.78);
 // 앞을 보고 선 넓은 몸은 눕히면 옆으로 떠 보인다: 무릎 꿇고 주저앉는다
 for(const k of NPNEW)if(!NPX[k+'|d']&&NPD[k][1].d)low(k,'h',.34,.72)}
