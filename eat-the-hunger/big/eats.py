# python3 -I eats.py 출력.png 꼬리표 형태.. : 먹는 동안을 12칸으로
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import sys,json,base64,io
from PIL import Image,ImageDraw
o,t,*K=sys.argv[1:];s=Image.new('RGB',(9*222,len(K)*186));g=ImageDraw.Draw(s)
for j,k in enumerate(K):
    L=[f for f in json.load(open(ROOT+f'big/cp/{t}_{k}.json')) if f[0]=='eat'];n=len(L)
    for i in range(9):
        f=L[min(n-1,int((i+.5)*n/9))];m=Image.open(io.BytesIO(base64.b64decode(f[2].split(',')[1]))).convert('RGB').resize((340,240),0).crop((96,80,244,204)).resize((222,186),0);s.paste(m,(i*222,j*186));g.text((i*222+2,j*186),f'{k} {f[1]}',fill=(255,255,0))
s.save(o)
