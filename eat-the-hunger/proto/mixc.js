// 시간 배분 봇: 사냥 / 사건 / 표적 / 숨은 방 / 떠돌이. node mixb.js 형태,.. 실력 [씨앗수]
const fs=require('fs');const R=(s,a,b)=>{if(!s.includes(a))throw Error('못 찾음 '+a);return s.replace(a,b)};let s=fs.readFileSync(__dirname+'/b3.js','utf8').replace(/require\('\.\/game\.js'\)/g,"require('../proto/'+(process.env.GJ||'game.js'))");
const T7=process.env.T7;if(T7){s=R(s,"T4=K.tier===4,","T4=K.tier>3,");s=R(s,"home=T4?9:","home=T4?20:");s=R(s,"p.max=1510;","p.max=5330;for(const k in g.inv)if(!['char','obsid','dragon','food'].includes(k))g.inv[k]=99;");s=R(s,"gut:6});g.inv.pelt=60","gut:10,fang:10,skin:10,legs:10})");s=R(s,"{soul:9,","{char:20,obsid:21,dragon:21,soul:9,");s=R(s,"{back:99,combo:99}","{back:299,combo:299}")}
s=R(s,"if(require.main===module)","if(0)");s=R(s,"let n=0;","let n=0;const C={},N={};let last='';");
s=R(s,"  g.update(1/60,I);",`
  {const X=g.X,E=g.evt?.n?g.evt:null,cv=X.cave,go=(x,y,r=6)=>{I.x=Math.abs(x-p.x)>r?Math.sign(x-p.x):0;I.y=Math.abs(y-p.y)>5?Math.sign(y-p.y):0;return!I.x&&!I.y},clr=()=>{I.press.clear();I.x=I.y=0};let c='사냥';
   const PL=[[140,112],[140,160],[230,136],[320,112],[320,160]],PO=[150,230,310],GE=[[150,116],[300,158],[392,112]];
   if(g.mi===18&&cv){c='숨은 방';clr();if(cv.open){cv.w=(cv.w||0)+1;const d=g.drops.find(d=>!d.z);if(d)go(d.x,d.y,3);if(cv.w>150||!d&&cv.w>60)X.leave()}else if(cv.done){if(go(410,136))I.press.add('eat')}
    else if(cv.room==='stone'){if(cv.show>=cv.seq.length+.6){const k=PL[cv.seq[cv.at]];go(k[0],k[1],4)}}else if(cv.room==='pot'){if(cv.ph==='pick'&&go(PO[cv.pos.indexOf(cv.in)],136))I.press.add('eat')}
    else if(cv.room==='spike'){let i=-1;for(let q=0;q<6;q++)if(104+q*46>p.x-6){i=q;break}const x=i<0?999:104+i*46;if(x-p.x>16||!X.spikeUp(i)&&((cv.t+i*.31)%1.9)<1.5)I.x=1;else I.x=0}
    else{const k=cv.gems.find(q=>!q[2]);if(k){go(k[0],k[1]);for(const h of X.DHOLE)if(Math.hypot(p.x-h[0],(p.y-h[1])*1.5)<20)I.y=p.y>h[1]?1:-1}}}
   else if(E){c='사건';if(E.k==='egg'){const m=g.es.find(e=>e.id===E.id);if(E.ph!=='awake'){clr();const near=m&&Math.hypot(m.x-p.x,m.y-p.y)<125;if(!(near&&E.ph!=='sleep')){if(E.got)go(E.hole[0],E.hole[1]);else if(go(E.nest[0],E.nest[1]))I.press.add('eat')}}else if(E.got){clr();go(E.hole[0],E.hole[1]);if(n%50===0)I.press.add('roll')}}
    else if(E.k==='fall'){const q=E.q[0];clr();if(q)go(q.x,q.y,5)}else if(E.k==='dig'){if(!g.es.some(e=>g.live(e)&&e.aggro&&Math.abs(e.x-p.x)<70)){clr();E.bx??=p.x+(r()<.5?-1:1)*60;const d=Math.hypot(p.x-E.at[0],(p.y-E.at[1])*1.4);if(d<13){if(n%6===0)I.press.add('eat')}else if(n%70<50)go(E.at[0],E.at[1],5);else I.x=n%140<70?1:-1}}else if(E.k==='run'){clr();I.x=E.s;const q=E.rocks.find(q=>(q[0]-p.x)*E.s>-6&&(q[0]-p.x)*E.s<46&&Math.abs(q[1]-p.y)<14);if(q)I.y=q[1]>130?-1:1;if(n%70===0)I.press.add('roll')}
    else if(E.k==='cub'){const u=g.es.find(e=>e.id===E.id);if(u&&!g.es.some(e=>g.live(e)&&e.aggro&&Math.abs(e.x-p.x)<80)){clr();if(Math.abs(u.x-p.x)<80)go(E.at[0],E.at[1],12)}}
    else if(E.k==='ball'){clr();const b=E.b,s=E.at[0]>b.x?1:-1,off=Math.max(-14,Math.min(14,(b.y-E.at[1])*.35));if((p.x-b.x)*s>-14)go(b.x-s*30,b.y+(p.y>b.y?26:-26)*(Math.abs(p.x-b.x)<26?1:0),4);else{go(b.x-s*24,b.y+off,6);if(Math.abs(p.x-b.x+s*24)<14&&Math.abs(p.y-b.y-off)<7){p.face=s;if(n%9===0&&Math.abs(b.vx)<90)I.press.add('atk')}}}
    else if(E.k==='pen'){clr();const L=E.ids.map(i=>g.es.find(e=>e.id===i)).filter(e=>e&&!e.pen).sort((a,b)=>(a.x-b.x)*(a.x<E.at[0]&&b.x<E.at[0]?1:a.x>E.at[0]&&b.x>E.at[0]?-1:0)),t=L[0];if(t){const q=t.x<E.at[0]?1:-1,bh=(t.x-p.x)*q;if(bh<8){go(t.x-q*46,t.y+(t.y>136?-24:24),4);if(Math.abs(p.x-t.x)<70&&n%20===0)I.press.add('roll')}else go(t.x-q*22,t.y+Math.sign(t.y-E.at[1])*6,3)}}
    else if(E.k==='race'){clr();const q=E.f.filter(q=>!q.d).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(q)go(q.x,q.y,3)}
    else if(E.k==='drum'){clr();if(!E.on)go(E.at[0]-20,E.at[1]+12,4);else{const q=E.q.find(q=>!q.r&&!q.bot);if(q){q.o??=q.T+(r()-.5)*.3;if(E.tt>=q.o){q.bot=1;I.press.add('atk')}}}}
    else if(E.k==='chase'){const e=g.es.find(e=>e.id===E.id);if(e){clr();go(e.x,e.y,18);if(Math.abs(e.x-p.x)<28)I.press.add(n%9?'atk':'bite');else if(n%45===0)I.press.add('roll')}}}
   else if(g.es.some(e=>e.nm&&g.live(e)))c='표적';
   else if(!g.es.some(e=>g.live(e)&&(e.aggro&&Math.abs(e.x-p.x)<70||e.st==='corpse'))&&!g.food()){const ds=X.doors(),nx=g.nextStar(),want=nx?.task,D=ds.filter(q=>q.s<2&&(want&&!want.ok&&want.k==='hid'||Math.abs(q.x-p.x)<(+process.env.DR||150))).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];
    if(D){c='숨은 방';clr();if(D.s===0){if(go(D.x-10,118,4)){p.face=1;if(n%8===0)I.press.add('atk')}}else{go(D.x,96,8);if(Math.abs(D.x-p.x)<=8)I.y=-1}}
    else if(X.trk&&(want?.k==='tgt'&&!want.ok||Math.abs(X.trk.x-p.x)<(+process.env.TR||260))){c='발자국';clr();go(X.trk.x,X.trk.y,4)}
    else if(X.who&&Math.abs(X.who.x-p.x)<200&&!X.who.met_){c='떠돌이';clr();if(go(X.who.x,X.who.y,14)){X.who.met_=(X.who.w=(X.who.w||0)+1)>300}}}
   C[c]=(C[c]||0)+1/60;if(c!==last){N[c]=(N[c]||0)+1;last=c}}
  g.update(1/60,I);`);
s=R(s,"return{min:","return{C,N,min:");
const f=__dirname+'/mxx'+process.pid+'.js';fs.writeFileSync(f,s);const{play}=require(f);fs.unlinkSync(f);const[,,ks,sk,N=2]=process.argv;const tot={};let all=0;
for(const k of ks.split(',')){for(let i=1;i<=+N;i++){const r=play(i,+sk,k,30);const t=Object.values(r.C).reduce((a,b)=>a+b);for(const q in r.C)tot[q]=(tot[q]||0)+r.C[q];all+=t;console.log(k,'5성',r.star,r.min+'분','마리',r.kills,'쓰러짐',r.dead,Object.entries(r.C).map(([a,b])=>a+' '+Math.round(b/t*100)+'%('+r.N[a]+')').join(' '),JSON.stringify(r.at))}}
console.log('합계',Object.entries(tot).sort((a,b)=>b[1]-a[1]).map(([a,b])=>a+' '+Math.round(b/all*100)+'%').join(', '))
