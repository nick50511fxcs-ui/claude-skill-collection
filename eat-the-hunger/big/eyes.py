import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,re
from PIL import Image,ImageDraw
B=ROOT+'';t=open(B+'proto79/bsm2.js').read();Q=json.loads(t[t.index('{const Q=')+9:t.index(';for(const n')]);P=json.load(open(B+'big/pal.json'));PC=re.search(r'const PCH="([^"]+)"',open(B+'proto79/pic.js').read()).group(1)
def im(n,q):
    w,h,ox,oy,s=Q[n][q];pl=[P[n][i:i+6] for i in range(0,len(P[n]),6)];L=[]
    for c,k in re.findall('(['+re.escape(PC)+r'])(\d*)',s):L+=[PC.index(c)]*int(k or 1)
    m=Image.new('RGB',(w,h),(74,92,84))
    for i,v in enumerate(L):
        if v:m.putpixel((i%w,i//w),tuple(int(pl[v-1][j:j+2],16) for j in(0,2,4)))
    return m,ox,oy
for n,box,z,cols,o in(('m_titan',(-75,-190,15,-115),3,7,'et'),('m_dragon',(-120,-185,20,-50),2,7,'ed')):
    K=list(Q[n]);W=(box[2]-box[0])*z;H=(box[3]-box[1])*z;S=Image.new('RGB',(W*cols,H*((len(K)+cols-1)//cols)));d=ImageDraw.Draw(S)
    for i,q in enumerate(K):
        m,ox,oy=im(n,q);c=Image.new('RGB',(box[2]-box[0],box[3]-box[1]),(74,92,84));c.paste(m,(-ox-box[0],-oy-box[1]));X,Y=i%cols*W,i//cols*H;S.paste(c.resize((W,H),0),(X,Y));d.text((X+3,Y+2),q,fill='white')
        for v in range(box[0]//10*10,box[2],10):
            if v>=box[0]:
                d.line((X+(v-box[0])*z,Y,X+(v-box[0])*z,Y+H),fill=(255,80,80) if v%50==0 else (120,120,140))
        for v in range(box[1]//10*10,box[3],10):
            if v>=box[1]:d.line((X,Y+(v-box[1])*z,X+W,Y+(v-box[1])*z),fill=(255,80,80) if v%50==0 else (120,120,140))
    S.save(B+f'big/{o}.png');print(S.size)
