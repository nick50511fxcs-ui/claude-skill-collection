// 키 설정: 자리를 빼앗긴 행동이 말없이 키를 잃지 않는가
const{go}=require('./lib.js');go(async p=>{let bad=0;const ok=(c,l)=>{if(!c)bad++;console.log(c?'통과':'FAIL',l)};
const st=()=>p.evaluate(()=>{const U=__t.ui(),k=a=>Object.keys(U.keyset.b).filter(c=>U.keyset.b[c]===a);return{win:U.win,atk:k('atk'),wolf:k('sk:wolf'),slime:k('sk:slime'),uq:k('uq'),n:Object.keys(U.keyset.b).length,b:{...U.keyset.b},eq:[...__t.G.p.eq],hint:__t.hint()}});
await p.keyboard.press('Enter');await p.waitForTimeout(200);await p.evaluate(()=>{__t.skipDen();__t.tips(false);const G=__t.G,P=G.p;P.kind='hob';P.star=3;P.lv=5;P.eq=['slime','boar'];});
await p.evaluate(()=>{for(const t of['wolf','slime','boar'])__t.G.p.tr[t]=9});console.log('배운 스킬',JSON.stringify(await p.evaluate(()=>['wolf','slime','boar'].map(t=>__t.G.has(t)))));
await p.evaluate(()=>{const G=__t.G;G.p.eq=['slime','boar'];const b=__t.ui().keyset.b;for(const c in b)if(b[c]==='sk:wolf')delete b[c];__t.sync();__t.open('keys')});await p.waitForTimeout(150);
const icon=async a=>{const h=await p.evaluate(a=>{const U=__t.ui(),h=U.hits.find(h=>h.dr===a&&!h.key),r=document.querySelector('canvas').getBoundingClientRect();return h&&{x:r.x+(h.x+h.w/2)*r.width/U.UW,y:r.y+(h.y+h.h/2)*r.height/U.UH}},a);if(!h)throw Error('아이콘 없음 '+a);await p.mouse.move(h.x,h.y);await p.waitForTimeout(60);await p.mouse.down();await p.mouse.up();await p.waitForTimeout(60)};
await icon('sk:wolf');await p.keyboard.press('KeyZ');await p.waitForTimeout(80);let s=await st();ok(s.b.KeyZ==='sk:wolf'&&!s.atk.length,'새 스킬을 공격 키에 놓음: '+s.b.KeyZ);
await p.keyboard.press('KeyM');await p.waitForTimeout(80);s=await st();ok(s.atk[0]==='KeyM'&&s.wolf[0]==='KeyZ','밀려난 공격이 손에 들려 다음 키로 감: '+s.atk);
await p.keyboard.press('KeyL');await p.waitForTimeout(80);s=await st();ok(!s.b.KeyL,'그 뒤에는 아무것도 들고 있지 않음');
await icon('atk');await p.keyboard.press('KeyQ');await p.waitForTimeout(80);s=await st();ok(s.atk[0]==='KeyQ'&&s.uq[0]==='KeyM','키가 있는 둘은 서로 바뀜');
await icon('sk:slime');await p.keyboard.press('KeyZ');await p.waitForTimeout(80);s=await st();ok(s.slime[0]==='KeyZ','스킬끼리 바뀜 '+s.slime+' / '+s.wolf);
await p.evaluate(()=>{const b=__t.ui().keyset.b;for(const c in b)if(b[c]==='atk')delete b[c]});await p.keyboard.press('Escape');await p.waitForTimeout(150);s=await st();ok(!s.win&&/공격 단축키가 없습니다/.test(s.hint?.s||''),'공격 키 없이 닫으면 알림: '+s.hint?.s);
await p.screenshot({path:'_keylost.png'});await p.evaluate(()=>{__t.ui().keyset.b.KeyZ='atk'});s=await st();ok(!/단축키가 없습니다/.test(s.hint?.s||''),'정하면 사라짐: '+s.hint?.s);process.exitCode=bad?1:0})
