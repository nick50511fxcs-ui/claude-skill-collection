const{go}=require('./lib');go(async p=>{await p.keyboard.press('Enter');await p.evaluate(()=>{__t.skipDen();__t.stop();const G=__t.G;Object.assign(G.p,{lv:10,star:5,max:9000,hp:9000,kind:'cyclops'});G.enter(16);__t.sync()});
 const run=(f,n,cond,pre)=>p.evaluate(([n,cond,pre])=>{const G=__t.G,P=G.p,e=G.lord();if(pre)eval(pre);const C=eval('(e,G,P)=>'+cond);for(let i=0;i<n&&!C(G.lord(),G,P);i++){P.hp=9000;if(!(P.climb>0))P.inv=.3;__t.step(1/60)}__t.draw();return G.lord()?.st},[n,cond,pre]).then(async s=>{await p.screenshot({path:`w6_t${f}.png`});console.log(f,s)});
 await run('intro',130,'false');await run('move',400,"e.st==='slamTell'&&e.t>.6");await run('slam',200,"e.st==='slamTell'&&e.t>.92");await run('fist',200,"e.st==='stuck'&&G.fist.t>.5");
 await run('climb',60,"P.climb>0&&P.climb<4","P.x=G.fist.x-10;P.y=G.fist.y;__t.hold(0,-1)");
 await p.evaluate(()=>{__t.hold(0,0);__t.press('atk')});await run('hit',9,'false');await run('fling',400,'!(P.climb>0)');
 await run('sweepTell',1500,"e.st==='sweepTell'&&e.t>.5");await run('sweep',100,"e.st==='sweep'&&e.t>.2");
 await run('ice',1500,"e.st==='icef'&&G.ice.length&&G.ice[0].t>.75");
 await run('down',60,"e.st==='down'&&e.t>.8","G.p.climb=2;e.st='hold';__t.G.p.st='idle';e.hp=e.max*2/3+1");
 await p.evaluate(()=>{const G=__t.G;G.p.climb=2;const e=G.lord();e.st='hold'});for(let i=0;i<30;i++)await p.evaluate(()=>{const G=__t.G,e=G.lord();if(e.ci<1){G.p.climb=2;e.st='hold';if(e.hp>e.max*2/3+1)e.hp=e.max*2/3+1;G.p.st='idle';__t.press('atk');for(let i=0;i<6;i++)__t.step(1/60);__t.draw()}});await run('crack',50,"e.st==='down'&&e.t>.7");
 await run('wind',3000,"G.wind>0&&G.wind<2.4");
 for(let i=0;i<200;i++){const d=await p.evaluate(()=>{const G=__t.G,e=G.lord();if(!G.live(e))return 1;if(e.st==='down'||e.st==='roar'){__t.step(1/60);return 0}G.p.climb=2;e.st='hold';const m=e.max*(2-e.ci)/3;if(e.hp>m+1)e.hp=m+1;G.p.st='idle';__t.press('atk');for(let i=0;i<8;i++)__t.step(1/60);return 0});if(d)break}
 await run('die',30,'false');await run('corpse',200,'false')})
