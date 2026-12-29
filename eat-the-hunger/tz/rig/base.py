import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;_A=sys.argv[1:];sys.argv=['x']
exec(open(ROOT+'big/g.py').read())
import numpy as np;from scipy import ndimage as ND
D=ROOT+'tz/n/';FL=557
def arr(k):return np.array(Image.open(D+k+'_i.png').convert('RGBA'))
def big1(a,mn=6):
    l,n=ND.label(a[...,3]>0,np.ones((3,3)));s=ND.sum(a[...,3]>0,l,range(1,n+1));
    for i in range(n):
        if s[i]<mn:a[l==i+1]=0
    return a
g=arr('general');Y,X=np.mgrid[:g.shape[0],:g.shape[1]]
g[(X>=124)]=0;g[(X>=119)&(Y<=141)&(X>=120)]=0;K=(8,8,14,255)
for y in range(154,160):g[y,124]=K
Image.fromarray(big1(g)).save(D+'general_n.png')
r=arr('reaper');hood=(X>=100)&(X<=119)&(Y>=124)
m=(Y<127)&~hood;r[m]=0;r[(X>=100)&(X<=119)&(Y<125)]=0;r[(X>=120)&(Y<149)&(X>=121)]=0;r[(X>=122)&(Y>153)&(Y<173)]=0;Image.fromarray(big1(r)).save(D+'reaper_n.png')
if _A==['p']:
    b=bal();assert b-1>=FL
    m=Image.open(D+'firegiant_i.png').convert('RGBA').crop((78,104,142,180));J=Image.new('RGBA',(64,80),(0,0,0,0));J.paste(m,(0,2));J.save(D+'firegiant_nb.png')
    pix('firegiant_n0','firegiant_nb','Remove the flaming sword completely. The burly fire giant with flaming orange hair and beard, black armor and dark red cape now stands with EMPTY hands, both big gauntlet fists closed, no weapon at all. Both armored legs and the red loincloth are fully visible. Keep everything else exactly identical: same pose, same size, same face, same colors, same chunky pixel art with thick dark outline. No flames near the feet, no ground.',5);print(b,bal())
S=Image.new('RGB',(1500,700),(74,92,84))
for i,n in enumerate(['general_n','reaper_n','firegiant_n0']):
    try:m=Image.open(D+n+'.png').convert('RGBA')
    except Exception:continue
    if i<2:m=m.crop((78,100,140,180))
    m=m.resize((m.width*8,m.height*8),0);S.paste(m,(i*500,30),m)
S.save(D+'../rig/n0.png')
