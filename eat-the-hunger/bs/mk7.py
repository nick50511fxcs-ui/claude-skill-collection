import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
from PIL import Image,ImageDraw,ImageFont
B=ROOT+'bs/'
N=[(1,'붉은 갈기'),(3,'히드라'),(4,'쌍머리 오거'),(6,'얼어붙은 거인'),(7,'화산룡'),(8,'마지막 용사'),(10,'굶주림')]
F=ImageFont.truetype(B+'_f.ttf',28);CW,CH,G,T,Lw=440,352,6,40,76
def row(L,y,o,d):
    for i,(k,n) in enumerate(L):
        x=Lw+i*(CW+G);w=d.textlength(n,font=F);d.text((x+(CW-w)/2,y+4),n,font=F,fill='#ffd97a')
        for j,p in enumerate('ab'):
            im=Image.open(f'{B}q{p}{k}.png').convert('RGB').resize((CW,CH),Image.LANCZOS);o.paste(im,(x,y+T+j*(CH+G)))
    for j,s in enumerate(('이전','지금')):d.text((10,y+T+j*(CH+G)+CH/2-16),s,font=F,fill='#e8ecf0')
H=T+2*(CH+G)+8;W=Lw+4*(CW+G)
o=Image.new('RGB',(W,2*H),'#12161c');d=ImageDraw.Draw(o);row(N[:4],0,o,d);row(N[4:],H,o,d);o.save(B+'show/boss7_before_after.png')
