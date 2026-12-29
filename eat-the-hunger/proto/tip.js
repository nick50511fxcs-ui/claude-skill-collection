// ---- 처음 만나는 순간에 한 번만 뜨는 안내 ----
// 본 안내(tut)는 저장과 따로 남겨, 껐다 켜도 다시 뜨지 않는다
const TKEY=KEY+'T',TKN=a=>{const c=keyOf(a);return c?kname(c):'?'};let tipOff=false,tipQ=[],tour=null;
function tutSave(){try{localStorage.setItem(TKEY,JSON.stringify(tut))}catch{}}
function tutLoad(){let s=null;try{s=JSON.parse(localStorage.getItem(TKEY))}catch{}if(s&&typeof s==='object'&&!Array.isArray(s))tut=s;
 // 기록이 없던 예전 저장도 지나온 차수로 이미 아는 것을 짐작한다
 const F=G.X,t=G.tier();if(G.kills>7)tut.mv=tut.atk=tut.roll=tut.bite=true;if(G.kills>60)tut.food=tut.pod=true;if(t>1||G.p.star)tut.grow=tut.ate=true;for(const m of MAPS)if(m.tier&&m.tier<t)tut[m.id]=true;tut[G.map.id]=true;if(t>8)tut.king=true;if(t>9)tut.deep=true;
 for(const k of G.p.eq)if(k)tut['sk:'+k]=true;if(F.pals.length)tut.tamed=true;if(Object.values(F.tree).some(n=>n>0))tut.tree=true;if(Object.values(F.alt).some(n=>n>0))tut.altar=tut['t:orb']=true;if(G.reb)tut['t:stone']=tut['t:shard']=tut.reb=true}
const tipOn=()=>!tipOff&&!G.tu&&!real&&G.phase==='play';
// 같은 제목의 알림이 떠 있으면 그 밑에 붙이고, 아니면 차례를 기다린다
function tip(k,a,b,ic,t=4.6){if(k){if(tut['t:'+k])return;/* 지금 카드를 못 띄우면 본 것으로 치지 않고 다음에 다시 부른다 */if(!cardOff&&LEARN[k]&&!tipOff&&!lSeen(k)&&(cardQ.length||!cardOk(k)))return;tut['t:'+k]=true;tutSave();if(!cardOff&&LEARN[k]){learn(k);return}}if(ban&&ban.a===a&&!ban.b){ban.b=b;ban.t+=t-1.6;ban.m=ban.t;ban.ic=ban.ic||ic;return}tipQ.push({k,a,b,ic,t})}let tipN=8;const SPRD=new Set(['thr','holdA','ctr','sweep']);
const orbCost=()=>Math.min(99,...Object.keys(ALTAR).map(k=>G.X.cost(k)||99));
function tipStep(){const p=G.p;if(p.st==='uq'||p.st==='wall')tut['uq:'+p.kind]=true;if(!tipOn()){tour=null;return}
 if(G.mi===HOME&&!tut['t:home']&&!tour)tourOn();
 if(G.inv.orb>0&&!tut['t:orb'])tip('orb','마핵',`${TKN('home')} 키로 굴에 가서 마핵 제단에서 능력치를 강화합니다`,icon16('orb'));
 if(G.inv.stone>0&&!tut['t:stone']){if(G.tier()>1||G.time>900)tip('stone','시간의 돌',G.tier()>1?`${TKN('reb')} 키로 환생할 수 있습니다. 환생하지 않아도 엔딩을 볼 수 있습니다`:'2차부터 환생할 때 사용합니다. 환생하지 않아도 엔딩을 볼 수 있습니다',icon16('stone'),5.4)}
 else if(G.inv.shard>0&&tut['t:stone']&&!tut['t:shard']&&!ban&&!tipQ.length)tip('shard','시간의 돌 조각','10개를 모으면 시간의 돌이 됩니다',icon16('shard'),3.6);
 if(Object.keys(p.ate).length&&!tut['t:ate16'])tip('ate16','포식 기록',`처음 포식하는 종류마다 능력을 하나 얻습니다. ${TKN('grow')} 키 성장 창에서 확인합니다`,icon22('eat'),5);
 if(G.map.tier>2&&!tut['t:sk16'])tip('sk16','새로운 먹이','3차부터는 몬스터마다 다른 스킬을 줍니다. 3번 포식하면 습득합니다',icon22('sk:spear'),5.2);
 if(G.tier()>8&&!tut['t:old9']&&!morph)tip('old9','과거 형태 변신',`${TKN('old')} 키로 12초 동안 과거 형태로 변신합니다. 굴의 형태 보관대에서 바꿀 수 있습니다`,icon22('old9'),5.6);
 if(G.map.id==='starf'&&!tut['t:dark9'])tip('dark9','떨어진 별밭','별빛 안의 적은 느려지고 받는 피해가 증가합니다',icon22('dark9'),4.6);
 if(G.X.star9?.length&&!tut['t:star9'])tip('star9','떨어진 별','공격해서 굴려 빈 별자리 3곳에 넣습니다. 넣은 자리는 밝아집니다',icon22('star9'),5);
 if(G.map.id==='temple'&&!tut['t:grav9'])tip('grav9','중력석','공격하면 주변의 적이 떠올랐다가 한꺼번에 떨어집니다',icon22('grav9'),4.8);
 if(G.map.id==='woods10'&&!tut['t:woods10'])tip('woods10',G.full?'돌아온 숲':'돌아온 숲',G.full?'돌아온 숲':'내가 태어난 숲입니다. 굶주림이 거의 다 먹어 치웠습니다',icon22('woods10'),5);
 if(G.oldN()>1&&G.tier()>9&&!tut['t:old10'])tip('old10','과거 형태 2개','10차부터는 굴의 형태 보관대에서 과거 형태를 2개까지 선택합니다',icon22('old9'),4.8);
 if(tipQ.length&&!ban&&!banL.length&&!tour&&!morph&&!seedF&&run&&!cutUp()){if(tipN>G.time+60)tipN=G.time;const i=tipQ.findIndex(q=>!SPRD.has(q.k)||G.time>tipN);if(i>=0){const q=tipQ.splice(i,1)[0];if(SPRD.has(q.k))tipN=G.time+15+q.t;banner(q.a,q.b,q.t,q.ic)}}}
// 진화가 끝나면 새 고유 스킬을 설명한다
function tipEvo(){const K=G.kind();if(tipOn()&&K.uq)tip('',K.uq,`${TKN('uq')} 키: ${K.ud}`,icon22('uq'),4.6)}
const uqNew=()=>G.kind().uq&&!(ban&&ban.a===G.kind().uq)&&(tipOff?!tut.uq:!tut['uq:'+G.p.kind]);
// 왕도의 성문: 한 번 떨어뜨려 볼 때까지 지렛대 앞에서 알려 준다
function hintGate(n){const p=G.p;if(tipOff||tut.gate||G.map.id!=='capital'||!G.gates||G.X.near()||G.food()||G.X.canTame())return null;const q=G.gates.find(q=>q.st==='up'&&q.t>1&&Math.abs(q.x+30-p.x)<72);if(!q)return null;return Math.abs(q.x+30-p.x)<30?n('atk','레버를 공격해 성문을 적 위로 떨어뜨리기'):{m:'right',f:q.x+30<p.x,s:'성문 레버: 적을 성문 아래로 유인한 뒤 공격하기'}}
// 마핵이 있는데 아직 제단을 써 보지 않았을 때
function hintOrb(n){const p=G.p;if(tipOff||tut.altar||G.inv.orb<orbCost())return null;if(G.mi===HOME){const q=G.X.near();return q&&!(q.w==='egg'&&!G.X.eggs.length)?null:{m:'right',f:558<p.x,s:'마핵 제단에서 능력치 강화하기'}}if(!G.map.cap||!G.X.canHome()||G.es.some(e=>G.live(e)&&e.aggro&&Math.abs(e.x-p.x)<70))return null;return n('home','굴의 마핵 제단에서 마핵으로 강화하기')}
// ---- 굴 첫 소개: 시설 다섯을 하나씩 비춘다 ----
const TOUR={nest:['tame','부하 보관소입니다. 데리고 다닐 부하를 선택하고, 남은 부하는 재료를 모읍니다'],pot:['pot','재료 3개를 넣어 요리합니다. 요리 효과는 10분 동안 지속됩니다'],egg:['egg','사냥터에서 훔친 알을 부화시킵니다. 부화하면 금색 부하가 됩니다'],mural:['mural','처치한 몬스터를 기록합니다. 100마리를 처치하면 그 적에게 주는 피해가 5% 증가합니다'],altar:['altar','마핵으로 능력치를 강화합니다. 강화한 능력치는 환생해도 유지됩니다']};
const TST=STN.filter(q=>TOUR[q[0]]);
function tourOn(){tour={i:0,t:0,a:0};ban=null;held.clear();press.clear()}
function tourEnd(){tour=null;tut['t:home']=true;tutSave();snd(392,523,.12,'triangle',.05)}
function tourGo(d){if(!tour||tour.t<.3)return;const i=tour.i+d;if(i<0)return;if(i>=TST.length)return tourEnd();tour.i=i;tour.t=0;snd(520+i*60,700+i*60,.09,'triangle',.05)}
function tourKey(c,a){if(c==='Escape')return tourEnd();if(DIR[c]==='l')return tourGo(-1);if(c==='Enter'||c==='Space'||c==='Tab'||a||DIR[c])tourGo(1)}
const tourX=()=>TST[tour.i][1];
function tourDraw(dt){if(!tour||G.phase!=='play')return;tour.t+=dt;tour.a=Math.min(1,tour.a+dt*4);const k=UW/VW,[w,X0,nm]=TST[tour.i],cx=(X0-camC)*k,A=tour.a;
 // 비추는 자리 밖은 어둡게: 가장자리는 세 단으로
 for(const[r,a]of[[74,.2],[66,.24],[58,.3]]){const l=Math.round(cx-r*k),q=Math.round(cx+r*k);u.globalAlpha=A;if(l>0)box(0,0,l,UH,`rgba(6,8,12,${a})`);if(q<UW)box(q,0,UW-q,UH,`rgba(6,8,12,${a})`)}
 const by=Math.round((w==='nest'||w==='egg'?TOP+84:w==='altar'?TOP+36:TOP+44)*k+Math.sin(clock*5)*3);u.globalAlpha=A;for(let i=0;i<7;i++){box(cx-8+i,by+i,17-i*2,2,'#14181c')}for(let i=0;i<5;i++)box(cx-6+i,by+i,13-i*2,1,'#ffd84a');
 const L=two(TOUR[w][1],330,11),W=430,H=84,x=Math.round(UW/2-W/2),y=12;box(x-1,y-1,W+2,H+2,'#14181c');box(x,y,W,H,'#d8c79a');box(x+1,y+1,W-2,H-2,'#14181c');box(x+2,y+2,W-4,H-4,'#1d2a30');
 box(x+12,y+14,48,48,'#14181c');box(x+13,y+15,46,46,'#ffd84a');box(x+14,y+16,44,44,'#2c3a40');u.drawImage(icon22(TOUR[w][0]),x+14,y+16,44,44);
 T(nm,x+74,y+9,{f:11,c:'#ffe27a'});L.forEach((s,i)=>T(s,x+74,y+26+i*15,{f:11}));
 for(let i=0;i<TST.length;i++){box(x+12+i*10,y+68,8,5,'#14181c');box(x+13+i*10,y+69,6,3,i<tour.i?'#b6f04a':i===tour.i?'#ffd84a':'#59615f')}
 const kx=x+W-172;keycap('Enter',kx,y+59);T(tour.i<TST.length-1?'다음':'끝',kx+36,y+64,{f:11});keycap('Esc',kx+82-6,y+59);T('건너뛰기',kx+116-(kw('Esc')<32?8:0),y+64,{f:11});u.globalAlpha=1}
// 안내 줄을 너비에 맞춰 나눈다: 두 줄을 고르게, 안 되면 세 줄
function wrapH(s,W){const w=t=>T(t,-999,0,{f:11}),A=s.split(' ');let best=null,m=1e9;for(let i=1;i<A.length;i++){const a=A.slice(0,i).join(' '),b=A.slice(i).join(' '),v=Math.max(w(a),w(b));if(v<m){m=v;best=[a,b]}}if(m<=W||A.length<3)return best||[s];const L=[''];for(const t of A){const q=(L[L.length-1]+' '+t).trim();if(w(q)>W&&L[L.length-1])L.push(t);else L[L.length-1]=q}return L}
