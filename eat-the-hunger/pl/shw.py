# python3 shw.py 결과.png 꼬리표 이름_동작,.. : 9장씩 한 줄, 두 줄 나란히. 확대 2배
import sys
from PIL import Image,ImageDraw
o,tg,L=sys.argv[1],sys.argv[2],sys.argv[3].split(',');R=(len(L)+1)//2;
S=Image.new('RGB',(2*(9*160//1*0+9*106+8),R*122),(84,100,94));g=ImageDraw.Draw(S)
for i,k in enumerate(L):
    x0=i//R*(9*106+8);y0=i%R*122;t=tg
    if ':' in k:k,t=k.split(':')
    for j in range(9):
        a=Image.open(f't5/{k}_{t}_{j}.png').convert('RGBA');n=a.width;a=a.resize((n*106//80*1,n*106//80),0) if 0 else a
        a=a.resize((int(n*1.5),int(n*1.5)),0);S.paste(a,(x0+j*106-7,y0+122-a.height+4),a)
    g.text((x0+4,y0+2),k+' '+t,fill=(255,240,110))
S.save(o)
