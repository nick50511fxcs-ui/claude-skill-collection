import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;sys.path.insert(0,ROOT+'tz/rig')
from all import *;from PIL import ImageFont
F=ImageFont.truetype(T+'../hr99/G11.ttf',22);N=[('general','백골 장수'),('reaper','리퍼'),('firegiant','화염 거인')];L=['i']*8
D0=O['general'][2]
for n in'123':L+=D0[n].replace('|',' ').split()
L+=['Yx14']*4;z=3;c,h=170,125;out=[]
for t in L:
    S=Image.new('RGB',(c*z*3,h*z+30),(58,72,68));d=ImageDraw.Draw(S)
    for i,(k,nm) in enumerate(N):
        D=O[k];m,ax,ay=dec(D[0],D[1][t]);p=Image.new('RGBA',(c,h));p.paste(m,(78-ax,h-8-ay));p=p.resize((c*z,h*z),0);S.paste(p,(i*c*z,30),p);d.text((i*c*z+10,6),nm,font=F,fill=(255,226,122))
    out.append(S)
P=Image.new('RGB',(out[0].width,out[0].height*3));[P.paste(out[j],(0,i*out[0].height)) for i,j in enumerate((0,22,55))];P=P.quantize(255);q=[o.quantize(palette=P,dither=0) for o in out]
q[0].save(T+'../show/hands_big.gif',save_all=True,append_images=q[1:],duration=60,loop=0);out[45].save(T+'rig/bigf.png')
