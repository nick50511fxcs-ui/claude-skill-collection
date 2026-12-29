import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json
from PIL import Image,ImageDraw
D=json.load(open(ROOT+'big/_al.json'));ks=[]
for d in D:
    if d[0] not in ks:ks.append(d[0])
W,H,N=94,96,16;rows=[]
for k in ks:
    L=[d for d in D if d[0]==k]
    for i in range(0,len(L),N):rows.append(L[i:i+N])
im=Image.new('RGB',(N*W,len(rows)*H),(70,86,80));g=ImageDraw.Draw(im)
for r,L in enumerate(rows):
    for j,(k,s,w,h,ox,oy,c) in enumerate(L):
        for p,v in enumerate(c):
            if v:
                x=j*W+W//2-ox+p%w;y=r*H+H-6-oy+p//w
                if 0<=x<im.width and 0<=y<im.height:im.putpixel((x,y),tuple(int(v[a:a+2],16) for a in(1,3,5)))
        g.text((j*W+1,r*H+1),(k+' ' if j==0 else '')+s,fill=(255,230,100))
im.save(ROOT+'big/_al.png');print(im.size)
