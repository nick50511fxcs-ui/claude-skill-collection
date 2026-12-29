// 모든 진화 조건이 채워질 수 있나: 재료는 그 차수까지의 사냥터에서 나오는지, 행동은 셀 수 있는 형태인지
const M=require('./game.js');let bad=0;const L=[];for(const f in M.KINDS){const G=M.makeGame();G.p.kind=f;G.p.star=5;for(const e of G.evos())if(e.need)L.push([f,e.k,e.need])}
const src=(m,t)=>M.MAPS.filter(p=>p.cap&&(p.tier||1)<=t).map(p=>[p.name,p.mob.filter(q=>M.MOBS[q[0]].mat===m).reduce((a,q)=>a+q[1],0)]).filter(q=>q[1]>0);
const by={};for(const[f,k,n]of L){const t=M.KINDS[f].tier;(by[n[0]]??=[]).push([f,k,n[1],t])}
for(const q in by){if(M.MATS[q]){for(const[f,k,n,t]of by[q]){const s=src(q,t);if(!s.length){bad++;console.log('실패!! 재료가 나오는 곳 없음',M.KINDS[f].name,'→',M.KINDS[k].name,M.MATS[q],n)}else{const m=Math.max(...s.map(z=>z[1]));if(m<.15)console.log('드묾',M.KINDS[f].name,'→',M.KINDS[k].name,M.MATS[q],n,JSON.stringify(s))}}}else console.log(q,by[q].map(z=>M.KINDS[z[0]].name+'→'+M.KINDS[z[1]].name+' '+z[2]).join(', '))}
console.log(L.length+'가지 길',bad?'실패':'통과');process.exitCode=bad?1:0
