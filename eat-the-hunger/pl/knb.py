import sys;sys.argv=['x']
from bake3 import *
G={}
for w,L in(('w',['x']),('a','sgtk')):
    b=clean(Image.open(f'KN_{w}.png').convert('RGBA'));fx=feet(b)
    if w=='a':G['i']=(b,fx,124)
    for q in L:
        for i in range(1,9):
            m=clean(Image.open(f'KN{q}_{i}.png').convert('RGBA'));m=big(m);G[('w' if q=='x' else q)+str(i)]=(m,fx,124)
use='i w1 w2 w3 w4 w5 w6 w7 w8 s2 s3 s6 s7 s8 g3 g7 g8 t2 t4 t5 t6 t7 k3 k4 k5 k6 k8'.split()
b=G['i'][0];b=b.crop(b.getbbox());FC=[]
for W in(24,16):
    f=b.crop((4,2,48,46)).resize((W,W),0) if 0 else b.crop((b.width//2-W//2-1,(9 if W==24 else 12),b.width//2-W//2-1+W,(9 if W==24 else 12)+W));FC.append(f)
Pp,M=reduce([flat(G[q][0]) for q in use]+[flat(f) for f in FC],44)
F={}
for q in use:
    m,ox,oy=G[q];b=m.getbbox();c=m.crop(b);F[q]=[c.width,c.height,ox-b[0],oy-b[1],rle(flat(c),M)]
r=[hx(Pp),F,{},[rle(flat(f),M) for f in FC]]
s='NPD.m_knight='+json.dumps(r,separators=(',',':'))+';\n';open('../proto/kni.js','w').write(s);print(len(s))
S=Image.new('RGBA',(1280,640),(70,90,80,255))
for j,q in enumerate(use+['f']):
    m=FC[0].resize((72,72),0) if q=='f' else G[q][0];S.paste(m,(j%10*128,j//10*128),m)
S.save('kn.png')
