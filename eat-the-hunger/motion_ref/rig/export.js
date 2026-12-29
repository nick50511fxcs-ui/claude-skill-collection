const vm=require('vm'),fs=require('fs');const [,,src,out]=process.argv;
const c=vm.createContext({console:{log(){}}});c.window=c;c.globalThis=c;vm.runInContext(fs.readFileSync(src,'utf8'),c,{timeout:20000});
const M=c.MRig,ids=Array.isArray(M.CLIPS)?M.CLIPS.map(x=>x.id):Object.keys(M.CLIPS);
for(const id of ids){let j=M.exportJSON(id);if(typeof j!=='string')j=JSON.stringify(j);const o=JSON.parse(j);fs.writeFileSync(out+'/'+id+'.json',JSON.stringify(o));console.log(id,'|',o.name||'','|',(o.frames||[]).length,(o.frames||[]).reduce((a,f)=>a+(f.ms||0),0),Object.keys(o).join(','))}
