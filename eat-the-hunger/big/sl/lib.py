import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import json,os,re,numpy as np
from PIL import Image,ImageDraw,ImageFont
H=ROOT+'';D=H+'big/sl/';FN=ImageFont.truetype('/usr/share/fonts/opentype/unifont/unifont_jp.otf',16)
K='mirror colony shade storm plague queen maskeater volcano stormeye plaguemother livingnest lavasea rotqueen slimecity mirrorlord elementmother mimicgod coverall'.split()
def im(f):
    a=np.zeros((f['h']*f['w'],4),np.uint8)
    for i,c in enumerate(f['c']):
        if c:a[i]=[int(c[j:j+2],16) for j in(1,3,5)]+[255]
    return Image.fromarray(a.reshape(f['h'],f['w'],4),'RGBA')
