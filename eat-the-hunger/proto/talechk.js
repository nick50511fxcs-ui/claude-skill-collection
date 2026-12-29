// 이야기: 처음 시작할 때 한 번, 보스를 처음 이긴 뒤 한 번, 목표 줄이 늘 맞는지, 글이 상자 안에 드는지
const{go}=require('./libe');go(async p=>{const R=await p.evaluate(()=>{const t=__t,ev=__ev,o=[],ok=(n,b,x)=>{if(!b)o.push(n+(x!==undefined?' '+JSON.stringify(x):''))};t.stop();window.__lerr=1;ev("cardOff=false;tipOff=false;fresh();tlFirst()");
 ok('처음 이야기',ev('win')==='tale'&&ev('tlK')==='intro');for(let i=0;i<6;i++){ev('tlT=2');t.draw(1);ev('tlNext()')}ok('끝나면 놀이',!ev('win')&&ev('run')&&t.G.tu,ev('win'));ok('두 번 안 뜸',!ev('tlFirst()'));
 for(const L of ev('INTRO'))for(const s of L)ok('넘침 '+s,ev(`T(${JSON.stringify(s)},-999,0,{f:11})`)<=440);for(const S of ev('SIB'))for(const s of S.s)ok('넘침 '+s,ev(`T(${JSON.stringify(s)},-999,0,{f:11})`)<=440);
 t.skipDen();ev("cardOff=false;tipOff=true;tut.tale=true;ban=null;win=null");const G=t.G,P=G.p;
 for(let i=0;i<9;i++){G.es.length=0;ev("run=true");G[ev('SIB')[i].b]=1;let n=0;for(;n<600&&ev('win')!=='tale';n++){t.step(1/60);G.es.length=0;P.hp=P.max;P.st=P.st==='dead'?'idle':P.st;if(ev('win')&&ev('win')!=='tale')ev('shut()')}ok('형제 '+i,ev('win')==='tale'&&ev('tlK')===i,[ev('win'),n]);ev('tlT=4');t.draw(1);ev('tlNext()');ok('닫힘 '+i,!ev('win'))}
 for(let n=0;n<400;n++){t.step(1/60);G.es.length=0;P.hp=P.max;if(ev('win')&&ev('win')!=='tale')ev('shut()')}ok('다시 안 뜸',ev('win')!=='tale');
 // 목표 줄: 모든 차수에서
 const K=ev('KINDS'),by={};for(const k in K)(by[K[k].tier]=by[K[k].tier]||[]).push(k);for(let q=1;q<=10;q++){P.kind=by[q][0];for(const st of[1,5])for(const sd of[0,q]){P.star=st;G.seed=sd;const g=ev('goalNow()');ok('목표 '+q+st+sd,g&&g.h&&g.s&&ev(`T(${JSON.stringify(g.s)},-999,0,{f:9})`)<170,g);t.draw(1)}}
 G.full=1;ok('끝 목표',ev('goalNow()').s);ev("open('story')");t.draw(1);ev("shut()");ev("tlOpen(9);tlT=5");t.draw(1);ev('tlNext()');ok('마지막은 걸어온 길',ev('win')==='road',ev('win'));t.draw(1);
 // 옛 저장: 이미 이긴 보스는 조용히
 ev("for(const k in tut)if(/^T:|^tale/.test(k))delete tut[k];tlFirst();tlShut()");let sh=0;for(let n=0;n<400;n++){t.step(1/60);G.es.length=0;P.hp=P.max;if(ev('win')==='tale')sh++;if(ev('win'))ev('shut()')}ok('옛 저장 조용히',!sh);return o});console.log(R.length?'실패!! '+R.slice(0,12).join('\n'):'통과 이야기');if(R.length)process.exitCode=1});
