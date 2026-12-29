# 게임에 든 장면을 확대: python3 z2.py 출력 형태:장면,장면 ..
import sys,subprocess
from lib import *
L=[(k,s) for q in sys.argv[2:] for k,ss in [q.split(':')] for s in ss.split(',')]
o=json.loads(subprocess.check_output(['node','-e',"const S=require(process.cwd()+'/scanlib.js');console.log(JSON.stringify(%s.map(([k,s])=>{const f=S.npF(k,s);return{w:f.w,h:f.h,ox:f.ox,oy:f.oy,c:f.c}})))"%json.dumps(L)],cwd=H+'proto79'))
Z=5;C=6;R=Image.new('RGB',(C*320,-(-len(L)//C)*340),(70,84,78));g=ImageDraw.Draw(R)
for j,(q,f) in enumerate(zip(L,o)):
    m=im(f).resize((f['w']*Z,f['h']*Z),0);x,y=j%C*320,j//C*340;R.paste(m,(x+max(0,(320-m.width)//2),y+20),m);g.text((x+4,y+2),'%s %s ox%d oy%d'%(*q,f['ox'],f['oy']),font=FN,fill=(255,255,0))
R.save(sys.argv[1])
