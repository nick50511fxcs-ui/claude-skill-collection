// 히드라 화면 시험
const{go}=require('./lib');const ev=(p,f,a)=>p.evaluate(f,a);
go(async p=>{await p.keyboard.press('Enter');await ev(p,()=>{__t.skipDen();__t.stop();const G=__t.G;Object.assign(G.p,{kind:'orc',lv:10,star:5,max:1500,hp:1500});G.enter(8);G.ev=[];__t.sync();for(let i=0;i<70;i++)__t.step(1/60);G.p.x=200;__t.draw()});await p.screenshot({path:'h0.png'});
 const S=(n,f)=>ev(p,([n,f])=>{const G=__t.G;(new Function('G','__t',f))(G,__t);for(let i=0;i<n;i++)__t.step(1/60);G.p.hp=G.p.max;__t.draw()},[n,f]).then(()=>0);
 await S(100,"");await S(24,"G.p.x=215;G.p.y=125;const h=G.es.filter(e=>e.c.head);h[1].st='biteTell';h[1].t=.2;h[1].lock={x:215,y:125};h[0].st='spitTell';h[0].t=.3;h[0].did=false;");await p.screenshot({path:'h1.png'});
 await S(8,"const h=G.es.filter(e=>e.c.head);h[1].st='bite';h[1].t=0;h[1].did=false;h[1].x0=h[1].x;h[1].y0=h[1].y;h[1].lock={x:200,y:128};");await p.screenshot({path:'h2.png'});
 await S(20,"const h=G.es.filter(e=>e.c.head);h[0].st='born';h[0].sear=true;h[1].st='born';h[1].cutT=9;h[1].sear=false;h[2].st='sweepTell';h[2].t=.6;h[2].lock={x:230,y:120};");await p.screenshot({path:'h3.png'});
 await S(30,"G.es.filter(e=>e.c.head).forEach(h=>{h.st='born';h.sear=true});G.p.x=300;G.p.y=128");await p.screenshot({path:'h4.png'});
 await S(60,"const b=G.lord();b.hp=1;G.p.x=335;G.p.y=122;G.p.face=1;__t.press('atk')");await p.screenshot({path:'h5.png'});console.log('사체',await ev(p,()=>[__t.G.lord()?.st,__t.G.hydN]));
 await S(90,"G.p.x=350;G.p.y=121;G.p.st='idle';__t.press('eat')");console.log('심장',await ev(p,()=>__t.G.p.heart));await S(200,"G.enter(8);G.p.x=215;G.p.hp=900;const h=G.es.filter(e=>e.c.head);");await S(20,"G.es.filter(e=>e.c.head)[1].cutT=12.99;G.es.filter(e=>e.c.head)[1].st='born'");await S(150,"G.p.x=140");await p.screenshot({path:'h6.png'});
 await S(40,"G.inv.stone=2;G.enter(7);G.p.x=930");await p.screenshot({path:'h7.png'});if(await ev(p,()=>!__t.G.p.heart||__t.G.hydN!==1))console.log('실패 심장')});
