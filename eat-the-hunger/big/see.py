# python3 see.py 형태_동작_씨앗 .. → _see.png (한 줄에 하나, 0~8)
import sys,os
from PIL import Image,ImageDraw
L=sys.argv[1:];Z=2;S=Image.new('RGB',(9*96*Z,len(L)*(96*Z+2)),(74,92,84));g=ImageDraw.Draw(S)
for r,n in enumerate(L):
    for i in range(9):
        if not os.path.exists(f'{n}_{i}.png'):continue
        m=Image.open(f'{n}_{i}.png').convert('RGBA');o=(8*Z,10*Z) if m.width==80 else (0,0);m=m.resize((m.width*Z,m.height*Z),0);S.paste(m,(i*96*Z+o[0],r*(96*Z+2)+o[1]),m);g.text((i*96*Z+3,r*(96*Z+2)+3),f'{n} {i}' if i==0 else str(i),fill=(255,240,120))
S.save('_see.png')
