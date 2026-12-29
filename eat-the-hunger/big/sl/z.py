# python3 z.py 출력 이름.. : 눈금 있는 확대 (파일이름, 확장자 없이)
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;sys.path.insert(0,ROOT+'big/sl')
from lib import *
os.chdir(D);L=sys.argv[2:];Z=5;C=5;R=Image.new('RGB',(C*80*Z,-(-len(L)//C)*80*Z),(70,84,78));g=ImageDraw.Draw(R)
for j,n in enumerate(L):
    m=Image.open(n+'.png').convert('RGBA').resize((80*Z,80*Z),0);x,y=j%C*80*Z,j//C*80*Z
    for t in range(0,80,10):g.line((x+t*Z,y,x+t*Z,y+80*Z),fill=(95,110,104));g.line((x,y+t*Z,x+80*Z,y+t*Z),fill=(95,110,104))
    R.paste(m,(x,y),m);g.text((x+4,y+4),n,fill=(255,255,0))
    for t in range(0,80,10):g.text((x+t*Z+1,y+16),str(t),fill=(200,200,200));g.text((x+1,y+t*Z+1),str(t),fill=(200,200,200))
R.save(sys.argv[1])
