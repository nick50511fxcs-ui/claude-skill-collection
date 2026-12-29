// 튜토리얼을 서툰 손으로 끝까지 해 본다
const{makeGame,LESSON,SPOTS,GATES,DEN}=require('./game.js');
function rnd(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const T=[];for(let s=1;s<=200;s++){const r=rnd(s),g=makeGame(r),p=g.p;g.enter(DEN);let n=0,at={},retry=0,low=1;while(g.tu&&n++<60*300){const u=g.tu,k=LESSON[u.i].k,I={x:0,y:0,press:new Set};const go=(x,y,d=3)=>{if(Math.abs(x-p.x)>d)I.x=Math.sign(x-p.x);if(Math.abs(y-p.y)>4)I.y=Math.sign(y-p.y)};
 const es=g.es.filter(g.live).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x)),e=es[0],hit=b=>{if(!e)return;go(e.x,e.y,20);if(Math.sign(e.x-p.x)!==p.face)I.x=Math.sign(e.x-p.x);if(n%9===0&&Math.abs(e.x-p.x)<28)I.press.add(b)};
 if(!u.on)I.x=1;else if(k==='move')go(...SPOTS[u.n]);else if(k==='atk')hit('atk');else if(k==='roll'){if(e&&e.st==='act'&&e.t>.12&&e.t<.2&&r()<.35)I.press.add('roll');I.x=I.press.size?1:0}else if(k==='food'){if(n%50===0)I.press.add('food')}else if(k==='bite')hit('bite');else if(k==='pod'){const q=g.pods[0];go(q.x,q.y,18);if(n%9===0)I.press.add('atk')}else if(k==='eat'){if(g.food())I.press.add('eat');else{const c=g.es.find(e=>e.st==='corpse');c?go(c.x,c.y,8):hit('atk')}}else if(k==='grow')g.lessonDone('grow');
 g.update(1/60,I);low=Math.min(low,p.hp/p.max);for(const q of g.ev){if(q.k==='lesson')at[q.k]=(at[q.k]||0)+1;if(q.k==='retry')retry++}}
 T.push([+(n/60).toFixed(1),g.mi,at.lesson,retry,+low.toFixed(2),p.lv,g.inv.gel,g.inv.food,g.phase])}
console.log('초,맵,과제,다시,최저체력,레벨,점액,고기');T.slice(0,6).forEach(t=>console.log(t.join(' ')));console.log('모두 완료',T.every(t=>t[1]===0&&t[2]===LESSON.length-2),'최장',Math.max(...T.map(t=>t[0])),'초')
