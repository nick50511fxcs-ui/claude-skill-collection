# 굶주림 → ../proto/hng.js
import sys;sys.argv=['x']
from bake3 import *
import enc
from collections import Counter
def L(q,i):return big(clean(Image.open(f'HG{q}__{i}.png').convert('RGBA')))
fx,fy=72,134;G={}
for q,I in dict(w=range(9),a=(1,3,4,5,6,7,8),b=(1,2,3,4,5,6,7),c=(2,3,4,5,6,7,8),d=(1,2,3,6),k=(2,3,4,5,6,7,8)).items():
    for i in I:G[('i' if q=='w' and i==0 else q+str(i))]=L(q,i)
# 토한 덩어리(회보라)를 지운다
for q in('d3','d6'):
    m=G[q];p=m.load();n=0
    for y in range(136):
        for x in range(152):
            r,g,b,a=p[x,y]
            if a and 95<r<175 and g<r and b>=r-14 and max(r,g,b)-min(r,g,b)<46 and (x>92 or y>112):p[x,y]=(0,0,0,0);n+=1
    G[q]=big(m);print(q,n)
b=G['i']
def shrink(m,W_):
    s=max(m.size);n=Image.new('RGBA',(s,s));n.paste(m,((s-m.width)//2,(s-m.height)//2));m=n.resize((W_*4,W_*4),0);o=Image.new('RGBA',(W_,W_));d=o.load();s=m.load()
    for y in range(W_):
        for x in range(W_):
            c=Counter(s[x*4+i,y*4+j] for i in range(4) for j in range(4)).most_common(1)[0][0]
            if c[3]:d[x,y]=c
    return o
f=b.crop((58,8,112,62));FC=[shrink(f,24),shrink(f,16)];use=list(G)
Pp,M=reduce([flat(G[k]) for k in use]+[flat(x) for x in FC],40);F={}
for k in use:
    m=G[k];bb=m.getbbox();c=m.crop(bb);F[k]=[c.width,c.height,fx-bb[0],fy-bb[1],rle(flat(c),M)]
s='// 마지막 보스 굶주림 (PixelLab)\nNPD.m_hunger='+json.dumps([enc.hx(Pp),F,{},[rle(flat(x),M) for x in FC]],separators=(',',':'))+';\n'
open('../proto/hng.js','w').write(s);print(len(s),len(use))
S=Image.new('RGB',(9*152,((len(use)+8)//9)*136),(74,92,84))
from PIL import ImageDraw
d=ImageDraw.Draw(S)
for j,k in enumerate(use):
    X,Y=j%9*152,j//9*136;S.paste(G[k],(X,Y),G[k]);d.text((X+2,Y+2),k,fill=(255,255,0))
S.save('hngb.png')
