import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import json,re,sys
from PIL import Image,ImageDraw
T=ROOT+'tz/';O=json.load(open(T+'rig/npd.json'));PC=O['pc']
def dec(pal,r):
    w,h,ax,ay,s=r[:5];P=[tuple(int(pal[i+j:i+j+2],16) for j in(0,2,4))+(255,) for i in range(0,len(pal),6)];px=[]
    for c,n in re.findall(r'(\D)(\d*)',s):
        i=PC.index(c);px+=[(0,0,0,0) if i==0 or i>len(P) else P[i-1]]*int(n or 1)
    m=Image.new('RGBA',(w,h));m.putdata((px+[(0,0,0,0)]*(w*h))[:w*h]);return m,ax,ay
if __name__=='__main__':
    k=sys.argv[1];D=O[k];print(len(D[0])//6,D[2]);q=sorted({t for v in D[2].values() if isinstance(v,str) for t in re.split(r'[| ]',v)});print(q)
    c,h=180,150;S=Image.new('RGB',(c*11,h*((len(q)+10)//11)),(74,92,84));d=ImageDraw.Draw(S)
    for i,t in enumerate(q):
        if t not in D[1]:continue
        m,ax,ay=dec(D[0],D[1][t]);X,Y=i%11*c,i//11*h;S.paste(m,(X+90-ax,Y+h-14-ay),m);d.text((X+3,Y+3),t,fill=(255,230,90))
    S.save(T+f'rig/a_{k}.png')
