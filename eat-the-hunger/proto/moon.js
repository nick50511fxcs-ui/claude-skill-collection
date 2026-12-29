// --- 붉은 달: 하늘에 달이 뜨고 온 사냥터가 붉어진다
let moonK=0;
const MOONP=['#3a0a16','#6a1420','#a02430','#d04a3c','#f08058','#ffc890'];
const moonC=(R=19)=>ICO['moon'+R]||(ICO['moon'+R]=(()=>{const n=R*2+3,c=mkc(n,n),g=c.getContext('2d'),m=R+1,CR=[[-.35,-.25,.26],[.3,.1,.2],[-.1,.45,.17],[.45,-.42,.13],[-.6,.25,.12],[.05,-.6,.1]];for(let y=-R;y<=R;y++)for(let q=-R;q<=R;q++){const d=Math.hypot(q,y)/R;if(d>1)continue;let v=4.3-(q+y)/R*1.15-d*d*1.5+(vn(q*.3+9,y*.3,4)-.5)*1.1;for(const[a,b,r]of CR){const e=Math.hypot(q/R-a,y/R-b)/r;if(e<1)v-=e>.7?.2:1.15;else if(e<1.25&&(q/R-a)+(y/R-b)>0)v+=.7}const i=Math.max(0,Math.min(5,Math.floor(v+bay(q+64,y+64)-.5)));g.fillStyle=MOONP[i];g.fillRect(m+q,m+y,1,1)}return c})());
// 먼 하늘 바로 앞에
function moonSky(b){const E=G.evt?.k==='moon'?G.evt:null;moonK+=((E&&E.t>1.6?1:0)-moonK)*.03;if(moonK<.01){moonK=0;return}const k=moonK,X=Math.round(VW/BZ*(G.map.id==='ashv'?.88:.62)-b*.06%40),Y=Math.round(58-k*32),c=moonC();for(let i=3;i>0;i--){x.globalAlpha=k*.13;x.fillStyle='#ff5a3c';const r=19+i*7+Math.round(Math.sin(G.t*1.3)*1.2);for(let y=-r;y<=r;y+=1){const w=Math.round(Math.sqrt(r*r-y*y));x.fillRect(X-w,Y+y,w*2,1)}}x.globalAlpha=Math.min(1,k*1.3);x.drawImage(c,X-(c.width>>1),Y-(c.height>>1));x.globalAlpha=1}
// 모든 것 위에 얇게 씌우는 붉은빛
function moonTint(){if(!moonK)return;const k=moonK,h=v=>Math.round(255-v*k);x.save();x.globalCompositeOperation='multiply';x.fillStyle=`rgb(${h(4)},${h(84)},${h(88)})`;x.fillRect(0,0,VW,VH);x.restore()}
const moonIc=()=>ICO.pmoon||(ICO.pmoon=(()=>{const c=mkc(22,22),g=c.getContext('2d'),m=moonC(9);g.fillStyle='#14181c';for(let y=-10;y<=10;y++){const w=Math.round(Math.sqrt(100.5-y*y));g.fillRect(11-w,11+y,w*2,1)}g.drawImage(m,11-(m.width>>1),11-(m.height>>1));return c})());
