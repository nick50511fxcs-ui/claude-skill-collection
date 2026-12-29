// 난이도 규칙: 1~2차 그대로, 3차부터 갈수록 어렵게, 사나운 개체, 부활 때 고기
const M=require('./game.js'),{makeGame,HARD,TIER,MAPS,MOBS}=M;let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'통과':'실패',n,c?'':x)};
ok('1~2차 재료',TIER[1].S[5].fang===40&&TIER[2].S[5].claw===70);ok('1~2차 적 그대로',MOBS.wolf.dmg===25&&MOBS.black.dmg===82&&MOBS.black.tell===.54&&MAPS[4].press===3);
for(const k of['dmg','hp','press','fierce','need'])ok(k+' 차수마다 오름',HARD[3][k]<=HARD[4][k]&&HARD[4][k]<=HARD[5][k]&&HARD[3][k]<HARD[5][k]);
for(const[t,mi,k]of[[2,4,'orc'],[3,6,'orc'],[4,9,'troll'],[5,11,'oni']]){const g=makeGame();Object.assign(g.p,{kind:t===2?'hob':k,star:5,lv:10,max:9e6,hp:9e6});let n=0,f=0;for(let i=0;i<60;i++){g.enter(mi);n+=g.es.length;f+=g.es.filter(e=>e.fierce).length}const q=f/n,w=HARD[t]?.fierce||0;ok(t+'차 사나운 비율 '+q.toFixed(3),w?q>w*.5&&q<w*1.6:!f)}
{const g=makeGame();Object.assign(g.p,{kind:'oni',star:5,lv:10,max:9e6,hp:9e6});g.enter(11);const e=g.es[0];g.es.length=1;Object.assign(e,{fierce:true,elite:false,st:'move',hp:1,x:g.p.x+20,y:g.p.y});let d=0;for(let i=0;i<120&&!d;i++){e.x=g.p.x+20;g.update(1/60,{x:0,y:0,press:new Set(i%20===1?['atk']:[])});d=g.drops.filter(q=>q.k===e.c.mat).length||(e.gone?-1:0)}ok('사나운 적은 재료 넷',d>=2&&d<=4,d);g.inv.food=0;g.phase='dead';g.revive();ok('되살아나면 고기 셋',g.inv.food===3)}
console.log(bad?'실패 '+bad:'모두 통과');if(bad)process.exitCode=1;
