import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys,json,io,base64
from PIL import Image,ImageDraw
R=ROOT+'big/';T,O=sys.argv[1:3];KS=sys.argv[3:];W,H=120,96;NC=16;S=Image.new('RGB',(NC*W,len(KS)*H));g=ImageDraw.Draw(S)
for r,k in enumerate(KS):
    B=[f for f in json.load(open(R+f'cp/{T}_{k}.json')) if f[0]=='기본 공격']
    for i,f in enumerate(B[1:1+NC]):
        im=Image.open(io.BytesIO(base64.b64decode(f[1].split(',')[1]))).convert('RGB').crop((50,40,50+240,40+192)).resize((W,H),0);S.paste(im,(i*W,r*H));g.text((i*W+3,r*H+2),k if i==0 else str(i),fill=(255,240,90))
S.save(O)
