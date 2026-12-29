// node nv.js 출력.json 형태.. : npe.js의 장면을 순서대로 (proto79 안의 scanlib로)
const ROOT=require('path').resolve(__dirname,'../..')+'/';
process.chdir(ROOT+'proto79');const S=require(ROOT+'proto79/scanlib.js'),R={};for(const k of process.argv.slice(3)){Object.keys(S.NPD[k][1]).filter(q=>/^E\d/.test(q)).forEach((q,i)=>R[k+'_'+q]=S.npF(k,q))}require('fs').writeFileSync(process.argv[2],JSON.stringify(R));
