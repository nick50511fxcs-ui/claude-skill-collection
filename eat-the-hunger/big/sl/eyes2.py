# 슬라임 41종의 모든 공격, 고유 스킬 장면을 세 배로: python3 eyes.py 머리말
import sys,subprocess
from lib import *
KS=sys.argv[2].split(',');o=json.loads(subprocess.check_output(['node','-e',"const S=require(process.cwd()+'/scanlib.js');const o={};for(const k of %s){o[k]={};const D=S.NPD[k],u=new Set(['i']);for(const q of['1','3','u','w'])(D[2][q]||'').split(/[ |]+/).forEach(s=>s&&/[A-Za-z]\\d/.test(s)&&u.add(s));for(const s of u){if(!D[1][s])continue;const f=S.npF(k,s);o[k][s]={w:f.w,h:f.h,ox:f.ox,oy:f.oy,c:f.c}}}console.log(JSON.stringify(o))"%json.dumps(KS)],cwd=H+'proto79',maxBuffer=1<<30) if 0 else subprocess.run(['node','-e',"const S=require(process.cwd()+'/scanlib.js');const o={};for(const k of %s){o[k]={};const D=S.NPD[k],u=new Set(['i']);for(const q of['1','3','u','w'])(D[2][q]||'').split(/[ |]+/).forEach(s=>s&&/[A-Za-z]\\d/.test(s)&&u.add(s));for(const s of u){if(!D[1][s])continue;const f=S.npF(k,s);o[k][s]={w:f.w,h:f.h,ox:f.ox,oy:f.oy,c:f.c}}}console.log(JSON.stringify(o))"%json.dumps(KS)],cwd=H+'proto79',capture_output=True).stdout)
Z=2;W=100;NC=19;CH=140;R=Image.new('RGB',(NC*W,len(KS)*CH),(70,84,78));g=ImageDraw.Draw(R)
for r,k in enumerate(KS):
    for i,(s,f) in enumerate(list(o[k].items())[:NC]):
        m=im(f).resize((f['w']*Z,f['h']*Z),0);x,y=i*W,r*CH;c=Image.new('RGB',(W,CH),(70,84,78));c.paste(m,((W-m.width)//2,CH-4-m.height),m);R.paste(c,(x,y));g.text((x+2,y+1),(k+' ' if i==0 else '')+s,fill=(255,255,0))
R.save(sys.argv[1])
