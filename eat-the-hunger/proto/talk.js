// --- 보스와의 대화: 다가가 말을 걸면 시작하고, 끝나면 전투가 열린다. 마지막 말도 여기서 한다
// 줄: [누가, 말]. 0 보스, 1 주인공, r 빨간 머리, g 초록 머리. a 처음, l 진 뒤, w 이긴 뒤, e 마지막 말에 대한 대답
const BTALK={
 alpha:{a:[[0,'킁킁…. 맛있는 냄새가 제 발로 걸어왔군.'],[1,'네 배 속에서 여덟째 목소리가 들려. 돌려줘!'],[0,'그 꼬맹이 말이냐? 한번 삼킨 것을 뱉는 늑대는 없다.'],[1,'그럼 내가 직접 꺼낼 수밖에 없겠네.'],[0,'얘들아, 저녁거리가 왔다!']],
  l:[[0,'꼬리를 말고 도망치더니, 또 왔느냐.'],[1,'이번에는 안 도망쳐.']],w:[[0,'내 새끼들이 네 냄새를 기억한다.'],[1,'그럼 도망치라고 전해 줘.']],d:'달이… 아직 저렇게 높은데….',e:'잘 먹겠습니다.'},
 lord:{a:[[0,'감히 내 구역에 들어오다니!'],[1,'싸우러 온 게 아니야. 일곱째만 돌려주면 조용히 나갈게.'],[0,'이 숲에서 난 것은 전부 내 고기다. 너도 마찬가지고.'],[1,'…말로는 안 되겠네.'],[0,'뼈째 짓밟아 주마!']],
  l:[[0,'또 왔구나. 이번에는 꼭꼭 씹어 주마.'],[1,'이번에는 내가 씹을 차례야.']],w:[[0,'그 냄새, 기억난다. 두 번은 안 당한다!'],[1,'나도 네 맛을 기억해.']],e:'잘 먹겠습니다.'},
 hydra:{a:[[0,'내 알을 밟고 온 것이 너냐.'],[1,'알은 안 건드렸어. 여섯째를 찾으러 왔어.'],[0,'그 시끄러운 것? 머리들이 서로 먹겠다고 다투는 중이다.'],[1,'아직 살아 있구나! 제발 놓아줘.'],[0,'새끼를 굶기는 어미는 없다. 너까지 먹여야겠구나.']],
  l:[[0,'아직도 배가 덜 찼다. 마침 잘 왔구나.'],[1,'머리가 몇 개인지는 다 세어 놨어.']],w:[[0,'또 왔느냐. 새 머리가 더 굶주렸다.'],[1,'나도 그래.']],e:'잘 먹겠습니다. 알은 안 건드릴게.'},
 duo:{a:[['r','먹이다! 내가 먼저 봤어!'],['g','아니, 내가 먼저야!'],[1,'저기… 다섯째는 누가 먹었어?'],['r','당연히 내가 먹었지!'],['g','거짓말! 내가 먹었어!'],[1,'한 몸이잖아…. 됐어, 둘 다 때리면 되겠네.'],['r','뭐? 저 꼬맹이부터 먹자!']],
  l:[['r','또 왔다! 내 밥!'],['g','내 밥이라니까!'],[1,'오늘은 너희가 밥이야.']],w:[['r','지난번엔 네가 졌잖아!'],['g','너도 졌잖아!'],[1,'이번에도 사이좋게 져 줘.']],e:'잘 먹겠습니다. 싸우지 말고 똑같이 나눌게.'},
 knight:{a:[[0,'멈춰라. 이 무덤은 아무도 지나갈 수 없다.'],[1,'비켜 줘. 안에 넷째가 있어.'],[0,'넷째…. 그것이 내 이름이었나.'],[1,'아니야. 그건 네 이름이 아니라 내 가족이야.'],[0,'그렇다면 검으로 물어라. 지는 쪽이 이름을 내놓는다.']],
  k:[[0,'폐하…. 아니, 폐하는 내 손으로 묻었다.'],[1,'난 네 왕이 아니야. 넷째를 데리러 왔어.'],[0,'그 모습으로 내 앞에 선 죄, 검으로 묻겠다.']],
  l:[[0,'또 왔는가. 이번에는 이름을 대라.'],[1,'막내. 잘 기억해 둬.']],w:[[0,'또 왔는가, 막내. 이름은 기억해 두었다.'],[1,'그럼 한 번 더 겨루자.']],e:'잘 먹겠습니다. 이제 푹 쉬어.'},
 titan:{a:[[0,'……누가 내 겨울을 밟느냐.'],[1,'셋째가 네 얼음 속에 갇혀 있어. 녹여 줘.'],[0,'겨울이 녹으면 나도 사라진다. 그럴 수는 없다.'],[1,'나도 이대로 돌아갈 수는 없어.'],[0,'그렇다면 너도 얼음이 되어 곁에 남아라.']],
  l:[[0,'또 녹이러 왔구나. 작은 불씨야.'],[1,'이번에는 끝까지 녹일 거야.']],w:[[0,'겨울은 몇 번이고 돌아온다.'],[1,'봄도 그래.']],e:'잘 먹겠습니다. 이제 안 추울 거야.'},
 dragon:{a:[[0,'작은 배고픔이 여기까지 기어왔구나.'],[1,'이제 그렇게 작지 않아. 둘째를 돌려줘.'],[0,'그 불씨는 내 심장 곁에서 잘 타고 있다. 꺼내려면 내 심장을 뜯어야 할 거다.'],[1,'알려 줘서 고마워. 심장이구나.'],[0,'건방진 것. 재도 남기지 않겠다!']],
  l:[[0,'또 왔느냐. 이번에는 뼈까지 태워 주마.'],[1,'뜨거운 건 이제 익숙해.']],w:[[0,'네 배 속에서 타던 불이 그립구나.'],[1,'한 입 더 먹으러 왔어.']],e:'잘 먹겠습니다. 따뜻하네.'},
 hero:{a:[[0,'여기까지다, 굶주린 것아. 이 다리 뒤에 사람들이 있다.'],[1,'사람은 안 먹어. 지나가기만 할게.'],[0,'그 말을 믿었다가 모두를 잃은 적이 있다.'],[1,'목에 건 그 엄니…. 우리 어미 거야.'],[0,'…그렇다면 더더욱 보낼 수 없다. 검을 받아라!']],
  l:[[0,'또 너인가. 몇 번이고 막아 주마.'],[1,'몇 번이고 올 거야.']],w:[[0,'또 너인가. 이번에는 지지 않겠다.'],[1,'다친 데는 다 나았어?']],e:'응. 사람은 안 먹어. 이 빛만 가져갈게.'},
 elder:{a:[[0,'왔구나. 나도 너처럼 먹고 자랐다.'],[1,'이상해. 처음 보는데, 어디서 본 것 같아.'],[0,'먹을수록 배가 고프지? 나는 그 끝을 보았다.'],[1,'그래도 못 멈춰. 굶주림이 모두를 데리고 있어.'],[0,'그렇다면 네가 먹은 것까지 전부 내 것이다.']],
  l:[[0,'또 왔구나. 몇 번을 되감아도 끝은 같다.'],[1,'끝은 내가 정해.']],w:[[0,'또 왔구나. 먹어도 배는 차지 않는다.'],[1,'그래도 여기까지 왔어.']],e:'…고마워. 잘 먹겠습니다.'},
 hunger:{a:[[0,'…배고파.'],[1,'네가 삼킨 숲이랑 가족, 전부 돌려받으러 왔어.'],[0,'…먹어도 먹어도 배고파. 너도 그렇지?'],[1,'응. 하지만 나는 나눠 먹을 줄 알아.'],[0,'…그럼 너부터 줘.']],
  l:[[0,'…또 왔네. 배고파.'],[1,'이번에는 내가 먹을게.']],w:[[0,'…또 왔네. 배고파.'],[1,'알아. 끝까지 상대해 줄게.']],e:'잘 먹겠습니다. 이제 배 안 고플 거야.'}};
let bt=null,talked=false,endS=null,bkAt=0;makeGame.talk=true;
const btX=e=>e.c.titan?TITAN.wall:e.c.dragon?DRG.wall:e.c.hyd?e.x-34:e.x,btNear=()=>{const e=G.hold&&G.lord();return!!e&&Math.abs(btX(e)-G.p.x)<(e.c.hyd||e.c.lord||e.c.hung||e.c.titan||e.c.dragon?92:78)};
const btOn=()=>!!bt;
// 말 걸기: 처음이면 긴 대화, 다시 만나면 두세 줄
function btStart(){const e=G.lord();if(!e||bt)return;const D=BTALK[e.kind],n=G[{alpha:'alpN',lord:'lordN',hydra:'hydN',duo:'duoN',knight:'kniN',titan:'titN',dragon:'draN',hero:'herN',elder:'eldN',hunger:'hunN'}[e.kind]]||0;const L=n?D.w:G.lose[G.map.id]||tut['V:'+e.kind]?D.l:e.wight&&D.k||D.a;tut['V:'+e.kind]=true;tutSave();bt={L,i:0,t:0,k:e.kind,m:G.map.id,end:false};G.poke=false;held.clear();G.p.face=btX(e)>=G.p.x?1:-1;G.p.x=Math.min(G.p.x,Math.max(30,btX(e)-46));btSnd()}
function btEnd(e,s){const D=BTALK[e];if(!D)return;bt={L:e==='duo'?[['r','배고파….'],['g','나도….'],[1,D.e]]:[[0,s||D.d||'….'],[1,D.e]],i:0,t:0,k:e,m:G.map.id,end:true};btSnd()}
function btSnd(){const w=bt.L[bt.i][0];tone(w===1?'triangle':'sawtooth',w===1?620:130,w===1?760:96,w===1?.08:.22,w===1?.06:.09,w===1?{}:{form:[260,700],rev:.3});bt.b=0}
const btLen=()=>bt.L[bt.i][1].length/(bt.end?26:38);
function btNext(){if(!bt)return;if(bt.t<btLen()&&bt.t>.12){bt.t=btLen();return}if(bt.t<.12)return;if(++bt.i>=bt.L.length)return btDone();bt.t=0;btSnd()}
function btDone(){const q=bt;bt=null;held.clear();press.clear();for(const c of keyDn)if(mvOf(c)||keyset.b[c]==='atk')held.add(c);if(q.end)return;if(q.k==='elder')return c9Go('in',btGo);btGo()}
function btGo(){const e=G.lord();G.hold=false;G.poke=false;talked=true;C95.hs=0;if(e){e.t=0;G.p.inv=Math.max(G.p.inv,.8)}tone('sine',70,38,.7,.5,{rev:.5});G.shake=Math.max(G.shake,5)}
function btKey(c){if(c==='Escape')return btDone();if(!mvOf(c)&&c!=='Tab')btNext()}
function btStep(dt,I){if(bt&&(bt.m!==G.map.id||!bt.end&&!G.hold)){bt=endS=null}if(bt){bt.t+=dt;const n=Math.floor(Math.min(bt.t,btLen())*(bt.end?26:38)/3);if(n>bt.b){bt.b=n;const w=bt.L[bt.i][0],s=w===1?1:.45;if(w===1)snd(560+n%3*70,600,.03,'triangle',.022);else tone('square',(w==='g'?150:w==='r'?190:96)*(1+n%3*.12),80*s,.04,.03,{form:[300,800]})}if(bt.end&&bt.t>btLen()+2.6)btNext()}
 else if(G.hold&&run&&!win){if(G.poke||I.press.has('eat')&&btNear()){I.press.delete('eat');btStart()}G.poke=false}
 if(!bt&&endS&&killT<=0&&endS.k==='elder'&&!endS.c9&&G.phase==='play'&&G.p.hp>0){endS.c9=1;c9Go('out')}else if(!bt&&endS&&killT<=0){const q=endS;endS=null;if(G.phase==='play'&&G.p.hp>0)btEnd(q.k,q.s)}
 if(bt||killT>0){I.x=I.y=0;I.press=new Set;I.hold=false;G.p.inv=Math.max(G.p.inv,.4)}return I}
// 대화 상자: 화면 아래. 말하는 쪽 얼굴을 크게
function btDraw(){if(!bt)return;const[w,s]=bt.L[bt.i],e=G.lord(),me=w===1,W=Math.min(UW-24,474),H0=82,X=Math.round(UW/2-W/2),Y=UH-H0-6,k=Math.min(1,(bt.i?1:bt.t*6)),y=Y+Math.round((1-k)*30),n=me?KINDS[G.p.kind]?.name||'':w==='r'?'빨간 머리':w==='g'?'초록 머리':(Object.values(BOSSES).find(q=>q.k===bt.k)||{}).name||'',PX0=me?X+10:X+W-74,c=me?'#8fd3a0':'#ff9a8a';
 box(X,y,W,H0,'#0c1014');box(X+1,y+1,W-2,H0-2,me?'#6f9a7a':'#a0524a');box(X+3,y+3,W-6,H0-6,'#141d23');box(PX0-1,y+9,66,64,'#0c1014');box(PX0,y+10,64,62,me?'#2f5a56':'#4a1626');u.save();u.beginPath();u.rect(PX0,y+10,64,62);u.clip();const b=bt.t<btLen()?Math.floor(bt.t*9)%2:0;if(me)u.drawImage(face(G.p.kind==='gob'?'pup':G.p.kind,24),PX0+2,y+12-b,60,60);else{const f=bt.k==='elder'&&!bt.end?get('c9face',()=>{const c=cv(26,26);c.getContext('2d').drawImage(npC('cs9','qA0'),-10,0);return c}):bossFace(bt.k),z=Math.max(64/f.width,62/f.height);u.drawImage(f,Math.round(PX0+32-f.width*z/2),Math.round(y+72-f.height*z)-b,f.width*z,f.height*z)}u.restore();
 const TX=me?X+86:X+14,TW=W-104;T(n,TX,y+9,{f:11,c});const m=Math.floor(Math.min(bt.t,btLen()+1)*(bt.end?26:38)),R=T(s,-999,0,{f:11})<=TW?[s]:wrapH(s,TW);let q=0;R.forEach((r,i)=>{const v=r.slice(0,Math.max(0,m-q));q+=r.length;if(v)T(v,TX,y+28+i*16,{f:11,c:'#fffbe6'})});
 if(bt.t>=btLen()){const yy=y+H0-16+Math.round(Math.sin(clock*7)*1.5),xx=me?X+W-18:X+W-88;for(let i=0;i<4;i++)box(xx+i,yy+i,8-i*2,1,'#ffd84a')}if(!bt.end){T('Esc 건너뛰기',TX,y+H0-19,{f:9,c:'#7f8b88'})}hit(X,y,W,H0,()=>btNext())}
// 말을 걸 수 있을 때 보스 앞에 뜨는 표시
function btTip(){if(!G.hold||bt||win)return;const e=G.lord();if(!e||!btNear())return;const[X,Y]=bTop(e),k=UW/VW,c=keyOf('eat'),n=c?kname(c):'?',w=kw(n)*1+58,x0=Math.max(4,Math.min(UW-w-4,((e.c.titan||e.c.dragon?btX(e)-14:X)-camC)*k-w/2)),y0=Math.max(44,(Y+TOP+camY-26)*k)+Math.round(Math.sin(clock*4)*2);box(x0,y0,w,22,'#0c1014');box(x0+1,y0+1,w-2,20,'#d8c79a');box(x0+2,y0+2,w-4,18,'#1d2a30');keycap(n,x0+5,y0+3);T('말 걸기',x0+w-6,y0+5,{f:11,a:'r',c:'#ffe27a'});hit(x0,y0,w,22,()=>btStart())}
