// node kinds.js : 주인공마다 이름, 차수, 밑그림 종류, 몸 옵션을 적는다
const ROOT=require('path').resolve(__dirname,'..')+'/';
const {chromium}=require('playwright'),fs=require('fs');const D=ROOT+'proto78';const H=fs.readFileSync(D+'/index.html','utf8').replace('window.__t={',()=>'window.__ev=s=>eval(s);window.__t={');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.route('**fonts.g*/**',r=>r.abort());await p.route('**/index.html',r=>r.fulfill({body:H,contentType:'text/html'}));await p.goto('file://'+D+'/index.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const K=__ev('KINDS'),N=__ev('NPD');return Object.entries(K).map(([k,v])=>[k,v.name,v.tier||v.t||0,v.base||v.race||'',N[k]?(N[k][2].s?'슬라임':N[k][2].fly?'날개':'몸'):'코드',N[k]&&N[k][1].w1?'새그림':'',Object.keys(v).slice(0,8).join(',')])});
fs.writeFileSync('kinds.json',JSON.stringify(r));console.log(r.length,JSON.stringify(r[0]),JSON.stringify(r[40]));const c={};for(const q of r)(c[q[4]]??=[]).push(q[1]);for(const k in c)console.log(k,c[k].length,c[k].join(' '));await b.close()})()
