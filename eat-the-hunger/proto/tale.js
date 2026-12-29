// ---- 이야기: 왜 먹고 자라야 하는지, 지금 무엇을 찾아가는지 ----
// 보스마다 굶주림이 흘린 형제의 목소리를 하나씩 품고 있다. 이기면 굴에 빛으로 돌아온다
const SIB=[
 {n:'여덟째',b:'alpN',m:17,w:'붉은 갈기',s:['쓰러진 붉은 갈기의 배 속에서 작은 빛이 빠져나왔습니다.','“막내야? …네가 이렇게 컸어?”','여덟째입니다. 빛은 폴짝거리며 굴 쪽으로 날아갑니다.']},
 {n:'일곱째',b:'lordN',m:5,w:'큰 어금니',s:['큰 어금니의 배 속에서 일곱째가 굴러 나왔습니다.','“하나도 안 무서웠어. …조금밖에 안 무서웠어.”','“여섯째 울음소리는 늪에서 들려.”']},
 {n:'여섯째',b:'hydN',m:8,w:'늪의 어미 히드라',s:['머리들이 서로 삼키겠다고 다투던 것은 여섯째였습니다.','“시끄러워서 한숨도 못 잤어.”','“다섯째는 황야로 끌려갔어. 얼른 가 줘.”']},
 {n:'다섯째',b:'duoN',m:23,w:'쌍머리 오거',s:['두 머리는 다섯째를 누가 먹었는지 아직도 다투고 있었습니다.','“둘 다 바보야.”','“넷째는 무덤 아래, 이름 없는 기사한테 있어.”']},
 {n:'넷째',b:'kniN',m:13,w:'이름 잃은 기사',s:['기사는 제 이름 대신 넷째의 이름을 외우고 있었습니다.','“나쁜 사람은 아니야. 굶주림이 이름을 먹어 버린 거야.”','“셋째는 아주 추운 데 있대.”']},
 {n:'셋째',b:'titN',m:16,w:'얼어붙은 거인',s:['얼음이 녹자 셋째의 목소리가 뒤늦게 들려옵니다.','“…야. …막내야. 나 얼마나 잤어?”','“꿈에서 둘째가 불타는 산 위를 날고 있었어.”']},
 {n:'둘째',b:'draN',m:22,w:'화산룡',s:['용이 마지막 숨을 내쉬자 둘째가 불씨처럼 튀어나왔습니다.','“용이 그러는데, 굶주림은 하늘에서 온 게 아니래.”','“아주 오래전에는, 그것도 배고픈 새끼였대.”']},
 {n:'어미의 엄니',b:'herN',m:26,w:'마지막 용사',s:['용사의 목에 낡은 엄니가 걸려 있습니다. 어미의 것입니다.','“그날 밤 나도 그것을 쫓고 있었다. 지키지 못했다.”','용사는 엄니를 내려놓았습니다. 아직 따뜻합니다.']},
 {n:'맏이',b:'eldN',m:29,w:'먼저 진화한 자',s:['일그러진 얼굴이 풀립니다. 맏이였습니다.','“너희를 찾으려고 먼저 먹었어. 그런데 먹을수록 더 배가 고프더라.”','“굶주림을 먹으면 다음은 네 차례야. 그래도 갈 거야?”']},
 {n:'모두',b:'hunN',m:31,w:'굶주림',s:['삼켜졌던 숲과 어미와 형제들이 걸어 나옵니다.','“막내야, 이제 배 안 고파?”','그날 밤, 모두 잠든 굴에서 작은 소리가 났습니다. 꼬르륵.']}];
const INTRO=[
 ['깊은 숲속 굴에 어미와 아홉 새끼가 살았습니다.','막내는 늘 배가 고팠지만, 늘 누군가 나눠 주었습니다.'],
 ['어느 밤, 하늘이 입을 벌렸습니다.','그것의 이름은 굶주림이었습니다.'],
 ['숲이 삼켜지고, 어미가 삼켜지고,','형제 여덟이 차례로 삼켜졌습니다.'],
 ['가장 작은 막내만 이빨 사이로 빠졌습니다.','굴은 텅 비었습니다. 이제 나눠 줄 이가 없습니다.'],
 ['굶주림이 흘린 것을 주워 먹은 놈들이 땅의 주인이 되었습니다.','형제들의 목소리도 그 배 속에 있습니다.'],
 ['되찾는 길은 하나입니다.','먹고, 자라서, 굶주림보다 큰 입이 되는 것.']];
let tlP=0,tlT=0,tlK=null,tlQ=[],tlW=0;
const sibOn=i=>(G[SIB[i].b]||0)>0,sibN=()=>SIB.slice(0,9).filter((_,i)=>sibOn(i)).length,tlTot=9;
// 그림 틀: 게임 배경을 가져와 그 위에 사람을 세운다. 가로세로는 월드 칸
function tlStage(id,cx,f,X,Y,W,H,o={}){const w=W/PX,h=H/PX,M=MAPS.find(m=>m.id===id),t0=G.t,cq=COV;COV=null;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.imageSmoothingEnabled=false;x.fillStyle='#07070c';x.fillRect(0,0,W,H);x.beginPath();x.rect(0,0,W,H);x.clip();
 if(M){const s=scene(id,M.w),b=cx/BZ,dy=h-(o.g||38)-139;x.setTransform(PX*BZ,0,0,PX*BZ,0,dy*PX);x.drawImage(s.far,-b*.3,0);x.drawImage(s.back,-b*.45,0);x.drawImage(s.mid,-b*.65,-2);x.setTransform(PX,0,0,PX,0,(dy+TOP)*PX);x.drawImage(s.gnd,-cx,90)}
 x.setTransform(PX,0,0,PX,0,0);if(o.tint){x.globalAlpha=o.ta||.5;x.fillStyle=o.tint;x.fillRect(0,0,w,h);x.globalAlpha=1}G.t=clock;try{f(w,h,w/2,h-(o.g||38)+14)}catch(e){if(window.__lerr)throw e}G.t=t0;COV=cq;x.restore();u.drawImage(buf,0,0,W,H,X,Y,W,H)}
const tlS=(c,X,Y,z=1,f=1,a=1,rot=0)=>{x.save();x.globalAlpha=a;x.translate(X,Y);x.rotate(rot);x.scale(z*f,z);x.drawImage(c,-c.ox,-c.oy,cw(c),ch(c));x.restore()},tlP1=(X,Y,z,i,o={})=>tlS(pup(o.m||'idle',Math.floor(clock*20+i*7)%(o.m==='walk'?24:40),1,o.w||'','gob'),X,Y,z,o.f||1,o.a??1,o.r||0),tlSh=(X,Y,r)=>{x.globalAlpha=.35;x.fillStyle='#000';x.beginPath();x.ellipse(X,Y,r,r*.3,0,0,7);x.fill();x.globalAlpha=1};
// 하늘에 벌어진 입: 이빨 두 줄과 어두운 목구멍
function tlMaw(X,Y,R,o){const H0=R*.5*o,t=clock;if(H0<1)return;for(let y=-H0;y<=H0;y++){const q=y/H0,w=R*Math.sqrt(1-q*q)*(1+Math.sin(y*.5+t*3)*.012);fr(X-w-3,Y+y,w*2+6,1,'#3a1448');fr(X-w-1,Y+y,w*2+2,1,'#8a2f5a');fr(X-w,Y+y,w*2,1,Math.abs(q)<.55?'#07040c':'#1c0a22')}
 for(let r=.8;r>.2;r-=.2)for(let k=0;k<26;k++){const a=k*.2417+t*.5*(1.2-r);x.globalAlpha=.5*r;fr(X+Math.cos(a)*R*r*.9,Y+Math.sin(a)*H0*r*.8,3,1,'#6a2a78')}x.globalAlpha=1;
 const n=Math.floor(R/5);for(let k=-n;k<=n;k++){const q=k/n*.94,w=Math.sqrt(1-q*q)*H0,L=(6+H(k+40,3)*7)*Math.min(1,o*1.4)*(1-Math.abs(q)*.5);for(const s of[-1,1])for(let j=0;j<L;j++){const b=(1-j/L)*2.6;fr(X+q*R-b,Y+s*(w-j)-.5,b*2,1,j<1?'#8a6a5a':j<L*.6?'#f4ead0':'#c8b48c')}}}
const tlWh=(i,cx,y)=>[cx-52+i*13+(i>3?14:0),y+(i%2)*6];
const TLS=[
 // 굴 앞의 아홉
 ()=>['edge',120,(w,h,cx,y)=>{const m=pup('idle',Math.floor(clock*14)%40,1,'','hob');tlSh(cx-2,y+3,13);tlS(m,cx-2,y+3,1.15);for(let i=0;i<8;i++){const[X,Y]=tlWh(i,cx-3,y+6),j=Math.max(0,Math.sin(clock*5+i*1.9))*5;tlSh(X,Y,6);tlP1(X,Y-j,.6,i,{f:i<4?1:-1})}tlSh(cx+74,y+16,6);tlP1(cx+74,y+16-Math.max(0,Math.sin(clock*7))*3,.5,3,{f:-1,m:'walk'})},{tint:'#16244a',ta:.42}],
 // 하늘이 열린다
 ()=>['edge',120,(w,h,cx,y,t)=>{const o=Math.min(1,tlT/1.6),s=Math.sin(clock*40)*(o<1?1.2:.4);x.translate(s,0);tlMaw(cx,24,84,o*o*(3-2*o));for(let i=0;i<8;i++){const[X,Y]=tlWh(i,cx-3,y+6);tlSh(X,Y,6);tlP1(X,Y,.6,i,{f:i<4?1:-1})}tlS(pup('idle',0,1,'','hob'),cx-2,y+3,1.15);tlSh(cx+74,y+16,6);tlP1(cx+74,y+16,.5,0,{f:-1})},{tint:'#2a1038',ta:.55}],
 // 삼켜진다
 ()=>['edge',120,(w,h,cx,y)=>{tlMaw(cx,22,96,1+Math.sin(clock*4)*.08);for(let i=0;i<34;i++){const q=(clock*.5+H(i,3))%1,a=i*1.3+q*5,r=(1-q)*(60+H(i,5)*50);x.globalAlpha=1-q*.4;fr(cx+Math.cos(a)*r,y+10-(y-12)*q+Math.sin(a)*r*.18,2+H(i,7)*3,2,['#4a7a48','#6a4a34','#8aa05a'][i%3])}x.globalAlpha=1;for(let i=0;i<9;i++){const q=Math.max(0,Math.min(1,(tlT-.3-i*.28)/1.5)),[X,Y]=i===8?[cx-2,y+3]:tlWh(i,cx-3,y+6),e=q*q,a=q*7+i;if(q>=1)continue;const z=(i===8?1.15:.6)*(1-e*.75),PXx=X+(cx-X)*e+Math.sin(a)*16*q*(1-q)*3,PY=Y+(24-Y)*e;if(i===8)tlS(pup('hurt',0,1,'','hob'),PXx,PY,z,1,1,q*5);else tlP1(PXx,PY,z,i,{r:q*8,m:q>0?'hurt':'idle'})}tlSh(cx+74,y+16,6);tlP1(cx+74+Math.sin(clock*30),y+16,.5,0,{f:-1})},{tint:'#2a1038',ta:.6}],
 // 이빨 사이로 떨어져 빈 굴에
 ()=>['den',30,(w,h,cx,y)=>{const q=Math.min(1,tlT/1.3),Y=y+8-(1-q)*(1-q)*90;for(let i=0;i<8;i++){const X=cx-76+i*20+(i>3?8:0);x.globalAlpha=.55;fr(X-6,y+2+(i%2)*4,12,3,'#07090e');fr(X-7,y+5+(i%2)*4,14,1,'#6a5a3c');x.globalAlpha=1}tlSh(cx+4,y+10,8);tlP1(cx+4,Y+2,.72,0,{r:q<1?(1-q)*9:0,m:q<1?'hurt':'idle'});if(q>=1&&tlT>2.2){const b=Math.floor(clock*2)%3;for(let k=0;k<b+1;k++)fr(cx+18+k*5,y-16-k*2,2,2,'#c9d2cf')}for(let i=0;i<16;i++){const g=(clock*.12+H(i,3))%1;x.globalAlpha=Math.sin(g*3.14)*.5;fr(H(i,5)*w,g*h,1,1,'#a8c0cc')}x.globalAlpha=1},{tint:'#0a1020',ta:.45}],
 // 땅의 주인들
 ()=>['woods10',300,(w,h,cx,y)=>{const D=[['m_tusk',-78,.5],['m_ogre2',-32,.56],['m_knight',14,.6],['m_dragon',72,.5]];D.forEach(([k,X,z],i)=>{const c=npC(k,'i'),b=cbox(c),Y=y+4+(i%2)*4,a=Math.max(0,Math.min(1,(tlT-i*.35)*2)),g=Math.sin(clock*2+i)*.5;x.save();x.globalAlpha=a;x.translate(cx+X,Y+g);x.scale((i>1?-1:1)*z,z);x.drawImage(c,b[0],b[1],b[2],b[3],-b[2]/2,-b[3],b[2],b[3]);x.restore();const u1=.5+.5*Math.sin(clock*3+i*1.4);for(let r=7;r>0;r-=2){x.globalAlpha=a*(.12+u1*.12);x.fillStyle='#ffe27a';x.beginPath();x.arc(cx+X,Y-b[3]*z*.42,r,0,7);x.fill()}x.globalAlpha=a;fr(cx+X-1,Y-b[3]*z*.42-1,2,2,'#fffbe6')});x.globalAlpha=1},{tint:'#1a1030',ta:.5}],
 // 다짐
 ()=>['maw',40,(w,h,cx,y)=>{const c=npC('m_hunger','i'),b=cbox(c),z=.62;x.save();x.globalAlpha=.5;x.translate(cx+58,y+2);x.scale(-z,z);x.drawImage(c,b[0],b[1],b[2],b[3],-b[2]/2,-b[3],b[2],b[3]);x.restore();for(let i=0;i<20;i++){const q=(clock*.25+H(i,3))%1;x.globalAlpha=(1-q)*.7;fr(cx+58+(H(i,5)-.5)*70*(1-q),y-q*70,2,2,'#8a68a4')}x.globalAlpha=1;tlSh(cx-52,y+12,11);tlP1(cx-52,y+12,1.1,0,{})},{tint:'#0c0818',ta:.35}]];
// 형제의 빛: 작은 새끼가 빛에 싸여 떠오른다. 어미의 엄니는 엄니로
function tlSoul(i,X,Y,z=.7,a=1){const c='#ffe9a0',b=Math.sin(clock*2.4+i*1.7)*2;for(let r=13;r>2;r-=2.5){x.globalAlpha=a*.09;x.fillStyle=c;x.beginPath();x.arc(X,Y-8*z-b,r*z*1.4,0,7);x.fill()}x.globalAlpha=1;if(i===7){x.globalAlpha=a;x.drawImage(icon22('st:fang'),X-11*z,Y-20*z-b,22*z,22*z);x.globalAlpha=1}else tlP1(X,Y-b,z,i,{a:a*.72});for(let k=0;k<5;k++){const q=(clock*.6+k*.2+i*.13)%1;x.globalAlpha=a*(1-q);fr(X+(H(k,i+3)-.5)*18*z,Y-q*24*z,1,1,'#fffbe6')}x.globalAlpha=1}
const tlSib=i=>{const S=SIB[i],M=MAPS[S.m];if(i===9)return['woods10',300,(w,h,cx,y)=>{tlSh(cx-4,y+3,13);tlS(pup('idle',Math.floor(clock*14)%40,1,'','hob'),cx-4,y+3,1.15);for(let k=0;k<8;k++){const[X,Y]=tlWh(k,cx-4,y+7),j=Math.max(0,Math.sin(clock*5+k*1.9))*5;tlSh(X,Y,6);tlP1(X,Y-j,.6,k,{f:k<4?1:-1})}const c=pup('idle',Math.floor(clock*20)%40,5),b=cbox(c),Z=Math.min(1,58/b[3])*(c.z||1);tlSh(cx+84,y+16,13);tlS(c,cx+84,y+16,Math.min(1,58/(c.oy*(c.z||1))),-1)},{tint:'#ffe9b0',ta:.12}];
 return[M.id,Math.max(0,Math.min(M.w-250,M.w*.4)),(w,h,cx,y)=>{const q=Math.min(1,tlT/1.4),e=1-(1-q)**3;tlSoul(i,cx+24,y+16-e*26,1.05,q);const c=pup('idle',Math.floor(clock*20)%40,G.p.star),z=Math.min(1,52/(c.oy*(c.z||1)));tlSh(cx-44,y+12,11);tlS(c,cx-44,y+12,z)},{tint:'#0c1020',ta:.42}]};
function tlDraw(sc,L,o){const w=Math.min(UW-16,480),h1=o.h||86,H0=Math.min(200,UH-18-h1),h=H0+h1,X=Math.round(UW/2-w/2),Y=Math.max(4,Math.round(UH/2-h/2));box(0,0,UW,UH,o.bg||'rgba(5,6,10,.9)');panel(X,Y,w,h);const[id,cx,f,q]=sc;box(X+9,Y+9,w-18,H0,'#14181c');tlStage(id,cx,f,X+10,Y+10,(w-20)&~1,(H0-2)&~1,q);
 if(o.head){box(X+16,Y+16,T(o.head,-999,0,{f:11})+16,20,'rgba(8,10,16,.78)');T(o.head,X+24,Y+19,{f:11,c:'#ffe27a'})}
 L.forEach((s,i)=>{const a=Math.max(0,Math.min(1,(tlT-.25-i*(o.gap||.9))*2.4));u.globalAlpha=a;T(s,X+w/2,Y+H0+16+i*17,{f:11,a:'c',c:s[0]==='“'?'#ffe9a0':'#f0f4ee'})});u.globalAlpha=1;return[X,Y,w,h]}
const tlTick=()=>{const n=clock;tlT+=Math.min(.1,Math.max(0,n-tlW));tlW=n};
function tlOpen(k){tlK=k;tlP=0;tlT=0;tlW=clock;open('tale');if(k==='intro'||NTS[k]){tone('sine',70,55,2.2,.16,{rev:.8});grit('lowpass',500,200,1,2,.12)}else{[392,523,659,784].forEach((f,i)=>tone('triangle',f,f,.7,.1,{del:.2+i*.16,rev:.8}))}}
// 이야기 넘기기. 마지막 장면이면 닫는다
function tlNext(){if(NTS[tlK]&&tlP<NTS[tlK].length-1){tlP++;tlT=0;ntHum(120+tlP*60,90,1.2,.16);return}if(tlK==='intro'){if(tlT<1.2&&tlP<INTRO.length-1&&tlT<.4)return;if(tlP<INTRO.length-1){tlP++;tlT=0;if(tlP===1)grit('lowpass',200,900,1.2,1.6,.4,{rev:.6}),tone('sawtooth',60,32,1.8,.3,{form:[260,700],rev:.7});if(tlP===2)grit('bandpass',300,1800,.9,2.4,.35,{rev:.4});if(tlP===3)tone('sine',420,60,.9,.2,{rev:.6});if(tlP===5)[196,262,330,392].forEach((f,i)=>tone('triangle',f,f,.8,.12,{del:i*.18,rev:.8}));return}}tlShut()}
function tlShut(){const k=tlK;tlK=null;tut.tale=true;if(k==='nin'){tut.nin=true;tutSave();return ntStart(ntSp)}if(k==='nout'){tutSave();resume();return open('nwake')}if(k===9){tutSave();tlK=null;G.X.road=G.reb+1;resume();open('road');return}tutSave();resume();if(tlAft){const f=tlAft;tlAft=null;f()}}
let tlAft=null;
Object.assign(WINS,{tale(){tlTick();if(tlK==='intro'||NTS[tlK]){const S=tlK==='intro'?INTRO:tlK==='nin'?NIN:NOUT,L=S[tlP],[X,Y,w,h]=tlDraw((NTS[tlK]||TLS)[tlP](),L,{gap:1.1});for(let i=0;i<S.length;i++)box(X+18+i*9,Y+h-20,6,4,i<=tlP?'#ffd84a':'#4a5153');button('n',X+w-112,Y+h-30,100,24,()=>tlNext(),{s:tlP<S.length-1?'다음':tlK==='intro'?'굴에서 나가기':tlK==='nin'?'꿈속으로':'깨어나기',main:1});button('s',X+w-198,Y+h-30,80,24,()=>tlShut(),{s:'건너뛰기'})}
 else{const S=SIB[tlK],[X,Y,w,h]=tlDraw(tlSib(tlK),S.s,{h:98,head:tlK===9?'모두 돌아왔습니다':S.n+(tlK===7?'':'의 목소리')+' 되찾음'});for(let i=0;i<9;i++){box(X+18+i*11,Y+h-19,8,6,'#14181c');box(X+19+i*11,Y+h-18,6,4,sibOn(i)?'#ffe27a':'#3a4448')}button('n',X+w-112,Y+h-28,100,22,()=>tlNext(),{s:tlK===9?'플레이 기록':'계속',main:1})}}});
// 처음 켠 사람과, 이야기가 생기기 전에 저장한 사람에게 한 번 보여 준다
function tlFirst(aft){if(tut.tale||cardOff)return false;SIB.forEach((_,i)=>{if(sibOn(i))tut['T:'+i]=true});tlAft=aft||null;tlOpen('intro');return true}
// 보스를 처음 이기고 한숨 돌렸을 때
function taleStep(){if(cardOff||G.tu||tour)return;if(ntOn())return ntTale();const p=G.p;for(let i=0;i<9;i++)if(sibOn(i)&&!tut['T:'+i]&&!tlQ.some(q=>q.i===i))tlQ.push({i,t:0});if(!tlQ.length)return;const o=G.lord(),q=tlQ[0];if(o&&G.live(o)||G.rw||bt||endS||bubble||win||!run||morph||seedF||cutUp()||fade>0||killT>0||p.hp<=0||/^(uq|ult|eat|evo|dead|hurt|wall)$/.test(p.st)||p.climb>0){q.t=Math.min(q.t,1.2);return}if((q.t+=1/60)<2.4)return;tlQ.shift();tut['T:'+q.i]=true;tlOpen(q.i)}
// ---- 지금 목표 ----
function goalNow(){if(G.tu||!G.boss)return null;if(G.rw)return{h:'승리',ic:'eat',s:G.rw.k==='hero'?'빛의 검 조각 먹기':'보스 포식하기'};const p=G.p,k=G.tier(),s=SIB[Math.min(9,k-1)];if(k>9)return G.full?ntOn()?{h:`악몽 ${G.N.L}겹 끝`,ic:'seal',s:'메뉴의 악몽에서 깨어나기'}:G.N.c>2?{h:'이야기 끝',ic:'goal',s:'모두 되찾았습니다'}:{h:'밤마다 같은 꿈',ic:'nt',s:G.alt&&!G.alt.full?'메뉴의 악몽에서 이어서 하기':G.inv.stone?'메뉴에서 악몽 시작하기':'시간의 돌 얻기'}:p.star<5?{h:ntOn()?`악몽 ${G.N.L}겹  10차`:'10장  굶주림',ic:'goal',s:`5성 달성하기 ${p.star}/5`,q:[p.star,5]}:{h:ntOn()?`악몽 ${G.N.L}겹  10차`:'10장  굶주림',ic:'st:maw',s:ntOn()?'꿈의 끝에서 굶주림 다시 처치하기':'처음의 굴에서 굶주림 먹기'};
 const h=ntOn()?`악몽 ${G.N.L}겹  ${k}차`:`${k}장  ${sibOn(k-1)?'더 강하게':s.n+' 찾기'}`;if(p.star<5)return{h,ic:'star',s:`5성 달성하기 ${p.star}/5`,q:[p.star,5]};if(!G.hasSeed())return{h,ic:'goal',s:eul(s.w)+' 처치하기'};return{h,ic:'evo',s:`${k+1}차로 진화하기`}}
// 보스와 싸우는 동안에는 목표 칸을 거둔다(보스 얼굴을 가린다)
const lordOn=()=>{const l=G.lord();return!!l&&G.live(l)};
function goalDraw(){const g=goalNow();if(!g||lordOn())return;const w=goalW(g),X=UW-w-5,Y=goalY();box(X,Y,w,31,'rgba(12,17,22,.78)');box(X,Y,2,31,'#ffd84a');u.drawImage(icon22(g.ic),X+5,Y+5,22,22);T(g.h,X+29,Y+3,{f:9,c:'#ffe27a'});T(g.s,X+29,Y+17,{f:9,c:'#fffbe6'});hit(X,Y,w,31,null,{tip:{ic:'goal',n:'현재 목표',d:ntOn()?'꿈의 끝에 있는 과거의 나를 처치합니다':`보스를 처치하면 형제의 목소리를 되찾습니다. 지금까지 ${sibN()}/9`}})}
const goalY=()=>41,goalW=g=>Math.max(114,T(g.s,-999,0,{f:9})+34,T(g.h,-999,0,{f:9})+34);
// 연속 처치 숫자는 목표 칸(악몽에서는 꿈의 법칙 줄까지) 아래에 놓는다
const cbY=()=>{const g=goalNow();return g&&!lordOn()?goalY()+35+(ntOn()&&G.N.laws(G.mi).length?27:0):48};
// ---- 굴에 돌아온 형제들: 굴 안을 거닐며 가끔 말을 건다 ----
const SIBT=[['나 늑대 안 무서워.','막내야, 오늘도 많이 먹었어?','굴이 따뜻해졌다.'],['고기 남은 거 있어?','네가 제일 작았는데.','나 한입만.'],['조용해서 좋다.','늪은 이제 싫어.','졸려…'],['내가 더 셌었는데.','그 바보들 아직도 싸워?','한 판 붙을래?'],['기사 이름, 내가 기억해 줄 거야.','벽화에 네 얼굴 그렸어.','천천히 가도 돼.'],['불 옆이 최고야.','아직 손이 시려.','꿈을 많이 꿨어.'],['하늘에서 보면 숲이 작아.','굶주림도 울 때가 있대.','조심해.'],['(어미의 냄새가 납니다)','(엄니가 따뜻합니다)','(배가 덜 고픕니다)'],['막내가 제일 커졌네.','내 몫까지 먹지는 마.','돌아오는 길을 잊지 마.']];
function tlRows(){if(G.mi!==HOME)return[];const o=[],t=G.t,on=[];for(let i=0;i<9;i++)if(sibOn(i))on.push(i);const sp=on.length?on[Math.floor(t/6)%on.length]:-1;for(const i of on){const X=i===7?96:70+((i*67+30)%500)+Math.sin(t*.21+i*2.1)*34,Y=(i===7?112:120+(i*17)%38)+Math.sin(t*.33+i)*4;o.push([Y,()=>{if(G.full&&i!==7){const v=Math.cos(t*.21+i*2.1);shadow(X,Y,7);tlS(pup('walk',Math.floor(t*14+i*5)%24,1,'','gob'),X,Y,.68,v>0?1:-1)}else tlSoul(i,X,Y,i===7?.8:.62,.92);if(i===sp&&t%6<3.4&&Math.abs(X-G.p.x)<170){const s=SIBT[i][Math.floor(t/6/Math.max(1,on.length))%3];txt(s,X,Y-34,'#ffe9a0',1)}}])}return o}
// ---- 이야기 창: 되찾은 목소리를 다시 듣는다 ----
Object.assign(WINS,{story(){veil();const w=476,h=212,[x0,y0]=mid(w,h,`이야기 ${sibN()}/9`),re=k=>()=>{tlAft=()=>open('story');tlOpen(k)};const cell=(id,X,Y,on,ic,a,b,fn)=>{const f=button(id,X,Y,88,70,on?fn:null,{off:!on});if(on)u.drawImage(ic,X+33,Y+8,22,22);else T('?',X+44,Y+12,{f:11,a:'c',c:'#7a8486'});T(a,X+44,Y+36,{f:9,a:'c',c:on?'#ffe27a':'#7a8486'});T(b,X+44,Y+50,{f:9,a:'c',c:on?'#c9d2cf':'#5c6668'})};
 cell('i',x0+14,y0+34,true,icon22('st:nest'),'그날 밤','처음 이야기',re('intro'));for(let i=0;i<10;i++){const n=i+1,X=x0+14+n%5*90,Y=y0+34+(n/5|0)*0+(n>4?74:0);if(n>9)break;cell('i',X,Y,sibOn(i)&&(i!==9||G.full),i===7?icon22('st:fang'):face('pup',24),SIB[i].n,{2:'히드라',4:'이름 잃은 기사'}[i]||SIB[i].w,re(i))}
 T(G.full?'모두 되찾았습니다':goalNow()?.s||'',UW/2,y0+h-22,{f:9,a:'c',c:'#9aa3a0'})}});
