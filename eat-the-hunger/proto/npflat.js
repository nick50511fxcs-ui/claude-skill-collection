// 만들 때 그림 자료를 하나로 합치고, 아무도 쓰지 않는 옛 그림(x_)을 뺀다. node npflat.js → np_all.js
const fs=require('fs'),vm=require('vm'),L='npd.js kni.js bos.js og2.js npd8.js hro.js npd9.js fst.js npal.js npd10.js npm.js npb.js npe.js npn.js npo.js hng.js'.split(' ');
const src=L.map(f=>fs.readFileSync(f,'utf8').replace(/^if\(typeof module.*$/gm,'')).join('\n');
const c=vm.createContext({});vm.runInContext(src+'\nglobalThis.__N=NPD;',c);const N=JSON.parse(JSON.stringify(vm.runInContext('__N',c)));
const G=require('./game.js'),U=new Set;for(const m of Object.values(G.MOBS))if(m.art)U.add(m.art[1]);
const NEW=Object.keys(N).filter(k=>k.startsWith('x_')&&N[k.slice(2)]).map(k=>k.slice(2));let cut=0,ate=0;for(const k of Object.keys(N))if(k.startsWith('x_')){if(!U.has(k.slice(2))&&k!=='x_deathknight'){delete N[k];cut++;continue}
 for(const f of Object.keys(N[k][1]))if(/^E\d/.test(f)){delete N[k][1][f];ate++}if(N[k][2]){delete N[k][2].e;delete N[k][2].ep}}
// 그림 자료가 아닌 것(상수, 함수)이 든 파일은 그대로 이어 붙인다
fs.writeFileSync('np_all.js','// 합친 그림 자료(npflat.js가 만듦)\nObject.assign(NPD,'+JSON.stringify(N)+');\n// 새 디자인으로 바뀐 형태\nconst NPNEW=new Set("'+NEW.join(' ')+'".split(" "));\n');console.log('안 쓰는 그림',cut,'먹기 장면',ate,(src.length/1e6).toFixed(1)+'MB →',(fs.statSync('np_all.js').size/1e6).toFixed(1)+'MB');
