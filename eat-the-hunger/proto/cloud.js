// ---- 계정 저장과 저장 코드 ----
// 기기 저장(localStorage)은 그대로 두고, Claude 계정 안에 한 벌 더 둔다. 어느 쪽 진행도 말없이 지우지 않는다.
// s: none 쓸 수 없음 / wait 확인 중 / on 됨 / err 닿지 않음 / full 쓰기가 막힘
const CKEY=KEY+'C',OKEY=KEY+'Old',cl={s:'none',ref:null,uid:'',ok:false,doc:null,busy:false,at:0,upAt:-1e9,soon:false,fail:0,last:'',ask:null,mine:new Map,n:0,old:null,code:'',by:''};
let cm={uid:'',seen:'',dirty:false,at:0,dev:Math.random().toString(36).slice(2,12)};const cmLoad=()=>{try{const m=JSON.parse(localStorage.getItem(CKEY));if(m&&typeof m==='object')cm={uid:String(m.uid||''),seen:String(m.seen||''),dirty:!!m.dirty,at:+m.at||0,dev:String(m.dev||cm.dev)}}catch{}};cmLoad();
const cmSave=()=>{try{localStorage.setItem(CKEY,JSON.stringify(cm))}catch{}},lsGet=k=>{try{return localStorage.getItem(k)}catch{return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
cl.old=lsGet(OKEY);
const svRead=s=>{try{const o=typeof s==='string'?JSON.parse(s):s,g=makeGame();return g.load(o)?{o,g}:null}catch{return null}};
const svPack=()=>({s:JSON.stringify(started?real||G.save():JSON.parse(lsGet(KEY)||'null')||G.save()),t:JSON.stringify(tut),k:JSON.stringify(keyset)});
// 놀이 시간과 쓴 탭만 다른 저장은 같은 저장으로 본다
const svKey=s=>s.replace(/"time":[\d.e+-]+,?/,'').replace(/,"w":"\w*"/,'');
// 막 시작한 저장(튜토리얼이거나 거의 잡지 않음)은 물어볼 것 없이 비켜 준다
const svNew=q=>!q||!q.g.reb&&q.g.tier()===1&&q.g.p.star<2&&q.g.kills<15;
// persist()가 부른다: 바뀐 것이 있으면 올릴 차례로 적어 둔다
function cloudMark(s){const k=svKey(s);if(k===cl.last)return;cl.last=k;cm.dirty=true;cm.at=Date.now();cmSave()}
const cloudSoon=()=>{cl.soon=true};
function cloudTick(){if(!cl.ok||cl.ask||away||cl.busy||!cm.dirty||real||!started)return;const t=Date.now();if(t-cl.upAt<(cl.fail?Math.min(240,20*2**cl.fail):cl.soon?4:30)*1e3)return;cloudUp()}
async function cloudUp(){if(!cl.ref||cl.busy||real)return;cl.busy=true;cl.soon=false;cl.upAt=Date.now();const rev=Math.random().toString(36).slice(2,12)+Date.now().toString(36),p=svPack(),k=cl.last=svKey(p.s);cl.mine.set(rev,++cl.n);
 try{await cl.ref.set({v:1,rev,dev:cm.dev,at:Date.now(),...p});cl.fail=0;cl.s='on';cl.at=Date.now();cm.uid=cl.uid;cm.seen=rev;if(cl.last===k)cm.dirty=false;cmSave()}
 catch(e){const c=e&&e.code;cl.fail++;cl.mine.delete(rev);if(c==='invalid_argument'||c==='quota_exceeded'){cl.ok=false;cl.s='full'}else if(c==='revoked'||c==='not_granted'||c==='capability_disabled'||c==='capability_removed'){cl.ok=false;cl.s='err'}else cl.s=cl.fail>1?'err':cl.s}
 cl.busy=false}
// 계정에서 소식이 왔다. 처음 한 번은 어느 쪽으로 이어 갈지 정하고, 그 뒤로는 다른 기기의 저장만 본다
function cloudNews(snap){if(snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;const d=snap.exists?snap.data():null,rev=d&&String(d.rev||'');if(cl.s!=='full')cl.s='on';if(away&&!cl.ok){cl.hold=snap;return}
 if(cl.ok&&(!d||cl.mine.has(rev)||rev===cm.seen||d.dev===cm.dev))return;if(d){cl.doc=d;cl.at=+d.at||0}
 if(d&&cl.ask&&cl.ask.by==='cloud'){const q=svRead(d.s);if(q)cl.ask={...cl.ask,d,g:q.g,at:cl.at}}
 if(cl.ask)return;const mine=started?{g:G}:svRead(lsGet(KEY)),q=d&&svRead(d.s);
 if(!d){cl.ok=true;if(mine){cm.dirty=true;cloudSoon();if(!started)cloudUp()}return}
 if(!q){cl.s='full';return}
 const same=cm.uid===cl.uid&&(rev===cm.seen||d.dev===cm.dev&&!!mine),first=!cl.ok;
 if(same){cl.ok=true;if(cm.dirty&&!started)cloudUp();return}
 if(!first&&(away||!run&&!cm.dirty)){cl.by='dev';away=true;win='away';foc=0;return}
 if(mine&&!started&&svKey(lsGet(KEY)||'')===svKey(d.s)||!mine||svNew(mine)||!started&&cm.uid===cl.uid&&cm.seen&&!cm.dirty){cl.ok=true;return adopt(d,rev,true)}
 askSide('cloud',d,q.g,cl.at)}
// 두 진행이 다르다: 하나를 고르게 한다. 고르지 않은 쪽은 이 기기에 남겨 되돌릴 수 있다
function askSide(by,d,g,at){const back=run;if(started&&!real)persist();cl.ask={by,d,g,at,back};held.clear();press.clear();win='sync';winAt=clock;run=false;foc=0}
const keepOld=s=>{if(!s||svNew(svRead(s)))return;cl.old=s;lsSet(OKEY,s)};
function pickSide(theirs){const a=cl.ask;if(!a)return;cl.ask=null;cl.ok=cl.ok||a.by==='cloud';
 if(theirs){keepOld(started?JSON.stringify((real&&svRead(real)?.g||G).save()):lsGet(KEY));return adopt(a.d,a.by==='cloud'?String(a.d.rev||''):'',false)}
 if(a.by==='cloud'){keepOld(a.d.s);cm.dirty=true;cmSave();cloudUp()}win=!started?'title':G.phase==='dead'?'dead':'menu';if(a.back)resume();say('이 기기의 저장으로 계속합니다')}
// 다른 저장을 이 창의 진행으로 삼는다
function adopt(d,rev,quiet){const q=svRead(d.s);if(!q)return;lsSet(KEY,d.s);try{const t=JSON.parse(d.t);if(t&&typeof t==='object'&&!Array.isArray(t))lsSet(TKEY,d.t)}catch{}
 if(!lsGet('gobKeys')&&d.k)try{keysFrom(JSON.parse(d.k));saveKeys()}catch{}
 cl.last=svKey(d.s);if(rev){cm.uid=cl.uid;cm.seen=rev;cm.dirty=false}else{cm.dirty=true;cloudSoon()}cm.at=+d.at||Date.now();cmSave();
 if(started){takeOver(q.o);tip('',rev?'계정의 저장을 불러왔습니다':'저장을 불러왔습니다',null,icon16('play'),3)}else{real=null;G=makeGame();G.load(q.o);G.ev=[];tut={};tutLoad();can=true;reset();syncKeys();win='title';run=false;foc=0;if(!rev&&cl.ok)cloudUp()}
 say(rev?'계정에 저장된 진행 상황을 불러왔습니다':'저장을 불러왔습니다')}
function undoSide(){const s=cl.old,q=svRead(s);if(!q)return;askSide('old',{s,t:JSON.stringify(tut)},q.g,0)}
async function cloudGo(){if(!window.claude||typeof window.claude.use!=='function')return;cl.s='wait';const late=setTimeout(()=>{if(cl.s==='wait')cl.s='err'},10000);
 try{const[db,us]=await Promise.all([window.claude.use('db'),window.claude.use('user')]),id=us&&await us.id();if(!db||!id){cl.s='none';clearTimeout(late);return}
  cl.uid=String(id);cl.ref=db.doc('data/users/'+id+'/save');cl.ref.onSnapshot(s=>{clearTimeout(late);try{cloudNews(s)}catch(e){oops(e)}},()=>{clearTimeout(late);cl.ok=false;cl.s='err'})}catch{clearTimeout(late);cl.s='none'}}
addEventListener('pagehide',()=>{if(started&&cl.ok&&cm.dirty&&!away&&!cl.ask)cloudUp()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&cl.ok&&cm.dirty&&!away&&!cl.ask)cloudUp()});
// ---- 저장 코드: 진행을 글자로 뽑아 어디로든 옮긴다
const b64u=b=>{let s='';for(const c of b)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},ub64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const pipe=async(b,S)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(S)).arrayBuffer());
async function codeMake(){if(started&&!real&&!away)persist();const j=new TextEncoder().encode(JSON.stringify({...svPack(),at:Date.now()}));try{return'GOB1.'+b64u(await pipe(j,new CompressionStream('deflate')))}catch{return'GOB0.'+b64u(j)}}
async function codeRead(t){const m=/GOB([01])\.([\w-]+)/.exec(String(t||'').slice(0,4e5).replace(/\s+/g,''));if(!m)return null;try{let b=ub64(m[2]);if(m[1]==='1')b=await pipe(b,new DecompressionStream('deflate'));const d=JSON.parse(new TextDecoder().decode(b));return d&&typeof d.s==='string'&&svRead(d.s)?d:null}catch{return null}}
async function codeIn(t){const d=await codeRead(t);if(win!=='save')return;if(!d)return say('저장 코드가 올바르지 않습니다');const q=svRead(d.s),mine=started?G:svRead(lsGet(KEY))?.g;if(!mine||!started&&!can)return adopt(d,'',false);askSide('code',d,q.g,+d.at||0)}
let cpy='';addEventListener('copy',e=>{const s=cpy||(win==='save'?cl.code:'');if(!s)return;e.clipboardData.setData('text/plain',s);e.preventDefault();if(!cpy)say('저장 코드를 복사했습니다')});
addEventListener('paste',e=>{if(win!=='save')return;e.preventDefault();codeIn(e.clipboardData.getData('text'))});
function codeCopy(){if(!cl.code)return say('잠시 후 다시 시도하세요');cpy=cl.code;let ok=false;try{ok=document.execCommand('copy')}catch{}cpy='';if(ok)return say('저장 코드를 복사했습니다');const no=()=>say('Ctrl+C를 누르면 복사됩니다');try{navigator.clipboard.writeText(cl.code).then(()=>say('저장 코드를 복사했습니다'),no)}catch{no()}}
function codePaste(){const no=()=>say('Ctrl+V를 누르면 불러옵니다');try{navigator.clipboard.readText().then(t=>codeIn(t),no)}catch{no()}}
function openSave(){cl.code='';open('save');codeMake().then(s=>{cl.code=s})}
// ---- 창
const agoT=t=>{if(!t)return'';const s=Math.max(0,(Date.now()-t)/1e3);if(s<60)return'방금';if(s<3600)return Math.floor(s/60)+'분 전';const d=new Date(t),n=new Date,h=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');return d.toDateString()===n.toDateString()?'오늘 '+h:`${d.getMonth()+1}월 ${d.getDate()}일 ${h}`};
const playT=s=>{const h=Math.floor(s/3600);return`${h?h+'시간 ':''}${Math.floor(s/60)%60}분`};
const svLine=()=>cl.s==='on'?(cl.busy||cm.dirty?'Claude 계정에 저장합니다':`Claude 계정에 저장됨 (${agoT(cl.at)})`):cl.s==='wait'?'계정의 저장을 확인하고 있습니다':cl.s==='err'?'계정에 연결할 수 없어 이 기기에만 저장합니다':cl.s==='full'?'계정에 저장할 수 없어 이 기기에만 저장합니다':svOk?'이 기기에만 저장합니다':NOSV;
const svBad=()=>cl.s!=='on'&&(!svOk||cl.s==='err'||cl.s==='full');
Object.assign(WINS,{
 save(){box(0,0,UW,UH,'rgba(9,15,18,.6)');const old=!!cl.old,w=360,h=old?206:172,x=Math.round(UW/2-w/2),y=Math.round(UH/2-h/2)-10;panel(x,y,w,h);title('저장',x,y,w);closeX(x+w-22,y+6);
  T(svLine(),UW/2,y+34,{f:11,a:'c',c:svBad()?'#ff9a7c':cl.s==='on'?'#c8f08a':'#fffbe6'});
  T(cl.s==='on'?'같은 계정으로 접속하면 어디서든 이어서 할 수 있습니다':cl.s==='none'?'Claude에 로그인하면 계정에 저장됩니다':'다시 연결되면 자동으로 저장합니다',UW/2,y+50,{f:9,a:'c',c:'#9aa3a0'});
  box(x+16,y+68,w-32,1,'#4a585c');T('저장 코드',UW/2,y+76,{f:11,a:'c',c:'#ffe27a'});T('복사한 코드를 다른 컴퓨터의 이 창에 붙여 넣으면 이어집니다',UW/2,y+92,{f:9,a:'c',c:'#9aa3a0'});
  button('c',x+20,y+110,154,26,codeCopy,{s:'코드 복사',main:1});button('p',x+w-174,y+110,154,26,codePaste,{s:'코드 붙여 넣기'});
  T(noteT>0?note:'Ctrl+C, Ctrl+V로도 가능합니다',UW/2,y+145,{f:noteT>0?11:9,a:'c',c:noteT>0?'#ffe27a':'#9aa3a0'});
  if(old)button('o',UW/2-77,y+168,154,24,undoSide,{s:'이전 저장 보기'})},
 sync(){const a=cl.ask;if(!a)return;box(0,0,UW,UH,'rgba(9,15,18,.78)');const w=420,h=200,x=Math.round(UW/2-w/2),y=Math.round(UH/2-h/2)-8;panel(x,y,w,h);title('어떤 저장으로 계속할까요?',x,y,w);
  const g0=started?(real&&(cl.r0=cl.r0||svRead(real)?.g)||G):(cl.g0=cl.g0||svRead(lsGet(KEY))?.g||G),t0=started?Date.now():cm.at,L=[[g0,'이 기기',t0,false],[a.g,{cloud:'Claude 계정',code:'저장 코드',old:'이전 저장'}[a.by],a.at,true]],nw=L[0][2]&&L[1][2]?(L[1][2]>L[0][2]?1:0):-1;
  L.forEach(([g,n,t,th],i)=>{const cx=x+18+i*196,cy=y+30,k=KINDS[g.p.kind],W=188;box(cx,cy,W,134,'#14181c');box(cx+1,cy+1,W-2,132,'#28353a');T(n,cx+W/2,cy+6,{f:11,a:'c',c:'#ffe27a'});
   gob('idle',Math.floor(clock*20)%40,g.p.star,cx+40,cy+92,fitZ(g.p.kind,58,2),g.p.kind);
   T(k.name,cx+78,cy+30,{f:11});T(`${k.tier}차 ${g.p.star}성`,cx+78,cy+48,{f:11,c:'#c8f08a'});T(`레벨 ${g.p.lv}${g.reb?`, 환생 ${g.reb}번`:''}`,cx+78,cy+64,{f:9});T('플레이 시간 '+playT(g.time),cx+78,cy+77,{f:9});
   T(t?agoT(t)+(nw===i?' (더 최근)':''):'',cx+W/2,cy+94,{f:9,a:'c',c:nw===i?'#c8f08a':'#9aa3a0'});
   button('s'+i,cx+14,cy+110,W-28,20,()=>{cl.r0=cl.g0=null;pickSide(th)},{s:th?'이 저장 불러오기':'현재 저장 유지',main:nw===i})});
  T('선택하지 않은 저장은 메뉴의 저장 창에서 되돌릴 수 있습니다',UW/2,y+178,{f:9,a:'c',c:'#9aa3a0'})}});
cloudGo();
