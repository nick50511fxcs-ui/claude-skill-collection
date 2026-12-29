# python3 strip.py 꼬리표 출력 형태.. : 게임 화면에서 걷기 8칸과 공격 세 번을 띠로
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys,json,io,base64
from PIL import Image,ImageDraw
R=ROOT+'big/';T,O=sys.argv[1:3];KS=sys.argv[3:];W,H=150,120;NC=13;S=Image.new('RGB',(NC*W,len(KS)*3*H));g=ImageDraw.Draw(S)
for r,k in enumerate(KS):
    J=json.load(open(R+f'cp/{T}_{k}.json'));A=[f for f in J if f[0]=='걷기'][4:12]+[f for f in J if f[0]=='서 있기'][:5];B=[f for f in J if f[0]=='기본 공격'];U=[f for f in J if f[0]=='고유 스킬']
    for q,L in enumerate((A,B[:26])):
        for i,f in enumerate(L):
            im=Image.open(io.BytesIO(base64.b64decode(f[1].split(',')[1]))).convert('RGB').crop((50,40,50+240,40+192)).resize((W,H),Image.LANCZOS if 0 else 0);x,y=i%NC,r*3+q+i//NC;S.paste(im,(x*W,y*H));g.text((x*W+3,y*H+2),f'{k if i==0 else ""} {i}',fill=(255,240,90))
S.save(O)
