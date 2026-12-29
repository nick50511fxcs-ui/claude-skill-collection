# python3 -I nvs.py 출력.png 배율 형태.. : 다듬은 장면을 순서대로 (12칸)
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys,json
sys.path[:0]=[ROOT+'big/eat',ROOT+'big']
from PIL import Image,ImageDraw
import subprocess,os
os.chdir(ROOT+'big/eat')
O=json.load(open('_npe.json'));import mk2;P=mk2.PCH
z=int(sys.argv[2]);K=sys.argv[3:];C=84*z;s=Image.new('RGB',(12*C,len(K)*(76*z)),(58,78,58));g=ImageDraw.Draw(s)
import re
for j,k in enumerate(K):
    pal,F,sq,_=O[k];L=[None]+[tuple(int(pal[i+q:i+q+2],16) for q in(0,2,4)) for i in range(0,len(pal),6)]
    for i,u in enumerate(sq.split()[:12]):
        w,h,ox,oy,r=F[u];d=[]
        for m in re.finditer(r'(\D)(\d*)',r):d+=[P.index(m[1])]*int(m[2] or 1)
        im=Image.new('RGBA',(w,h));im.putdata([(0,0,0,0) if v==0 else L[v]+(255,) for v in d]);im=im.resize((w*z,h*z),0);s.paste(im,(i*C+(38-ox)*z,j*76*z+(73-oy)*z),im)
    g.text((2,j*76*z+1),k,fill=(255,255,0))
s.save(sys.argv[1]);print(s.size)
