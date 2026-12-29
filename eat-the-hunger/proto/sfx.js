// --- 소리: 한 번의 타격을 여러 겹으로 쌓는다 (접촉음, 무기 재질, 몸의 재질, 묵직함, 울음소리)
let AC=null,mute=false,MIX=null,REV=null,NBUF=null,CBUF=null;try{mute=localStorage.gobMute==='1'}catch{}
const vr=(a=.12)=>1+(Math.random()*2-1)*a,lastV={};
const variant=(k,n)=>{let i;do i=Math.random()*n|0;while(n>1&&i===lastV[k]);return lastV[k]=i};
function sfxSetup(c){AC=c;const r=c.sampleRate,cp=c.createDynamicsCompressor();cp.threshold.value=-10;cp.knee.value=8;cp.ratio.value=4;cp.attack.value=.009;cp.release.value=.09;MIX=c.createGain();MIX.gain.value=.85;const mo=c.createGain();mo.gain.value=.88;const lm=c.createDynamicsCompressor();lm.threshold.value=-3;lm.knee.value=0;lm.ratio.value=20;lm.attack.value=.001;lm.release.value=.05;MIX.connect(cp).connect(mo).connect(lm).connect(c.destination);
 const ir=c.createBuffer(2,r*.5,r);for(let q=0;q<2;q++){const d=ir.getChannelData(q);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2)*.5}REV=c.createConvolver();REV.buffer=ir;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;REV.connect(lp).connect(MIX);
 NBUF=c.createBuffer(1,r,r);const a=NBUF.getChannelData(0);for(let i=0;i<r;i++)a[i]=Math.random()*2-1;
 CBUF=c.createBuffer(1,r,r);const b=CBUF.getChannelData(0);let h=0;for(let i=0;i<r;i++){if(Math.random()<.006)h=Math.random()*2-1;b[i]=h;h*=.82}}
// LV: 지금 내는 소리의 크기, MOV: 겹마다 크기와 높이를 매번 얼마나 흔들지
let LV=1,MOV=0;
function out(o){const g=AC.createGain(),p=AC.createStereoPanner(),l=AC.createGain();l.gain.value=LV*(1+MOV*(Math.random()*1.5-.75));p.pan.value=Math.max(-.7,Math.min(.7,o.pan||0));g.connect(l).connect(p).connect(MIX);if(o.rev){const s=AC.createGain();s.gain.value=o.rev;p.connect(s).connect(REV)}return g}
function env(g,t,v,d,at){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0004,t+Math.max(d,at+.01))}
// 음 한 겹: 높이가 f0에서 f1로 미끄러진다
function tone(type,f0,f1,d,v,o={}){if(!AC||mute)return;const m=vr(MOV*.22);f0*=m;f1*=m*vr(MOV*.12);d*=vr(MOV*.3);const t=AC.currentTime+(o.del||0),s=AC.createOscillator(),g=out(o);s.type=type;s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d*(o.bend||1));env(g,t,v,d,o.at||.002);
 if(o.vib){const l=AC.createOscillator(),a=AC.createGain();l.frequency.value=o.vib;a.gain.value=f0*(o.dep||.12);l.connect(a).connect(s.frequency);l.start(t);l.stop(t+d)}
 if(o.form){for(const f of o.form){const q=AC.createBiquadFilter();q.type='bandpass';q.frequency.value=f;q.Q.value=6;s.connect(q).connect(g)}}else s.connect(g);s.start(t);s.stop(t+d+.02)}
// 잡음 한 겹: 거르는 높이가 f0에서 f1로 움직인다
function grit(type,f0,f1,q,d,v,o={}){if(!AC||mute)return;const m=vr(MOV*.28);f0*=m;f1*=m;d*=vr(MOV*.3);const t=AC.currentTime+(o.del||0),s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=out(o);s.buffer=o.crackle?CBUF:NBUF;s.playbackRate.value=o.rate||1;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);env(g,t,v,d,o.at||.001);s.connect(b).connect(g);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
const snd=(f0,f1,d,type='square',v=.05,del=0)=>tone(type,f0*vr(.03),f1*vr(.03),d,v,{del,rev:.12}),noise=(d,f,v=.12,del=0)=>grit('bandpass',f*vr(.1),f*.7,1,d,v,{del,rev:.1});
// 무기 재질: 1성 돌, 3성 뼈, 5성 녹슨 쇠
function weapon(star,w,o){const p=vr(.1),k=variant('w'+star,3);
 if(star==='wood'){const f=[230,190,275][k]*p;tone('triangle',f,f*.45,.13+w*.04,.34,{...o,rev:.15});grit('lowpass',1500*p,260,2,.11+w*.03,.45,o);grit('bandpass',[980,820,1150][k]*p,500,3,.05,.2,{...o,crackle:k===1});return}
 if(star==='fire'){grit('bandpass',[900,1200,720][k]*p,2600,1,.16+w*.05,.22,{...o,crackle:true,rev:.3});tone('sine',[520,610,450][k]*p,240,.13,.12,{...o,vib:18,dep:.12,rev:.35});return}
 if(star>=5){const f=[1730,1510,1980][k]*p;tone('square',f,f*.985,.16+w*.05,.018+w*.006,{...o,rev:.35});tone('triangle',f*1.52,f*1.5,.22,.03,{...o,rev:.4});grit('bandpass',5200*p,2600,2,.07,.12,o)}
 else if(star>=3){const f=[760,910,640][k]*p;tone('triangle',f,f*.72,.07,.12,{...o,rev:.2});tone('sine',f*2.3,f*1.9,.045,.06,o);grit('bandpass',2100*p,1200,3,.04,.16,o)}
 else{const f=[1250,1040,1480][k]*p;grit('bandpass',f,f*.55,4,.05,.34,{...o,rev:.15});grit('highpass',3600*p,2500,1,.022,.16,o);tone('triangle',f*.4,f*.22,.05,.09,o)}}
// 묵직한 한 방: 뚝 떨어지는 낮은 음을 찌그러뜨려, 작은 스피커에서도 배에 닿는 소리가 나게 한다
let DRV=null;function punch(f0,f1,d,v,o={}){if(!AC||mute)return;if(!DRV||DRV.ac!==AC){const c=new Float32Array(257);for(let i=0;i<257;i++)c[i]=Math.tanh((i/128-1)*3.6);DRV={ac:AC,c}}const m=vr(MOV*.12),t=AC.currentTime+(o.del||0),s=AC.createOscillator(),e=AC.createGain(),w=AC.createWaveShaper(),lp=AC.createBiquadFilter(),g=out(o);s.frequency.setValueAtTime(f0*m,t);s.frequency.exponentialRampToValueAtTime(f1*m,t+d*.55);env(e,t,1,d,.0015);w.curve=DRV.c;lp.type='lowpass';lp.frequency.value=o.lp||900;g.gain.value=v;s.connect(e).connect(w).connect(lp).connect(g);s.start(t);s.stop(t+d+.02)}
// 때리는 순간 배경 음악을 살짝 눌러 타격이 앞으로 나오게 한다
let DUCK=null;function duck(a=.62,h=.06){if(!DUCK||!AC||DUCK.context!==AC||mute)return;const t=AC.currentTime,g=DUCK.gain;g.cancelScheduledValues(t);g.setTargetAtTime(a,t,.004);g.setTargetAtTime(1,t+h,.09)}
// 몬스터의 재질: 뼈, 쇠, 돌, 혼은 따로. 나머지는 몸집대로
const MATK={silverm:'metal',dollm:'metal',hshield:'metal',hero:'metal',guard9:'metal',keep9:'metal',golemm:'stone',obsm:'stone',gargm:'stone',rtrollm:'stone',titan:'stone',fist:'stone',icem:'stone',etitan10:'stone',phanm:'ghost',wightm:'ghost',shadem:'ghost',fangel:'ghost',reap9:'ghost',eeye10:'ghost',ashm:'ghost'},matK=h=>h.sk?'bone':MATK[h.kd]||h.type;
// 맞는 몸의 재질. w: 0 약하게 1 세게 2 크게
function body(t,w,o){const p=vr(.12),v=(o.v||1)*(.85+w*.18),k=variant('b'+t,3),d=o.del||0,at=(x,q={})=>({...o,...q,del:d+x});
 if(t==='bone'){ // 딱, 우지끈, 달그락
  grit('highpass',2600*p,1900,.8,.006+w*.002,.5*v,at(0));grit('bandpass',[1500,1250,1800][k]*p,700,1.1,.028+w*.008,.62*v,at(0));tone('triangle',[620,540,720][k]*p,[330,290,380][k]*p,.045+w*.015,.34*v,at(.001));
  grit('bandpass',[950,1150,800][k]*p,520,2.2,.05+w*.02,.5*v,at(.011+k*.003,{crackle:true,rate:1.5}));grit('bandpass',[2300,1900,2700][k]*p,1200,2.4,.02,.34*v,at(.021+k*.004));
  for(let i=0;i<2+w*2;i++)tone('triangle',(980+((i*7+k*5)%6)*150)*p,(760+((i*5+k)%4)*90)*p,.022,(.13-i*.016)*v,at(.05+i*(.026+i*.006)+Math.random()*.01,{rev:.22}));return}
 if(t==='metal'){const f=[430,380,500][k]*p;grit('highpass',3200*p,2600,.8,.006,.42*v,at(0));grit('bandpass',2100*p,1100,1.2,.022,.42*v,at(0));for(const[m,a,l]of[[1,.2,.13],[2.76,.11,.17],[5.4,.045,.12]])tone(m>1?'triangle':'square',f*m,f*m*.985,l+w*.05,a*v*(m>1?1:.4),at(.001,{rev:.3}));grit('lowpass',600,170,1.2,.07,.4*v,at(0));return}
 if(t==='stone'){grit('highpass',2400*p,1700,.8,.006,.4*v,at(0));grit('bandpass',[760,640,900][k]*p,320,1,.05+w*.015,.7*v,at(0));grit('lowpass',520*p,120,1.4,.11+w*.03,.6*v,at(.004,{crackle:true,rate:1.2}));for(let i=0;i<2+w;i++)grit('bandpass',(1500-i*230)*p,700,3,.02,(.24-i*.05)*v,at(.045+i*.032+Math.random()*.012));return}
 if(t==='ghost'){grit('bandpass',[1500,1200,1800][k]*p,380,1,.05+w*.02,.5*v,at(0));grit('bandpass',[700,560,860][k]*p,260,3,.14+w*.04,.26*v,at(.008,{rev:.45}));tone('sine',[520,440,600][k]*p,190*p,.12+w*.03,.16*v,at(.004,{vib:22,dep:.1,rev:.4}));return}
 if(t==='slime'){grit('highpass',2200*p,1500,.8,.006,.32*v,at(0));grit('lowpass',[1700,1300,2100][k]*p,240,6,.11+w*.03,.44*v,at(0));grit('bandpass',[900,760,1050][k]*p,380,1.4,.035,.42*v,at(0));tone('sine',[230,190,270][k]*p,[470,390,560][k]*p,.09,.2*v,at(.014));if(k!==1)tone('sine',640*p,1000*p,.045,.07*v,at(.07));return}
 // 살과 가죽: 철썩 때리고 묵직하게 눌린다
 const f=t==='bat'?[1500,1250,1800]:t==='boar'?[820,700,960]:[1100,900,1300];grit('highpass',2500*p,1800,.8,.006,.38*v,at(0));grit('bandpass',f[k]*p,f[k]*.45,.9,.034+w*.01,.7*v,at(0));grit('lowpass',(t==='boar'?620:760)*p,150,1.4,.085+w*.03,.52*v,at(.003));grit('bandpass',[1900,2300,1600][k]*p,800,2,.03,.2*v,at(.013+k*.004,{crackle:true,rate:1.4}));if(t==='bat')grit('bandpass',2700*p,1300,1.6,.04,.16*v,at(.02))}
// 쓰러뜨리는 순간: 재질마다 부서지는 소리를 한 겹 더
function crush(t,w,o){const p=vr(.1),k=variant('cr'+t,3);punch(150*p,36,.2+w*.05,.55,{...o,del:.004});grit('lowpass',420*p,90,1,.2,.42,{...o,del:.006,rev:.3});
 if(t==='bone'){for(let i=0;i<4;i++)grit('bandpass',(1700-i*260)*p,650,1.8,.03,.4-i*.07,{...o,del:.012+i*(.021+k*.003)});return}
 if(t==='metal'){tone('triangle',310*p,296*p,.3,.2,{...o,del:.01,rev:.4});grit('bandpass',2600,1000,1.4,.12,.22,{...o,del:.012});return}
 if(t==='stone'){for(let i=0;i<5;i++)grit('bandpass',(1200-i*150)*p,420,2,.035,.34-i*.05,{...o,del:.02+i*.034});return}
 if(t==='slime'){grit('lowpass',2300*p,200,7,.2,.4,{...o,del:.01});tone('sine',300*p,90,.16,.18,{...o,del:.02,vib:24,dep:.25});return}
 grit('bandpass',900*p,260,1.2,.1,.4,{...o,del:.012});grit('bandpass',1500*p,500,2,.06,.22,{...o,del:.03,crackle:true,rate:1.3})}
// 적의 울음소리
function voice(t,die,o){const p=vr(.12),k=variant('v'+t,3),L=die?1.8:1;
 if(t==='bone'){const d=o.del||0;if(die){for(let i=0;i<6;i++)tone('triangle',(1150-i*110+(i*k*47)%130)*p,(720-i*60)*p,.045,.13-i*.013,{...o,del:d+i*(.038+i*.007),rev:.25});grit('bandpass',1700*p,700,2,.26,.1,{...o,crackle:true,rate:1.4})}else for(let i=0;i<2+k;i++)grit('bandpass',(1500+i*260)*p,1100,7,.022,.2,{...o,del:d+i*.042});return}
 if(t==='slime'){tone('sine',[420,520,360][k]*p,die?90:[300,390,250][k]*p,.12*L,.1,{...o,vib:die?26:18,dep:.2});if(die)for(let i=0;i<3;i++)tone('sine',(300+i*140)*p,(520+i*170)*p,.05,.06,{...o,del:.07+i*.045})}
 else if(t==='bat'){const f=[2300,2750,2050][k]*p;tone('sawtooth',f,f*(die?.35:.75),.09*L,.03,{...o,vib:60,dep:.08,rev:.25});if(k===2||die)tone('sawtooth',f*1.2,f*.8,.05,.022,{...o,del:.075})}
 else if(t==='boar'){const f=[150,125,175][k]*p;tone('sawtooth',f,f*(die?.45:.8),.17*L,.3,{...o,form:[420,980,2100],vib:34,dep:.18});grit('bandpass',700*p,420,3,.1,.08,o)}
 else{const f=[520,610,450][k]*p;tone('sawtooth',f,f*(die?.38:1.25),die?.34:.1,.24,{...o,form:[760,1500,2700],vib:die?9:0,dep:.06,rev:.2});if(!die&&k===1)tone('sawtooth',f*1.3,f*.8,.07,.16,{...o,del:.09,form:[900,1800]})}}
// 한 순간에 맞은 적을 모아 한꺼번에 낸다: 무기 소리는 한 번, 몸 소리는 조금씩 어긋나게
let hitQ=[],voiceT=0,dotT=0,hitLt=-1;
function flushHits(star,cam){if(!hitQ.length)return;const q=hitQ;hitQ=[];const now=AC?AC.currentTime:0,mine=q.filter(h=>h.by==='p'),dot=mine.filter(h=>h.po<5),real=mine.filter(h=>h.po>=5),oth=q.filter(h=>h.by!=='p');
 if(dot.length&&now>dotT){dotT=now+.09;grit('highpass',3800*vr(),6500,1,.12,.05,{pan:(dot[0].x-cam)/160});tone('sine',500*vr(.3),900,.04,.025)}
 if(oth.length)body(matK(oth[0]),0,{pan:(oth[0].x-cam)/160,v:.45});
 if(!real.length)return;const w=real[0].po>20?2:real[0].po>10?1:0,n=real.length,ax=real.reduce((a,h)=>a+h.x,0)/n,o={pan:(ax-cam)/160},was=[LV,MOV],dead=real.filter(h=>h.dead);
 // 쉴 새 없이 이어지는 타격은 조금 가볍게 해 귀가 지치지 않게 한다
 const rush=Math.max(0,1-(now-hitLt)/.11);hitLt=now;LV=[3.3,2.6,1.9][w]*(n>3?.9:1)*(1-rush*.42);MOV=1;const kinds=[...new Set(real.map(matK))];
 punch([205,185,160][w],[62,50,40][w],[.09,.13,.19][w],[.42,.56,.74][w],{...o,lp:[1000,850,760][w]});
 if(w===2){tone('triangle',480*vr(),120,.06,.24,o);tone('triangle',420*vr(),100,.07,.24,{...o,del:.035});grit('bandpass',1900*vr(),700,2,.11,.4,{...o,del:.03,crackle:true,rate:1.6})}else{LV*=.8;weapon(star,w,o);LV/=.8}
 real.slice(0,3).forEach((h,i)=>body(kinds[i%kinds.length],w,{pan:(h.x-cam)/160,del:i*(.013+Math.random()*.012),v:1/Math.sqrt(1+i),rev:w?.16:.07}));
 if(n>=3){grit('lowpass',520*vr(),110,1,.24,.34+Math.min(.25,n*.03),{...o,del:.02,rev:.35});grit('bandpass',2600,900,.8,.14,.12,{del:.03})}
 if(w||dead.length||n>2)duck(w===2||dead.length?.5:.68,.05+w*.02);
 if(dead.length){crush(matK(dead[0]),w,{pan:(dead[0].x-cam)/160});LV*=1.5;dead.slice(0,2).forEach((h,i)=>voice(h.sk?'bone':h.type,true,{pan:(h.x-cam)/160,del:.03+i*.07}));voiceT=now+.12}else if(now>voiceT&&Math.random()<.55){const h=real[Math.random()*n|0];LV*=1.7;voice(h.sk?'bone':h.type,false,{pan:(h.x-cam)/160,del:.02});voiceT=now+.16}[LV,MOV]=was}
// 내가 맞을 때: 부딪힘 + 상대의 공격 재질 + 고블린의 비명
function ouchSound(src,heavy,low){LV=heavy?1.9:2.1;MOV=1;const k=variant('ouch',4),p=vr(.09);
 grit('highpass',3000,2200,1,.018,.32);tone('sine',heavy?105:150,heavy?30:48,heavy?.3:.18,heavy?.62:.42);grit('lowpass',heavy?620:900,140,1.2,heavy?.24:.14,.5,{rev:.25});
 if(src==='slime'){grit('lowpass',1700*p,240,8,.2,.32,{del:.01});tone('sine',190,90,.16,.14,{vib:22,dep:.2})}
 else if(src==='bat'){grit('bandpass',3400*p,1500,3,.05,.28);grit('bandpass',2900*p,1300,3,.05,.2,{del:.05})}
 else if(src==='boar'){grit('bandpass',420,160,1.5,.2,.45);tone('square',85,40,.16,.1)}
 else{for(let i=0;i<3;i++)grit('bandpass',(2700-i*350)*p,1100,4,.045,.24,{del:i*.026})}
 const f=[640,730,560,690][k]*p*(heavy?.88:1);tone('sawtooth',f,f*[.55,.7,.48,1.2][k],heavy?.26:.15,.42,{del:.02,form:[[820,1350,2900],[700,1700,3000],[900,1200,2600],[620,1900,3100]][k],vib:k===3?0:[24,30,18][k],dep:.09,rev:.2});
 if(heavy)tone('sawtooth',f*.7,f*.4,.16,.24,{del:.17,form:[600,1100]});if(low){tone('sine',62,48,.12,.4,{del:.32});tone('sine',56,44,.14,.34,{del:.5})}LV=1;MOV=0}
function swingSound(n){const h=n==='a3',f=(h?[900,760,1020]:[2100,1750,2450])[variant('sw'+h,3)]*vr();grit('bandpass',f*.5,f,1.4,h?.17:.1,h?.13:.085,{at:h?.05:.03});if(h||Math.random()<.35)tone('sawtooth',(h?330:430)*vr(),h?250:380,h?.11:.06,h?.13:.07,{form:[760,1300],del:h?.05:0})}
