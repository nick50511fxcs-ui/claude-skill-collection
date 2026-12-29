// node eatbase.js 출력.json 장면,장면 형태.. : 게임 안 장면을 색 배열로 내보낸다 (proto 폴더에서 실행)
const S=require('./scanlib.js'),[,,o,q,...K]=process.argv,R={};for(const k of K.length?K:Object.keys(S.NPD))for(const s of q.split(',')){const f=s==='eat0'?S.npP(k,'eat',0):s==='eat1'?S.npP(k,'eat',3):S.npF(k,s);R[k+'_'+s]=f}require('fs').writeFileSync(o,JSON.stringify(R));
