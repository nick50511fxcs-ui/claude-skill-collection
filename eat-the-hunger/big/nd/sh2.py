# python3 sh2.py 출력 꼬리표 형태,.. : 한 줄에 서기 걷기2 평타8 고유5 포식4 맞기 쓰러짐
import json,base64,io,sys
from PIL import Image,ImageDraw
im=lambda s:Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')
o,tag,ks=sys.argv[1:4];ks=ks.split(',');rows=[]
for k in ks:
    d=json.load(open(f'cp/{tag}_{k}.json'));B={}
    for i,(t,s) in enumerate(d):B.setdefault(t.split()[0],[]).append(i)
    a=B['a'];u=B['u'];e=B.get('e') or B['e0'];n=len(u)
    L=[B['i'][2],B['w'][6],B['w'][10]]+[a[j] for j in(1,2,3,8,10,12,20,23,25,28)]
    L2=[u[int(n*f)] for f in(.05,.2,.35,.45,.6,.75,.92)]+[e[j] for j in(4,9,12)]+[B['h'][0],B['d'][0]]
    rows.append((k,L,d));rows.append(('',L2,d))
W,H=200,140;R=Image.new('RGB',(13*W,len(rows)*H))
for r,(k,L,d) in enumerate(rows):
    for c,i in enumerate(L):
        m=im(d[i][1]).resize((200,150),0).crop((0,10,200,150));R.paste(m,(c*W,r*H))
        ImageDraw.Draw(R).text((c*W+3,r*H+2),(k+' ' if c==0 else '')+d[i][0]+str(i),fill=(255,240,90))
R.save(o);print(R.size)
