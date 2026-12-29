import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,re
from PIL import Image,ImageDraw
B=ROOT+'tz/';O=json.load(open(B+'old.json'));N=json.load(open(B+'out.json'));PC=O['pc']
def dec(pal,r):
    w,h,ax,ay,s=r[:5];P=[tuple(int(pal[i+j:i+j+2],16) for j in(0,2,4))+(255,) for i in range(0,len(pal),6)];px=[]
    for c,n in re.findall(r'(\D)(\d*)',s):
        i=PC.index(c);px+=[(0,0,0,0) if i==0 or i>len(P) else P[i-1]]*int(n or 1)
    m=Image.new('RGBA',(w,h));m.putdata((px+[(0,0,0,0)]*(w*h))[:w*h]);return m,ax,ay
def sheet(ks,f,cw=200,ch=150):
    S=Image.new('RGB',(cw*9,ch*2*len(ks)),(74,92,84));d=ImageDraw.Draw(S)
    for j,k in enumerate(ks):
        o=O[k];q=sorted({t for v in o['seq'].values() for t in re.split(r'[| ]',v)},key=lambda t:(t[0],int(t[1:])))[:9]
        for i,t in enumerate(q):
            m,ax,ay=dec(o['pal'],o['fr'][t]);S.paste(m,(i*cw+90-ax,(2*j+1)*ch-12-ay),m);d.text((i*cw+3,2*j*ch+3),k[:9]+' '+t,fill=(255,255,255))
        if k in N:
            for i,t in enumerate(['Ya','Ye','Yb','Yd','Yc','Yf']):
                m,ax,ay=dec(o['pal']+N[k][2],N[k][0][t]);S.paste(m,(i*cw+90-ax,(2*j+2)*ch-12-ay),m);d.text((i*cw+3,(2*j+1)*ch+3),t,fill=(255,230,90))
    S.save(B+f)
if __name__=='__main__':
    sheet(['oni','blackknight','swordsman','frostgiant'],'s0.png');sheet(['firegiant','dullahan','reaper','wargod'],'s1.png');sheet(['general','eldertitan','ruingod','deathself'],'s2.png')
