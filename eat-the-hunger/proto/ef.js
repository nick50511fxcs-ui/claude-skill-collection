const{go}=require('./lib');const ev=(p,f,a)=>p.evaluate(f,a);
const A=map=>async p=>{await p.keyboard.press('Enter');await ev(p,map=>{__t.skipDen();__t.stop();const G=__t.G;Object.assign(G.p,{lv:10,star:5,max:9000,hp:9000});if(map>3){(G.seed=G.tier(),G).evolve('hob');G.p.hp=G.p.max=9000}__t.sync();G.ev=[];G.enter(map);for(let i=0;i<150;i++)__t.step(1/60);
 // 화면 가까이 모아 한눈에
 const L=G.es.slice(0,9);L.forEach((e,k)=>{e.x=G.p.x-70+(k%5)*42;e.y=104+(k/5|0)*26;e.st='move';e.t=0;if(k%4===3)e.elite=e.elite||0});for(let i=0;i<3;i++)__t.step(1/60);__t.draw()},map);await p.screenshot({path:'F'+map+'.png'});
 if(map===2){await ev(p,()=>{__t.open('grow');__t.draw()});await p.screenshot({path:'F9.png'})}};
Promise.all([1,2,3,4].map(m=>go(A(m))));
