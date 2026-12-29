// 기준점 후보: 형태마다 장면별 색 덩어리
const{NPD,F}=require('./lib.js');eval(require('fs').readFileSync('../g10/bsx.js','utf8').match(/const bsC=[^\n]*/)[0].replace('const bsC','globalThis.bsC'));
const k=process.argv[2],S=process.argv[3].split(','),n=+(process.argv[4]||3);for(const q in NPD[k][1]){const f=F(k,q);console.log(q.padEnd(3),`[${-f.ox}..${f.w-f.ox},${-f.oy}..${f.h-f.oy}]`,bsC(f,S).slice(0,n).map(c=>`${c.n}@${c.x.toFixed(0)},${c.y.toFixed(0)}(${c.a}..${c.b},${c.t}..${c.d})`).join('  '))}
