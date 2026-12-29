# python3 -I se.py 출력.png 이름.. : 9장씩 한 줄, 두 배
import sys,os
from PIL import Image,ImageDraw
K=sys.argv[2:];s=Image.new('RGB',(9*166,len(K)*172),(52,52,62));g=ImageDraw.Draw(s)
for j,k in enumerate(K):
    for i in range(9):
        f=f'{k}_{i}.png'
        if os.path.exists(f):m=Image.open(f).convert('RGBA').resize((160,160),0);s.paste(m,(i*166,j*172+10),m)
        g.text((i*166+2,j*172),f'{k} {i}',fill=(255,255,0))
s.save(sys.argv[1])
