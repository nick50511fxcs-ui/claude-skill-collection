// 포식 스킬과 특성. 3차부터는 몬스터마다 가르치는 스킬이 다르고, 처음 먹은 종류마다 작은 특성을 영구히 얻는다
const SK16={
 spear:{n:3,k:'spear',name:'뼈 창',cd:5,dur:.44,d:'뼈 창을 던져 일직선의 적을 모두 관통합니다'},
 grasp:{n:3,k:'grasp',name:'시체 손아귀',cd:9,dur:.5,d:'땅에서 손이 솟아 적들을 붙잡고 체력을 흡수합니다'},
 miasma:{n:3,k:'miasma',name:'독 안개',cd:12,dur:.4,d:'6초 동안 몸 주변에 독 안개를 두릅니다'},
 rend:{n:3,k:'rend',name:'난도질',cd:6,dur:.76,d:'이동하면서 전방을 5번 벱니다'},
 fireb:{n:3,k:'fireb',name:'불덩이',cd:5,dur:.42,d:'적중한 자리에서 폭발하는 불덩이를 던집니다'},
 magma:{n:3,k:'magma',name:'용암 발자국',cd:12,dur:.3,d:'5초 동안 빨라지고 지나간 길에 용암을 남깁니다'},
 rock:{n:3,k:'rock',name:'바위 던지기',cd:8,dur:.64,d:'적들 위에 바위를 떨어뜨려 넘어뜨립니다'},
 frost:{n:3,k:'frost',name:'얼음 숨결',cd:9,dur:.78,d:'전방으로 냉기를 뿜어 적들을 얼립니다'},
 guard:{n:3,k:'guard',name:'방패 반격',cd:7,dur:.86,d:'자세를 잡는 동안 공격을 막고 크게 반격합니다'},
 roar:{n:3,k:'roar',name:'전투 포효',cd:14,dur:.56,d:'주변 적을 밀쳐 내고 6초 동안 공격력이 증가합니다'},
 shell:{n:3,k:'shell',name:'바위 껍질',cd:15,dur:.36,d:'껍질이 피해를 대신 받고, 공격한 적에게 피해를 돌려줍니다'},
 link:{n:3,k:'link',name:'영혼 사슬',cd:12,dur:.42,d:'적 5명을 5초 동안 묶어 피해를 공유하게 합니다'},
 breath:{n:3,k:'breath',name:'용의 숨결',cd:10,dur:1.3,d:'천천히 이동하며 전방을 불길로 휩씁니다'},
 gale:{n:3,k:'gale',name:'돌풍 날개',cd:10,dur:.46,d:'적을 끌고 가는 회오리를 날립니다'},
 starf:{n:3,k:'starf',name:'별똥별',cd:11,dur:.5,d:'화면의 모든 적에게 별이 쏟아집니다'},
 maw:{n:3,k:'maw',name:'검은 아귀',cd:12,dur:.6,d:'적들을 빨아들여 물어뜯고, 체력이 낮은 적은 삼킵니다'}};
const FORM16={
 spear:[['세 갈래 창','창 3개를 부채꼴로 던집니다'],['되돌아오는 창','끝까지 날아간 창이 돌아오며 한 번 더 관통합니다']],
 grasp:[['넓은 손아귀','훨씬 넓은 범위에서 손이 솟습니다'],['끌어내리는 손','손이 사라질 때 적을 넘어뜨리고 체력을 더 흡수합니다']],
 miasma:[['짙은 안개','안개가 훨씬 넓게 퍼집니다'],['안개 폭발','안개가 사라질 때 크게 폭발합니다']],
 rend:[['연속 베기','5번이 아니라 8번 벱니다'],['피의 갈증','공격할 때마다 체력을 회복합니다']],
 fireb:[['세 갈래 불덩이','작은 불덩이 3개로 나뉘어 날아갑니다'],['큰 불덩이','훨씬 크게 폭발합니다']],
 magma:[['끓는 발','걸을 때마다 발밑이 폭발합니다'],['불붙은 발','이동 속도가 더 크게 증가합니다']],
 rock:[['구르는 바위','떨어진 바위가 앞으로 구르며 깔아뭉갭니다'],['쪼개지는 바위','바위가 4조각으로 쪼개져 튑니다']],
 frost:[['넓은 숨결','더 넓고 멀리 뿜습니다'],['깨지는 얼음','얼어붙은 적을 공격하면 얼음이 폭발합니다']],
 guard:[['넓은 반격','반격 범위가 훨씬 넓어집니다'],['투사체 반사','주변의 투사체를 모두 반사합니다']],
 roar:[['피 끓는 포효','공격력이 더 크게 증가합니다'],['위협의 포효','범위가 넓어지고 적이 오랫동안 움츠러듭니다']],
 shell:[['가시 껍질','맞을 때마다 주변의 적에게 피해를 줍니다'],['껍질 폭발','껍질이 사라질 때 크게 폭발합니다']],
 link:[['긴 사슬','8명까지 묶습니다'],['사슬 폭발','사슬이 풀릴 때 묶인 적이 모두 폭발합니다']],
 breath:[['긴 숨결','지속 시간이 크게 늘어납니다'],['푸른 불','피해가 증가하고 마지막에 적들을 넘어뜨립니다']],
 gale:[['쌍둥이 돌풍','앞뒤로 회오리를 하나씩 날립니다'],['자라는 돌풍','회오리가 점점 커지다가 폭발합니다']],
 starf:[['쏟아지는 별','별의 개수가 약 2배로 증가합니다'],['큰 별','마지막에 큰 별 하나가 떨어집니다']],
 maw:[['두 번 물기','한 번 더 뭅니다'],['끝없는 허기','삼킨 적의 수만큼 8초 동안 공격력이 증가합니다']]};
const AUG16={spear:['굵은 뼈','가벼운 뼈'],grasp:['억센 손','재빠른 손'],miasma:['썩은 피','마르지 않는 안개'],rend:['날카로운 손톱','쉬지 않는 손'],fireb:['뜨거운 불씨','잔불'],magma:['깊은 용암','식지 않는 발'],rock:['무거운 바위','가벼운 바위'],frost:['시린 숨결','긴 겨울'],guard:['묵직한 반격','빠른 자세'],roar:['우렁찬 목청','지치지 않는 목청'],shell:['두꺼운 껍질','자라는 껍질'],link:['날카로운 사슬','가는 사슬'],breath:['용의 심장','용의 허파'],gale:['칼바람','순풍'],starf:['무거운 별','쏟아지는 유성'],maw:['날카로운 이','빈 배']};
const END16={spear:'창이 지나간 땅에서 뼈 가시가 솟습니다',grasp:'다른 적 무리에게도 손이 솟습니다',miasma:'안개 속에서 처치한 적이 독 웅덩이를 남깁니다',rend:'마지막에 전방을 크게 벱니다',fireb:'폭발한 자리가 한 번 더 폭발합니다',magma:'용암이 식을 때 발밑에서 크게 폭발합니다',rock:'바위 2개를 떨어뜨립니다',frost:'빙결 시간이 크게 늘어납니다',guard:'반격 후 3초 동안 받는 피해가 40% 감소합니다',roar:'적을 처치할 때마다 포효 지속 시간이 늘어납니다',shell:'껍질이 사라진 뒤 한 번 더 생깁니다',link:'묶인 적이 처치되면 나머지도 큰 피해를 입습니다',breath:'불길이 지나간 땅이 계속 탑니다',gale:'회오리가 적들을 쫓아다닙니다',starf:'맞은 적은 3초 동안 받는 피해가 20% 증가합니다',maw:'범위가 넓어지고, 체력 30% 이하인 적은 모두 삼킵니다'};
const AUG_16=Object.fromEntries(Object.entries(AUG16).map(([k,[a,b]])=>[k,[[a,'피해가 40% 증가합니다'],[b,'쿨타임이 30% 감소합니다']]]));
// 몬스터가 가르치는 스킬. 없으면 슬라임, 늑대, 박쥐, 멧돼지의 네 스킬
const TEACH={};for(const[k,l]of Object.entries({spear:'bones sold hound boner sniperm',grasp:'ghoulm wightm',miasma:'ven sbat',rend:'gnollm redm whoundm',fireb:'impm demonm fhoundm ifritm',magma:'lavam magmam ashm lizm',rock:'ogrem giantm rtrollm fgiantm',frost:'frostw icem spiderm yetim harpym',guard:'warden bknm dknm',roar:'onim minom wyvm',shell:'golemm obsm dollm guard9',link:'shadem phanm lichm reap9 aby9',breath:'bdragm drakem drg9',gale:'griffm gargm',starf:'starbug fangel keep9 wolf9',maw:'hung10 ewolf10 evan10 eeye10 etitan10'}))for(const m of l.split(' '))TEACH[m]=k;
// 특성: 종류마다 처음 먹을 때 한 번. [이름, 능력, 값(%)]. 환생해도 남는다
const TSTAT={atk:'공격력',def:'받는 피해',crit:'치명타 확률',spd:'이동 속도',heal:'회복량',exp:'경험치',mat:'재료',prey:'포식 가능한 적 출현율',cd:'포식 스킬 쿨타임',sk:'포식 스킬 피해',uq:'고유 스킬 피해',bite:'물어뜯기 피해',low:'체력 50% 이하일 때 공격력',boss:'보스에게 주는 피해',kskel:'해골에게 주는 피해',kbig:'대형 적에게 주는 피해',rfire:'화염 속성 적에게 받는 피해',rice:'냉기 속성 적에게 받는 피해',regen:'초당 체력 회복'},TNEG=new Set(['def','cd','rfire','rice']);
const TRAIT={slime:['말랑한 몸','def',1],bat:['밤눈','prey',5],moss:['이끼 냄새','mat',2],boar:['억센 목','atk',1],wolf:['숲 달리기','spd',1],red:['붉은 분노','low',4],bat2:['피 냄새','heal',3],
 rotten:['썩은 위장','heal',3],black:['검은 발톱','crit',1],tusker:['단단한 송곳니','bite',6],dusk:['황혼의 귀','cd',1],
 ven:['맹독 피','sk',3],swolf:['늪 가죽','def',1],sboar:['바위 등','def',1.5],sbat:['늪의 귀','exp',2],ghoulm:['무덤 식성','heal',4],bones:['빈 뼈','kskel',4],sold:['녹슨 칼솜씨','atk',1],hound:['뼈 발','spd',1],warden:['묘비 어깨','def',1],
 wightm:['차가운 손','cd',1.5],shadem:['그림자 걸음','crit',1],boner:['사수의 눈','crit',1],giantm:['거대한 뼈','kbig',4],gnollm:['약탈 본능','mat',3],redm:['피 묻은 모자','crit',2],lavam:['용암 살갗','rfire',5],impm:['재빠른 손놀림','cd',1.5],ogrem:['오거 힘줄','atk',1.5],
 frostw:['서리 털','rice',4],icem:['차가운 심장','rice',4],bknm:['기사의 자세','def',1],rtrollm:['트롤 피','regen',.1],onim:['술기운','low',5],magmam:['끓는 피','rfire',4],demonm:['악마의 계산','exp',3],sniperm:['정밀 조준','crit',1.5],minom:['황소 목','boss',2],
 spiderm:['여덟 눈','prey',6],yetim:['예티 털가죽','rice',8],harpym:['가벼운 깃털','spd',1.5],golemm:['얼음 심장','def',1.5],dknm:['죽음의 맹세','atk',1.5],wyvm:['비룡 날개','spd',1],phanm:['흐릿한 형체','def',1],lichm:['리치의 지혜','uq',2],fgiantm:['거인의 팔','kbig',5],
 ashm:['잿가루','rfire',4],lizm:['도마뱀 비늘','rfire',5],fhoundm:['불의 후각','mat',3],obsm:['흑요석 피부','def',1.5],bdragm:['용 뼈','kskel',5],drakem:['새끼 용의 숨','sk',4],ifritm:['불의 왕','atk',1.5],
 whoundm:['사냥개 이빨','bite',8],dollm:['강철 심장','regen',.1],gargm:['돌 날개','def',1],griffm:['독수리 눈','crit',1.5],
 starbug:['별빛 배','exp',3],fangel:['타락한 깃털','uq',2],wolf9:['별가루 발','spd',1],reap9:['사신의 낫','crit',2],guard9:['파수상 어깨','boss',3],keep9:['별 읽기','cd',2],aby9:['심연의 입','heal',5],drg9:['고룡의 위엄','atk',2],
 hung10:['끝없는 허기','prey',8],ewolf10:['잠식된 송곳니','bite',8],evan10:['잠식된 갑옷','def',1.5],eeye10:['잠식된 눈','uq',3],etitan10:['잠식된 거인의 힘','atk',2],
 jel4:['물렁한 살','heal',2],jel5:['뭉치는 몸','def',1],jel6:['삼킨 갑옷','def',1],jel7:['끓는 점액','sk',3],jel8:['굳은 점액','kbig',4],jel9:['별을 삼킨 배','exp',2],jel10:['끝없이 불어나는 몸','regen',.1]};
const traitD=k=>{const q=TRAIT[k];return q?`${TSTAT[q[1]]} ${TNEG.has(q[1])?'-':'+'}${q[2]}%`:''};
const FIREK=new Set('lavam impm magmam demonm onim ashm lizm fhoundm ifritm drakem obsm dragon'.split(' ')),ICEK=new Set('frostw icem spiderm yetim harpym golemm fgiantm lichm rtrollm titan fist'.split(' '));
const SLOT16=[6,12];
function PREYX(G,A){const{P,R,rng,clamp,ev,boom,hurtE,set,live,dn,down,heal,crowd,pool,poison,fx,snd6,put7,area,fell,used,sm,fm,free8,MOBS,CFG,SKILL}=A,Z={},at=o=>G.atk()*o,pk=(w,o={})=>ev('pk',{w,x:P.x,y:P.y,f:P.face,...o});
// --- 특성 합
let tc=null,tn=-1;Z.sum=()=>{const n=Object.keys(P.ate).length;if(!tc||tn!==n){tn=n;tc={};for(const k in P.ate){const q=TRAIT[k];if(q)tc[q[1]]=(tc[q[1]]||0)+q[2]/100}}return tc};Z.v=k=>Z.sum()[k]||0;Z.clr=()=>{tc=null};
G.slotN=()=>{let n=0;for(const k in SKILL)if(G.has(k))n++;let s=3;for(const q of SLOT16)if(n>=q)s++;return s};
// 먹은 뒤: 스킬을 배우거나 키우고, 처음 먹은 종류면 특성을 얻는다
Z.eat=e=>{if(e.c.shard8)return;const t=TEACH[e.kind]||(e.c.skel?null:e.type),n0=G.slotN();if(t){const had=G.has(t);P.tr[t]+=e.boss?2:1;P.trL=[t,...(P.trL||[]).filter(q=>q!==t)].slice(0,4);if(!had&&G.has(t)){if(P.eq.length<G.slotN())P.eq.push(t);ev('unlock',{type:t,eq:P.eq.includes(t)});if(G.slotN()>n0)ev('slot16',{n:G.slotN()})}else if(!had)ev('trace',{type:t,n:P.tr[t],need:G.need(t)});else{const g=e.boss?20:8;for(let i=0;i<g;i++)used(t);ev('trace',{type:t,n:99,need:G.need(t),grow:P.use[t]<A.SKST[3]?g:0})}}
 if(TRAIT[e.kind]&&!e.c.lord){const f=!P.ate[e.kind];P.ate[e.kind]=(P.ate[e.kind]||0)+1;if(f){Z.clr();ev('trait',{kind:e.kind,n:Object.keys(P.ate).length})}}};
// 특성이 없던 때의 저장: 많이 쓰러뜨린 종류는 먹어 본 것으로 쳐 준다
Z.old=bek=>{let left=G.reb?99:G.eaten;const L=Object.keys(bek||{}).filter(k=>TRAIT[k]&&bek[k]>=30).sort((a,b)=>bek[b]-bek[a]);for(const k of L){if(left<=0)break;const n=Math.min(left,3,1+Math.floor(bek[k]/60));left-=n;P.ate[k]=n;const t=TEACH[k];if(t)P.tr[t]+=n}Z.clr();const N=Object.keys(SK16).filter(k=>G.has(k));for(const k of N)if(P.eq.length<G.slotN()&&!P.eq.includes(k))P.eq.push(k);return[Object.keys(P.ate).length,N.length]};
// --- 쓰기
Z.dur=()=>P.sk==='breath'?(fm('breath',0)?1.95:1.3):SK16[P.sk]?.dur||.4;
Z.cast=k=>{if(!SK16[k])return 0;P.sk=k;P.n16=0;set(P,'psk');P.hits=new Set;pk(k,{s:'go'});return 1};
const box=(l,h,m,po,f=P.face)=>{let n=0;for(const e of[...G.es]){const d=(e.x-P.x)*f;if(live(e)&&d>-14&&d<l+5*e.size&&Math.abs(e.y-P.y)<h&&hurtE(e,at(m)*R(.94,1.06),po,f,'p')){n++;ev('hit',{x:e.x,y:e.y,f})}}G.pop(P.x+P.face*l*.5,P.y,l*.5,h);return n};
const cone=(l,w,s,f)=>{let n=0;for(const e of[...G.es]){const d=(e.x-P.x)*P.face;if(live(e)&&d>-10&&d<l+4*e.size&&Math.abs(e.y-P.y)<w+Math.max(0,d)*s){n++;f(e)}}G.pop(P.x+P.face*l*.5,P.y,l*.5,w+l*s*.6);return n};
const spot=(r,d)=>{const e=crowd(r);return e?[e.x,e.y]:[clamp(P.x+P.face*d,12,G.map.w-12),P.y]};
Z.step=(dt,I,t)=>{const k=P.sk,F=P.face,m=sm(k),L=G.sk(k),go=a=>!P.did&&t>=a&&(P.did=true),every=T=>P.n16<T.length&&t>=T[P.n16]&&++P.n16,slow=v=>[I.x*v,I.y*v];
 if(k==='spear'&&go(.16)){const V=fm(k,0)?[-64,0,64]:[0],b=fm(k,1);for(const v of V)G.bolts.push({sp16:1,one:true,x:P.x+F*14,y:P.y,v:F*430,vy:v,t:0,life:b?.86:.5,ret:b,m:(V.length>1?1.2:1.95)*m,r:12,w:15,po:16,big:true,pc:99,hit:new Set,u16:k});if(L>4)for(let i=0;i<3;i++)G.echo.push({p16:'spike',x:clamp(P.x+F*(58+i*52),10,G.map.w-10),y:P.y,t:.16+i*.09,m:.85*m});pk('spear',{s:'hit'});snd6('cut');snd6('reap')}
 if(k==='grasp'&&go(.22)){const[x,y]=spot(150,62);put7('hand16',x,y,1.7,{r:fm(k,0)?76:52,m,n:.02,sub:L>4,ids:[]});snd6('dark');G.shake=3}
 if(k==='miasma'&&go(.15)){P.mia=6;P.miN=0;P.miU=0;fx('spore',P.x,P.y-8);snd6('acid')}
 if(k==='rend'){const T=fm(k,0)?[.08,.16,.24,.32,.4,.48,.56,.64]:[.1,.22,.34,.46,.58];if(every(T)){const n=box(58,27,(fm(k,0)?.98:1.25)*m,5);pk('rend',{s:'cut',n:P.n16,z:P.n16===T.length});snd6('cut');if(n){if(!P.did){P.did=true;used(k)}if(fm(k,1))heal(P.max*Math.min(.018,.004*n));G.stop=Math.max(G.stop,.02);G.shake=Math.max(G.shake,2)}if(P.n16===T.length&&L>4){const x=clamp(P.x+F*34,10,G.map.w-10);fx('dslash',x,P.y+2,{f:F});boom(x,P.y,60,1.9*m,'p');G.pop(x,P.y,54,30);G.shake=6;G.stop=.06}}return slow(.6)}
 if(k==='fireb'&&go(.17)){const V=fm(k,0)?[-58,0,58]:[0],big=fm(k,1);for(const v of V)G.bolts.push({fb16:big?2:1,x:P.x+F*14,y:P.y,v:F*280,vy:v,t:0,life:.68,m:(V.length>1?1.15:2.1)*m,r:(big?54:34)*(V.length>1?.86:1),po:16,big:true,pc:0,hit:new Set,burn:.7,u16:k,re:L>4});snd6('fire')}
 if(k==='magma'&&go(.1)){P.mag=5;P.mgN=.5;P.mgX=-99;P.mgU=0;fx('lgey',P.x,P.y+3);snd6('fire')}
 if(k==='rock'){if(go(.34)){const S=new Set,N=L>4?2:1;for(let i=0;i<N;i++){const e=crowd(175,S);if(e)for(const o of G.es)if(Math.hypot(o.x-e.x,(o.y-e.y)*1.5)<44)S.add(o.id);const x=e?e.x:clamp(P.x+F*(74+i*46),12,G.map.w-12),y=e?e.y:P.y,T=.4+i*.2;G.rain.push({kind4:'rock',p16:'rock',m,F,x0:P.x+F*8,y0:P.y,x,y,t:T,T,u16:i?0:e&&k})}snd6('wing');ev('heave')}return[0,0]}
 if(k==='frost'){if(every([.16,.28,.4,.52])){const z=P.n16===4,w=fm(k,0),n=cone(w?134:108,10,w?.42:.27,e=>{hurtE(e,at(.56*m),5,F,'p');e.chill=Math.max(e.chill||0,2.6);if(z&&live(e)&&free8(e)){e.frz=Math.max(e.frz||0,L>4?2.8:1.5);e.z=0;if(fm(k,1))e.sh16=G.t+e.frz}});if(n&&!P.did){P.did=true;used(k)}if(P.n16===1){pk('frost',{s:'cut',w2:w});snd6('ice')}}return slow(.35)}
 if(k==='guard'){if(go(.7)){const n=box(44,20,1.5*m,18);pk('guard',{s:'bash'});snd6('cut');if(n){used(k);G.stop=.05;G.shake=4}}return slow(t<.7?.35:0)}
 if(k==='roar'&&go(.2)){const r=fm(k,1)?138:108;let n=0;area(P.x,P.y,r,e=>{n++;hurtE(e,at(.95*m),14,Math.sign(e.x-P.x)||1,'p');if(live(e)&&free8(e)&&!dn(e)){e.kx=(Math.sign(e.x-P.x)||1)*230;set(e,'rest');e.cool=fm(k,1)?2.6:1.2;if(fm(k,1))e.chill=3}});if(n)used(k);P.roar=6;pk('roar',{s:'hit',r});snd6('roar');G.shake=7;G.stop=.05;G.pop(P.x,P.y,r*.8,r*.4)}
 if(k==='shell'&&go(.12)){P.sh16=P.shM=P.max*.24*m;P.shT=9;P.shR=L>4?1:0;P.shU=0;pk('shell',{s:'on'});snd6('dig')}
 if(k==='link'&&go(.18)){const[x,y]=spot(155,60),N=fm(k,0)?8:5,Q=G.es.filter(e=>live(e)&&Math.hypot(e.x-x,(e.y-y)*1.3)<135).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).slice(0,N);if(Q.length){used(k);G.lk16={ids:Q.map(e=>e.id),t:5,n:.15,s:0,m};for(const e of Q){e.lk=G.t+5;e.lkO=0}for(const e of Q)hurtE(e,at(.75*m),6,Math.sign(e.x-P.x)||1,'p')}pk('link',{s:'on',L:Q.map(e=>[e.x,e.y-14])});snd6('dark');snd6('bell',{n:1})}
 if(k==='breath'){const D=Z.dur(),N=Math.floor((D-.4)/.13),q=(t-.22)/.13;if(q>=0&&P.n16<=q&&P.n16<N){P.n16++;const z=P.n16===N,b=fm(k,1),n=cone(136,11,.2,e=>{hurtE(e,at(.46*m*(b?1.3:1)),4,F,'p');if(z&&b&&live(e)&&free8(e)&&!dn(e))down(e)});if(n&&!P.did){P.did=true;used(k)}if(P.n16%5===1){pk('breath',{s:'cut',b});snd6('fire')}if(L>4&&P.n16%3===0)pool(clamp(P.x+F*(40+P.n16*9%90),10,G.map.w-10),P.y+R(-8,8),15,3,{hot:.9});G.shake=Math.max(G.shake,1.5)}return slow(.45)}
 if(k==='gale'&&go(.16)){for(const f of fm(k,0)?[F,-F]:[F])put7('gale16',P.x+f*22,P.y,2.5,{f,r:38,m,n:.05,g:fm(k,1),h:L>4,u16:k});snd6('wing');snd6('reap')}
 if(k==='starf'&&go(.2)){const N=fm(k,0)?11:6,Q=G.es.filter(e=>live(e)&&Math.abs(e.x-P.x)<178);for(let i=0;i<N;i++){const e=Q.length?Q[Math.floor(rng()*Q.length)]:null,T=.3+i*.085;G.rain.push({kind4:'star16',p16:'star',m,id:e?.id,x:e?e.x:clamp(P.x+P.face*(30+i*15),12,G.map.w-12),y:e?e.y:R(CFG.Y0+4,CFG.Y1-4),x0:0,y0:0,t:T,T,u16:!i&&e?k:0,v5:L>4})}if(fm(k,1)){const[x,y]=spot(178,80),T=.4+N*.085;G.rain.push({kind4:'star16',p16:'star',big:1,m,x,y,x0:0,y0:0,t:T,T,v5:L>4})}snd6('bell',{n:3})}
 if(k==='maw'&&go(.2)){const[x,y]=spot(170,70),two=fm(k,0);put7('maw16',x,y,two?1.7:1.3,{r:L>4?84:64,m,n:9,b:0,two,cut:L>4?.3:.18});snd6('dark');G.shake=4}
 return[0,0]};
// 늦게 터지는 것
Z.echo=q=>{if(q.p16==='spike'){fx('spike',q.x,q.y+2);boom(q.x,q.y,34,q.m,'p');G.pop(q.x,q.y,30,20);G.shake=Math.max(G.shake,3)}
 if(q.p16==='shat'){fx('icebr',q.x,q.y+3);snd6('ice');boom(q.x,q.y,40,q.m,'p')}
 if(q.p16==='shard'){fx('dirt',q.x,q.y+3);boom(q.x,q.y,30,q.m,'p');G.pop(q.x,q.y,26,18);G.shake=Math.max(G.shake,3)}
 if(q.p16==='fb'){fx('bigexp',q.x,q.y+3,{s:q.r/62});snd6('boom');boom(q.x,q.y,q.r,q.m,'p');G.pop(q.x,q.y,q.r,q.r*.6);G.shake=Math.max(G.shake,5)}
 if(q.p16==='snap'){fx('darkex',q.x,q.y+3,{s:.75});boom(q.x,q.y,32,q.m,'p')}
 if(q.p16==='shell'&&P.hp>0){P.sh16=P.shM=P.shM*.5;P.shT=6;P.shU=1;pk('shell',{s:'on'})}};
Z.fb=b=>{fx('bigexp',b.x,b.y+3,{s:b.fb16>1?.85:b.r<33?.42:.56});snd6('boom');G.shake=Math.max(G.shake,b.fb16>1?6:4);if(b.re)G.echo.push({p16:'fb',x:b.x,y:b.y,t:.32,r:b.r*1.15,m:b.m*.6})};
Z.rain=b=>{const{x,y,m}=b;if(b.p16==='rock'){ev('fall4',{x,y,f4:'rock'});fx('dirt',x,y+4);if(boom(x,y,52,2.8*m,'p')&&b.u16)used(b.u16);fell(x,y,46);G.shake=8;G.stop=.07;if(fm('rock',1))for(const[a,c]of[[-46,-10],[46,-10],[-34,14],[34,14]])G.echo.push({p16:'shard',x:clamp(x+a,10,G.map.w-10),y:clamp(y+c,CFG.Y0,CFG.Y1),t:.22+Math.abs(a)*.002,m:1*m});if(fm('rock',0))put7('roll16',x,y,.95,{f:b.F,m,ids:new Set,n:9})}
 else{const r=b.big?86:31;fx(b.big?'nova8':'starf',x,y+2);snd6(b.big?'boom':'glass');let n=0;for(const e of[...G.es])if(live(e)&&Math.hypot(e.x-x,(e.y-y)*1.5)<r+4*e.size){if(b.v5)e.vu16=G.t+3;if(hurtE(e,at((b.big?2.8:1)*m),b.big?26:9,Math.sign(e.x-x)||1,'p',true))n++}if(n&&b.u16)used(b.u16);if(b.big){fell(x,y,70);G.stop=.07}G.shake=Math.max(G.shake,b.big?9:3);G.pop(x,y,r,r*.6)}};
// 땅에 남는 것
Z.field=(q,dt)=>{const tick=n=>q.n<=0&&(q.n=n,true),pull=(r,v,x=q.x,y=q.y)=>{for(const e of G.es)if(live(e)&&free8(e)){const a=x-e.x,b=y-e.y,l=Math.hypot(a,b*1.4)||1;if(l<r&&l>9){const u=Math.min(1,v*dt/l);e.x+=a*u;e.y+=b*u;e.z*=.9}}};
 if(q.k==='hand16'){if(!q.on){q.on=1;let n=0;area(q.x,q.y,q.r,e=>{n++;if(free8(e)&&!dn(e)){e.frz=Math.max(e.frz||0,1.6);e.hd16=G.t+1.6;e.z=0;q.ids.push(e.id)}});if(n)used('grasp');ev('pk',{w:'grasp',s:'on',x:q.x,y:q.y,r:q.r,L:G.es.filter(e=>q.ids.includes(e.id)).map(e=>[e.x,e.y])})}
  if(q.sub&&q.t>.45){q.sub=0;const S=new Set(G.es.filter(e=>Math.hypot(e.x-q.x,(e.y-q.y)*1.5)<q.r+20).map(e=>e.id)),e=crowd(200,S);if(e)put7('hand16',e.x,e.y,1.7,{r:q.r*.8,m:q.m*.8,n:.02,ids:[]})}
  if(tick(.36)){let n=0;area(q.x,q.y,q.r,e=>{n++;hurtE(e,at(.5*q.m*(e.boss?1.4:1)),3,0,'p')});if(n){const h=heal(P.max*Math.min(.02,.0045*n));if(h>=1)ev('heal',{n:Math.round(h)})}G.pop(q.x,q.y,q.r,q.r*.6)}
  if(q.t>q.life-.05&&!q.end){q.end=1;if(fm('grasp',1)){let n=0;area(q.x,q.y,q.r,e=>{n++;hurtE(e,at(1.4*q.m),20,0,'p',true);if(live(e)&&free8(e)&&!dn(e)){e.frz=0;down(e)}});if(n)ev('heal',{n:Math.max(1,Math.round(heal(P.max*Math.min(.09,.015*n))))});fx('hands9',q.x,q.y+4);snd6('dig');G.shake=5}}}
 if(q.k==='roll16'){q.x=clamp(q.x+q.f*205*dt,12,G.map.w-12);for(const e of[...G.es])if(live(e)&&!q.ids.has(e.id)&&Math.abs(e.x-q.x)<20+5*e.size&&Math.abs(e.y-q.y)<18){q.ids.add(e.id);hurtE(e,at(1.4*q.m),30,q.f,'p',true)&&ev('slam',{x:e.x,y:e.y,f:q.f});if(live(e)&&free8(e)&&!dn(e))down(e)}G.pop(q.x,q.y,20,18);if(q.t>q.life-.04&&!q.end){q.end=1;fx('dirt',q.x,q.y+3);snd6('dig');boom(q.x,q.y,34,.9*q.m,'p')}}
 if(q.k==='gale16'){const e=q.h?crowd(230):null;if(e){const a=e.x-q.x,b=e.y-q.y,l=Math.hypot(a,b)||1,u=Math.min(1,92*dt/l);if(l>10){q.x+=a*u;q.y+=b*u}}else q.x+=q.f*80*dt;q.x=clamp(q.x,14,G.map.w-14);if(q.g)q.r=38+q.t*13;pull(q.r+66,170);if(tick(.25)){const n=boom(q.x,q.y,q.r,.52*q.m,'p');if(n&&q.u16){used(q.u16);q.u16=0}G.pop(q.x,q.y,q.r,q.r*.6)}if(q.t>q.life-.05&&!q.end){q.end=1;if(q.g){fx('torn8',q.x,q.y+3);boom(q.x,q.y,q.r+12,1.9*q.m,'p');fell(q.x,q.y,q.r+6);snd6('wing');G.shake=6}}}
 if(q.k==='maw16'){if(!q.b)pull(140,230);let n=0;const gulp=e=>{const h=e.hp;e.hp=Math.min(1,h);hurtE(e,h+1,30,0,'p',true);if(live(e))e.hp=h;else n++},bite=(m,i)=>{q.b=i;n=0;let c=0;for(const e of[...G.es])if(live(e)&&Math.hypot(e.x-q.x,(e.y-q.y)*1.5)<q.r+4*e.size){c++;if(free8(e)&&e.hp<e.max*q.cut){ev('gulp8',{x:e.x,y:e.y});gulp(e)}else{hurtE(e,at(m*q.m),30,Math.sign(e.x-q.x)||1,'p',true);if(live(e)&&free8(e)&&e.hp<e.max*q.cut)gulp(e)}}if(i===1&&c)used('maw');if(n){ev('heal',{n:Math.max(1,Math.round(heal(P.max*Math.min(.12,.02*n))))});if(fm('maw',1)){P.mwN=Math.min(10,(P.mwT>0?P.mwN:0)+n);P.mwT=8}}fx('implo',q.x,q.y+2);snd6('boom');G.shake=9;G.stop=.08;G.pop(q.x,q.y,q.r,q.r*.6);ev('pk',{w:'maw',s:'bite',x:q.x,y:q.y,n})};if(!q.b&&q.t>=.95)bite(4.4,1);if(q.two&&q.b===1&&q.t>=1.35)bite(3,2)}};
// --- 늘 도는 것
Z.tick=dt=>{const rg=Z.v('regen');if(rg&&P.hp>0&&P.hp<P.max)P.hp=Math.min(P.max,P.hp+P.max*rg*dt);P.roar=Math.max(0,(P.roar||0)-dt);P.gdT=Math.max(0,(P.gdT||0)-dt);P.mwT=Math.max(0,(P.mwT||0)-dt);
 if(P.mia>0){P.mia-=dt;const m=sm('miasma'),r=fm('miasma',0)?84:60;if((P.miN-=dt)<=0){P.miN=.45;let n=0;area(P.x,P.y,r,e=>{n++;poison(e,1);hurtE(e,at(.34*m),2,0,'d')});if(n&&!P.miU){P.miU=1;used('miasma')}G.pop(P.x,P.y,r*.7,r*.4)}if(P.mia<=0&&fm('miasma',1)&&P.hp>0){boom(P.x,P.y,88,2.4*m,'p');area(P.x,P.y,88,e=>poison(e,3));fx('acidx',P.x,P.y+3);for(const f of[-1,1])fx('acidx',P.x+f*44,P.y+2,{f});snd6('acid');G.shake=6}}
 if(P.mag>0){P.mag-=dt;const m=sm('magma');if(P.st!=='dead'&&Math.hypot(P.x-P.mgX,(P.y-(P.mgY||0))*1.4)>15){P.mgX=P.x;P.mgY=P.y;pool(P.x,P.y,13,2.6,{hot:Math.min(1.7,.95*m)})}if(!P.mgU&&G.es.some(e=>live(e)&&Math.abs(e.x-P.x)<26&&Math.abs(e.y-P.y)<18)){P.mgU=1;used('magma')}if(fm('magma',0)&&(P.mgN-=dt)<=0){P.mgN=.85;fx('lgey',P.x,P.y+3);boom(P.x,P.y,44,1.1*m,'p');snd6('fire')}if(P.mag<=0&&G.sk('magma')>4&&P.hp>0){fx('geyser',P.x,P.y+3);fx('bigexp',P.x,P.y+3);boom(P.x,P.y,80,2.7*m,'p');fell(P.x,P.y,60);snd6('boom');G.shake=8}}
 if(P.sh16>0&&(P.shT-=dt)<=0)Z.crack();
 const K=G.lk16;if(K){K.t-=dt;if((K.n-=dt)<=0){K.n=.15;const s=K.s;K.s=0;if(s>0){const c=at(2.4*K.m);for(const e of G.es.filter(e=>K.ids.includes(e.id)&&live(e))){const x=Math.min(c,(s-(e.lkO||0))*.22);e.lkO=0;if(x>1)hurtE(e,x,1,0,'lk')}for(const e of G.es)e.lkO=0;ev('pk',{w:'link',s:'pulse',x:P.x,y:P.y})}}if(K.t<=0||!G.es.some(e=>K.ids.includes(e.id)&&live(e))){if(fm('link',1)&&K.t<=0)for(const e of G.es)if(K.ids.includes(e.id)&&live(e))G.echo.push({p16:'snap',x:e.x,y:e.y,t:.02,m:1.8*K.m});G.lk16=null}}};
Z.crack=()=>{P.sh16=0;pk('shell',{s:'off'});snd6('dig');const m=sm('shell');if(fm('shell',1)){fx('shat',P.x,P.y+2);boom(P.x,P.y,74,2.7*m,'p');fell(P.x,P.y,60);G.shake=7}if(P.shR>0){P.shR=0;G.echo.push({p16:'shell',x:P.x,y:P.y,t:1.2})}};
Z.clear=()=>{G.lk16=null;P.mia=P.mag=P.roar=P.sh16=P.gdT=P.mwT=P.shR=0};
// 맞았을 때: 되치기
Z.hurt=(d,src)=>{if(P.st!=='psk'||P.sk!=='guard'||P.did||P.t>=.7||P.inv>0||d<=1)return false;const m=sm('guard'),r=fm('guard',0)?100:68;P.did=true;P.t=.7;P.inv=.75;P.cd.guard*=.5;used('guard');if(src&&src.x!==undefined)P.face=src.x>=P.x?1:-1;G.stop=.11;G.shake=8;pk('guard',{s:'hit',r});snd6('cut');boom(P.x,P.y,r,3.5*m,'p');if(src&&src.id&&live(src)&&free8(src)&&!dn(src))down(src);
 if(fm('guard',1)){let n=0;for(const b of G.darts)if(!b.gone&&n<8&&Math.hypot(b.x-P.x,(b.y-P.y)*1.3)<130){b.gone=true;n++;G.bolts.push({cut:true,one:true,x:b.x,y:b.y,v:(Math.sign(b.x-P.x)||P.face)*300,t:0,life:.6,m:1.3*m,r:14,po:12,big:true,pc:9,hit:new Set})}if(!n)for(const f of[-1,1])G.bolts.push({cut:true,one:true,x:P.x+f*14,y:P.y,v:f*300,t:0,life:.5,m:1.2*m,r:14,po:12,big:true,pc:9,hit:new Set})}
 if(G.sk('guard')>4)P.gdT=3;return true};
Z.def=src=>{let m=1-Z.v('def');if(P.gdT>0)m*=.6;const k=src?.kind;if(k){if(FIREK.has(k))m*=1-Z.v('rfire');if(ICEK.has(k))m*=1-Z.v('rice')}return m};
Z.soak=(d,src)=>{if(!(P.sh16>0)||d<=0)return d;const q=Math.min(P.sh16,d),m=sm('shell');P.sh16-=q;d-=q;if(!P.shU){P.shU=1;used('shell')}pk('shell',{s:'hit'});if(fm('shell',0)){boom(P.x,P.y,52,1.3*m,'p')}else if(src&&src.id&&live(src))hurtE(src,at(1.6*m),12,Math.sign(src.x-P.x)||1,'p');if(P.sh16<=.5)Z.crack();if(d<=.5){P.inv=Math.max(P.inv,.45);G.shake=2;return 0}return d};
// 때렸을 때 곱하는 값
Z.hit=(e,d)=>{const S=Z.sum();if(S.crit&&rng()<S.crit){d*=1.6;Z.cr=true}else Z.cr=false;if(S.boss&&(e.boss||e.c.head))d*=1+S.boss;if(S.kskel&&e.c.skel)d*=1+S.kskel;if(S.kbig&&e.type==='boar'&&!e.boss)d*=1+S.kbig;if(e.vu16>G.t)d*=1.2;if(e.sh16>G.t&&e.frz>0){e.sh16=0;e.frz=0;G.echo.push({p16:'shat',x:e.x,y:e.y,t:.02,m:1.25*sm('frost')})}return d};
Z.did=(e,d)=>{const K=G.lk16;if(K&&e.lk>G.t&&K.ids.includes(e.id)){K.s+=d;e.lkO=(e.lkO||0)+d}};
Z.die=e=>{if(P.roar>0&&G.sk('roar')>4&&P.roar<10)P.roar+=.5;if(P.mia>0&&G.sk('miasma')>4&&!e.child&&Math.hypot(e.x-P.x,(e.y-P.y)*1.5)<96)pool(e.x,e.y,15,3);if(G.lk16&&e.lk>G.t&&G.sk('link')>4)for(const o of G.es)if(o!==e&&live(o)&&G.lk16.ids.includes(o.id))G.echo.push({p16:'snap',x:o.x,y:o.y,t:.05,m:.9*G.lk16.m})};
Z.atk=()=>{const S=Z.sum();return(1+(S.atk||0))*(S.low&&P.hp<P.max*.5?1+S.low:1)*(P.st==='uq'&&S.uq?1+S.uq:1)*(P.st==='bite'&&S.bite?1+S.bite:1)*(P.roar>0?1+(fm('roar',0)?.3:.18):1)*(P.mwT>0?1+.03*P.mwN:1)};
Z.spd=()=>(1+Z.v('spd'))*(P.mag>0?fm('magma',1)?1.34:1.16:1);
return Z}
if(typeof module!=='undefined')module.exports={PREYX,SK16,FORM16,AUG_16,END16,TEACH,TRAIT,TSTAT,TNEG,traitD,SLOT16};
