# python3 raw.py 출력.png 이름.. : 뽑은 9장을 있는 그대로 늘어놓는다
import sys
from PIL import Image,ImageDraw
N=sys.argv[2:];Z=2;im=Image.new('RGB',(9*82*Z,len(N)*82*Z),(74,90,84));g=ImageDraw.Draw(im)
for r,n in enumerate(N):
    for i in range(9):
        a=Image.open(f'{n}_{i}.png').convert('RGBA').resize((80*Z,80*Z),0);im.paste(a,(i*82*Z,r*82*Z),a);g.text((i*82*Z+2,r*82*Z+2),(n if i==0 else '')+str(i),fill=(255,240,120))
im.save(sys.argv[1]);print(im.size)
