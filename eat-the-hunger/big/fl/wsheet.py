# python3 wsheet.py : 모든 주인공 걷기 여덟 장을 한눈에 (_w0.png ..)
from lib import *
import subprocess
N=json.load(open(H+'big/ntier.json'))
js="const S=require(process.cwd()+'/scanlib.js'),K=%s,o={};for(const k of K){o[k]=[];for(const m of ['i','w1','w2','w3','w4','w5','w6','w7','w8']){try{const f=S.npF(k,m);if(f&&f.c)o[k].push({w:f.w,h:f.h,ox:f.ox,oy:f.oy,c:f.c})}catch(e){}}}require('fs').writeFileSync('../big/fl/_ws.json',JSON.stringify(o))"%json.dumps(list(N))
subprocess.check_call(['node','-e',js],cwd=H+'proto79');o=json.load(open('_ws.json'));K=sorted([k for k in o if len(o[k])>2],key=lambda k:N[k][1]);only=sys.argv[1].split(',') if len(sys.argv)>1 else None
if only:K=only
CW,CH=100,124;P=30
for q in range(0,len(K),P):
    S=K[q:q+P];R=Image.new('RGB',(CW*9*2,CH*-(-len(S)//2)),(70,84,78));g=ImageDraw.Draw(R)
    for j,k in enumerate(S):
        for i,f in enumerate(o[k]):
            m=im(f).resize((f['w']*2,f['h']*2),0);x,y=(j%2*9+i)*CW+48-f['ox']*2,j//2*CH+118-f['oy']*2;R.paste(m,(x,max(0,y)),m)
        g.text((j%2*9*CW+2,j//2*CH+1),f'{N[k][1]} {k}',fill=(255,240,90))
    R.save(f'_w{q//P}.png')
print(len(K))
