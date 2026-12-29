import sys;sys.argv=['x']
from bake3 import *
def L(n,i):return big(clean(Image.open(f'{n}_{i}.png').convert('RGBA')))
b=clean(Image.open('OGB.png').convert('RGBA'));q=b.load()
X=[x for y in range(118,125) for x in range(48,b.width) if q[x,y][3]];fx=round((min(X)+max(X))/2);fy=max(y for y in range(b.height) if any(q[x,y][3] for x in range(56,b.width)))+1;print('발',fx,fy)
G={'i':b}
for n,k,I in(('OGw','w',range(1,9)),('OGc_','c',(2,3,4,7)),('OGf_','f',(1,2,3,6)),('OGa_','a',(2,3,4,5)),('OGs_','s',(2,3,4,6,8))):
    for i in I:G[k+str(i)]=L(n,i)
def mix(a,c,cut):
    r=Image.new('RGBA',a.size);r.paste(a.crop((0,0,cut,a.height)),(0,0));r.paste(c.crop((cut,0,c.width,c.height)),(cut,0));return r
G['b3']=mix(G['c4'],G['f3'],89);G['b2']=mix(G['c3'],G['f2'],89);G['b7']=mix(G['c7'],G['f6'],89)
# 앉은 장면: 눈을 감긴다(밝은 눈 점을 살색으로)
def sleep(m):
    m=m.copy();p=m.load();n=0
    B=m.getbbox();y0=B[1]
    for y in range(y0+6,y0+18):
        for x in range(60,112):
            r,g,bb,a=p[x,y]
            if a and y<y0+13 and min(r,g,bb)>150:p[x,y]=(30,18,22,255);n+=1
    print('눈',n);return m
G['s8']=sleep(G['s8'])
use=list(G);f0=G['i'];B=f0.getbbox();FC=[]
hx=(B[0]+B[2])//2
from PIL import Image as I2
f=f0.crop((66,B[1]-1,110,B[1]+27));FC=[f.resize((24,24),0).copy(),f.resize((16,16),0).copy()]
# 얼굴: 두 머리를 그대로 24칸에 줄여 넣는다
def shrink(m,W):
    m=m.resize((W*4,W*4),0);o=Image.new('RGBA',(W,W));d=o.load();s=m.load()
    for y in range(W):
        for x in range(W):
            c=Counter(s[x*4+i,y*4+j] for i in range(4) for j in range(4)).most_common(1)[0][0]
            if c[3]:d[x,y]=c
    return o
HW=40;hd=f0.crop((68,B[1]-6,68+HW,B[1]+34));FC=[f0.crop((74,B[1],98,B[1]+24)),shrink(hd,16)]
FC[0]=shrink(hd,24)
Pp,M=reduce([flat(G[k]) for k in use]+[flat(f) for f in FC],40)
F={}
for k in use:
    m=G[k];bb=m.getbbox();c=m.crop(bb);F[k]=[c.width,c.height,fx-bb[0],fy-bb[1],rle(flat(c),M)]
s='NPD.m_ogre2='+json.dumps([hx_(Pp) if 0 else hx0(Pp),F,{},[rle(flat(f),M) for f in FC]],separators=(',',':'))+';\n' if 0 else None
import enc
r=[enc.hx(Pp),F,{},[rle(flat(f),M) for f in FC]];s='NPD.m_ogre2='+json.dumps(r,separators=(',',':'))+';\n';open('../proto/og2.js','w').write(s);print(len(s),len(use))
S=Image.new('RGBA',(9*146,4*138),(70,90,80,255))
for j,k in enumerate(use+['F0','F1']):
    m=FC[0].resize((96,96),0) if k=='F0' else FC[1].resize((96,96),0) if k=='F1' else G[k];S.paste(m,(j%9*146,j//9*138),m)
S.save('ogv.png')
