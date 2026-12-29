// --- 배경 음악: 곡마다 화음 진행, 낮은 음, 잔잔한 반주, 가락 두 도막(A, B). 적이 붙으면 북이 커진다
let MU=null,mus=2;try{const v=parseInt(localStorage.gobMus);if(v>=0&&v<4)mus=v}catch{}
const MUL=[0,.5,1,1.9],MUN=['음악 끔','음악 작게','음악 보통','음악 크게'];
const SCL={min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],phr:[0,1,3,5,7,8,10],phd:[0,1,4,5,7,8,10],maj:[0,2,4,5,7,9,11]};
// 숫자는 음계의 몇째 음, -는 이어 내기, .은 쉼, +는 반음 올림. 한 칸이 8분음표
const SONG={
wood:{bpm:92,root:50,sc:'dor',ch:'1 7 4 1 1 7 4 1|3 7 4 5 3 7 4 1',arp:'02123212',bass:'1..1..5.',lead:'flute',K:'x.....x...x.....',S:'....o.......o...',H:'..x...x...x...x.',
 A:'5 - 8 - 7 5 4 5|4 - 2 - 4 - 5 -|6 - 5 4 2 - 4 -|5 - - - . . 1 3|5 - 8 - 9 8 7 5|7 - 5 4 2 - 4 -|6 - 4 2 4 - 2 -|1 - - - . . . .',
 B:'3 - 5 - 7 - 5 -|7 - 9 - 7 5 4 -|6 - 8 - 6 4 - -|5 - - 7 5 4 2 -|3 - 5 - 7 - 8 -|9 - 7 - 5 - 4 -|4 - 6 - 5 4 2 -|1 - - - . . . .'},
marsh:{bpm:84,v:1.2,root:55,sc:'min',ch:'1 1 4 1 6 4 5 1|4 1 4 1 6 4 5 1',arp:'0.2.1.2.',bass:'1...5...',lead:'pluck',K:'x.........x.....',S:'......o.......o.',H:'....x.......x...',
 A:'1 . 3 . 5 - 4 3|1 . 3 . 5 - - .|4 . 6 . 8 - 7 6|5 - 3 - 1 - . .|6 . 8 . 10 - 8 .|8 - 6 - 4 - 6 -|5 . 7 . 5 4 2 .|1 - - - . . . .',
 B:'6 - 4 . 6 - 8 .|5 - 3 . 5 - 8 .|8 - 7 6 4 - 6 .|5 - - - . . 3 4|3 . 6 . 8 - 10 -|8 . 6 . 4 - 6 -|5 4 2 - 2 4 5 .|1 - - - . . . .'},
tomb:{bpm:78,v:1.2,root:53,sc:'min',ch:'1 6 3 7 1 4 5 1|6 7 1 1 4 3 5 1',arp:'012321',bass:'1.....',lead:'bell',K:'x.....o.....',S:'............',H:'......x.....',
 A:'5 - - 3 - 1|3 - - 1 - .|5 - - 3 - 5|4 - - 2 - .|5 - - 8 - 7|6 - - 4 - .|5 - 4 2 - -|1 - - - - .',
 B:'8 - - 6 - 8|9 - - 7 - .|8 - 7 5 - 3|5 - - - - .|6 - - 8 - 6|5 - - 3 - .|2 - 4 5 - 4|1 - - - - .'},
war:{bpm:108,root:52,sc:'phr',ch:'1 1 2 1 1 6 2 1|4 7 1 1 4 2 2 1',arp:'0.02.0.2',bass:'1.11.1.1',lead:'horn',K:'x..x..x.x..x..x.',S:'....o..o....o.oo',H:'x.x.x.x.x.x.x.x.',
 A:'1 . 1 3 - 2 1 .|5 . 5 4 - 3 2 -|2 - 4 - 6 - 4 2|1 - - - . . . .|1 . 1 3 - 4 5 .|8 - 6 - 5 - 3 -|4 - 2 - 4 3 2 -|1 - - - . . . .',
 B:'4 - 6 - 8 - 6 4|7 - 4 - 2 - 4 -|5 - 8 - 7 5 3 5|5 - - - . . . .|8 - 6 4 6 - 8 -|9 - 8 6 4 - 6 -|4 3 2 - 4 3 2 -|1 - - - . . . .'},
ice:{bpm:80,root:47,sc:'min',ch:'1 7 6 7 1 3 6 5|6 7 1 1 6 7 1 1',arp:'01232123',bass:'1.......',lead:'bell',lo:2,K:'x.......x.......',S:'............o...',H:'..x...x...x...x.',
 A:'8 - - 5 3 - 5 -|7 - - 4 2 - - -|6 - - 3 1 - 3 -|4 - - - 2 - . .|8 - - 5 3 - 5 -|7 - 5 - 3 - 5 -|6 - 5 - 3 - 1 -|2 - - - - - . .',
 B:'3 - 6 - 8 - 6 -|4 - 7 - 9 - 7 -|10 - 8 - 5 - 8 -|8 - - - . . . .|8 - 6 - 3 - 6 -|7 - 4 - 2 - 4 -|5 - 3 - 2 - 1 -|1 - - - . . . .'},
fire:{bpm:100,root:48,sc:'phd',ch:'1 1 2 1 4 1 2 1|4 4 1 1 2 2 1 1',arp:'0212.212',bass:'1..1..1.',lead:'reed',K:'x..x..x...x.x...',S:'....o.......o..o',H:'x.xxx.x.x.xxx.x.',
 A:'1 - 3 - 5 - 6 5|3 - 4 3 2 - 1 -|2 - 4 - 6 - 4 -|5 - - - 3 - . .|8 - 6 - 4 - 6 -|5 - 3 - 1 - 3 -|4 3 2 - 4 3 2 -|1 - - - . . . .',
 B:'4 - 6 8 - 6 4 -|6 - 8 - 9 8 6 -|8 - 5 - 3 - 5 -|5 - - - . . . .|6 - 4 2 4 - 6 -|9 - 8 6 4 - 2 -|3 - 2 - 1 - 2 3|1 - - - . . . .'},
home:{bpm:76,root:53,sc:'maj',ch:'1 6 4 5 1 3 4 1|4 5 3 6 4 5 1 1',arp:'02123212',bass:'1...5...',lead:'bell',K:'',S:'',H:'',
 A:'3 - 5 - 8 - 5 -|6 - - 5 3 - - -|4 - 6 - 8 - 6 -|5 - - - 2 - . .|3 - 5 - 8 - 9 -|7 - - 5 3 - 5 -|6 - 4 - 2 - 4 -|1 - - - . . . .',
 B:'8 - 6 - 4 - 6 -|7 - 5 - 2 - 5 -|7 - 5 - 3 - 5 -|8 - 6 - 3 - - -|4 - 6 - 8 - 9 -|9 - 7 - 5 - - -|3 - 2 - 1 - 2 -|1 - - - . . . .'},
king:{bpm:88,v:1.1,root:50,sc:'min',ch:'1 6 7 1 4 1 5+ 1|6 7 3 6 4 1 5+ 1',arp:'0.12.012',bass:'1.5.1.5.',lead:'horn',lo:1,K:'x.....x.x.......',S:'....o..o....o.oo',H:'x...x...x...x...',
 A:'1 - - 5 5 - 4 3|6 - - 5 4 - 3 -|2 - 4 - 7 - 6 4|5 - - - 3 - . .|8 - - 6 4 - 6 -|5 - 3 - 1 - 3 -|2 - 7+ - 2 - 4 -|1 - - - . . . .',
 B:'8 - 6 - 3 - 6 -|9 - 7 - 4 - 7 -|10 - 9 8 7 - 5 -|8 - - - 6 - . .|6 - 8 - 11 - 10 8|8 - 5 - 3 - 5 -|4 - 2 - 7+ - 2 -|1 - - - . . . .'},
deep:{bpm:70,v:1.15,root:49,sc:'dor',ch:'1 3 4 1 6 4 5 1|6 7 1 3 4 6 5 1',arp:'0.1.2.3.2.1.',bass:'1.....5.....',lead:'bell',lo:1,K:'x...........o...........',S:'........................',H:'......x...........x.....',
 A:'5 - - 8 - - 9 - 8 5 - -|7 - - - - - 5 - 3 - - .|4 - - 6 - - 8 - 6 4 - -|5 - - - - - . . . . . .|6 - - 8 - - 10 - 9 8 - -|8 - - 6 - - 4 - 6 - - .|5 - 4 2 - - 4 - 2 - 7 -|1 - - - - - . . . . . .',
 B:'10 - - 8 - - 6 - 8 - - -|9 - - 7 - - 4 - 7 - - .|8 - - 5 - 3 5 - - 8 - -|7 - - - - - 5 - - . . .|4 - 6 8 - - 11 - - 10 - 8|8 - - 6 - - 3 - - 6 - -|5 - - 2 - 4 5 - - 4 - 2|1 - - - - - . . . . . .'},
boss:{bpm:138,root:50,sc:'min',ch:'1 1 6 7 1 1 6 5+|4 7 3 6 4 7 5+ 5+',arp:'02320232',bass:'11511151',lead:'horn',K:'x...x...x...x.x.',S:'....x.......x...',H:'x.xxx.xxx.xxx.xx',
 A:'1 - 5 - 4 3 1 3|5 - 8 - 7 5 4 5|6 - 8 - 10 - 8 6|7 - 9 - 7 4 2 4|1 - 5 - 4 3 1 3|5 - 8 - 9 8 7 8|10 - 8 - 6 - 8 -|9 - - - 7+ - - -',
 B:'8 - 6 4 6 - 4 -|9 - 7 4 7 - 9 -|10 - 7 5 7 - 5 -|8 - 6 3 6 - 8 -|11 - 8 - 6 - 8 -|9 - 7 - 4 - 7 -|7+ - 9 - 5 - 7+ -|9 - - - . . . .'}};
// 돌아온 숲은 첫 숲의 가락을 느리고 어둡게, 굶주림은 보스 곡을 더 낮고 빠르게
SONG.wood10={...SONG.wood,bpm:62,v:1.15,sc:'phr',root:46,lead:'bell',arp:'0.1.2.1.',K:'x...............',S:'................',H:'......x.......x.'};SONG.last={...SONG.boss,bpm:146,root:47,sc:'phd'};
// 보스마다 하나씩: A, B는 화음의 첫 음에서 몇 칸 떨어졌는지로 적은 움직임
const BSONG={
lair:{bpm:126,root:48,sc:'min',ch:'1 1 4 1 1 6 7 1|6 7 1 1 6 7 5+ 5+',arp:'0.2.3.2.',bass:'1..1..51',lead:'horn',K:'x..x..x.x..x..x.',S:'......o.......oo',H:'x.x.x.x.x.x.x.x.',A:'0 - . 0 2 - 1 0|4 - 2 - 0 - - .',B:'4 - 4 5 4 2 0 -|2 - 1 - 0 - . .'},
nest:{bpm:124,root:50,sc:'phd',ch:'1 2 1 2 1 4 2 1|4 4 1 1 2 2 5 1',arp:'01210121',bass:'1..5..1.',lead:'reed',K:'x.....x.x.....x.',S:'....x.......x..o',H:'..x...x...x...x.',A:'0 1 2 1 0 - 2 -|4 - 5 4 2 - 1 -',B:'4 5 4 2 4 - - .|2 1 0 1 2 - 0 -'},
duo:{bpm:118,root:45,sc:'min',ch:'1 1 4 4 1 1 5 5|6 6 3 3 4 4 5 5',arp:'0..0.2.2',bass:'1.1.5.5.',lead:'horn',K:'x...x..x........',S:'........x...x..x',H:'x...x...x...x...',A:'0 . 0 . 2 - 0 .|4 . 4 . 5 - 4 .',B:'0 2 4 . . . . .|. . . . 4 2 0 .'},
howl:{bpm:152,root:52,sc:'dor',ch:'1 7 4 1 1 7 4 5|3 7 4 1 3 7 5 5',arp:'02320232',bass:'1.151.15',lead:'pluck',K:'x..x..x.x..x..x.',S:'....x.......x...',H:'xxx.xxx.xxx.xxx.',A:'0 2 4 7 - 4 2 4|7 - 6 4 2 - 4 -',B:'4 - 7 - 8 7 6 4|2 4 6 4 2 - 0 -'},
keep:{bpm:112,root:50,sc:'phr',ch:'1 1 6 2 1 1 2 1|4 4 1 1 6 6 2 2',arp:'0.12.012',bass:'1...1.1.',lead:'bell',K:'x.....x.x.......',S:'....o.oo....o.oo',H:'x.......x.......',A:'0 - - 2 4 - 2 -|5 - 4 - 2 - - -',B:'7 - - 5 4 - - 2|4 - 2 - 1 - 0 -'},
throne:{bpm:106,root:46,sc:'min',ch:'1 1 3 7 6 6 5+ 5+|4 1 4 1 6 7 1 1',arp:'0...3...',bass:'1...1.5.',lead:'horn',K:'x.......x..x....',S:'........x.......',H:'....x.......x...',A:'0 - - - 4 - - 2|2 - - 1 0 - - -',B:'4 - - - 7 - - 5|4 - 2 - 0 - - .'},
vnest:{bpm:146,root:49,sc:'phd',ch:'1 1 2 2 1 1 7 2|4 4 1 1 2 2 5 5',arp:'03230323',bass:'11511151',lead:'horn',K:'x...x...x...x.xx',S:'....x..o....x...',H:'x.xxx.xxx.xxx.xx',A:'0 - 4 - 5 4 2 1|0 - 2 4 7 - 5 -',B:'7 - 8 7 5 4 5 -|4 2 1 2 4 - 0 -'},
bridge:{bpm:140,root:53,sc:'maj',ch:'1 5 6 3 4 1 4 5|6 4 1 5 6 4 5 5',arp:'02320232',bass:'1.111.11',lead:'horn',K:'x...x...x...x...',S:'....x.......x.x.',H:'x.x.x.x.x.x.x.x.',A:'0 - 2 - 4 - - 5|4 - 2 - 4 - - -',B:'4 4 - 5 7 - 5 -|4 - 2 4 2 - 0 -'},
stilled:{bpm:164,root:50,sc:'min',F:'ABAB-',q:1,v:2,arpV:1.25,ch:'1 1 6 6 4 4 5+ 5+|1 7 6 5+ 4 2 5+ 5+',arp:'02310231',bass:'11511151',lead:'horn',K:'x..x..x.x..x..xx',S:'....x..o....x.oo',H:'xoxoxoxoxoxoxoxx',A:'0 - 0 2 - 0 4 -|3 - 2 - 0 - -1 0',B:'7 - - 5 7 - 4 -|5 - 4 2 4 2 1 0'}};
for(const k in BSONG){const S={...BSONG[k]},c=S.ch.split('|').map(b=>b.split(' '));['A','B'].forEach((q,h)=>{const M=S[q].split('|');S[q]=c[h].map((d,i)=>{const r=parseInt(d);return M[i%2].trim().split(' ').map(t=>/\d/.test(t)?(r>4?r-7:r)+ +t:t).join(' ')}).join('|')});SONG['b_'+k]=S}
for(const k in SONG){const S=SONG[k];for(const q of['A','B'])S[q]=S[q].split('|').map(b=>b.trim().split(/\s+/));S.ch=S.ch.split('|').map(b=>b.split(' '));S.nb=S.A[0].length}
const MSONG={den:'wood',edge:'wood',vale:'wood',bog:'marsh',sunk:'marsh',rot:'marsh',nest:'marsh',grave:'tomb',crypt:'tomb',keep:'tomb',cave:'tomb',moor:'war',camp:'war',howl:'war',lair:'war',duo:'war',frost:'ice',glac:'ice',spine:'ice',throne:'ice',ashv:'fire',dgrav:'fire',vnest:'fire',border:'king',capital:'king',bridge:'king',starf:'deep',temple:'deep',stilled:'deep',woods10:'wood10',maw:'deep',home:'home'};
const FORM=['-','A','B','A','~'];
const muHz=(S,d,o=0)=>{const n=parseInt(d)-1,s=SCL[S.sc];return 440*2**((S.root+o*12+s[(n%7+7)%7]+12*Math.floor(n/7)+(/\+$/.test(d)?1:0)-69)/12)};
function muWave(d){const W=MU.W;if(W[d])return W[d];const n=22,re=new Float32Array(n),im=new Float32Array(n);for(let i=1;i<n;i++)re[i]=2/(i*Math.PI)*Math.sin(i*Math.PI*d);return W[d]=AC.createPeriodicWave(re,im)}
// 음 하나: w 파형, a 켜지는 시간, su 이어지는 크기, dc 줄어드는 빠르기, rl 사라지는 빠르기
function muNote(to,w,f,t,d,v,o={}){const s=AC.createOscillator(),g=AC.createGain(),a=o.a||.006,rl=o.rl||.05;typeof w==='number'?s.setPeriodicWave(muWave(w)):s.type=w;s.frequency.value=f;if(o.det)s.detune.value=o.det;
 const D=(o.dc||.12)*2.5,te=t+Math.max(d,a+.02),t2=Math.min(te,t+a+D),L2=v*Math.pow(o.su??.6,(t2-t-a)/D);g.gain.value=0;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(L2,t2);if(te>t2+.002)g.gain.linearRampToValueAtTime(L2,te);g.gain.exponentialRampToValueAtTime(v*.002,te+rl*5);
 if(o.vib){const l=AC.createOscillator(),q=AC.createGain();l.frequency.value=5.2;q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(f*o.vib,t+Math.min(d,.45));l.connect(q).connect(s.frequency);l.start(t);l.stop(te+rl*5.2)}
 let e=s;if(o.lp){const q=AC.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(o.lp*(o.br||1),t);q.frequency.exponentialRampToValueAtTime(o.lp,t+a+.22);e=e.connect(q)}e=e.connect(g);if(o.pan){const p=AC.createStereoPanner();p.pan.value=o.pan;e=e.connect(p)}e.connect(to);s.start(t);s.stop(te+rl*5.2)}
function muHit(to,k,t,v){if(k==='K'){const s=AC.createOscillator(),g=AC.createGain();g.gain.value=0;s.frequency.setValueAtTime(130,t);s.frequency.exponentialRampToValueAtTime(46,t+.1);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+.2);s.connect(g).connect(to);s.start(t);s.stop(t+.22);return}
 const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),sn=k==='S';s.buffer=NBUF;b.type=sn?'bandpass':'highpass';b.frequency.value=sn?1500:6800;b.Q.value=sn?.8:.5;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+(sn?.13:.04));s.connect(b).connect(g).connect(to);s.start(t,Math.random()*.7);s.stop(t+.16);if(sn)muNote(to,'triangle',190,t,.03,v*.5,{su:.1,dc:.03,rl:.03})}
const VOICE={flute:(to,f,t,d,v)=>{muNote(to,'triangle',f,t,d,v,{a:.03,su:.75,dc:.2,rl:.07,vib:.006});muNote(to,.5,f,t,d,v*.13,{a:.04,su:.7,rl:.06,lp:1800})},
 pluck:(to,f,t,d,v)=>{muNote(to,.25,f,t,Math.min(d,.3),v*.95,{su:.18,dc:.11,rl:.06,lp:1700,br:2.2});muNote(to,'triangle',f,t,Math.min(d,.35),v*.5,{su:.2,dc:.12,rl:.06})},
 bell:(to,f,t,d,v)=>{muNote(to,'sine',f,t,Math.max(d,.5),v*.9,{a:.004,su:.12,dc:.42,rl:.3});muNote(to,'sine',f*3.01,t,.12,v*.16,{a:.002,su:.05,dc:.08,rl:.08});muNote(to,'triangle',f*2,t,.25,v*.13,{a:.003,su:.1,dc:.18,rl:.12})},
 horn:(to,f,t,d,v)=>{muNote(to,.25,f,t,d,v*.5,{a:.018,su:.7,dc:.15,rl:.05,lp:1500,br:1.8,det:-5});muNote(to,.4,f,t,d,v*.42,{a:.02,su:.7,dc:.15,rl:.05,lp:1200,br:1.6,det:6});muNote(to,'triangle',f/2,t,d,v*.35,{a:.02,su:.7,rl:.05})},
 reed:(to,f,t,d,v)=>{muNote(to,.12,f,t,d,v*.8,{a:.02,su:.75,dc:.15,rl:.05,lp:1900,br:1.4,vib:.009});muNote(to,'triangle',f,t,d,v*.55,{a:.02,su:.7,rl:.05,vib:.009})}};
// 16분음표 한 칸을 시각 t에 낸다
function muStep(C,t){const S=C.S,n=S.nb*2,p=C.i%n,bar=Math.floor(C.i/n),fm=S.F||FORM,part=fm[Math.floor(bar/8)%fm.length],b=bar%8,cd=S.ch[part==='B'?1:0][b],c=parseInt(cd),x=30/(S.bpm*(C.fast?1.1:1)),to=C.g,hu=()=>t+Math.random()*.006,q=p/2,on=p%2===0,tr=[`${c}`,`${c+2}${cd.endsWith('+')?'+':''}`,`${c+4}`,`${c+7}`],lite=part==='~';
 if(on){const a=S.arp[q%S.arp.length];if(a!=='.'&&!(lite&&q%2))muNote(to,.12,muHz(S,tr[+a],0),hu(),x*.8,(q%4===0?.062:.046)*(S.arpV||1),{su:.25,dc:.1,rl:.08,lp:2100,br:1.7,pan:q%2?.3:-.3});
  const s=S.bass[q%S.bass.length];if(s!=='.'){const f=muHz(S,s==='5'?tr[2]:tr[0],-1);muNote(to,'triangle',f,t,x*(S.bass[(q+1)%S.bass.length]==='.'?1.7:.85),.15,{a:.008,su:.6,dc:.2,rl:.05});muNote(to,.4,f,t,x*.7,.055,{su:.3,rl:.05,lp:900})}
  if(p===0)for(let i=0;i<3;i++)muNote(to,'triangle',muHz(S,tr[i],i?0:1),t,x*S.nb*.94,lite||part==='-'?.03:.021,{a:.28,su:.9,rl:.2,pan:(i-1)*.45,det:i*3-3});
  if(part==='A'||part==='B'){const L=S[part][b],k=L[q];if(k!=='-'&&k!=='.'){let d=1;while(L[q+d]==='-')d++;VOICE[S.lead](C.l,muHz(S,k,S.lo||1),hu(),x*d*.93,q%4===0?.17:.145)}}}
 for(const k of['K','S','H']){const m=S[k][p%Math.max(1,S[k].length)];if(m&&m!=='.')muHit(C.d,k,t,{K:.21,S:.11,H:.035}[k]*(m==='o'?.6:1)*(k==='H'&&p%4?.7:1))}
 C.i++;C.next=t+x/2}
// 곡이 터지는 첫 박: 큰북과 심벌
function muCrash(t){const v=MU.lv*MUV;if(!v)return;const o=AC.createGain();o.gain.value=v*2.4;o.connect(MIX);muHit(o,'K',t,.7);muNote(o,'sawtooth',36.7,t,1.1,.4,{su:.2,dc:.4,rl:.2,lp:420,br:3});const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NBUF;s.loop=true;b.type='highpass';b.frequency.value=4200;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.6);s.connect(b).connect(g).connect(o);s.start(t);s.stop(t+2);setTimeout(()=>o.disconnect(),3500)}
function muStart(k,t=AC.currentTime+.06){const S=SONG[k],g=AC.createGain(),l=AC.createGain(),d=AC.createGain(),ec=AC.createDelay(1),fb=AC.createGain(),ew=AC.createGain(),sd=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(S.v||1,t+(S.q?.02:1.4));l.connect(g);d.gain.value=.3;d.connect(g);
 // 가락에만 메아리
 ec.delayTime.value=Math.min(.95,30/S.bpm*1.5);fb.gain.value=.3;ew.gain.value=.24;l.connect(ec);ec.connect(fb).connect(ec);ec.connect(ew).connect(g);sd.gain.value=.16;g.connect(sd).connect(REV);g.connect(MU.out);return{k,S,g,l,d,sd,i:0,next:t}}
function muInit(){const o=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=7200;o.gain.value=0;DUCK=AC.createGain();o.connect(lp).connect(DUCK).connect(AC.destination);MU={ac:AC,out:o,W:{},cur:null,lv:0}}
// 9차 보스: 변신과 처치 컷씬 앞뒤는 조용하고, 체력 UI가 뜨는 바로 그때 전투곡이 터진다
const muHush=()=>{if(c9On())return true;if(endS?.k==='elder'&&!endS.c9)return true;const L=G.lord();return!!L?.c.elder&&G.live(L)&&!G.hold&&L.st==='intro'&&L.t<.4};
const muPick=()=>{if(win==='title'||!started)return'wood';const L=G.lord();if(L?.c.elder&&G.hold)return MSONG[G.map.id];return L&&G.live(L)?L.c.hung?'last':SONG['b_'+G.map.id]?'b_'+G.map.id:'boss':G.full&&G.map.id==='woods10'?'wood':MSONG[G.map.id]||'wood'};
const MUV=0.323;
function muTick(){if(!AC||AC.state!=='running')return;if(!MU||MU.ac!==AC)muInit();const T0=AC.currentTime,lv=mute?0:MUL[mus]*(G.phase==='dead'?.3:win&&win!=='title'?.55:G.evt?.k==='drum'?.06:G.map.id==='cave'?.5:1);if(lv!==MU.lv){MU.lv=lv;MU.out.gain.setTargetAtTime(lv*MUV,T0,.25)}if(!lv){if(MU.cur){const c=MU.cur;c.g.gain.setTargetAtTime(0,T0,.2);setTimeout(()=>{c.g.disconnect();c.sd.disconnect()},2500);MU.cur=null}return}
 if(muHush()){const c=MU.cur;if(c){MU.cur=null;c.g.gain.cancelScheduledValues(T0);c.g.gain.setTargetAtTime(0,T0,.12);setTimeout(()=>{c.g.disconnect();c.sd.disconnect()},1500)}MU.wait=null;MU.hu=1;return}const k=muPick();if(MU.hu){MU.hu=0;if(SONG[k].q)muCrash(T0+.03)}if(!MU.cur||MU.cur.k!==k&&MU.wait===k&&T0-MU.wt>.7){const c=MU.cur;if(c){c.g.gain.cancelScheduledValues(T0);c.g.gain.setTargetAtTime(0,T0,.35);setTimeout(()=>{c.g.disconnect();c.sd.disconnect()},4500)}MU.cur=muStart(k,T0+(c?.5:.06));MU.wait=null}else if(MU.cur.k!==k){if(MU.wait!==k){MU.wait=k;MU.wt=T0}}else MU.wait=null;
 const C=MU.cur;const BO=/^(b_|boss|last)/.test(k);C.fast=G.evt?.k==='moon'||BO&&G.lord()?.hp<G.lord()?.max*.34;const hot=BO||G.evt?.k==='moon'||G.combo>=5||G.es.some(e=>e.aggro&&G.live(e)&&Math.abs(e.x-G.p.x)<160)?1:.3;if(hot!==C.hot){C.hot=hot;C.d.gain.setTargetAtTime(hot,T0,hot>.5?.25:1.6)}
 if(C.next<T0-.2)C.next=T0+.05;while(C.next<T0+.35)muStep(C,C.next)}
function setMus(m){mus=(m+4)%4;try{localStorage.gobMus=mus}catch{}}
