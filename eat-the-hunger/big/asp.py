import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,sys
from PIL import Image,ImageDraw
D=json.load(open(ROOT+'big/_as.json'));n=len(D)//8;C=2;W,H=96,100
R=(n+C-1)//C;im=Image.new('RGB',(C*8*W+20,R*H),(70,86,80));g=ImageDraw.Draw(im)
for i in range(n):
    for j in range(8):
        k,q,w,h,ox,oy,c=D[i*8+j];X=(i%C)*(8*W+20)+j*W;Y=(i//C)*H
        for p,v in enumerate(c):
            if v:
                x=X+W//2-ox+p%w;y=Y+H-8-oy+p//w
                if 0<=x<im.width and 0<=y<im.height:im.putpixel((x,y),tuple(int(v[a:a+2],16) for a in(1,3,5)))
        if j==0:g.text((X+1,Y+1),k,fill=(255,230,100))
im.save(ROOT+'big/_as.png');print(im.size)
