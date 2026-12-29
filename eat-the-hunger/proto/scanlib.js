// 그림 자료를 node에서 읽는 도우미
const fs=require('fs');const all=fs.readdirSync('.').filter(f=>/^(pic)\.js$/.test(f)).map(f=>fs.readFileSync(f,'utf8')).join('\n');const at=all.indexOf('PCH="');let e=at+5;while(all[e]!=='"'||all[e-1]==='\\')e++;const PCH=JSON.parse(all.slice(at+4,e+1));
// 게임에 실제로 들어가는 합친 자료(np_all.js)를 그대로 읽는다. 예전에는 합치기 전 자료를 읽어서, 합친 뒤에만 생기는 버그를 못 봤다
if(!fs.existsSync('np_all.js'))require('child_process').execFileSync('node',['npflat.js']);const src='const NPD={};\n'+fs.readFileSync('np_all.js','utf8')+fs.readFileSync('fst.js','utf8').split('\n').filter(l=>l.startsWith('const EHAND'))[0]+'\n';const npl=fs.readFileSync('npl.js','utf8')+'\n'+fs.readFileSync('npx.js','utf8').replace(/^if\(typeof module.*$/m,'');
module.exports=new Function('PCH',"const LINE='#0c0c12',FR={};"+src+'\n'+npl+';return{NPX,NPD,npF,npP,npS,npU,NPC}')(PCH);
