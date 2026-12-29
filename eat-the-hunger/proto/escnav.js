// Esc와 P: 한 단계씩 돌아가기, 아무 키로 이어 하기, 누르던 방향키 유지, 적이 가까우면 0.7초 뒤 시작
const{go}=require('./lib');go(async p=>{let bad=0;const ok=(n,v,x='')=>{if(!v){bad++;console.log('FAIL',n,x)}};const er=[];p.on('pageerror',e=>er.push(e.message));const E=(f,a)=>p.evaluate(f,a),W=()=>E(()=>__t.ui().win);const k=async q=>{await p.keyboard.press(q);await p.waitForTimeout(120)};
await k('Enter');await E(()=>{__t.skipDen();__t.tips&&__t.tips(false);const G=__t.G,P=G.p;Object.assign(P,{kind:'orc',star:4,lv:10});P.max=P.hp=1e8;G.enter(9);G.evtT=1e9;G.X.npcT=1e9;G.es.length=0;G.map.cap=0;__t.sync()});await p.waitForTimeout(300);if(await W())await k('Escape');
await k('Escape');ok('Esc로 메뉴',await W()==='menu',await W());await p.screenshot({path:'../zs/menu.png'});await k('Escape');ok('다시 Esc로 이어 하기',!await W());
await k('Escape');await k('ArrowDown');await k('Enter');const w1=await W();ok('메뉴에서 창 열기',w1&&w1!=='menu',w1);await k('Escape');ok('하위 창에서 메뉴로',await W()==='menu',await W());await k('Escape');ok('메뉴에서 게임으로',!await W());
await k('KeyP');ok('P로 멈춤',await W()==='pause',await W());await p.screenshot({path:'../zs/pause.png'});await k('KeyJ');ok('아무 키로 이어 하기',!await W(),await W());
await k('KeyP');await k('Tab');ok('멈춤에서 메뉴',await W()==='menu',await W());await k('KeyP');ok('메뉴에서 P로 이어 하기',!await W());
await k('KeyP');await k('Escape');ok('멈춤에서 Esc로 이어 하기',!await W());
/* ESC 직후 0.7초는 바깥 페이지가 키보드를 가져간 것으로 보고 되찾는다(escframe.js) */await p.waitForTimeout(800);await E(()=>dispatchEvent(new Event('blur')));await p.waitForTimeout(80);ok('다른 창으로 가면 멈춤',await W()==='pause',await W());await p.mouse.click(300,300);await p.waitForTimeout(100);ok('눌러서 이어 하기',!await W());
// 단축키로 연 창은 게임으로
await k('e');ok('E로 성장',await W()==='grow',await W());await k('Escape');ok('성장에서 게임으로',!await W());
// 방향키를 누른 채 멈췄다 이어 하기
await p.keyboard.down('ArrowRight');await p.waitForTimeout(200);await k('Escape');await k('Escape');const x0=await E(()=>__t.G.p.x);await p.waitForTimeout(500);const x1=await E(()=>__t.G.p.x);ok('누르던 방향키 유지',x1>x0+10,x0+' '+x1);await p.keyboard.up('ArrowRight');await p.waitForTimeout(150);const x2=await E(()=>__t.G.p.x);await p.waitForTimeout(250);ok('떼면 멈춤',Math.abs(await E(()=>__t.G.p.x)-x2)<2);
// 적이 가까우면 잠깐 준비
await E(()=>{const G=__t.G;G.map.cap=4;G.spawn('wolf',G.p.x+70,G.p.y);const e=G.es[0]||0;if(e){e.x=G.p.x+70;e.aggro=true;e.st='move';e.t=0}});await p.waitForTimeout(60);await k('KeyP');await p.keyboard.press('KeyJ');await p.waitForTimeout(60);const t0=await E(()=>[__t.G.t,__t.G.es.length]);await p.waitForTimeout(250);const t1=await E(()=>__t.G.t);ok('준비 시간',t1===t0[0]&&t0[1]>0,t0+' '+t1);await p.waitForTimeout(900);ok('다시 움직임',await E(()=>__t.G.t)>t1);
ok('오류 없음',!er.length,er[0]);console.log(bad?'실패 '+bad:'통과 Esc와 일시정지');process.exitCode=bad?1:0});
