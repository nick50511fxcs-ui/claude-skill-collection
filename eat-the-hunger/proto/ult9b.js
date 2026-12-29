// 필살기 화면: node ult9.js 앞글자 종류들
const{go}=require('./lib');const K=process.argv.slice(3),pre=process.argv[2];go(async p=>{const er=[];p.on('pageerror',e=>er.push(e.message));await p.keyboard.press('Enter');await p.evaluate(()=>{__t.skipDen();__t.stop()});
let i=0;for(const k of K){await p.evaluate(k=>{const G=__t.G;Object.assign(G.p,{lv:10,star:5,max:9e4,hp:9e4,kind:k,st:'idle',ult:60,inv:9});G.evtT=1e9;G.enter(20);G.p.x=300;G.p.y=140;__t.sync();for(let i=0;i<90;i++)__t.step(1/60);G.es.filter(e=>!e.boss).slice(0,9).forEach((e,i)=>{e.x=G.p.x-150+i*38;e.y=112+i*29%56;e.st='move'});for(let i=0;i<50;i++)__t.step(1/60);G.p.ult=100;__t.press('ult')},k);
 for(const n of[72,29]){await p.evaluate(n=>{for(let i=0;i<n;i++)__t.step(1/60);__t.draw()},n);await p.screenshot({path:`w9_${pre}${String(i++).padStart(2,'0')}.png`})}
 console.log(k,await p.evaluate(()=>{for(let i=0;i<40;i++)__t.step(1/60);const G=__t.G;return JSON.stringify([!!G.cine,G.p.st,Math.round(G.p.ult),G.es.filter(e=>G.live(e)).length,__t.hint()?.s])}))}
console.log(er.join()||'오류 없음')})
