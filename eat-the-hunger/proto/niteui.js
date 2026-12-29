// 악몽 흐름과 창: 시작, 길 고르기, 깨어나기와 돌아가기, 저장, 끝맺음, 다음 겹. 창과 글이 화면 안에 드는지
const{go}=require('./libe');go(async p=>{const R=await p.evaluate(()=>{const t=__t,ev=__ev,o=[],ok=(n,b,x)=>{if(!b)o.push(n+(x!==undefined?' '+JSON.stringify(x).slice(0,160):''))};t.stop();window.__lerr=1;t.skipDen();ev("cardOff=false;tipOff=false;started=true");
 const K=ev('KINDS'),by={};for(const k in K)(by[K[k].tier]=by[K[k].tier]||[]).push(k);let P=t.G.p;P.kind=by[10][2];P.star=5;P.lv=20;P.max=P.hp=9e9;
 ok('굶주림 전에는 못 엶',!t.G.N.can());t.G.full=1;ok('돌 없으면 못 엶',!t.G.N.can());t.G.inv.stone=2;ok('조건',t.G.N.can());
 const in0=n=>{const W=ev('UW'),H=ev('UH');for(const h of ev('hits'))if(h.x<-1||h.y<-1||h.x+h.w>W+1||h.y+h.h>H+1)o.push(n+' 화면 밖 '+JSON.stringify([h.x,h.y,h.w,h.h,W,H]).slice(0,120))};
 const fire=k=>{const h=ev('hits').find(h=>h.id===k||h.k===k);if(!h)return false;h.fn();return true};
 ev("open('nite')");t.draw(1);in0('시작 창');ev("ntSp='gob';tlOpen('nin')");for(let i=0;i<3;i++){ok('첫 이야기 '+i,ev('tlK')==='nin'&&ev('tlP')===i,ev('tlP'));ev('tlT=3');t.draw(1);in0('이야기');ev('tlNext()')}
 let G=t.G;ok('악몽 안',G.N.on===1&&G.tier()===1&&!ev('win'));ok('돌 1개',G.alt&&G.alt.inv.stone===1&&G.inv.stone===1,[G.inv.stone,G.alt?.inv.stone]);
 // 길 고르기가 저절로 열린다
 const run=(n,f)=>{for(let i=0;i<n;i++){G=t.G;P=G.p;P.max=P.hp=9e9;P.inv=9;if(/^(dead|hurt)$/.test(P.st))P.st='idle';ev("run=true;fade=0");t.step(1/60);if(f&&f())return i}return -1};
 G.es.length=0;ev('win=null');G.N.way=0;let n=run(240,()=>{G.es.length=0;return ev('win')==='nway'});ok('1차 길',n>=0||G.N.laws(G.mi).length,[n,ev('win')]);
 const seen=[];for(let T=1;T<=10;T++){ev('win=null');G=t.G;G.p.kind=by[T][0];const W=ev('ntWays()');seen.push(W.length);if(W.length>1){ev("open('nway')");t.draw(1);in0(T+'차 길');const L=ev('hits').filter(h=>h.fn&&h.w>100&&h.h>150);ok(T+'차 길 수',L.length===W.length,[L.length,W.length,ev('win'),ev('hits').map(h=>[h.w,h.h,!!h.fn].join('x')).join(' ')]);if(!L.length)continue;L[L.length-1].fn();ok(T+'차로 감',t.G.mi===W[W.length-1]%100&&!ev('win'),[t.G.mi,W]);const A=t.G.N.laws(W[0]),B=t.G.N.laws(W[1]);ok(T+'차 두 길이 다름',!A.some(k=>B.includes(k)),[A,B])}else{t.G.N.go(W[0])}t.draw(1);
  // 카드: 법칙마다 한 번
  ev("cardT=-99");ev('win=null');n=run(200,()=>ev('win')==='learn');t.draw(1);if(ev('win')==='learn')in0('카드');ev("if(win)shut()")}
 ok('차수마다 길',seen.every(v=>v>0)&&seen.every(v=>v>1),seen);
 // 보스 방: 버티면 무늬가 나온다
 for(const[T,mi]of[[2,5],[4,23],[7,22]]){ev('win=null');G=t.G;G.p.kind=by[T][1];G.p.max=G.p.hp=9e9;G.enter(mi,'l');let c=0;n=run(60*70,()=>{if(ev('win'))ev('shut()');return t.G.N.ps>0&&t.G.N.nm.length>2});ok('보스 무늬 '+mi,n>0&&n<60*60,n)}
 // 지난 생의 나: 모든 차수
 for(let T=1;T<=10;T++){ev('win=null');G=t.G;G.p.kind=by[T][0];G.p.star=5;G.p.max=G.p.hp=9e9;G.N.go(ev('ntWays()')[0]);G.es.length=0;const e=G.N.come();ok('지난 나 '+T,e.c.name.startsWith('과거의')&&K[e.form].tier<=T,e.form);run(90);t.draw(1);e.hp=1;G.hurtE?.(e,1e12,5,1,'p');run(40)}
 // 깨어나기와 돌아가기
 G=t.G;G.N.seed;const sd=G.N.seed,kd=G.p.kind;ev("ntSwap()");G=t.G;ok('깨어남',!G.N.on&&G.tier()===10&&G.full===1&&G.inv.stone===1&&G.alt?.nt?.on===1,[G.N.on,G.tier(),G.full]);t.draw(1);ev("open('nite')");t.draw(1);in0('돌아갈 창');ev("ntSwap()");G=t.G;ok('돌아감',G.N.on===1&&G.N.seed===sd&&G.p.kind===kd,[G.N.seed,sd]);
 const S=JSON.stringify(G.save()),g2=ev('makeGame()');ok('저장',g2.load(JSON.parse(S))&&g2.N.on===1&&g2.alt?.full===1);
 // 끝맺음
 G.N.win();ok('인장',G.N.c===1&&G.alt.nt.c===1);G.full=1;G.X.end10=.02;ev('win=null');n=run(30,()=>ev('win')==='tale');ok('끝 이야기',ev('tlK')==='nout',ev('win'));for(let i=0;i<3;i++){ev('tlT=3');t.draw(1);in0('끝');ev('tlNext()')}ok('깨어나는 창',ev('win')==='nwake',ev('win'));t.draw(1);in0('깨어나는 창');ev('ntSwap()');G=t.G;ok('다시 원래',!G.N.on&&G.N.c===1&&G.X.exp()>1.09,[G.N.c,G.X.exp()]);ok('둘째 겹',G.N.can());ev("ntStart('gob')");G=t.G;ok('둘째 겹 시작',G.N.on===1&&G.N.L===2&&G.alt.full===1&&G.N.laws(10).length>=2,[G.N.L,G.N.laws(10)]);
 // 글 길이
 const w=(s,z)=>ev(`T(${JSON.stringify(s)},-999,0,{f:${z}})`);for(const L of[...ev('NIN'),...ev('NOUT')])for(const s of L)ok('넘침 '+s,w(s,11)<=452);const A=ev('LAWS');for(const k in A)ok('짧은 설명 '+k,w(A[k][2],9)<=230);const F=ev('AFXS');for(const k in F)ok('특기 '+k,w(F[k][1],9)<220);
 return o});console.log(R.length?'실패!! '+R.slice(0,16).join('\n'):'통과 악몽 창');if(R.length)process.exitCode=1});
