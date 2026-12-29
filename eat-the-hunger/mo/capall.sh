# bash capall.sh 앞이름 : 2~10차 모든 형태를 12줄씩
node -e "
const M=require('../proto/game.js');const T={};for(const k in M.KINDS){const t=M.KINDS[k].tier||1;(T[t]=T[t]||[]).push(k)}let o=[];for(let t=1;t<=10;t++){for(let i=0;i<T[t].length;i+=13)o.push('$1'+t+'_'+(i/13)+'.png '+T[t].slice(i,i+13).join(','))}console.log(o.join('\n'))" | xargs -P 4 -L 1 node cap3.js proto
