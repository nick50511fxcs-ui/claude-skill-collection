// 보스 공격을 따라다니는 이펙트: 돌진하는 동안 이는 먼지, 엄니 올려치기, 머리 휩쓸기
const BD=()=>!!G.lord();
const DUSH={dash:1,rush:1,rip:1,run:1,bash:1};let dustT=0,upT=-1;
function bsDust(dt){const e=G.lord();if(!e||!G.live(e)){dustT=0;return}if(e.st==='up'&&upT!==e.id+e.n){upT=e.id+e.n;F5('l_tusk',e.x+e.face*22,e.y,e.face)}if(e.st!=='up')upT=-1;
 if(!DUSH[e.st]&&!(e.c.lord&&e.st==='act')){dustT=.02;return}dustT-=dt;if(dustT<=0){dustT=.05;const f=Math.sign(e.x-(e.px98??e.x))||e.face;if(!e.c.hero)burst(e.x-f*36,e.y+2,3,['#b3a27c','#8a7a5c','#e8dcc0'],70,34)/* 용사는 가는 줄로만 */}e.px98=e.x}
