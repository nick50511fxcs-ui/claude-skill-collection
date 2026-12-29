// 새 게임의 첫 튜토리얼과 '튜토리얼 다시 하기'에는 새 안내가 끼어들지 않는다. 처음부터 다시 하면 안내도 처음부터
const{go}=require('./lib');go(async p=>{let bad=0;const ok=(n,v,x='')=>{if(!v){bad++;console.log('FAIL',n,x)}};const E=(f,a)=>p.evaluate(f,a);await p.keyboard.press('Enter');await p.waitForTimeout(300);
await E(()=>{const G=__t.G;G.inv.orb=2;G.inv.stone=1});await p.waitForTimeout(500);ok('첫 튜토리얼 중 조용',await E(()=>!!__t.G.tu&&!__t.tip.q.length&&!__t.tip.tut['t:orb']),await E(()=>JSON.stringify(__t.tip.tut)));
await E(()=>{__t.skipDen();__t.tips(true)});await p.waitForTimeout(300);await p.waitForFunction(()=>__t.tip.tut['t:orb']);await p.waitForTimeout(900);ok('시간의 돌 안내는 1차 처음 15분에는 안 뜸',!(await E(()=>__t.tip.tut['t:stone'])));await E(()=>{__t.G.time=901});await p.waitForFunction(()=>__t.tip.tut['t:stone']);
// 다시 하기: 원래 자리로 돌아온다
await p.waitForTimeout(300);await E(()=>{__t.practice()});await p.waitForTimeout(500);ok('연습 중',await E(()=>__t.sand()&&!!__t.G.tu&&!__t.tip.tour));await E(()=>{__t.G.inv.shard=3});await p.waitForTimeout(300);ok('연습 중 조각 안내 없음',await E(()=>!__t.tip.tut['t:shard']));
await E(()=>{__t.skipDen();__t.tips(true)});await p.waitForTimeout(500);ok('돌아옴',await E(()=>!__t.sand()&&__t.G.inv.orb===2&&!!__t.tip.tut['t:orb']));
// 굴 소개를 Esc로 건너뛰면 메뉴가 열리지 않고 끝난다. 메뉴가 떠 있는 동안에는 멈춘다
await E(()=>{const G=__t.G,U=G.update;G.update=(a,b)=>{U(a,b);G.update=U;G.enter(19)}});await p.waitForFunction(()=>__t.tip.tour);await p.waitForTimeout(400);await E(()=>__t.open('menu'));await p.waitForTimeout(200);await p.keyboard.press('Escape');await p.waitForTimeout(200);ok('메뉴 뒤에도 이어짐',await E(()=>!!__t.tip.tour&&!__t.ui().win));await p.keyboard.press('Escape');await p.waitForTimeout(200);ok('Esc로 건너뜀',await E(()=>!__t.tip.tour&&!__t.ui().win&&!!__t.tip.tut['t:home']));
const x0=await E(()=>__t.G.p.x);await p.keyboard.down('ArrowRight');await p.waitForTimeout(400);await p.keyboard.up('ArrowRight');ok('소개 뒤 움직임',await E(()=>__t.G.p.x)-x0>8);
if(bad)process.exitCode=1;console.log(bad?'실패 '+bad:'통과')})
