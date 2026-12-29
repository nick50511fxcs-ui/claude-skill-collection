# python3 -I gwsee.py 출력 이름.. : 뽑은 아홉 장을 줄마다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
from PIL import Image,ImageDraw
import os,sys
os.chdir(ROOT+'big')
K=[n for n in sys.argv[2:] if os.path.exists(n+'_8.png')]
S=Image.new('RGB',(9*166,max(1,len(K))*150),(60,60,70));d=ImageDraw.Draw(S)
for r,k in enumerate(K):
    for i in range(9):
        m=Image.open(f'{k}_{i}.png').convert('RGBA');g=m.resize((160,160),0).crop((0,12,160,160));S.paste(g,(i*166,r*150),g);d.text((i*166+2,r*150+2),f'{k} {i}',fill=(255,255,0))
S.save(sys.argv[1]);print(K)
