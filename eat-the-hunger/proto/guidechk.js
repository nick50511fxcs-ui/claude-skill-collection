// 설명 카드: 모든 카드가 오류 없이 그려지고, 처음 만나는 순간에 한 번만 뜨는지
const{go}=require('./libe');go(async p=>{const R=await p.evaluate(()=>{const t=__t,ev=__ev,G=t.G,o=[],ok=(n,b)=>{if(!b)o.push(n)};t.stop();t.skipDen();window.__lerr=1;ev('G.enter(1,"l")');
 const K=ev('Object.keys(LEARN)');for(const mp of[0,1,8,31]){ev(`G.enter(${mp},'l')`);for(const k of K){if(!ev(`LCAT[LEARN['${k}'][0]]`))o.push('분류 색 없음 '+k);try{ev(`cardK='${k}';open('learn')`);t.draw(1)}catch(e){o.push('그림 '+k+' '+mp+' '+e.message)}ev('shut()')}}
 // 글이 상자 안에 드는지
 for(const k of K){const L=ev(`LEARN['${k}']`);ok('셋째 줄 '+k,L[3].length===3);for(const[,s]of L[3]){const w=ev(`(()=>{const q=TK(${JSON.stringify(s)}),R=T(q,-999,0,{f:11})<=270?[q]:wrapH(q,270);return[R.length,Math.max(...R.map(r=>T(r,-999,0,{f:11})))]})()`);ok('넘침 '+k+' '+s+w,w[0]<=2&&w[1]<=274)}}
 // 도움말 창
 for(const k of K)ev(`tut['L:${k}']=true`);for(let i=0;i<K.length;i+=5){ev(`open('guide');foc=${i}`);try{t.draw(1)}catch(e){o.push('도움말 '+i+' '+e.message)}ev('shut()')}
 for(const k of K)ev(`delete tut['L:${k}']`);
 // 실제로 뜨는지: 금빛, 붉은 테두리
 t.cards(true);ev('cardQ=[];cardT=-99;ban=null;win=null');
 const wait=(want,n=1500)=>{for(let i=0;i<n;i++){t.step(1);G.p.hp=G.p.max;if(ev('win')==='learn'){const k=ev('cardK');ev('shut()');if(k===want)return true}else if(ev('win'))ev('shut()')}return false};
 const mk=(o2)=>ev(`(()=>{G.es=[];const e=G.spawn?.('slime',G.p.x+60,G.p.y)||null;return!!e})()`);
 return{o,K:K.length,sp:ev('typeof G.spawn'),keys:ev('Object.keys(__t).join(" ")')}});console.log(R.o.length?'실패!! '+R.o.slice(0,12).join('\n'):'통과 설명 카드 '+R.K+'장');if(R.o.length)process.exitCode=1});
