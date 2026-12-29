// 포탈: 닿거나 위를 누른 채 걸어 들어가서는 넘어가지 않고, 위에 서서 위쪽 키를 새로 눌러야 넘어간다
const M=require('./game.js'),bad=[];let n=0;const mk=k=>{let s=7;const G=M.makeGame(()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296});G.tu=null;G.p.kind=k;G.full=1;G.lordN=1;G.X.npcT=G.evtT=1e9;return G};
const st=(G,x,y,m=1)=>{for(let i=0;i<m;i++){G.p.hp=G.p.max=1e8;G.p.inv=9;G.update(1/60,{x,y,press:new Set})}};
const K=M.KINDS,kinds=['gob','ogre','asura','titan','worldgiant','lava','sunslime','onceall'].filter(k=>K[k]);
for(let i=0;i<M.MAPS.length;i++)for(const kd of kinds){const names=(()=>{const G=mk(kd);G.enter(i,'l');G.tu=null;G.es.length=0;return G.ports().map(q=>q.k+':'+Math.round(q.x))})();
 for(const nm of names){const fresh=()=>{const G=mk(kd);G.enter(i,'l');G.tu=null;G.es.length=0;return[G,G.ports().find(q=>q.k+':'+Math.round(q.x)===nm)]};const say=t=>bad.push(t+' '+M.MAPS[i].id+' '+nm+' '+kd);n++;
  if(/^[lr]:/.test(nm)){const[G,q]=fresh(),d=nm[0]==='l'?-1:1;G.p.x=q.x-d*50;G.p.y=q.y;G.es.length=0;for(let k=0;k<180;k++){G.es.length=0;st(G,d,0)}if(G.mi!==i)say('닿기만 했는데 넘어감');if(!G.onPort())say('끝에 붙어 서면 포탈 밖')}
  {const[G,q]=fresh();G.p.x=q.x;G.p.y=Math.min(M.CFG?.Y1||172,q.y+34);G.es.length=0;for(let k=0;k<90;k++){G.es.length=0;st(G,0,-1)}if(G.mi!==i)say('누른 채 걸어 들어가 넘어감')}
  {const[G,q]=fresh();const w=G.map.w;G.p.x=q.x;G.p.y=q.y+(q.k==='l'||q.k==='r'?0:6);G.es.length=0;st(G,0,0,2);let ok=0;for(let k=0;k<30&&!ok;k++){G.es.length=0;st(G,0,-1);ok=G.mi!==i}if(!ok){say('위쪽 키로 못 넘어감');continue}
   if(G.mi!==q.to&&!(q.k==='gate'))say('다른 곳으로 감 '+G.mi);const a=G.mi;st(G,0,-1,90);if(G.mi!==a)say('누르고 있는 동안 되돌아감')
   if(!(G.p.x>=10&&G.p.x<=G.map.w-10))say('들어선 자리가 밖 '+G.p.x)
   // 옆으로 왔으면 그 자리에서 떼었다 다시 누르면 돌아갈 수 있다
   if(q.k==='r'&&G.ports().some(z=>z.k==='l')){G.es.length=0;st(G,0,1,4);G.p.y=136;st(G,0,0,2);let b=0;for(let k=0;k<30&&!b;k++)st(G,0,-1),b=G.mi!==a;if(!b)say('다시 눌러도 못 돌아감')}}}}
// 보스와 싸우는 중: 톡 누르면 남고 0.25초 누르면 물러난다. 이긴 뒤에는 바로 나간다
for(let i=0;i<M.MAPS.length;i++){const m=M.MAPS[i];if(m.cap||m.id==='den'||m.id==='cave'||m.id==='home')continue;for(const[len,want]of[[6,false],[24,true]]){for(const kk of['titan','onceall']){const G=mk(kk);for(const k in G)if(/^(lord|hyd|kni|duo|tit|alp|dra|her|eld|hun)N$/.test(k))G[k]=0;G.enter(i,'l');const b=G.lord();if(!b){bad.push('보스 없음 '+m.id);continue}n++;for(let k=0;k<4;k++){G.p.x=26;G.p.y=98;G.p.st='idle';st(G,0,0)}for(let k=0;k<len&&G.mi===i;k++){G.p.x=26;G.p.y=98;if(/hit|hurt/.test(G.p.st))G.p.st='idle';st(G,0,-1)}if((G.mi!==i)!==want)bad.push((want?'물러나지 못함 ':'톡 눌렀는데 물러남 ')+m.id+' '+kk+' '+G.p.st)}}}
console.log(bad.slice(0,20).join('\n'));console.log((bad.length||n<200?'실패!! ':'통과 ')+'포탈 '+n+'번');if(bad.length||n<200)process.exitCode=1
