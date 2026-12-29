// 사냥 말고 할 일: 별 과제, 때리지 않는 사건, 숨은 방, 이름난 표적, 부하, 굴, 요리, 떠돌이, 마핵 강화, 진화 갈래.
// 화면과 분리되어 있어 자동 시험에서도 그대로 쓴다
const CAVE=18,HOME=19;
// 사냥터마다 숨은 길 두 곳. 포식 스킬이 열쇠이고, 없으면 여러 번 때려도 열린다
const HKEY={crack:{t:'boar',n:'금 간 벽',d:'땅울림으로 부수기'},gap:{t:'slime',n:'좁은 틈',d:'산성 침으로 녹이기'},scent:{t:'wolf',n:'덩굴로 막힌 길',d:'도약 할퀴기로 찢기'},sound:{t:'bat',n:'울리는 벽',d:'피의 음파로 무너뜨리기'}},HK=['crack','sound','gap','scent'],ROOMK=['stone','pot','spike','dark'],ROOMN={stone:'빛나는 발판',pot:'세 항아리',spike:'가시 길',dark:'캄캄한 방'};
const NEVT={egg:{name:'알 훔치기',t:45,s:'잠든 어미가 뒤척이면 움직이지 않기'},chase:{name:'도망치는 사냥감',t:40,s:'금색 사냥감을 쫓아가 잡기'},run:{name:'무너지는 길',t:40,s:'땅이 무너지기 전에 끝까지 달리기'},feud:{name:'두 무리의 전투',t:45,s:'한쪽을 공격하면 반대쪽의 아군이 됩니다'},cub:{name:'길 잃은 새끼',t:50,s:'어미에게 데려다주거나 잡아먹기'},fall:{name:'별똥별 받기',t:26,s:'별이 떨어질 자리에 먼저 도착하기'},dig:{name:'땅속의 보물',t:45,s:'울림이 빨라지는 곳을 찾아 땅 파기'},ball:{name:'바위 굴리기',t:50,s:'공격으로 바위를 굴려 구덩이에 넣기'},pen:{name:'새끼 무리 몰기',t:55,s:'뒤에서 몰아 울타리 안에 넣기'},cage:{name:'갇힌 몬스터',t:50,s:'병사들이 지키는 우리를 부수기'},race:{name:'먹기 시합',t:40,s:'먹보보다 많이 먹기'},drum:{name:'북소리 맞추기',t:45,s:'원이 북에 닿을 때 공격 키 누르기'}};
// 이름난 표적. g: 약점의 종류
const GIM={shell:{n:'단단한 껍질',d:'버섯 폭발이나 땅울림으로 껍질 깨기'},horde:{n:'부하 무리',d:'부하를 먼저 처치하기'},shade:{n:'그림자 걸음',d:'대쉬로 아슬아슬하게 피하면 넘어집니다'},glut:{n:'먹보',d:'삼키는 동안 공격해서 끊기'},charge:{n:'광폭한 돌진',d:'벽에 부딪히게 유도하기'},me:{n:'거울',d:'사라지면 뒤쪽을 조심하세요'}};
const NAMED={0:['점액 먹보','slime','glut'],1:['진흙 뒤집기','boar','charge'],2:['외눈 발톱','red','horde'],4:['썩은 껍질','rotten','shell'],6:['늪 그림자','swolf','shade'],7:['뼈 부르는 자','sold','horde'],9:['녹슨 거골','giantm','charge'],10:['황야의 큰입','lavam','glut'],11:['서리 껍질','icem','shell'],12:['뿔 부러진 왕','minom','charge'],14:['눈보라 발','yetim','shade'],15:['백 번 죽은 기사','dknm','horde'],20:['용암 껍질','lizm','shell'],21:['재를 먹는 자','fhoundm','glut'],24:['봉화지기','dollm','charge'],25:['성벽을 나는 자','griffm','horde'],27:['별 먹는 떼의 어미','starbug','horde'],28:['금 간 파수상','guard9','charge'],30:['숲을 삼킨 거인','etitan10','charge']};
// 재료의 맛: 살 m, 점액 g, 뼈 b, 혼 s, 불 f, 얼음 i
const FLA={m:'살',g:'점액',b:'뼈',s:'혼',f:'불',i:'얼음'},FLAV={wing:'m',tusk:'m',hide:'m',fang:'m',claw:'m',horn:'m',pelt:'m',mane:'m',scale:'m',plume:'m',silv:'b',lumi:'s',stard:'s',bfeat:'m',lode:'b',gnaw:'s',ftooth:'b',gel:'g',moss:'g',rot:'g',ven:'g',bone:'b',rust:'b',crest:'b',obsid:'b',soul:'s',rune:'s',core:'f',ember:'f',char:'f',dragon:'f',frost:'i',ice:'i'};
const DISH={mmm:['power','통구이','공격력 +15%'],ggg:['regen','젤리 푸딩','체력이 초당 0.6%씩 회복됩니다'],gmm:['speed','젤리 꼬치','이동 속도 +15%'],ggm:['luck','걸쭉한 스튜','25% 확률로 재료를 1개 더 얻습니다'],bmm:['guard','사골국','받는 피해 -15%'],bbm:['quick','골수 구이','고유 스킬 쿨타임 -20%'],bgm:['exp','섞어찌개','경험치 +25%'],bbb:['prey','뼈 과자','포식 가능한 적의 출현율이 1.6배로 증가합니다'],fmm:['fire','불고기','마무리 공격마다 불길이 폭발합니다'],ffm:['combo','매운탕','연속 처치 유지 시간이 2배로 늘어납니다'],iim:['chill','얼음 육회','공격한 적이 느려집니다'],ims:['soul','혼의 국','죽을 만큼의 피해를 한 번 버팁니다']},DISHK={};for(const k in DISH)DISHK[DISH[k][0]]=k;
const ALTAR={fang:['벼린 송곳니','공격력 +3%'],skin:['두꺼운 껍질','받는 피해 -2.5%'],uq:['빠른 맥박','고유 스킬 쿨타임 -4%'],legs:['긴 팔','공격 범위 +3%'],gut:['깊은 위장','회복량 +6%'],eye:['밝은 눈','포식 가능한 적 출현율 +10%']},AMAX=5;
// 진화 갈래: 가지마다 25레벨. 다섯 번째마다 갈림길이고 둘 중 하나만 고른다. 고르지 않은 쪽은 환생할 때까지 잠긴다
// 작은 칸 1점, 갈림길 3점. 한 차수에 7점을 얻으므로 10차까지 70점, 전체(105점)의 3분의 2만 열 수 있다
const TREE={hunt:{n:'사냥',c:'#ff7a5c',s:{a:'공격력 +2%',b:'공격 범위 +2%',c:'고유 스킬 피해 +3%'},o:'abca cabc abca cbac abcb',F:[[['칼바람','마무리 공격이 전방으로 바람 칼날을 날립니다','wave'],['끌어당김','마무리 공격이 주변의 적을 앞으로 끌어모읍니다','pull']],[['시체 폭발','적을 처치하면 20% 확률로 폭발합니다','burst'],['출혈','마무리 공격에 맞은 적이 4초 동안 출혈 피해를 입습니다','wound']],[['몰아치기','연속 처치 20번부터 공격 속도가 18% 증가합니다','rush'],['강력한 일격','0.8초 동안 공격을 멈추면 다음 공격 피해가 2.5배입니다','heavy']],[['메아리','고유 스킬을 쓰면 적이 모인 곳에 한 번 더 발동합니다','echo'],['빠른 회전','적을 처치할 때마다 고유 스킬 쿨타임이 0.4초 감소합니다','pulse']],[['마무리 일격','체력 30% 이하인 적에게 주는 피해 +50%','slay'],['거인 사냥','보스와 포식 가능한 적에게 주는 피해 +18%','giant']]]},
 live:{n:'생존',c:'#8adf6a',s:{a:'받는 피해 -2%',b:'이동 속도 +1%',c:'회복량 +5%'},o:'abca cabc abca cbac abcb',F:[[['연속 대쉬','대쉬를 연속으로 쓰면 두 번째는 거리가 늘고 무적이 됩니다','dash2'],['바람 타기','대쉬 후 2초 동안 이동 속도 25%, 공격 속도 12% 증가','after']],[['가시 반격','맞으면 주변의 적이 느려집니다','pay'],['가시 껍질','맞으면 가시가 돋아 주변의 적에게 피해를 줍니다','thorn']],[['단단한 피부','맞은 뒤 4초 동안 받는 피해가 30% 감소합니다','callus'],['흡혈','마무리 공격에 맞은 적 하나당 체력을 0.5% 회복합니다','leech']],[['버티기','체력이 35% 이하면 받는 피해가 35% 감소합니다','grit'],['분노','체력이 35% 이하면 공격력이 35% 증가합니다','spite']],[['불굴','죽을 만큼의 피해를 받아도 버팁니다. 쿨타임 60초','breath'],['완벽한 회피','아슬아슬하게 피하면 체력 5% 회복, 쿨타임 1.5초 감소','slip']]]},
 prey:{n:'포식',c:'#ffd84a',s:{a:'재료 +3%',b:'포식 가능한 적 출현율 +5%',c:'경험치 +3%'},o:'abca cabc abca cbac abcb',F:[[['덫니','물어뜯기로 처치한 적이 시체를 남길 확률이 증가합니다','bite'],['살코기','처치한 적이 고기를 떨어뜨릴 확률이 2배 이상 증가합니다','meat']],[['부하 추가','부하를 3마리까지 데리고 다닐 수 있습니다','pal3'],['단독 사냥','부하가 없으면 공격력 +12%, 이동 속도 +5%','lone']],[['식탐','시체를 먹으면 12초 동안 쿨타임이 2배 빨리 감소합니다','glut'],['잔칫날','시체를 먹으면 15초 동안 공격력이 25% 증가합니다','feast']],[['전리품 수집','포식 가능한 적과 보스에게서 재료를 2개 더 얻습니다','pick'],['소화','시체를 먹으면 20초 동안 체력이 초당 1%씩 회복됩니다','cud']],[['흡입','시체를 먹으면 주변의 적을 끌어당겨 물어뜯습니다','gorge'],['한입에 삼키기','포식 시간이 절반 이하로 줄고, 포식하는 동안 무적이 됩니다','swallow']]]}},TMAX=25,TFORK=i=>i%5===4,TCOST=i=>TFORK(i)?3:1,FKN={};
// L[i]: i번째 칸의 작은 능력 이름. 갈림길 칸은 F[(i-4)/5]의 두 갈래. FKN: 능력 → [가지, 갈림길 번호, 어느 쪽]
for(const b in TREE){const q=TREE[b],o=q.o.replace(/ /g,'');q.L=Array.from({length:TMAX},(_,i)=>TFORK(i)?null:q.s[o[i-Math.floor(i/5)]]);q.F.forEach((f,k)=>f.forEach((n,s)=>FKN[n[2]]=[b,k,s]))}
const FOLK={witch:{n:'늪의 노파',ask:'냄비에 넣을 재료 좀 나눠 주렴.',ok:'굴에 냄비를 걸어 두마.',gift:'요리 지속 시간이 15분으로 늘고 조합법 2개를 알려 줍니다',eat:'공격력이 6% 증가합니다'},smith:{n:'떠돌이 대장장이',ask:'마핵 하나만 보여 주게. 평생 소원일세.',ok:'자네 굴에 모루를 놓지.',gift:'마핵 강화 비용이 1개씩 감소합니다',eat:'받는 피해가 5% 감소합니다'},fox:{n:'여우 장수',ask:'배고파. 고기 두 점이면 뭐든 바꿔 줄게.',ok:'숨은 길은 내가 다 알아.',gift:'안 쓰는 재료를 필요한 재료로 바꿔 주고, 숨은 길을 지도에 표시합니다',eat:'이동 속도가 6% 증가합니다'},knight:{n:'늙은 기사',ask:'네 실력을 보고 싶군. 스물다섯을 연달아 베어 보게.',ok:'좋은 발놀림이다. 받아치는 법을 알려 주지.',gift:'아슬아슬하게 피한 뒤 3초 동안 공격력이 30% 증가합니다',eat:'고유 스킬 쿨타임이 8% 감소합니다'}};
const NESTC=[4,6,8],STN=[['nest',96,'둥지'],['pot',214,'화톳불'],['egg',330,'알 둥지'],['mural',446,'벽화'],['altar',558,'마핵 제단'],['old9',388,'형태 보관대']],SPOTN={witch:252,smith:596,fox:150,knight:484};
const PLATE=[[140,112],[140,160],[230,136],[320,112],[320,160]],POTS=[150,230,310],GEMS=[[150,116],[300,158],[392,112]];
function FUN(G,A){const{P,R,rng,clamp,ev,spawn,boom,hurtE,hurtP,set,live,dn,down,drop,gain,heal,vanish,K,MAPS,MOBS,CFG,MY,TIER,SKILL,setMap}=A;
const X={tk:{hid:0,evn:0,tgt:0,land:0,raid:0,old:0,cons:0,ctr:0,swp:0,cmb:0},hid:{},hidT:{},hidR:{},cave:null,trk:null,trkT:{},pals:[],mates:[],bask:{},eggs:[],dish:null,book:[],bek:{},alt:{},tree:{hunt:0,live:0,prey:0},pick:{hunt:[],live:[],prey:[]},pts:0,npc:{},who:null,npcT:140,named:{},rooms:0,evn:0,nest:0,back:0,pact:null,brT:0,glut:0,ripT:0,gT:0,hatched:0};
const al=k=>X.alt[k]||0,has=k=>{const[b,i,s]=FKN[k];return X.tree[b]>i*5+4&&X.pick[b][i]===s},CNT={},cnt=(b,t)=>{const n=X.tree[b],c=CNT[b+t];if(c&&c[0]===n)return c[1];let v=0;for(let i=0;i<n;i++){const q=TREE[b].L[i];if(q&&q.startsWith(t))v+=parseFloat(q.match(/[\d.]+/)[0])}CNT[b+t]=[n,v/100];return v/100},ds=k=>X.dish?.k===k,ate=k=>X.npc[k]===-1,res=k=>X.npc[k]===2;
const field=()=>G.map.cap>0&&!G.tu;X.field=field;X.res=res;const pow=k=>K().pow===k;X.scent=()=>res('fox')||pow('scent')||P.kind==='lighthouse'&&P.star>=4||G.recall('lighthouse');X.ate=ate;X.has=has;
// --- 능력치에 더해지는 값
X.atk=()=>(1+.03*al('fang'))*(1+cnt('hunt','공격력'))*(ds('power')?1.15:1)*(ate('witch')?1.06:1)*(X.ripT>0?1.3:1)*(X.fk.fe>0?1.25:1)*(P.hp<P.max*.35&&has('spite')?1.35:1)*(alone()?1.12:1);
const alone=()=>field()&&!X.mates.length&&has('lone');X.fk={fe:0,cu:0,af:0,ca:0,rest:0,ec:0,on:0,lc:0,lt:0};
X.def=()=>(X.fk.ca>0?.7:1)*(P.hp<P.max*.35&&has('grit')?.65:1)*(1-.025*al('skin'))*(1-cnt('live','받는'))*(ds('guard')?.85:1)*(ate('smith')?.95:1);
X.cd=()=>(1-.04*al('uq'))*(ds('quick')?.8:1)*(ate('knight')?.92:1);
X.uq=()=>1+cnt('hunt','고유');X.rg=()=>(1+.03*al('legs'))*(1+cnt('hunt','공격 범위'));X.heal=()=>(1+.06*al('gut'))*(1+cnt('live','회복'));
X.prey=()=>(1+.1*al('eye'))*(1+cnt('prey','포식'))*(ds('prey')?1.6:1)*(X.own?.()==='scent'?1.25:1);X.mat=()=>cnt('prey','재료')+(ds('luck')?.25:0)+(X.own?.()?.3:0);X.exp=()=>1+cnt('prey','경험치')+(ds('exp')?.25:0);
X.spd=()=>{let v=(1+cnt('live','이동'))*(X.fk.af>0?1.25:1)*(alone()?1.05:1)*(ds('speed')?1.15:1)*(ate('fox')?1.06:1);if(G.evt?.pits&&P.st!=='roll'&&!P.z)for(const q of G.evt.pits)if(Math.hypot(P.x-q[0],(P.y-q[1])*1.6)<17)v*=.45;return v*(X.slowT>0?.15:1)};
X.asp=()=>(X.fk.af>0?1.12:1)*(G.combo>=20&&has('rush')?1.18:1);X.combo=()=>ds('combo')?2:1;
X.pv=()=>K().sp*92*X.spd();
// 때린 피해에 곱하는 값. 벽화에 100마리를 새긴 종에게는 5% 더 아프다
// 진화 도감: 지금까지 거친 형태 7종마다 주는 피해 +1%
let hadC=null,hadK='';X.had=()=>{const k=G.seen.length+'.'+G.via.length+'.'+P.kind;if(k!==hadK||!hadC){hadK=k;hadC=new Set([...G.seen,...G.via,...(G.path0?.()||[]),P.kind])}return hadC};
X.hit=(e,by,crit)=>{let m=((X.bek[e.kind]||0)>=100?1.05:1)*(1+Math.floor(X.had().size/7)*.01)*(by==='p'?hitFk(e):1);if(by!=='p'&&by!==undefined&&G.evt?.k==='feud'&&G.evt.foe===undefined&&e.side!==undefined&&(by==='pod'||by==='mine')){G.evt.foe=e.side;ev('side',{x:e.x,y:e.y,id:G.evt.kind[1-e.side]})}if(by!=='p'&&e.side!==undefined&&G.evt?.k==='feud')m*=G.evt.foe===undefined?.15:e.side===G.evt.foe?(e.kind==='moss'||MOBS[e.kind].base==='slime'?.7:1.5):.3;if(by==='p'){if(ds('chill'))e.chill=Math.max(e.chill||0,1.2);if(e.st==='sleep')wake(e);const f=G.evt;if(f?.k==='feud'&&e.side!==undefined&&f.foe===undefined){f.foe=e.side;ev('side',{x:e.x,y:e.y,id:f.kind[1-e.side]})}}
 if(e.nm&&!dn(e)){if(e.g==='shell')m*=e.brk>0?1.25:.22;else if(e.g==='horde')m*=G.es.filter(o=>o.ho===e.id&&live(o)).length>1?.28:1;else if(e.g==='shade'||e.g==='charge')m*=.55;else if(e.g==='glut'&&e.gulp>0){e.gd=(e.gd||0)+1;m*=1.3}}return m};
X.ally=e=>e.side!==undefined&&G.evt?.foe!==undefined&&e.side!==G.evt.foe;
// --- 굴에 온 이들의 부탁: 한 번에 하나씩, 시간 제한 없음. 해내고 굴로 돌아와 보답을 받는다. 다음 부탁까지는 4분
const ASKT=240,ASKS={witch:[['eat',2,'포식 2번','recipe',1,'요즘 입맛이 없구나. 네가 먹고 온 이야기나 들려 다오.'],['cook',1,'냄비로 요리 1번','mat',6,'냄비가 식겠다. 뭐라도 끓여 보렴.'],['evn',1,'사냥터 이벤트 1번','food',3,'바깥이 시끄럽구나. 무슨 일인지 보고 오렴.']],
smith:[['tgt',1,'네임드 1마리','orb',1,'이름난 놈의 뼈로 망치를 만들고 싶네.'],['evn',1,'사냥터 이벤트 1번','mat',7,'땅이 자꾸 울리는군. 가서 좀 보고 오게.'],['hid',1,'숨은 방의 상자 1개','mat',10,'숨은 방에 좋은 쇠가 있다더군.']],
fox:[['hid',1,'숨은 방의 상자 1개','mat',11,'상자 냄새가 나. 네가 열면 나눠 줄게.'],['evn',1,'사냥터 이벤트 1번','mat',7,'재밌는 사건 하나만 보고 와. 이야기는 비싸게 살게.'],['eat',2,'포식 2번','food',4,'먹는 이야기 해 줘. 배고프단 말이야.']],
knight:[['perf',5,'아슬아슬하게 피하기 5번','mat',8,'공격을 종이 한 장 차이로 피해 보게.'],['combo',30,'연속 처치 30','mat',8,'이번에는 서른이다. 쉬지 말고 베게.'],['tgt',1,'네임드 1마리','orb',1,'강한 놈과 겨루고 오게. 그래야 는다.']]};
X.asks={};X.ask=k=>{const a=X.asks[k];if(!a||!res(k))return null;const q=ASKS[k][a.i%3];return{on:a.on,n:a.n,t:a.t,need:q[1],s:q[2],w:q[3],wn:q[4],say:q[5],ok:a.on&&a.n>=q[1]}};
X.askOn=k=>{if(!res(k))return;const a=X.asks[k]||(X.asks[k]={i:0,n:0,t:0,on:false});if(!a.on&&a.t<=0){a.on=true;a.n=0}};
X.askNew=k=>res(k)&&(!X.asks[k]||!X.asks[k].on&&X.asks[k].t<=0);
const prog=(k,v)=>{for(const w in X.asks){const a=X.asks[w],q=ASKS[w][a.i%3];if(!a.on||!res(w)||q[0]!==k||a.n>=q[1])continue;const o=a.n;a.n=Math.min(q[1],v===undefined?a.n+1:Math.max(a.n,v));if(a.n>=q[1])ev('askOk',{who:w});else if(a.n>o&&v===undefined)ev('askUp',{who:w,n:a.n,need:q[1],s:q[2]})}};X.prog=prog;
const lack=()=>{const s=TIER[G.tier()]?.S||{},L=[...new Set(Object.values(s).flatMap(q=>Object.keys(q)))].filter(q=>q!=='lv'&&q in G.inv);return L.length?L.sort((a,b)=>G.inv[a]-G.inv[b])[0]:'gel'};
X.askPay=k=>{const q=X.ask(k);if(!q?.ok)return false;if('ask'in G.feat)G.feat.ask++;const a=X.asks[k];let m=q.w,n=q.wn;if(m==='recipe'){const L=Object.keys(DISH).filter(d=>!X.book.includes(d));if(L.length){m=L[Math.floor(rng()*Math.min(4,L.length))];X.book.push(m);a.i++;a.on=false;a.n=0;a.t=ASKT;ev('askPay',{who:k,dish:m});return true}m='food';n=3}if(m==='mat')m=lack();G.inv[m]+=n;a.i++;a.on=false;a.n=0;a.t=ASKT;ev('askPay',{who:k,m,n});return true};
// --- 별 과제
X.TASK={3:['hid','숨은 방 1곳'],4:['evn','사냥터 이벤트 1번'],5:['tgt','네임드 1마리']};
X.TASKV={2:{3:['ctr','반격 5번',5]},3:{4:['swp','5마리 이상 동시 처치 3번',3]},4:{3:['cmb','연속 처치 50',50]},5:{4:['ctr','반격 8번',8]},6:{3:['swp','8마리 이상 동시 처치 3번',3]},7:{4:['cmb','연속 처치 100',100]}};X.swNeed=()=>G.tier()===6?8:5;
X.TASK8={3:['hid','숨은 방 1곳'],4:['land','거점 1곳 점령'],5:['raid','토벌대 1번 방어']};X.TASK9={3:['hid','숨은 방 1곳'],4:['old','과거 형태로 30마리 처치'],5:['cons','별자리 1개 완성']};X.TASK10={3:['evn','사냥터 이벤트 1번'],4:['old','과거 형태로 30마리 처치'],5:['tgt','네임드 1마리']};X.task=n=>{const q=(G.tier()===10?X.TASK10:G.tier()===9?X.TASK9:G.tier()===8?X.TASK8:{...X.TASK,...X.TASKV[G.tier()]})[n],m=q?.[2]||1;return q?{k:q[0],n:q[1],need:m,have:Math.min(m,X.tk[q[0]]||0),ok:(X.tk[q[0]]||0)>=m}:null};const needT=k=>{for(const n of[3,4,5]){const q=X.task(n);if(q?.k===k)return q.need}return 0};
const point=n=>{X.pts+=n;ev('point',{n})};X.point=point;
const did=k=>{prog(k);if(k==='raid'&&'raid'in G.feat)G.feat.raid++;X.tk[k]=(X.tk[k]||0)+1;const f=X.tk[k]===needT(k);if(k==='evn')X.evn++;if(f)ev('task',{id:k})};X.did=did;
// 갈림길이면 s(0 위, 1 아래)를 골라야 열린다
X.grow=(b,s)=>{const i=X.tree[b],c=TCOST(i);if(i>=TMAX||X.pts<c||TFORK(i)&&s!==0&&s!==1)return false;X.pts-=c;X.tree[b]++;if(TFORK(i))X.pick[b][(i-4)/5]=s;ev('branch',{b,i,id:TFORK(i)?TREE[b].F[(i-4)/5][s][2]:null});return true};
X.canGrow=()=>Object.keys(TREE).some(b=>X.tree[b]<TMAX&&TCOST(X.tree[b])<=X.pts);
// --- 지도에 들어설 때
const seed=mi=>[Math.round(MAPS[mi].w*.27),Math.round(MAPS[mi].w*.71)].map(x=>MAPS[mi].u&&Math.abs(x-MAPS[mi].ux)<70?MAPS[mi].ux+(x<MAPS[mi].ux?-95:95):x);
// 끝낸 방은 HIDT초 뒤 다른 시험으로 다시 숨는다. hidT: 다시 숨을 때, hidR: 몇 번째 방인지
const HIDT=180;X.dOpen=q=>q.s===1||q.s===2&&pow('seal');X.doors=()=>{if(!field())return[];const L=X.hid[G.mi]||(X.hid[G.mi]=[0,0]);return seed(G.mi).map((x,i)=>{const n=G.mi*2+i,id=G.mi+'_'+i;if(L[i]>1&&(X.hidT[id]=X.hidT[id]||G.time+HIDT)<=G.time&&Math.abs(P.x-x)>110){L[i]=0;X.hidT[id]=0;X.hidR[id]=(X.hidR[id]||0)+1}const r=X.hidR[id]||0;return{x,i,k:HK[(n+(G.mi>>1)+r)%4],room:ROOMK[(n+(G.mi>>2)+r)%4],s:L[i]}})};
X.map=i=>{X.mates=i===CAVE||i===HOME?[]:X.mates.filter(m=>m.q.tmp>0);for(const m of X.mates){m.x=P.x;m.y=P.y}X.who=null;X.trk=null;X.slowT=0;G.hush=G.thin=false;if(i===CAVE||i===HOME){landIn();if(i===CAVE)room();return}if(field()){placeTrack();summon()}landIn()};
const team=()=>X.pals.filter(q=>q.on).slice(0,X.tmax());X.team=team;X.tmax=()=>(has('pal3')?3:2)+(P.kind==='deadking'&&P.star>=4?1:0);
function summon(){X.mates=X.mates.filter(m=>m.q.tmp>0&&field()).concat(team().map((q,i)=>({q,k:q.k,c:MOBS[q.k],type:MOBS[q.k].base,x:clamp(P.x-P.face*(22+i*16),20,G.map.w-20),y:clamp(P.y+(i%2?14:-12),CFG.Y0,CFG.Y1),z:0,face:P.face,st:'move',t:0,cool:R(.3,1.2),ph:i*2.1,run:false,size:.8})))}X.summon=summon;
// 발자국 세 곳을 따라가면 이름난 표적이 나타난다
// 첫 별을 올리기 전에는 새 요소를 한꺼번에 내놓지 않는다
X.raw=()=>G.tier()===1&&P.star<2&&!G.reb;
function placeTrack(){const d=NAMED[G.mi];if(X.raw()||!d||!MOBS[d[1]]||(X.trkT[G.mi]||0)>G.time||G.map.tier&&G.map.tier>G.tier())return;let x=0;for(let i=0;i<20;i++){x=R(80,G.map.w-80);if(Math.abs(x-P.x)>170)break}X.trk={n:0,x,y:R(112,162),t:0}}
function nextTrack(){const q=X.trk;q.n++;ev('track',{x:q.x,y:q.y,n:q.n});if(q.n>=(pow('scent')?2:3)){X.trk=null;return arise(q)}const s=q.x<G.map.w/2?1:-1,f=rng()<.72?s:-s;q.f=f;q.x=clamp(q.x+f*R(150,250),50,G.map.w-50);q.y=R(110,164)}
function arise(q){const[n,k,g]=NAMED[G.mi],s=q.x>G.map.w/2?-1:1,e=spawn(k,clamp(q.x+s*60,50,G.map.w-50),MY,{boss:true,size:1.7,aggro:true});e.nm=n;e.g=g;e.hp=e.max=e.max*(g==='shell'||g==='horde'?.42:.55);e.cool=1.4;e.gT=5;e.brk=0;if(g==='horde')minions(e);ev('named',{e,n,g});return e}
function minions(e){for(let i=0;i<5;i++){const o=spawn(e.kind,clamp(e.x+R(-50,50),30,G.map.w-30),clamp(e.y+R(-26,26),CFG.Y0,CFG.Y1),{aggro:true,size:.8});o.ho=e.id}ev('call',{x:e.x,y:e.y})}
function stepNamed(e,dt){if(!live(e))return;e.brk=Math.max(0,(e.brk||0)-dt);const see=(k,r)=>G.ev.some(q=>q.k===k&&Math.hypot((q.x??P.x)-e.x,((q.y??P.y)-e.y)*1.3)<r);
 if(e.g==='shell'&&!(e.brk>0)&&(see('boom',62)||P.st==='quake'&&see('quake',74)||P.st==='bs'&&see('slam',30))){e.brk=7;ev('shellBrk',{x:e.x,y:e.y})}
 if(e.g==='horde'&&!e.h2&&e.hp<e.max*.5){e.h2=true;minions(e)}
 if(e.g==='shade'&&!dn(e)){if(see('perfect',64)){down(e);ev('gimmick',{x:e.x,y:e.y})}else if((e.gT-=dt)<=0&&e.st==='move'){e.gT=R(4,6);const x0=e.x,y0=e.y;e.x=clamp(P.x-P.face*42,30,G.map.w-30);e.y=clamp(P.y,CFG.Y0,CFG.Y1);e.face=P.x>=e.x?1:-1;e.cool=.15;ev('blink',{x0,y0,x:e.x,y:e.y})}}
 if(e.g==='glut'&&!dn(e)){if(e.gulp>0){e.gulp-=dt;e.cool=1;if((e.gd||0)>=5){e.gulp=0;down(e);ev('gimmick',{x:e.x,y:e.y})}else if(e.gulp<=0){e.hp=Math.min(e.max,e.hp+e.max*.1);ev('gulped',{x:e.x,y:e.y})}}else if((e.gT-=dt)<=0&&e.st==='move'){e.gT=R(6,8);e.gulp=2.4;e.gd=0;ev('gulp',{x:e.x,y:e.y})}}
 if(e.g==='charge'&&e.st==='rest'&&e.t<.05&&(e.x<29||e.x>G.map.w-29)){down(e);G.shake=8;ev('gimmick',{x:e.x,y:e.y})}}
// --- 때리지 않는 사건
const EVT0={run:2,race:2,moon:2,egg:3,feud:3,pen:4,drum:4};X.evOk=k=>G.reb>0||(EVT0[k]||1)<=(G.map.tier||1);
X.evs=()=>{const L=X.raw()?['chase','cub','fall','race']:['egg','chase','run','feud','cub','fall','dig','ball','pen','race','drum',...(G.map.tier===8?['cage','cage']:[])];const A=L.filter(k=>X.evOk(k)&&k!==G.evtLast&&k!==X.lastEv&&!(k==='fall'&&G.map.id==='crypt')&&!(G.map.tier===8&&(k==='feud'||k==='egg'&&G.map.id==='border'))),r=X.recEv.slice(-Math.min(6,Math.floor(new Set(A).size*.6))),N=A.filter(k=>!r.includes(k));return N.length?N:A};X.recEv=[];const beastM=()=>G.map.mob.filter(q=>!MOBS[q[0]].man);
// 무너지는 길: 끝까지 달린 뒤 반대쪽에서 한 번 더 덮쳐 온다
function runLeg(E,f){const W=G.map.w;E.s=f;E.x0=P.x-f*150;E.front=E.x0;E.end=f>0?Math.min(W-36,P.x+640):Math.max(36,P.x-640);E.v=X.pv()*.72;E.age=0;E.rocks=[];E.gems=[];for(let i=1,x=P.x+f*95;(E.end-x)*f>50;i++,x+=f*74){const l=Math.floor(rng()*3),y=[112,136,160];E.rocks.push([x+R(-8,8),y[l]]);if(i%2)E.rocks.push([x+R(-8,8),y[(l+1)%3]]);E.gems.push([x+R(-10,10),y[(l+2)%3]])}}
X.start=k=>{X.recEv.push(k);if(X.recEv.length>9)X.recEv.shift();const W=G.map.w,s=P.x<W/2?1:-1,E=G.evt={k,t:NEVT[k].t,n:true,s};X.lastEv=k;const calm=()=>{for(const e of G.es)if(live(e)&&!e.boss)e.aggro=false,e.prey=null;G.hush=/^(egg|drum|run|race|feud)$/.test(k);G.thin=!G.hush&&k!=='ball'};
 if(k==='egg'){calm();const x=clamp(P.x+s*205,70,W-70),e=spawn(G.map.boss,x,MY-8,{size:1.45});e.st='sleep';e.mom=true;e.hp=e.max=e.max*5;e.cool=1;e.face=-s;E.id=e.id;E.nest=[x-s*30,MY+20];E.hole=[clamp(P.x,60,W-60),MY];E.ph='sleep';E.pt=1.6;E.noise=0;E.eggs=3}
 if(k==='chase'){calm();const m=beastM().find(q=>MOBS[q[0]].base==='wolf')||beastM()[0],e=spawn(m[0],clamp(P.x+s*110,40,W-40),MY,{size:.95});e.gold=true;e.st='flee';e.hp=e.max=1e9;E.left=3;e.tire=2;E.id=e.id;E.pits=[];for(let i=0;i<Math.round(W/190);i++)E.pits.push([clamp(70+i*190+R(-50,50),40,W-40),R(108,166)])}
 if(k==='run'){calm();E.got=0;E.leg=1;runLeg(E,W-P.x>P.x?1:-1)}
 if(k==='feud'){const L=G.map.mob.filter(q=>MOBS[q[0]].base!=='bat'),a=L[0][0],b=(L[1]||G.map.mob[1])[0],x=clamp(P.x+s*150,110,W-110);E.kind=[a,b];G.hush=true;for(let i=0;i<14;i++){const d=i%2,e=spawn([a,b][d],x+(d?44:-44)+R(-20,20),R(106,168),{});e.elite=e.fierce=false;e.side=d;e.child=true;e.hp=e.max=MOBS[e.kind].hp*(G.map.tough||1)*1.8;e.cool=R(.2,1.4)}}
 if(k==='fall'){calm();E.q=[];E.no=0;E.got=0;E.nx=1.6;E.all=9;E.need=5}
 if(k==='ball'){calm();const f=W-P.x>P.x?1:-1;E.s=f;E.b={x:clamp(P.x+f*70,50,W-50),y:MY,vx:0,vy:0,a:0};E.at=[clamp(P.x+f*R(330,400),46,W-46),R(114,160)];E.got=0;E.hits=0;E.pd=false}
 if(k==='pen'){calm();const f=W-P.x>P.x?1:-1;E.s=f;E.at=[clamp(P.x+f*R(205,255),70,W-70),MY-5];E.in=0;E.all=8;E.need=6;const m=(beastM().find(q=>MOBS[q[0]].base!=='bat')||beastM()[0])[0];E.ids=[];for(let i=0;i<8;i++){const c=spawn(m,clamp(P.x+f*(58+i%3*30),40,W-40),104+i*7,{size:.55});c.cub=true;c.st='lamb';c.elite=false;c.hp=c.max=1e9;c.dx=0;c.dy=0;E.ids.push(c.id)}}
 if(k==='race'){calm();E.me=0;E.you=0;E.left=18;E.f=[];E.nx=0;const m=(beastM().find(q=>MOBS[q[0]].base!=='bat')||beastM()[0])[0],c=spawn(m,clamp(P.x+s*70,40,W-40),MY,{size:1.35});c.cub=true;c.st='rival';c.elite=false;c.hp=c.max=1e9;c.stn=0;E.id=c.id;for(let i=0;i<8;i++)food7(E)}
 if(k==='drum'){calm();E.at=[clamp(P.x+s*70,60,W-60),128];E.q=[];let t=1.3;const n=16;for(let i=0;i<n;i++){E.q.push({T:t,r:0});t+=i%4===3&&i>3?.32:.62-i*.012}E.tt=0;E.on=false;E.got=0;E.need=10}
 if(k==='cage'){const x=clamp(P.x+s*R(190,240),70,W-70);E.at=[x,132];E.hp=6;E.who=CAGE8[Math.floor(rng()*CAGE8.length)];for(let i=0;i<4;i++){const e=spawn(i===3?'xbowm':'silverm',clamp(x+[-34,34,-14,20][i],30,W-30),[128,132,154,158][i],{});e.herd=true;e.elite=e.fierce=false;e.wx=e.x;e.wy=e.y;e.wt=9}}
 if(k==='dig'){calm();let x=P.x;for(let i=0;i<30&&Math.abs(x-P.x)<110;i++)x=clamp(P.x+R(-330,330),40,W-40);E.at=[x,R(108,166)];E.tries=3;E.holes=[];E.pl=.6;E.cd=0}
 if(k==='cub'){calm();const m=beastM().find(q=>MOBS[q[0]].base!=='bat')[0],c=spawn(m,clamp(P.x+s*46,40,W-40),MY,{size:.6});c.cub=true;c.st='cub';c.hp=c.max=1e9;E.id=c.id;const f=W-P.x>P.x?1:-1,x=clamp(P.x+f*R(360,460),60,W-60),e=spawn(m,x,MY-6,{size:1.45});e.mom=true;e.st='wait';e.hp=e.max=e.max*5;E.mom=e.id;E.at=[x,MY-6];E.s=f;E.amb=2}};
const CLR={pen:1,race:200,drum:125};
function food7(E){const W=G.map.w;let x=0,y=0;for(let i=0;i<20;i++){x=clamp(P.x+R(-185,185),34,W-34);y=R(106,168);if(Math.hypot(x-P.x,y-P.y)>34&&E.f.every(q=>q.d||Math.hypot(q.x-x,q.y-y)>26))break}E.f.push({x,y,t:0})}
function wake(e){if(e.st!=='sleep')return;set(e,'move');e.aggro=true;e.mad=e.hunt=true;e.cool=.6;G.hush=false;ev('wake',{x:e.x,y:e.y});if(G.evt?.k==='egg')G.evt.ph='awake'}
const evt=()=>G.evt?.n?G.evt:null,byId=i=>G.es.find(e=>e.id===i&&!e.gone),gift=(n,x,y)=>{const L=G.map.mob.map(m=>MOBS[m[0]].mat);X.gf=(X.gf||0)+n*CFG.MAT;for(let i=0;X.gf>.999;i++,X.gf--)drop({x,y},L[i%L.length])};X.gift=gift;
function end(win,o={}){const E=G.evt;if(!E)return;G.hush=G.thin=false;for(const e of G.es)if((e.mom||e.cub||e.gold||e.side!==undefined)&&live(e)&&!o.keep)vanish(e);if(win)did('evn');A.endEvent(win)}X.end=end;
function stepEvt(dt,I){const E=evt();if(!E)return;const mv=!!(I.x||I.y)||P.st==='roll';if(E.t<=0)return E.k==='pen'&&E.in>=E.need?penEnd(E):end(false);
 if(E.k==='egg'){const m=byId(E.id);if(!m&&!E.got&&E.ph!=='awake')return end(false);const near=m&&Math.hypot(P.x-m.x,(P.y-m.y)*1.3)<118;
  if(E.ph!=='awake'){m.st='sleep';E.pt-=dt;if(E.pt<=0){E.ph=E.ph==='sleep'?'stir':E.ph==='stir'?'look':'sleep';E.pt=E.ph==='sleep'?R(1.5,2.5):E.ph==='stir'?.7:1.05;ev(E.ph,{x:m.x,y:m.y})}if(near&&(E.ph==='look'&&mv||/^(a\d|bite|uq|quake|screech|bs|pounce)$/.test(P.st)))E.noise+=dt*(pow('hide')?.3:1)*(E.ph==='look'&&mv?1.5:1.1);else E.noise=Math.max(0,E.noise-dt*.12);if(E.noise>=1){wake(m)}if(E.got&&(E.wake-=dt)<=0)wake(m)}
  if(E.got){if(P.st==='hurt'&&!E.lost){E.got=false;E.lost=true;E.nest=[P.x,P.y];ev('eggDrop',{x:P.x,y:P.y})}else if(Math.hypot(P.x-E.hole[0],(P.y-E.hole[1])*1.4)<20){if(X.eggs.length<3)X.eggs.push({k:beastM()[Math.floor(rng()*beastM().length)][0],t:0});else drop(P,'orb');ev('eggIn',{x:P.x,y:P.y});return end(true)}}}
 if(E.k==='chase'){const e=byId(E.id);/* 세 번 때려야 잡힌다: 맞을 때마다 멀리 달아난다 */if(e&&live(e)&&!e.hop&&E.left>1&&e.hp<e.max){E.left--;const s=e.x>=P.x?1:-1,W=G.map.w,b=P.x+s*170;e.hop={t:0,a:e.x,b:b>50&&b<W-50?b:clamp(P.x-s*170,50,W-50)};gift(1,e.x,e.y);ev('gotcha',{x:e.x,y:e.y,n:3-E.left});e.hp=e.max=E.left>1?1e9:1}else if(e&&e.hop&&live(e)&&e.max>1)e.hp=e.max;if(!e||!live(e)){if(e||E.caught){drop(e||P,'orb');gift(6,(e||P).x,(e||P).y);return end(true)}return end(false)}}
 if(E.k==='run'){E.age=(E.age||0)+dt;E.v=X.pv()*Math.min(.9,.62+E.age*.03);E.front+=E.s*E.v*dt;X.slowT=Math.max(0,(X.slowT||0)-dt);for(const e of G.es)if(live(e)&&(E.front-e.x)*E.s>0){vanish(e);ev('swept',{x:e.x,y:e.y})}
  for(const q of E.rocks)if(!q.hit&&P.st!=='roll'&&Math.abs(P.x-q[0])<12&&Math.abs(P.y-q[1])<11){q.hit=true;X.slowT=.45;ev('bump',{x:q[0],y:q[1]})}for(const q of E.gems)if(!q.got&&Math.hypot(P.x-q[0],(P.y-q[1])*1.3)<15){q.got=true;E.got++;ev('gem',{x:q[0],y:q[1],n:E.got})}
  if((E.front-P.x)*E.s>-4){P.inv=0;P.hp=Math.max(1,P.hp-P.max*.18);P.inv=1.4;set(P,'hurt');P.kx=E.s*180;ev('buried',{x:P.x,y:P.y});X.slowT=0;return end(false)}
  if((P.x-E.end)*E.s>=0){X.slowT=0;if(E.leg<2){E.leg=2;E.t=Math.max(E.t,26);gift(4,P.x,P.y);runLeg(E,-E.s);ev('turn7',{x:P.x,y:P.y,s:E.s});return}gift(8+Math.min(14,E.got),P.x,P.y);return end(true)}}
 if(E.k==='feud'){const S=[0,1].map(d=>G.es.filter(e=>e.side===d&&!e.gone&&e.st!=='dying'));E.n0=S[0].length;E.n1=S[1].length;for(const d of[0,1])for(const e of S[d]){const t=byId(e.prey);if(!t||!live(t)){let b=null,l=1e9;for(const o of S[1-d]){const q=Math.hypot(o.x-e.x,o.y-e.y);if(q<l){l=q;b=o}}e.prey=b?b.id:null}e.aggro=false;if(E.foe===d&&Math.abs(e.x-P.x)<60&&e.ph%2<1){e.prey=null;e.aggro=true}}
  if(!S[0].length||!S[1].length){const w=S[0].length?0:1;if(E.foe===1-w){X.pact={k:E.kind[w],t:75};G.lastPal=null;const got=join(E.kind[w],false);if(!got)gift(8,P.x,P.y);ev('pact',{id:E.kind[w],got});return end(true)}return end(false)}}
 if(E.k==='fall'){if(E.no<E.all&&(E.nx-=dt)<=0){const T=1.7-E.no*.055,r=X.pv()*T*.7,a=R(0,6.28),d=R(.35,1)*r;E.q.push({x:clamp(P.x+Math.cos(a)*d,30,G.map.w-30),y:clamp(P.y+Math.sin(a)*d*.5,106,168),t:0,T});E.no++;E.nx=1.45-E.no*.04}
  for(const q of E.q)if(!q.d&&(q.t+=dt)>=q.T){q.d=1;const hit=Math.hypot(P.x-q.x,(P.y-q.y)*1.3)<21;if(hit){q.d=2;E.got++;gift(1,q.x,q.y)}ev('starHit',{x:q.x,y:q.y,ok:hit,n:E.got})}E.q=E.q.filter(q=>!q.d);
  if(E.no>=E.all&&!E.q.length){if(E.got>=E.need){gift(E.got,P.x,P.y);if(E.got>=8)drop(P,'orb');return end(true)}return end(false)}}
 if(E.k==='ball')stepBall(E,dt);if(E.k==='cage')stepCage(E,dt);
 if(E.k==='pen'){let n=0;for(const i of E.ids){const c=byId(i);if(c?.pen)n++}if(n>E.in){E.in=n;ev('penIn',{x:E.at[0],y:E.at[1],n})}if(E.in>=E.all)return penEnd(E)}
 if(E.k==='race'){const c=byId(E.id);if(!c)return end(false);for(const q of E.f)if(!q.d){q.t+=dt;if(q.t>.3&&Math.hypot(P.x-q.x,(P.y-q.y)*1.3)<14+Math.max(0,G.tier()-4)*3){q.d=1;E.me++;ev('bite7',{x:q.x,y:q.y,n:E.me})}else if(!(c.stn>0)&&Math.hypot(c.x-q.x,(c.y-q.y)*1.3)<13+Math.max(0,G.tier()-4)*1.5){q.d=2;E.you++;c.eat7=.3;ev('bite7',{x:q.x,y:q.y,n:E.you,r:true})}}E.f=E.f.filter(q=>!q.d);while(E.left>0&&E.f.length<8){E.left--;food7(E)}
  if(!E.f.length&&E.left<=0){if(E.me>E.you){gift(Math.min(12,E.me),P.x,P.y);drop(P,'food');drop(P,'food');ev('heal',{n:Math.round(heal(P.max*.25))});return end(true)}return end(false)}}
 if(E.k==='drum')stepDrum(E,dt,I);
 if(E.k==='dig'){E.cd=Math.max(0,E.cd-dt);const d=Math.hypot(P.x-E.at[0],(P.y-E.at[1])*1.4);if((E.pl-=dt)<=0){E.pl=clamp(d/210,.14,1.15);ev('sniff',{x:P.x,y:P.y,q:clamp(1-d/240,0,1)})}}
 if(E.k==='cub'){const c=byId(E.id),m=byId(E.mom);if(!c||!m)return end(false);if(E.amb&&(P.x-(E.at[0]-E.s*(E.amb===2?290:150)))*E.s>0){E.amb--;const k=G.map.mob[E.amb%G.map.mob.length][0];for(let i=0;i<3;i++)spawn(k,clamp(P.x+E.s*(70+i*12),30,G.map.w-30),R(106,166),{aggro:true,size:.9});ev('call',{x:P.x+E.s*70,y:P.y})}
  if(Math.hypot(c.x-m.x,(c.y-m.y)*1.2)<34||Math.hypot(c.x-E.at[0],(c.y-E.at[1])*1.2)<28){gift(10,m.x,m.y);drop(m,'food');drop(m,'food');ev('reunite',{x:m.x,y:m.y});return end(true)}}}
// 바위 굴리기: 때리면 굴러가고, 굴러가는 바위에 치인 적은 크게 다친다
const hitting=()=>/^(a\d|bite|uq|quake|bs|pounce|screech)$/.test(P.st)&&(P.did||P.st==='uq'&&P.t>.14);
function stepBall(E,dt){const b=E.b,W=G.map.w,sw=hitting()||P.st==='uq'&&Math.hypot(b.x-P.x,b.y-P.y)<28;if(sw&&!E.pd){const dx=b.x-P.x,dy=b.y-P.y;if(dx*P.face>-12&&Math.abs(dx)<(P.st==='uq'||P.st==='quake'?70:46)&&Math.abs(dy)<24){const v=P.st==='a3'?185:/^a/.test(P.st)?115:215;b.vx=P.face*v;b.vy=clamp(dy*5,-75,75);E.hits++;G.shake=4;ev('ballHit',{x:b.x,y:b.y,f:P.face,v})}}E.pd=sw;
 const d=Math.hypot(b.x-P.x,(b.y-P.y)*1.3);if(d<20&&P.st!=='roll'){const s=b.x>=P.x?1:-1;b.vx+=s*dt*260;b.vy+=(b.y-P.y)*dt*9;b.vx=Math.abs(b.vx)<62?b.vx:b.vx-(s*dt*260)}
 b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx*dt/12;const k=Math.exp(-1.25*dt);b.vx*=k;b.vy*=Math.exp(-2.2*dt);if(b.x<30||b.x>W-30){b.x=clamp(b.x,30,W-30);b.vx*=-.7;ev('ballWall',{x:b.x,y:b.y})}if(b.y<CFG.Y0+4||b.y>CFG.Y1-3){b.y=clamp(b.y,CFG.Y0+4,CFG.Y1-3);b.vy*=-.6}
 if(Math.abs(b.vx)>70)for(const e of[...G.es])if(live(e)&&!e.boss&&!e.cub&&!(e.bT>G.t)&&Math.hypot(e.x-b.x,(e.y-b.y)*1.3)<19){e.bT=G.t+.5;E.got++;hurtE(e,Math.max(G.atk()*2.4,e.max*.55),30,Math.sign(b.vx),'p',true);e.kx=Math.sign(b.vx)*160;ev('bowl',{x:e.x,y:e.y,n:E.got})}
 const h=Math.hypot(b.x-E.at[0],(b.y-E.at[1])*1.35);if(h<34&&Math.abs(b.vx)<260){b.vx+=(E.at[0]-b.x)*dt*9;b.vy+=(E.at[1]-b.y)*dt*9}if(h<14&&Math.abs(b.vx)<200){gift(9+Math.min(9,E.got),E.at[0],E.at[1]);if(E.t>24)drop({x:E.at[0],y:E.at[1]},'orb');ev('ballIn',{x:E.at[0],y:E.at[1]});return end(true)}}
function penEnd(E){gift(4+E.in*2,P.x,P.y);if(E.in>=E.all){if(X.eggs.length<3){X.eggs.push({k:byId(E.ids[0])?.kind||G.map.mob[0][0],t:0});ev('eggIn',{x:E.at[0],y:E.at[1]})}else drop(P,'orb')}end(true)}
// 북소리: 북 앞에 서면 시작한다. 고리가 북에 닿는 순간 공격 키
function stepDrum(E,dt,I){const d=Math.hypot(P.x-E.at[0],(P.y-E.at[1]-12)*1.3);if(!E.on){if(d<44&&(P.st==='idle'||P.st==='walk')){E.on=true;E.t=Math.max(E.t,16);P.face=E.at[0]>=P.x?1:-1;ev('drumGo',{x:E.at[0],y:E.at[1]})}return}
 E.tt+=dt;E.ht=(E.ht||0)+dt;if(I.press.has('atk')){E.ht=0;let b=null;for(const q of E.q)if(!q.r&&Math.abs(q.T-E.tt)<.2&&(!b||Math.abs(q.T-E.tt)<Math.abs(b.T-E.tt)))b=q;if(b){const o=Math.abs(b.T-E.tt)<.09;b.r=o?3:2;E.got++;E.run=(E.run||0)+1;ev('drumHit',{x:E.at[0],y:E.at[1],o,n:E.got,i:E.q.indexOf(b)})}else{E.run=0;ev('drumMiss',{x:E.at[0],y:E.at[1]})}}
 for(const q of E.q){if(!q.s&&E.tt>=q.T){q.s=1;ev('beat7',{x:E.at[0],y:E.at[1],i:E.q.indexOf(q)})}if(!q.r&&E.tt>q.T+.2){q.r=1;E.run=0}}
 if(E.q.every(q=>q.r)){if(E.got>=E.need){gift(E.got,E.at[0],E.at[1]+14);if(E.got>=E.q.length-1)drop({x:E.at[0],y:E.at[1]+14},'orb');return end(true)}return end(false)}}
X.drumming=()=>G.evt?.k==='drum'&&G.evt.on;
// 사건에 나오는 적의 움직임. 처리했으면 true
X.stepE=(e,dt)=>{if(e.raid&&stepRaid(e,dt))return true;if(e.st==='sleep'||e.st==='wait'){e.z=0;e.aggro=false;return true}
 if(e.st==='cub'){const d=Math.hypot(P.x-e.x,(P.y-e.y)*1.4);if(d<86&&d>20){const v=Math.min(1,(d-14)/20)*78;e.face=P.x>e.x?1:-1;e.x+=(P.x-e.x)/d*v*dt;e.y+=(P.y-e.y)/d*v*.8*dt;e.run=true;if(e.type==='slime')e.z=Math.abs(Math.sin(e.t*8))*5}else{e.run=false;e.z=0}return true}
 if(CLR[G.evt?.k]&&!e.cub&&!e.boss&&!e.aggro&&live(e)&&!e.mom&&/^(move|rest|sleep|idle)$/.test(e.st)){const E=G.evt,c=E.at?E.at[0]:E.cx??=P.x,q=E.k==='pen'?[Math.min(c-60,c-E.s*330),Math.max(c+60,c-E.s*330)]:[c-CLR[E.k],c+CLR[E.k]];if(e.x>q[0]&&e.x<q[1]){let s=e.x-q[0]<q[1]-e.x?-1:1;if(q[0]<40)s=1;if(q[1]>G.map.w-40)s=-1;if(q[0]<40&&q[1]>G.map.w-40)return false;e.run=true;e.face=s;e.x+=s*X.pv()*1.05*dt;if(e.type==='slime')e.z=Math.abs(Math.sin(e.t*9))*6;return true}}
 if(e.st==='lamb'){const E=G.evt;if(E?.k!=='pen')return true;const[a,b]=E.at,dx=e.x-P.x,dy=(e.y-P.y)*1.3,d=Math.hypot(dx,dy)||1;let vx=0,vy=0;
  if(e.pen){e.wt=(e.wt||0)-dt;if(e.wt<=0){e.wt=R(.6,1.6);e.gx=a+R(-20,20);e.gy=b+R(-17,17)}vx=(e.gx-e.x)*1.6;vy=(e.gy-e.y)*1.6}
  else{if(d<64&&P.st!=='roll'){const v=X.pv()*(1-d/64)*1.7+16;vx=dx/d*v;vy=dy/d*v*.7;if((e.x<40&&vx<0)||(e.x>G.map.w-40&&vx>0)){vx=-vx*.9;vy=(e.y>MY?-1:1)*70}}else{e.wt=(e.wt||0)-dt;if(e.wt<=0){e.wt=R(.8,2);e.dx=R(-24,24);e.dy=R(-13,13)}vx=e.dx;vy=e.dy;let mx=0,my=0,n=0;for(const i of E.ids){const c=byId(i);if(c&&c!==e&&!c.pen){mx+=c.x;my+=c.y;n++}}if(n){vx+=clamp((mx/n-e.x)*.12,-9,9);vy+=clamp((my/n-e.y)*.1,-5,5)}}if(Math.abs(e.x-a)<34&&Math.abs(e.y-b)<30){e.pen=true;e.wt=0}}
  e.run=Math.abs(vx)+Math.abs(vy)>10;if(Math.abs(vx)>4)e.face=vx>0?1:-1;e.x=clamp(e.x+vx*dt,28,G.map.w-28);e.y=clamp(e.y+vy*dt,CFG.Y0+2,CFG.Y1-12);e.z=e.type==='slime'&&e.run?Math.abs(Math.sin(e.t*9))*5:0;return true}
 if(e.st==='rival'){const E=G.evt;if(E?.k!=='race')return true;e.eat7=Math.max(0,(e.eat7||0)-dt);e.stnC=Math.max(0,(e.stnC||0)-dt);if(e.stn>0){e.stn-=dt;e.run=false;e.z=0;return true}
  if(!(e.stnC>0)&&(hitting()||P.st==='roll')&&Math.hypot(e.x-P.x,(e.y-P.y)*1.3)<30){e.stn=1.1;e.stnC=5;ev('trip',{x:e.x,y:e.y});return true}
  let b=null,m=1e9;for(const q of E.f)if(!q.d){const l=Math.hypot(q.x-e.x,(q.y-e.y)*1.3);if(l<m){m=l;b=q}}if(b&&!(e.eat7>0)){const v=X.pv()*.84,l=Math.hypot(b.x-e.x,b.y-e.y)||1;e.x+=(b.x-e.x)/l*Math.min(l,v*dt);e.y+=(b.y-e.y)/l*Math.min(l,v*dt);e.face=b.x>=e.x?1:-1;e.run=true;if(e.type==='slime')e.z=Math.abs(Math.sin(e.t*9))*7}else{e.run=false;e.z=0}return true}
 if(e.gold&&live(e)){const dx=e.x-P.x,s=dx>=0?1:-1,d=Math.abs(dx),W=G.map.w;if(e.hop){e.hop.t+=dt/.55;const q=Math.min(1,e.hop.t);e.x=e.hop.a+(e.hop.b-e.hop.a)*q;e.z=Math.sin(q*3.14)*46;if(q>=1){e.hop=null;e.z=0;e.tire=1.6}e.st='flee';return true}
  e.st='flee';e.tire-=dt;const rest=e.tire<0;if(e.tire<-.55)e.tire=R(1.7,2.5);if(!rest&&d<230){const v=X.pv()*(d<70?1.12:.98);e.face=s;e.run=true;e.x+=s*v*dt;e.y=clamp(e.y+Math.sin(G.t*2.2+e.ph)*46*dt,CFG.Y0,CFG.Y1);if(e.type==='slime')e.z=Math.abs(Math.sin(e.t*9))*8;if((e.x<44&&s<0||e.x>W-44&&s>0)&&d<130)e.hop={t:0,a:e.x,b:clamp(P.x-s*110,50,W-50)}}else e.run=false;e.x=clamp(e.x,28,W-28);return true}
 if(e.gulp>0){e.z=0;return true}return false};
// --- 숨은 길과 방
function stepDoors(dt,I){for(const q of X.doors()){if(q.s===0){if(pow('seep')&&I.up&&P.y<=CFG.Y0+18&&Math.abs(P.x-q.x)<18&&!G.evt){X.hid[G.mi][q.i]=q.s=1;ev('open',{x:q.x,kind:q.k})}}if(q.s===0){const nr=Math.abs(P.x-q.x)<36&&P.y<136;if(!nr)continue;const t=HKEY[q.k].t,sk=SKILL[t].k,hit=P.st===sk&&G.ev.some(e=>['quake','spit','acid','screech','whirl','slam','hit','dash'].includes(e.k)||P.st==='pounce');X.pok=X.pok||{};const id=G.mi+'_'+q.i;let n=X.pok[id]||0;if(hit)n=8;else if(G.ev.some(e=>e.k==='swing')&&Math.abs(P.x+P.face*12-q.x)<30){n+=pow('break')?4:1;ev('knock',{x:q.x,n})}X.pok[id]=n;if(n>=8){X.hid[G.mi][q.i]=1;X.pok[id]=0;ev('open',{x:q.x,kind:q.k})}}
 else if(X.dOpen(q)&&I.up&&!/^(a\d|bite|uq|hurt|hit|eat|dead)$/.test(P.st)&&P.y<=CFG.Y0+18&&Math.abs(P.x-q.x)<18&&!G.evt){X.cave={room:q.room,i:q.i,mi:G.mi,x:q.x,miss:0};X.back={mi:G.mi,x:q.x};enter(CAVE);return true}}return false}
function enter(i){setMap(i);P.x=i===CAVE?40:60;P.y=MY;P.face=1}
function room(){const C=X.cave;if(!C)return;C.t=0;C.done=false;C.open=false;if(C.room==='stone')newSeq();if(C.room==='pot')newPot();if(C.room==='dark'){C.gems=GEMS.map(q=>[q[0],q[1],0]);C.lit=1.4}}
const newSeq=()=>{const C=X.cave,n=G.tier()>3?5:4,L=[];while(L.length<n){const k=Math.floor(rng()*5);if(k!==L[L.length-1])L.push(k)}C.seq=L;C.show=0;C.at=0;C.on=-1;C.dw=0;C.last=-1},newPot=()=>{const C=X.cave;C.pos=[0,1,2];C.in=Math.floor(rng()*3);C.sw=[];const n=(G.tier()>3?7:5)-Math.min(2,C.miss);for(let i=0;i<n;i++){const a=Math.floor(rng()*3);C.sw.push([a,(a+1+Math.floor(rng()*2))%3])}C.ph='show';C.pt=1.5;C.k=0};
function solved(){const C=X.cave;C.done=true;ev('solved',{x:P.x,y:P.y})}
function sting(f){if(P.inv>0||P.hp<=0)return;P.hp=Math.max(1,P.hp-P.max*f);P.inv=1;set(P,'hurt');P.kx=-130*(P.face||1);ev('ouch',{x:P.x,y:P.y,n:Math.round(P.max*f)})}
function stepCave(dt,I){const C=X.cave;if(!C)return;C.t+=dt;if(C.done)return;
 if(C.room==='stone'){if(C.show<C.seq.length+.6){const a=Math.floor(C.show-1e-9);C.show+=dt/.62;const n=Math.floor(C.show);C.on=n>=0&&n<C.seq.length&&C.show-n<.7?C.seq[n]:-1;if(n!==a&&n>=0&&n<C.seq.length)ev('chime',{n:C.seq[n],x:PLATE[C.seq[n]][0],y:MY});return}
  const k=PLATE.findIndex(q=>Math.hypot(P.x-q[0],(P.y-q[1])*1.3)<17);if(k<0){C.last=-1;C.dw=0;C.on=-1;return}if(k===C.last)return;C.dw+=dt;if(C.dw<.4)return;C.dw=0;C.last=k;C.on=k;if(C.seq[C.at]===k){C.at++;ev('chime',{n:k,x:P.x,y:P.y,ok:true});if(C.at>=C.seq.length)solved()}else{C.miss++;ev('wrong',{x:P.x,y:P.y});C.show=-.8;C.at=0;C.on=-1}return}
 if(C.room==='pot'){C.pt-=dt;if(C.ph==='show'&&C.pt<=0){C.ph='swap';C.pt=.5;C.k=0;ev('lid')}else if(C.ph==='swap'&&C.pt<=0){const[a,b]=C.sw[C.k],q=C.pos;const i=q.indexOf(a),j=q.indexOf(b);[q[i],q[j]]=[q[j],q[i]];C.k++;C.pt=Math.max(.26,.48-C.k*.03);ev('swap');if(C.k>=C.sw.length)C.ph='pick'}else if(C.ph==='miss'&&C.pt<=0)newPot();return}
 if(C.room==='spike'){for(let i=0;i<6;i++){const x=104+i*46;if(spikeUp(i)&&Math.abs(P.x-x)<9)sting(.1)}if(P.x>384)solved();return}
 if(C.room==='dark'){C.lit=Math.max(0,C.lit-dt);if(P.st==='screech'&&P.t<.3)C.lit=2.4;C.fl=(C.fl||4)-dt;if(C.fl<=0){C.fl=5;C.lit=Math.max(C.lit,.55);ev('flick')}for(const h of DHOLE)if(P.st!=='roll'&&Math.hypot(P.x-h[0],(P.y-h[1])*1.5)<13)sting(.08);for(const g of C.gems)if(!g[2]&&Math.hypot(P.x-g[0],(P.y-g[1])*1.3)<15){g[2]=1;ev('gem',{x:g[0],y:g[1],n:C.gems.filter(q=>q[2]).length});if(C.gems.every(q=>q[2]))solved()}}}
const DHOLE=[[110,152],[200,140],[246,112],[300,126],[350,142]];X.DHOLE=DHOLE;
const spikeUp=i=>((X.cave.t+i*.31)%1.9)<.8;X.spikeUp=spikeUp;
X.leave=()=>{if(G.mi===CAVE||G.mi===HOME){const b=X.back||{mi:0,x:200};setMap(b.mi);P.x=clamp(b.x,40,G.map.w-40);P.y=CFG.Y0+16;P.face=1;P.inv=1.2;X.summon();return true}return false};
X.canHome=()=>!G.tu&&G.phase==='play'&&!G.evt?.n&&G.mi!==CAVE&&!(G.lord()&&live(G.lord()));
X.goHome=()=>{if(G.mi===HOME)return X.leave();if(!X.canHome())return false;X.back={mi:MAPS[G.mi].cap?G.mi:MAPS[G.mi].l??0,x:MAPS[G.mi].cap?P.x:200};enter(HOME);return true};
// --- 다가가서 하는 일 (먹기 키)
X.near=()=>{if(P.hp<=0)return null;const at=(x,y,r)=>Math.hypot(P.x-x,(P.y-y)*1.3)<r;
 if(G.mi===HOME){for(const k in SPOTN)if(res(k)&&at(SPOTN[k],118,20))return{k:'talk',who:k,s:FOLK[k].n+'와 이야기'.replace('와',k==='witch'?'와':'와')};const q=STN.find(q=>Math.abs(P.x-q[1])<(q[0]==='old9'?27:30)&&(q[0]!=='old9'||G.tier()>8));return q?{k:'room',w:q[0],s:q[2]}:null}
 if(G.mi===CAVE){const C=X.cave;if(C?.done&&!C.open&&at(410,MY,30))return{k:'chest',s:'상자 열기'};if(C?.room==='pot'&&C.ph==='pick'){const i=POTS.findIndex(x=>Math.abs(P.x-x)<22);if(i>=0)return{k:'pick',i,s:'이 항아리 열기'}}return null}
 const E=evt();if(E?.k==='egg'&&!E.got&&at(E.nest[0],E.nest[1],20))return{k:'egg',s:'알 꺼내기'};if(E?.k==='cub'){const c=byId(E.id);if(c&&at(c.x,c.y,22))return{k:'cub',s:'새끼 잡아먹기'}}
 if(E?.k==='dig'&&!(E.cd>0)&&E.t<NEVT.dig.t-2.5&&!G.food())return{k:'dig',s:`땅 파기  ${E.tries}회 남음`};
 {const q=X.flags.find(q=>q.i===2&&!q.on&&!q.lock);if(q&&at(q.x,q.y,26)&&X.mates.some(m=>!m.q.tmp))return{k:'post8',s:'부하 하나를 배치하기'}}if(X.who&&at(X.who.x,X.who.y,28))return{k:'talk',who:X.who.k,s:FOLK[X.who.k].n};return null};
X.use=()=>{const q=X.near();if(!q)return false;if(q.k==='room'){ev('win',{w:q.w});return true}if(q.k==='talk'){X.npc[q.who]=X.npc[q.who]||1;X.askOn(q.who);ev('win',{w:'talk',who:q.who});return true}
 if(q.k==='chest'){const C=X.cave;C.open=true;X.hid[C.mi][C.i]=X.hid[C.mi][C.i]===2?3:2;X.rooms++;drop({x:410,y:MY},'orb');const M=MAPS[C.mi].mob.map(m=>MOBS[m[0]].mat);for(let i=0;i<Math.max(6,11-C.miss*2);i++)drop({x:410,y:MY},M[i%M.length]);const L=Object.keys(DISH).filter(k=>!X.book.includes(k)&&cook0(k));if(L.length&&rng()<.7){const k=L[Math.floor(rng()*L.length)];X.book.push(k);ev('recipe',{id:k})}ev('chest',{x:410,y:MY});did('hid');return true}
 if(q.k==='pick'){const C=X.cave;if(C.pos[q.i]===C.in){C.ph='open';C.sel=q.i;solved()}else{C.miss++;C.ph='miss';C.sel=q.i;C.pt=1.3;ev('wrong',{x:P.x,y:P.y})}return true}
 if(q.k==='post8'){const m=X.mates.find(m=>!m.q.tmp),f=X.flags[2];X.mates=X.mates.filter(o=>o!==m);const i=X.pals.indexOf(m.q);if(i>=0)X.pals.splice(i,1);f.who=m.k;take(f);return true}
 if(q.k==='egg'){const E=G.evt;E.got=true;E.wake=E.lost?0:1.5;ev('eggGet',{x:P.x,y:P.y});return true}
 if(q.k==='dig'){const E=G.evt,d=Math.hypot(P.x-E.at[0],(P.y-E.at[1])*1.4);E.cd=.5;if(d<19){ev('digHit',{x:E.at[0],y:E.at[1]});gift(8,E.at[0],E.at[1]);drop({x:E.at[0],y:E.at[1]},'orb');end(true)}else{E.tries--;E.holes.push([P.x,P.y]);ev('digMiss',{x:P.x,y:P.y,near:d<60});if(E.tries<=0)end(false)}return true}
 if(q.k==='cub'){const E=G.evt,c=byId(E.id),m=byId(E.mom);vanish(c);P.tr[c.type]=(P.tr[c.type]||0)+1;G.eaten++;prog('eat');P.max+=G.mUp();ev('heal',{n:Math.round(heal(P.max*.3))});ev('eaten',{x:c.x,y:c.y,type:c.type});gain(c.c.exp*6);if(m){m.mom=false;m.elite=true;set(m,'move');m.aggro=true;m.mad=m.hunt=true;m.child=false;ev('wake',{x:m.x,y:m.y})}end(true,{keep:true});return true}return false};
// 지금 재료로 만들 수 있는 조합인지
const cook0=k=>[...k].every(f=>Object.keys(FLAV).some(m=>FLAV[m]===f&&G.inv[m]>0));
// --- 터 잡기 (8차 사냥터): 깃발 셋을 저마다 다른 방법으로 빼앗으면 땅이 내 계열에 맞게 바뀐다
// 0: 지키는 우두머리 쓰러뜨리기  1: 보초의 눈을 피해 2초 동안 내리기  2: 부하 하나 두고 오기(부하가 없으면 곁에서 적 20마리)
const FLN=['깃발을 지키는 우두머리 처치하기','보초가 등을 돌릴 때 깃발 내리기','부하 하나를 배치하기'],LANDN={break:['바위 언덕','넘어진 적 위로 바위가 떨어집니다'],duel:['무기가 꽂힌 전장','꽂힌 무기를 주우면 다음 공격 때 던집니다'],seal:['빛나는 마법진','마법진 위에서는 고유 스킬 쿨타임이 2배 빨리 감소합니다'],raise:['묘비가 솟은 묘지','처치한 적이 20% 확률로 부활해 함께 싸웁니다'],hide:['짙은 안개','먼저 공격하기 전까지 들키지 않습니다'],scent:['우거진 숲','포식 가능한 적의 출현율이 25% 증가합니다'],seep:['점액으로 덮인 바닥','적은 느려지고 나는 체력을 조금씩 회복합니다'],feign:['하얀 뼈밭','뼈 울타리가 토벌대의 이동을 늦춥니다']};
const RAID={gap:[270,340],n:8,low:14,max:70};
X.lands={};X.flags=[];X.raid=null;X.raidT=150;X.FLN=FLN;X.LANDN=LANDN;
// --- 별 심기 (9차 사냥터): 떨어진 별을 때려 굴려 빈 별자리 셋에 넣으면 둘레가 밝아지고, 셋이 다 차면 땅이 계열에 맞게 바뀐다. 토벌대는 오지 않는다
X.seat9=[];X.star9=[];X.o30=0;X.landn=p=>G.map.tier===9&&p==='feign'?['하얀 뼈밭','별자리 주변의 적이 크게 느려집니다']:LANDN[p];
X.old30=()=>{if(X.o30<30&&++X.o30>=30)did('old')};
function starIn(){X.seat9=[];X.star9=[];if(G.map.tier!==9||!lz())return;const W=G.map.w,l=X.lands[G.mi]||(X.lands[G.mi]=[0,0,0]);X.seat9=[.23,.51,.8].map((q,i)=>({i,x:Math.round(W*q),y:[124,150,122][i],on:!!l[i]}));for(const q of X.seat9)if(!q.on){const s=q.i===1&&rng()<.5?-1:q.x<W/2?1:-1;X.star9.push({i:q.i,x:clamp(q.x+s*R(120,185),50,W-50),y:R(114,158),vx:0,vy:0,a:0,z:0})}
 X.spots8=[.2,.34,.52,.66,.8].map((q,i)=>({x:Math.round(W*q),y:[150,118,158,122,148][i],t:0}))}
function stepStar9(dt){if(!X.seat9.length)starIn();const W=G.map.w,sw=hitting()||P.st==='uq'&&P.t>.14;
 for(const b of X.star9){if(sw&&!b.pd){const dx=b.x-P.x,dy=b.y-P.y,u=P.st==='uq'||P.st==='quake';if((u||dx*P.face>-12)&&Math.abs(dx)<(u?70:48)&&Math.abs(dy)<26){const v=P.st==='a3'?200:/^a/.test(P.st)?125:225,f=u?Math.sign(dx)||P.face:P.face,q=X.seat9.filter(q=>!q.on&&(q.x-b.x)*f>0).sort((m,n)=>Math.abs(m.x-b.x)-Math.abs(n.x-b.x))[0];b.vx=f*v;b.vy=clamp(dy*5,-60,60)+(q&&Math.abs(q.x-b.x)<170?clamp((q.y-b.y)*1.5,-52,52):0);G.shake=Math.max(G.shake,3);ev('starHit9',{x:b.x,y:b.y,f})}}b.pd=sw;
  const d=Math.hypot(b.x-P.x,(b.y-P.y)*1.3);if(d<18&&P.st!=='roll'){b.vx+=(b.x>=P.x?1:-1)*dt*200;b.vy+=(b.y-P.y)*dt*8}
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx*dt/11;b.vx*=Math.exp(-1.35*dt);b.vy*=Math.exp(-2.1*dt);if(b.x<30||b.x>W-30){b.x=clamp(b.x,30,W-30);b.vx*=-.7}if(b.y<CFG.Y0+5||b.y>CFG.Y1-3){b.y=clamp(b.y,CFG.Y0+5,CFG.Y1-3);b.vy*=-.6}
  if(Math.abs(b.vx)<=70)b.n=0;else for(const e of[...G.es])if(live(e)&&!e.boss&&!e.cub&&!(e.bT>G.t)&&Math.hypot(e.x-b.x,(e.y-b.y)*1.3)<19){e.bT=G.t+.5;hurtE(e,Math.max(G.atk()*2.2,e.max*.4),30,Math.sign(b.vx),'p',true);e.kx=Math.sign(b.vx)*150;ev('bowl',{x:e.x,y:e.y,n:b.n=(b.n||0)+1})}
  for(const q of X.seat9)if(!q.on){const h=Math.hypot(b.x-q.x,(b.y-q.y)*1.3);if(h<38&&Math.abs(b.vx)<290){b.vx+=(q.x-b.x)*dt*11;b.vy+=(q.y-b.y)*dt*11;b.vx*=Math.exp(-2*dt)}if(h<16&&Math.abs(b.vx)<230){q.on=true;b.gone=true;const l=X.lands[G.mi];l[q.i]=1;const n=l[0]+l[1]+l[2];gift(6,q.x,q.y+6);boom(q.x,q.y,96,2.6,'p');G.shake=7;ev('seat9',{x:q.x,y:q.y,n,i:q.i});if(n>2){drop({x:q.x,y:q.y},'orb');ev('cons9',{x:q.x,y:q.y,p:K().pow});if(!l[3]){l[3]=1;did('cons')}}break}}}
 X.star9=X.star9.filter(b=>!b.gone)}
const lz=()=>field()&&(G.map.tier===8||G.map.tier===9)&&G.tier()>=G.map.tier;
X.land=mi=>{const l=X.lands[mi];return l&&l[0]&&l[1]&&l[2]?K().pow:null};
const own=()=>lz()?X.land(G.mi):null;X.own=own;
function landIn(){X.flags=[];X.spots8=[];X.raid=null;X.wpn8=[];P.wpn=0;if(G.map.tier!==8)return starIn();if(!lz())return;const W=G.map.w,l=X.lands[G.mi]||(X.lands[G.mi]=[0,0,0]),F=G.mi%2?[.1,.4,.9]:[.12,.44,.92];X.flags=F.map((q,i)=>({i,x:Math.round(W*q),y:i===1?126:134,on:!!l[i],p:0,t:0,lock:0,f:1,k:0,sx:Math.round(W*q)-46}));
 X.spots8=[.2,.34,.52,.66,.8].map((q,i)=>({x:Math.round(W*q),y:[150,118,158,122,148][i],t:0}))}
function take(q){const l=X.lands[G.mi];q.on=true;q.p=1;l[q.i]=1;ev('flag8',{x:q.x,y:q.y,i:q.i,n:l[0]+l[1]+l[2]});if(l[0]&&l[1]&&l[2]){ev('land8t',{x:q.x,y:q.y,p:K().pow});if(!l[3]){l[3]=1;did('land')}X.raidT=Math.min(X.raidT,60)}else X.raidT=Math.max(X.raidT,45)}
function stepLand(dt){if(!lz()){return}if(G.map.tier===9){stepStar9(dt);return landFx(dt,own())}if(!X.flags.length)landIn();const calm=!evt()&&!X.raid,o=own();
 for(const q of X.flags){q.t+=dt;q.lock=Math.max(0,q.lock-dt);if(q.on)continue;const d=Math.hypot(P.x-q.x,(P.y-q.y)*1.3);
  if(q.i===0){const e=q.id&&byId(q.id);if(q.id&&!e){q.id=0;q.sn=0}else if(e&&e.hp<=0){take(q);q.id=0}else if(!q.id&&d<150&&calm&&!q.lock){const e=spawn(G.map.boss,clamp(q.x+(P.x<q.x?16:-16),40,G.map.w-40),q.y+4,{boss:true,size:1.45,aggro:true});e.hp=e.max=e.max*.5;e.cool=1.2;e.cap8=true;e.xp8=true;q.id=e.id;q.sn=1;ev('capt8',{x:e.x,y:e.y,e})}else if(e&&Math.abs(P.x-q.x)>300){vanish(e);q.id=0;q.sn=0;q.lock=1}}
  else if(q.i===1){const u=q.t%4.6;q.f=u<2.5?-1:1;q.tn=u>2.1&&u<2.5||u>4.2;if(q.lock>0){q.p=0;continue}const dx=(P.x-q.sx)*q.f,see=dx>-6&&dx<(pow('hide')?78:118)&&Math.abs(P.y-q.y)<44&&!(P.smoke>0)&&P.hp>0;q.see=see;if(see&&calm&&d<150){q.al=(q.al||0)+dt;if(q.al>.28){q.al=0;q.lock=10;q.p=0;ev('seen8',{x:q.sx,y:q.y});for(let i=0;i<4;i++){const e=spawn(i%2?'xbowm':'silverm',clamp(q.x+[-90,90,-120,120][i],30,G.map.w-30),R(110,164),{aggro:true});e.herd=true;e.elite=e.fierce=false}}}else q.al=Math.max(0,(q.al||0)-dt);
   if(d<24&&!see){q.p+=dt/2;if((q.k+=dt)>.4){q.k=0;ev('lower8',{x:q.x,y:q.y})}if(q.p>=1)take(q)}else q.p=Math.max(0,q.p-dt*.04)}
  else if(!X.mates.some(m=>!m.q.tmp)){q.need=20;for(const e of G.ev)if(e.k==='die'&&Math.abs(e.x-q.x)<170)q.kn=(q.kn||0)+1;q.p=Math.min(1,(q.kn||0)/20);if(q.kn>=20)take(q)}else q.need=0}
 // 토벌대: 깃발이 있을 때만 온다
 if(!X.raid){const L=X.flags.filter(q=>q.on);if(L.length&&!evt()&&!G.evt&&!G.es.some(e=>(e.nm||e.cap8)&&live(e))&&P.hp>0&&(X.raidT-=dt)<=0){let q=L[0];for(const a of L)if(Math.abs(a.x-P.x)<Math.abs(q.x-P.x)||rng()<.25)q=a;const s=q.x<G.map.w/2?1:-1,E=X.raid={x:q.x,y:q.y,i:q.i,t:0,p:0,ids:[]};for(let i=0;i<RAID.n;i++){const e=spawn(i===0?'dollm':i%3===2?'xbowm':'silverm',clamp(q.x+s*(215+i%4*16),28,G.map.w-28),108+i*7,{});e.raid=true;e.herd=true;e.elite=e.fierce=false;e.aggro=false;E.ids.push(e.id)}ev('raid8',{x:q.x,y:q.y,s})}}
 else{const E=X.raid,q=X.flags[E.i],L=E.ids.map(byId).filter(e=>e&&(live(e)||e.st==='born'));E.t+=dt;E.left=L.length;G.evtT=Math.max(G.evtT,5);const near=L.filter(e=>Math.hypot(e.x-E.x,(e.y-E.y)*1.3)<34).length;if(near)E.p+=dt/RAID.low*(near>2?1.3:1);else E.p=Math.max(0,E.p-dt*.05);
  if(!L.length){X.raid=null;X.raidT=R(...RAID.gap);did('raid');drop({x:E.x,y:E.y+8},'orb');gift(8,E.x,E.y+8);ev('raidOk',{x:E.x,y:E.y})}
  else if(E.p>=1){X.raid=null;X.raidT=R(...RAID.gap);q.on=false;q.p=0;q.kn=0;q.sn=0;q.lock=8;X.lands[G.mi][E.i]=0;for(const e of L)e.raid=false;ev('raidLost',{x:E.x,y:E.y})}
  else if(E.t>RAID.max||P.hp<=0){X.raid=null;X.raidT=R(...RAID.gap);for(const e of L)vanish(e);ev('raidEnd',{x:E.x})}}
 landFx(dt,o)}
function landFx(dt,o){if(!o)return;
 // 바뀐 땅
 if(o==='seal'&&X.spots8.some((q,i)=>i%2===0&&Math.hypot(P.x-q.x,(P.y-q.y)*1.5)<34))P.cd.uq=Math.max(0,P.cd.uq-dt);
 if(o==='seep'){if(P.hp>0)P.hp=Math.min(P.max,P.hp+P.max*.004*dt);for(const e of G.es)if(live(e)&&!e.boss&&e.type!=='bat')e.chill=Math.max(e.chill||0,.15)}
 if(o==='break')for(const e of G.es)if(e.st==='down'&&!e.boss&&!e.lr8&&live(e)){e.lr8=1;G.echo.push({x:e.x,y:e.y,t:.34,r:30,mul:1.5,ember:false});ev('landRock',{x:e.x,y:e.y})}else if(e.st!=='down')e.lr8=0;
 if(o==='duel')for(const q of X.spots8){q.t-=dt;if(q.t<=0&&!(P.wpn>0)&&Math.hypot(P.x-q.x,(P.y-q.y)*1.4)<17){q.t=13;P.wpn=1;ev('wpn8',{x:q.x,y:q.y})}}
 if(o==='feign'&&G.map.tier===9)for(const q of X.seat9)for(const e of G.es)if(live(e)&&!e.boss&&Math.hypot(e.x-q.x,(e.y-q.y)*1.4)<96)e.chill=Math.max(e.chill||0,.3);
 if(o==='feign'&&X.raid)for(const i of X.raid.ids){const e=byId(i);if(e&&live(e)&&Math.abs(e.x-X.raid.x)<86)e.chill=Math.max(e.chill||0,.3)}}
// 꽂힌 무기를 던진다: 무기를 쥔 뒤 첫 공격
X.throw8=()=>{if(!(P.wpn>0))return;P.wpn=0;G.bolts.push({wpn8:true,one:true,x:P.x+P.face*16,y:P.y,v:P.face*380,t:0,life:.6,m:3.4,r:20,w:18,po:22,big:true,pc:9,hit:new Set});ev('thr8',{x:P.x,y:P.y,f:P.face})};
// 토벌대는 깃발까지 걸어간다. 맞으면 싸우고, 내가 멀어지면 다시 깃발로 간다
function stepRaid(e,dt){const E=X.raid;if(!E){e.raid=false;return false}const pd=Math.hypot(P.x-e.x,P.y-e.y);if(e.aggro&&pd<150)return false;if(!/^(move|rest|flinch)$/.test(e.st))return false;e.aggro=false;e.prey=null;const a=E.ids.indexOf(e.id)*.785,tx=E.x+Math.cos(a)*22,ty=clamp(E.y+4+Math.sin(a)*12,CFG.Y0,CFG.Y1),l=Math.hypot(tx-e.x,ty-e.y)||1;if(e.st!=='move'){e.st='move';e.t=0}if(l>5){const v=58*(e.chill>0?.5:1);e.x+=(tx-e.x)/l*v*dt;e.y+=(ty-e.y)/l*v*dt;e.face=tx>e.x?1:-1;e.run=true}else{e.run=false;e.face=E.x>e.x?1:-1}return true}
// 우리: 지키는 병사 사이로 들어가 때려 부수면 갇힌 몬스터가 함께 싸운다
const CAGE8=['ashm','lizm','fhoundm','obsm','bdragm','drakem'];
function stepCage(E,dt){E.cd=Math.max(0,(E.cd||0)-dt);if(!E.cd&&hitting()&&(E.at[0]-P.x)*P.face>-14&&Math.abs(E.at[0]-P.x)<(P.st==='uq'?80:46)&&Math.abs(E.at[1]-P.y)<30){E.cd=.3;E.hp--;G.shake=3;ev('cageHit',{x:E.at[0],y:E.at[1],n:E.hp});if(E.hp<=0){const c=MOBS[E.who];X.mates.push({q:{k:E.who,tmp:45},k:E.who,c,type:c.base,x:E.at[0],y:E.at[1],z:0,face:P.face,st:'move',t:0,cool:.4,ph:1,run:false,size:1.15});gift(8,E.at[0],E.at[1]);drop({x:E.at[0],y:E.at[1]},'orb');if('cage'in G.feat)G.feat.cage++;ev('cageOpen',{x:E.at[0],y:E.at[1],w:E.who});end(true)}}}
// --- 부하
X.cap=()=>NESTC[X.nest];
function join(k,g){if(X.pals.length>=X.cap())return false;const q={k,g:!!g,on:team().length<X.tmax(),n:0};X.pals.push(q);if(q.on&&field())summon();return true}X.join=join;
X.canTame=()=>{const e=G.food();return e&&e.elite&&!e.boss&&!e.c.nop0?e:null};
X.tame=()=>{const e=X.canTame();if(!e)return false;if(!join(e.kind)){ev('full');return true}e.gone=true;ev('tame',{x:e.x,y:e.y,id:e.kind});return true};
X.toggle=i=>{const q=X.pals[i];if(!q)return false;if(q.on)q.on=false;else if(team().length>=X.tmax())return false;else q.on=true;return true};
X.free=i=>{const q=X.pals.splice(i,1)[0];if(q)G.inv[MOBS[q.k].mat]+=5;return!!q};
X.widen=()=>{const n=X.nest<2?40+X.nest*60:0;if(!n)return null;const L=Object.keys(FLAV).filter(k=>G.inv[k]>0).sort((a,b)=>G.inv[b]-G.inv[a]),sum=L.reduce((a,k)=>a+G.inv[k],0);return{n,have:sum,ok:sum>=n}};
const pay=n=>{while(n>0){const k=Object.keys(FLAV).sort((a,b)=>G.inv[b]-G.inv[a])[0];if(!(G.inv[k]>0))return;const q=Math.min(n,Math.max(1,Math.ceil(G.inv[k]*.25)));G.inv[k]-=q;n-=q}};
X.enlarge=()=>{const w=X.widen();if(!w?.ok)return false;pay(w.n);X.nest++;ev('enlarge',{n:X.nest});return true};
X.collect=()=>{let n=0;for(const k in X.bask){G.inv[k]+=X.bask[k];n+=X.bask[k]}X.bask={};if(n)ev('collect',{n});return n};
function stepPals(dt){let g=0;for(const q of X.pals)if(!q.on){q.n+=dt;if(q.n>=(q.g?55:90)){q.n=0;const m=MOBS[q.k].mat;X.bask[m]=Math.min(60,(X.bask[m]||0)+1);g++}}
 if(X.mates.some(m=>m.q.tmp))X.mates=X.mates.filter(m=>{if(!m.q.tmp)return true;if((m.q.tmp-=dt)>0)return true;ev('bye8',{x:m.x,y:m.y});return false});
 const L=X.mates;for(let i=0;i<L.length;i++){const m=L[i];m.t+=dt;m.cool-=dt;let tx=P.x-P.face*(24+Math.max(0,G.tier()-3)*3+i*18),ty=P.y+(i%2?15:-13),t=null;const D=G.drops.find(d=>!d.z&&d.t>.6&&!d.by&&Math.abs(d.x-P.x)<210&&Math.hypot(d.x-P.x,d.y-P.y)>46);if(!evt()&&D&&(m.d===undefined||!m.d)){m.d=D;D.by=1}if(m.d&&(m.d.gone||evt()))m.d=null;
  if(m.d){tx=m.d.x;ty=m.d.y;if(Math.hypot(m.x-tx,m.y-ty)<8){m.d.x=clamp(P.x+R(-20,20),20,G.map.w-20);m.d.y=clamp(P.y+R(-6,6),CFG.Y0,CFG.Y1);ev('fetch',{x:m.x,y:m.y});m.d=null}}
  else if(!evt()&&m.st==='move'&&m.cool<=0){let l=74;for(const e of G.es)if(live(e)&&!e.c.titan&&!e.c.hyd&&!e.mom&&Math.abs(e.x-P.x)<130){const d=Math.hypot(e.x-m.x,e.y-m.y);if(d<l){l=d;t=e}}if(t){tx=t.x-Math.sign(t.x-m.x)*14;ty=t.y;if(l<24){m.st='act';m.t=0;m.cool=R(1,1.5);m.face=t.x>m.x?1:-1;hurtE(t,G.atk()*.1*(m.q.g?1.6:1)*(P.kind==='marshal'&&P.star>=4?1.25:G.recall('marshal')?1.07:1)*(P.kind==='deadking'&&P.star>=4?2:G.recall('deadking')?1.3:1)*(m.q.tmp?7:1),2,m.face,'m')}}}
  if(m.st==='act'){if(m.t>.34){m.st='move';m.t=0}continue}const dx=tx-m.x,dy=ty-m.y,d=Math.hypot(dx,dy),v=Math.min(170,d*3.2);m.run=d>7;if(d>260){m.x=P.x-P.face*30;m.y=P.y}else if(m.run){m.x+=dx/d*v*dt;m.y+=dy/d*v*dt;m.face=dx>0?1:-1}else m.face=P.face;m.y=clamp(m.y,CFG.Y0,CFG.Y1);m.z=m.type==='bat'?12+Math.sin(G.t*5+i)*3:m.type==='slime'&&m.run?Math.abs(Math.sin(m.t*8))*5:0}
 for(const q of X.eggs){q.t+=dt;if(q.t>=300&&X.pals.length<X.cap()){q.gone=true;X.hatched++;join(q.k,true);ev('hatch',{id:q.k})}}X.eggs=X.eggs.filter(q=>!q.gone)}
// --- 요리
X.cook=L=>{if(L.length!==3)return null;const need={};for(const k of L)need[k]=(need[k]||0)+4;for(const k in need)if(!(G.inv[k]>=need[k])||!FLAV[k])return null;for(const k in need)G.inv[k]-=need[k];const key=L.map(k=>FLAV[k]).sort().join('');const d=DISH[key];if(!d){ev('gruel',{key});P.hp=Math.min(P.max,P.hp+P.max*.5);return{gruel:true}}const nw=!X.book.includes(key);if(nw)X.book.push(key);X.dish={k:d[0],t:res('witch')?900:600};X.soul=d[0]==='soul';prog('cook');ev('dish',{id:d[0],nw});return{k:d[0],nw}};
// --- 마핵 제단
X.cost=k=>al(k)>=AMAX?0:Math.max(1,al(k)+1-(res('smith')?1:0));
X.forge=k=>{const c=X.cost(k);if(!ALTAR[k]||!c||G.inv.orb<c)return false;G.inv.orb-=c;X.alt[k]=al(k)+1;ev('forge7',{id:k,n:X.alt[k]});return true};
// --- 떠돌이
const M0=i=>MOBS[G.map.mob[i%G.map.mob.length]?.[0]||'slime'].mat;
X.want=k=>k==='witch'?{ic:'m',k:X.who?.m||M0(0),n:12,have:G.inv[X.who?.m||M0(0)]}:k==='smith'?{ic:'m',k:'orb',n:1,have:G.inv.orb}:k==='fox'?{ic:'m',k:'food',n:2,have:G.inv.food}:{ic:'n',k:'combo',n:25,have:Math.min(25,X.who?.best||0)};
X.talk=(k,c)=>{if(c==='help'){const w=X.want(k);if(w.have<w.n)return false;if(w.k!=='combo')G.inv[w.k]-=w.n;X.npc[k]=2;X.who=null;if(k==='witch'){const L=Object.keys(DISH).filter(q=>!X.book.includes(q));for(let i=0;i<2&&L.length;i++)X.book.push(L.splice(Math.floor(rng()*Math.min(4,L.length)),1)[0])}ev('ally',{who:k});return true}
 if(c==='eat'){X.npc[k]=-1;const q=X.who;X.who=null;G.eaten++;P.max+=Math.round(G.mUp()*1.5);P.hp=P.max;ev('devour',{who:k,x:q?.x??P.x,y:q?.y??P.y});return true}if(X.who){X.who.t=Math.min(X.who.t,1)}return true};
// 여우 장수: 묵은 재료 10개를 지금 차수의 재료 4개로
X.trade=k=>{if(!res('fox')||!(G.inv[k]>=10)||!FLAV[k])return false;const s=TIER[G.tier()]?.S||{},L=[...new Set(Object.values(s).flatMap(q=>Object.keys(q)))].filter(q=>q!=='lv'&&q!==k);if(!L.length)return false;const m=L.sort((a,b)=>G.inv[a]-G.inv[b])[0];G.inv[k]-=10;G.inv[m]+=4;ev('trade',{id:k,m});return m};
function stepNpc(dt){if(X.who){const w=X.who;w.t-=dt;w.best=Math.max(w.best||0,G.combo);if(w.t<=0){ev('bye',{x:w.x,y:w.y});X.who=null}return}if(G.evt||X.raw()||(X.npcT-=dt)>0)return;X.npcT=R(250,340);const L=Object.keys(FOLK).filter(k=>X.npc[k]!==2&&X.npc[k]!==-1);if(!L.length)return;const k=L[Math.floor(rng()*L.length)],s=P.x<G.map.w/2?1:-1;X.who={k,x:clamp(P.x+s*R(120,190),50,G.map.w-50),y:114,t:75,m:M0(0),best:0};ev('visitor',{who:k,x:X.who.x})}
// --- 매 순간
X.step=(dt,I)=>{if(G.phase!=='play'||G.tu)return false;X.brT=Math.max(0,X.brT-dt);X.ripT=Math.max(0,X.ripT-dt);X.glut=Math.max(0,X.glut-dt);for(const w in X.asks)if(X.asks[w].t>0)X.asks[w].t-=dt;if(G.combo>=5)prog('combo',G.combo);if(G.combo>(X.tk.cmb||0)){const o=X.tk.cmb||0,q=needT('cmb');X.tk.cmb=G.combo;if(q>1&&o<q&&G.combo>=q)ev('task',{id:'cmb'})}if(X.pact&&(X.pact.t-=dt)<=0)X.pact=null;
 if(X.dish&&(X.dish.t-=dt)<=0){ev('dishEnd');X.dish=null}if(ds('regen')&&P.hp>0)P.hp=Math.min(P.max,P.hp+P.max*.006*dt);if(X.glut>0)for(const k in P.cd)if(k!=='food')P.cd[k]=Math.max(0,P.cd[k]-dt);
 stepFk(dt);
 stepPals(dt);if(G.mi===HOME)return false;if(G.mi===CAVE){stepCave(dt,I);return false}if(!field())return false;
 if(pow('duel')){const b=G.es.find(e=>e.boss&&live(e)&&Math.abs(e.x-P.x)<230&&!e.mom);if(b)for(const e of G.es)if(live(e)&&!e.boss&&e.ho!==b.id){e.aggro=false;e.prey=null;if(e.st==='tell')e.st='move'}}
 for(const e of G.es)if(e.nm)stepNamed(e,dt);stepEvt(dt,I);stepLand(dt);stepNpc(dt);const q=X.trk;if(q&&!G.evt&&!X.raid){q.t+=dt;if(Math.hypot(P.x-q.x,(P.y-q.y)*1.2)<22)nextTrack()}else if(!q&&!G.evt&&(X.trkW=(X.trkW||0)+dt)>15){X.trkW=0;if(field()&&!G.es.some(e=>e.nm&&!e.gone))placeTrack()}return stepDoors(dt,I)};
// --- 갈림길 능력. X.fk: fe 잔칫날, cu 되새김, af 바람 타기, ca 굳은살, rest 쉰 시간, on 한 방 노리기, ec 메아리, lc 피 마신 횟수
function pullFk(x,y,rx,ry,q){let n=0;for(const e of G.es)if(live(e)&&!e.boss&&!e.c.head&&!e.herd&&!e.cub&&e.st!=='sleep'&&!dn(e)&&Math.abs(e.x-x)<rx&&Math.abs(e.y-y)<ry){e.kx=clamp((x-e.x)*8,-640,640);e.y=clamp(e.y+(y-e.y)*.45,CFG.Y0,CFG.Y1);n++}if(n)ev('fk',{f:q?'pull':'gorge',x,y,n});return n}
// 아슬아슬하게 피한 순간, 다친 순간, 다 먹은 순간에 규칙 쪽에서 바로 부른다
X.slip=()=>{if(res('knight'))X.ripT=3;if(!has('slip'))return;heal(P.max*.05);for(const k in P.cd)if(k!=='food')P.cd[k]=Math.max(0,P.cd[k]-1.5);ev('fk',{f:'slip',x:P.x,y:P.y})};
X.ate1=()=>{if(has('glut'))X.glut=12;if(has('feast')){X.fk.fe=15;ev('fk',{f:'feast',x:P.x,y:P.y})}if(has('cud')){X.fk.cu=20;ev('fk',{f:'cud',x:P.x,y:P.y})}if(has('gorge')){pullFk(P.x,P.y,130,60);X.fk.go=.22}};
X.ouch=()=>{if(has('pay')){for(const o of G.es)if(live(o)&&!o.boss&&Math.hypot(o.x-P.x,(o.y-P.y)*1.4)<80)o.chill=Math.max(o.chill||0,2.2);ev('fk',{f:'pay',x:P.x,y:P.y})}if(has('callus')){X.fk.ca=4;ev('fk',{f:'callus',x:P.x,y:P.y})}if(has('thorn')&&P.hp>0){ev('fk',{f:'thorn',x:P.x,y:P.y});boom(P.x,P.y,62,1.6,'p')}};
function stepFk(dt){const F=X.fk;for(const k of['fe','cu','af','ca'])F[k]=Math.max(0,F[k]-dt);if(F.cu>0&&P.hp>0)P.hp=Math.min(P.max,P.hp+P.max*.01*dt);
 if(F.go>0&&(F.go-=dt)<=0){ev('fk',{f:'chomp',x:P.x,y:P.y});boom(P.x,P.y,72,3.5,'p');G.shake=Math.max(G.shake,5)}
 const s=P.st;if(s==='roll'&&F.s0!=='roll'&&has('after'))F.af=2.3;
 // 고유 스킬을 쓴 순간: 대기가 새로 돌기 시작한다
 if(has('echo')){if(P.cd.uq>(F.c0||0)+.5)F.ec=.95;if(F.ec>0&&(F.ec-=dt)<=0&&P.hp>0){let b=null,n=0;for(const e of G.es)if(live(e)&&Math.abs(e.x-P.x)<150){const m=G.es.filter(o=>live(o)&&Math.hypot(o.x-e.x,(o.y-e.y)*1.5)<48).length+(e.boss?3:0);if(m>n){n=m;b=e}}const x=b?b.x:P.x+P.face*36,y=b?b.y:P.y;ev('fk',{f:'echo',x,y});boom(x,y,68,2*X.uq()*G.uqm(),'p')}}F.c0=P.cd.uq||0;
 // 한 방 노리기: 0.8초 쉬면 준비되고, 첫 공격(날아가는 것은 0.5초 안에 맞은 것까지)에만 실린다
 if(has('heavy')){if(/^a\d$/.test(s)){if(!/^a\d$/.test(F.s0||'')&&F.rest>=.8)F.on=.55;if(s!=='a1'&&!K().shot&&!K().bolt)F.on=0;F.rest=0}else{const r=F.rest;F.rest+=dt;if(r<.8&&F.rest>=.8)ev('fk',{f:'ready',x:P.x,y:P.y})}if(F.on>0)F.on-=dt;for(const e of G.es)if(e.hvd){e.hvd=0;if(live(e)&&!dn(e))down(e)}}
 if(s!==F.s0||s==='a3'&&P.t<(F.t0||0))F.lc=0;F.s0=s;F.t0=P.t;
 if(has('wound'))for(const e of G.es)if(e.wd>0&&live(e)){e.wd-=dt;if((e.wk=(e.wk||0)-dt)<=0){e.wk=.5;ev('fk',{f:'bleed',x:e.x,y:e.y});hurtE(e,G.atk()*.2,0,0,'wound')}}}
// 주인공이 때린 순간에 곱하는 값
function hitFk(e){let m=1;const F=X.fk;if(P.st==='a3'){if(has('wound')&&!(e.wd>3.9)){if(!(e.wd>0))e.wk=.5;e.wd=4;ev('fk',{f:'wound',x:e.x,y:e.y,d:P.face})}if(F.lc<5&&P.hp>0&&has('leech')){F.lc++;heal(P.max*.005);ev('fk',{f:'leech',x:e.x,y:e.y})}}
 if(F.on>0&&has('heavy')){m*=2.5;if(!e.boss&&!e.c.head&&!dn(e))e.hvd=1;ev('fk',{f:'heavy',x:e.x,y:e.y,d:P.face})}
 if(e.hp<e.max*.3&&has('slay')){m*=1.5;ev('fk',{f:'slay',x:e.x,y:e.y,d:P.face})}
 if((e.boss||e.elite||e.fierce||e.c.head||e.c.fist)&&has('giant'))m*=1.18;return m}
// 마무리타가 들어간 순간
X.a3=()=>{X.throw8();if(has('pull'))pullFk(P.x+P.face*26,P.y,112,40,true);if(has('wave'))G.bolts.push({cut:true,one:true,x:P.x+P.face*18,y:P.y,v:P.face*300,t:0,life:.42,m:.9*K().dm,r:14,po:6,pc:6,hit:new Set});if(ds('fire'))G.echo.push({x:P.x+P.face*30,y:P.y,t:.08,r:34,mul:.9,ember:true})};
X.die=e=>{if(e.child&&!e.gold)return;if(own()==='raise'&&!e.boss&&rng()<.2)A.ghost(e.x,e.y,12);if(e.gold){if(G.evt)G.evt.caught=true;return}if(!e.boss||e.nm)X.bek[e.kind]=(X.bek[e.kind]||0)+1;
 if(has('pulse')&&P.cd.uq>0){P.cd.uq=Math.max(0,P.cd.uq-.4);ev('fk',{f:'pulse',x:e.x,y:e.y})}if(has('meat')&&!e.boss&&rng()<.026)drop(e,'food');if(has('pick')&&(e.elite||e.boss||e.fierce)&&e.c.mat){drop(e,e.c.mat);drop(e,e.c.mat);ev('fk',{f:'pick',x:e.x,y:e.y})}
 if(has('burst')&&!e.boss&&rng()<.2)G.echo.push({x:e.x,y:e.y,t:.1,r:32,mul:1,ember:true});
 if(e.nm&&!e.me){did('tgt');X.named[G.mi]=(X.named[G.mi]||0)+1;X.trkT[G.mi]=G.time+240;drop(e,'orb');for(const o of G.es)if(o.ho===e.id&&(live(o)||o.st==='born'))set(o,'dying');ev('namedDie',{x:e.x,y:e.y,n:e.nm})}
 else if(e.boss&&!e.me&&(e.c.lord||e.c.hyd||e.c.knight||e.c.duo||e.c.titan||e.c.alpha||e.c.dragon||e.c.hero||e.c.elder)){drop(e,'orb');if(rng()<.5)drop(e,'orb')}
 if(P.st==='bite'&&has('bite')&&!e.elite&&!e.boss&&rng()<.15)e.elite=true};
// 쓰러질 공격을 버티는지
X.save1=()=>{if(X.soul&&ds('soul')){X.soul=false;P.hp=Math.round(P.max*.3);ev('breath2',{x:P.x,y:P.y});X.dish=null;return true}if(has('breath')&&X.brT<=0){X.brT=60;P.hp=Math.round(P.max*.25);ev('breath2',{x:P.x,y:P.y});return true}return false};
X.reset=reb=>{for(const k in X.fk)X.fk[k]=0;X.o30=0;X.tk={hid:0,evn:0,tgt:0,land:0,raid:0,old:0,cons:0,ctr:0,swp:0,cmb:0};X.hid={};X.hidT={};X.hidR={};X.pok={};X.trkT={};if(reb){X.lands={};X.flags=[];X.raid=null;X.tree={hunt:0,live:0,prey:0};X.pick={hunt:[],live:[],prey:[]};X.pts=0;X.dish=null}};
const S='tk hid hidT hidR pals bask eggs dish book bek alt tree pick pts npc named rooms evn nest npcT hatched trkT soul road asks lands raidT o30'.split(' ');
X.save=()=>{const o={};for(const k of S)o[k]=JSON.parse(JSON.stringify(X[k]??null));o.back=G.mi===CAVE||G.mi===HOME?X.back:null;return o};
// 예전 저장(가지마다 아홉 칸)은 쓴 점수를 모두 돌려주고 새 갈래에서 다시 고르게 한다. 갈림길에 고른 쪽이 없으면 그 앞까지만 연 것으로 친다
function loadTree(s){X.back0=0;X.pick={hunt:[],live:[],prey:[]};if(!s.pick){let n=0;for(const b in X.tree){for(let i=0;i<Math.min(9,X.tree[b]);i++)n+=i%3===2?3:1;X.tree[b]=0}X.pts+=n;X.back0=n;return}for(const b in X.tree){let n=Math.min(TMAX,X.tree[b]);const L=Array.isArray(s.pick[b])?s.pick[b]:[];for(let k=0;k*5+4<n;k++){if(L[k]!==0&&L[k]!==1){for(let i=k*5+4;i<n;i++)X.pts+=TCOST(i);n=k*5+4;break}X.pick[b][k]=L[k]}X.tree[b]=n}}
X.load=s=>{if(!s||typeof s!=='object')return;const num=(o,d)=>{const r={};for(const k in d)r[k]=Math.max(0,Math.floor(+o?.[k]||0));return r};X.tk=num(s.tk,X.tk);X.tree=num(s.tree,X.tree);for(const k in ALTAR)X.alt[k]=Math.min(AMAX,Math.max(0,Math.floor(+s.alt?.[k]||0)));X.pts=Math.max(0,Math.floor(+s.pts||0));loadTree(s);X.nest=Math.min(2,Math.max(0,Math.floor(+s.nest||0)));
 X.pals=(Array.isArray(s.pals)?s.pals:[]).filter(q=>q&&MOBS[q.k]).slice(0,X.cap()).map(q=>({k:q.k,g:!!q.g,on:!!q.on,n:+q.n||0}));X.eggs=(Array.isArray(s.eggs)?s.eggs:[]).filter(q=>q&&MOBS[q.k]).slice(0,3).map(q=>({k:q.k,t:+q.t||0}));X.book=[...new Set((Array.isArray(s.book)?s.book:[]).filter(k=>DISH[k]))];X.dish=s.dish&&DISHK[s.dish.k]&&s.dish.t>0?{k:s.dish.k,t:Math.min(900,+s.dish.t)}:null;X.soul=!!s.soul;
 for(const[k,f]of[['bek',MOBS],['bask',FLAV],['named',NAMED],['npc',FOLK]]){X[k]={};for(const q in s[k]||{})if(f[q])X[k][q]=Math.floor(+s[k][q]||0)}for(const q in s.trkT||{})X.trkT[q]=+s.trkT[q]||0;for(const k of['hidT','hidR']){X[k]={};for(const q in s[k]||{})if(/^\d+_[01]$/.test(q))X[k][q]=Math.max(0,+s[k][q]||0)}for(const q in s.hid||{})if(Array.isArray(s.hid[q]))X.hid[q]=[0,1].map(i=>Math.min(3,Math.max(0,Math.floor(+s.hid[q][i]||0))));X.rooms=Math.floor(+s.rooms||0);X.evn=Math.floor(+s.evn||0);X.hatched=Math.floor(+s.hatched||0);X.road=Math.floor(+s.road||0);X.asks={};for(const w in s.asks||{})if(ASKS[w]){const a=s.asks[w]||{};X.asks[w]={i:Math.max(0,Math.floor(+a.i||0)),n:Math.max(0,Math.floor(+a.n||0)),t:Math.min(ASKT,Math.max(0,+a.t||0)),on:!!a.on}}X.npcT=+s.npcT||150;X.raidT=Math.max(30,Math.min(RAID.gap[1],+s.raidT||150));X.o30=Math.max(0,Math.floor(+s.o30||0));X.lands={};for(const q in s.lands||{})if(MAPS[q]?.tier>7&&Array.isArray(s.lands[q]))X.lands[q]=[0,1,2,3].map(i=>s.lands[q][i]?1:0)};
return X}
if(typeof module!=='undefined')module.exports={FUN,CAVE,HOME,HKEY,ROOMN,NEVT,GIM,NAMED,FLA,FLAV,DISH,DISHK,ALTAR,AMAX,TREE,TCOST,TMAX,TFORK,FKN,FOLK,NESTC,STN,SPOTN,PLATE,POTS,GEMS};
