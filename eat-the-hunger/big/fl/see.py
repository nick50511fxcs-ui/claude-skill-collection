# python3 see.py 출력.png 장면_씨앗 .. : 뽑은 여덟 장을 세 배로
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;sys.path.insert(0,ROOT+'big/fl')
from lib import *
L=sys.argv[2:];Z=2 if len(L)>4 else 3;W=80*Z;R=Image.new('RGB',(W*9,(W+2)*len(L)),(70,84,78));g=ImageDraw.Draw(R)
for r,n in enumerate(L):
    for i in range(9):
        p=D+f'{n}_{i}.png'
        if not os.path.exists(p):continue
        m=Image.open(p).convert('RGBA');m=m.resize((W,W),0);R.paste(m,(i*W,r*(W+2)),m);g.text((i*W+3,r*(W+2)+2),n if i==0 else str(i),fill=(255,255,0))
R.save(sys.argv[1])
