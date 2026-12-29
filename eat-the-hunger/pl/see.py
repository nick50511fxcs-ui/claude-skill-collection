# python3 see.py 결과.png 꼬리표 이름들 : 0~8 장면을 한 줄로
import sys,os
from PIL import Image,ImageDraw
o,tg,L=sys.argv[1],sys.argv[2],sys.argv[3].split(',');S=Image.new('RGB',(9*150,len(L)*122),(84,100,94));g=ImageDraw.Draw(S)
for r,n in enumerate(L):
    for i in range(9):
        f=f't5/{n}_{tg}_{i}.png'
        if os.path.exists(f):
            m=Image.open(f).convert('RGBA').resize((160,160),0);S.paste(m,(i*150-5,r*122-36),m)
        g.text((i*150+4,r*122+106),str(i),fill=(255,220,120))
    g.text((4,r*122+2),n,fill=(255,255,140))
S.save(o)
