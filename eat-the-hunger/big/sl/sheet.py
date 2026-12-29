import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;sys.path.insert(0,ROOT+'big/sl')
from lib import *
N=json.load(open(D+'_now.json'))
for p in range(2):
    ks=K[p*9:p*9+9];W,Hh=130,112;R=Image.new('RGB',(W*14,Hh*9),(70,84,78));g=ImageDraw.Draw(R)
    for r,k in enumerate(ks):
        o=N[k]['o'];A=[x for x in o['1'].replace('|',' ').split()];U=[x for x in dict.fromkeys(o['u'].replace('|',' ').split())]
        for c,s in enumerate((['i']+list(dict.fromkeys(A))[:6]+U)[:14]):
            f=N[k]['f'][s];m=im(f);x,y=c*W+56,r*Hh+Hh-8;R.paste(m,(x-f['ox'],y-f['oy']),m);g.text((c*W+2,r*Hh),s if c else f"{k} {f['w']}x{f['h']}",fill=(255,255,0))
    R.save(D+f'_now{p}.png')
