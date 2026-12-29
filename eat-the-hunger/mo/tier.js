// node tier.js 차수 [부분/전체] : 그 차수의 모든 형태를 한 화면에. 기본 공격 한 묶음 → 고유 스킬
const ROOT=require('path').resolve(__dirname,'..')+'/';
const{chromium}=require('playwright'),fs=require('fs');const[,,T,PART='0/1',D='proto']=process.argv,B=ROOT+'',O=B+`mo/T${T}_${PART.replace('/','of')}/`;fs.mkdirSync(O,{recursive:true});(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1152,height:720}}),E=[];p.on('pageerror',e=>E.push(e.message));await p.route('**fonts.g*/**',r=>r.abort());await p.goto('file://'+B+D+'/index.html');await p.waitForTimeout(300);
const n=await p.evaluate(([T,PART])=>{window.requestAnimationFrame=()=>0;let q=7;Math.random=()=>{q=(q*16807)%2147483647;return q/2147483647};__t.skipDen();__t.tips(false);const G=__t.G,P=G.p,cv=document.querySelector('canvas'),sc=cv.width/384;const[a,z]=PART.split('/').map(Number);
 let KS=Object.keys(__t.kinds).filter(k=>(__t.kinds[k].tier||1)===T);const per=Math.ceil(KS.length/z);KS=KS.slice(a*per,a*per+per);
 const FPS=15,F=66,C=5,W=124,H=84,R=Math.ceil(KS.length/C),fr=[];for(let i=0;i<F;i++){const c=document.createElement('canvas');c.width=C*W*2;c.height=R*H*2;const g=c.getContext('2d');g.fillStyle='#1a2420';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;fr.push([c,g])}
 const clr=()=>{G.es.length=0;G.pods.length=0;G.drops.length=0;G.evt=null},go=n=>{for(let i=0;i<n;i++){clr();P.max=P.hp=1e9;__t.step(1/60);if(i%30===0)__t.draw()}};
 P.kind=KS[0];P.star=1;P.lv=10;P.max=P.hp=1e9;__t.sync();G.enter(0,'l');G.evtT=G.X.npcT=1e9;P.x=420;P.y=134;go(900);
 KS.forEach((k,j)=>{P.kind=k;P.star=1;P.st='idle';P.t=0;__t.sync();for(const q in P.cd)P.cd[q]=0;P.x=400;P.y=134;P.face=1;go(20);P.x=400;P.y=134;let done=0,uq=0;const X=(j%C)*W*2,Y=(j/C|0)*H*2;
  for(let f=0;f<F;f++){for(let s=0;s<4;s++){const t=f*4+s;if(P.st==='a3')done=1;if(t>=8&&t%4===0&&!done&&t<100)__t.press('atk');if(t===100&&P.st!=='a3')P.x=400;if(t===108){P.x=400;for(const q in P.cd)P.cd[q]=0;if(k==='swordsman'||k==='bonewarlord')P.x=384}if(t>=108&&!uq&&t<140){if(P.st==='uq')uq=1;else if(t%4===0)__t.press('uq')}clr();P.max=P.hp=1e9;__t.step(1/60)}
   G.shake=0;clr();__t.cam=430;__t.draw();const g=fr[f][1];g.drawImage(cv,(192+400-430-44)*sc,(P.y>0?134-72+36:0)*sc-0,W*sc,H*sc,X,Y,W*2,H*2);g.font='bold 14px sans-serif';g.lineWidth=3;g.strokeStyle='#0b100e';g.strokeText(__t.kinds[k].name,X+5,Y+16);g.fillStyle='#fff3c8';g.fillText(__t.kinds[k].name,X+5,Y+16);g.fillStyle='#0b100e';g.fillRect(X,Y,W*2,1);g.fillRect(X,Y,1,H*2)}
  go(420)});window.__fr=fr;return F},[+T,PART]);
for(let i=0;i<n;i++){const u=await p.evaluate(i=>__fr[i][0].toDataURL('image/png'),i);fs.writeFileSync(O+String(i).padStart(3,'0')+'.png',Buffer.from(u.split(',')[1],'base64'))}
console.log(T,PART,'오류',E.length,E[0]||'');await b.close()})()
