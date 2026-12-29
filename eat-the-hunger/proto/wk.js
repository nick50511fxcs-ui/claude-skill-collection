// 환생 없이 처음부터 끝 사냥터까지 걸어서 갈 수 있는지. 진화는 조건 없는 길만 고른다
const{makeGame,MAPS,KINDS,LAIR}=require('./game.js');let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'통과':'실패',n,x)};
const st=(g,s,n=240)=>{const m=g.mi;for(let i=0;i<n&&g.mi===m;i++){g.p.inv=9;g.p.x=s==='r'?g.map.w-9:9;g.p.y=136;g.update(1/60,{x:0,y:i%2?-1:0,press:new Set})}return g.mi};
for(const line of[null]){const g=makeGame(()=>.5);g.enter(0);const seen=[0],tiers=[g.tier()];let guard=0;while(guard++<60){let moved=false;const lord=g.lord&&g.lord();if(g.mi===LAIR&&lord&&g.live(lord)){lord.hp=1;lord.po=0;lord.st='down';lord.t=0;for(let i=0;i<400&&g.live(lord);i++){g.p.inv=9;g.p.x=lord.x-18;g.p.y=lord.y;g.p.face=1;g.update(1/60,{x:0,y:0,press:new Set(i%12?[]:['atk'])})}ok('큰 어금니 처치',!g.live(lord));}
 const r=g.map.r;if(r===null)break;const a=g.mi;if(st(g,'r')!==a){seen.push(g.mi);moved=true}
 if(!moved){const from=g.p.kind;g.p.star=5;g.p.lv=10;const e=(g.seed=g.tier(),g).evos().find(e=>!e.need)||(g.seed=g.tier(),g).evos()[0];if(!e){break}ok(`${KINDS[from].name}에서 조건 없는 진화`,!e.need,KINDS[e.k].name);ok('진화',(g.seed=g.tier(),g).evolve(e.k));tiers.push(g.tier());for(let i=0;i<120;i++)g.update(1/60,{x:0,y:0,press:new Set})}}
 ok('환생 0번',g.reb===0);ok('얼어붙은 왕좌까지',MAPS[g.mi].id==='throne',seen.map(i=>MAPS[i].name).join(' > '));ok('6차까지',g.tier()===6,tiers.join());
 g.enter(6);ok('늪 위 샛길 열림',g.opened(8));ok('무덤 열림',g.opened(13))}
console.log(bad?'실패 '+bad:'모두 통과');process.exit(bad?1:0)
