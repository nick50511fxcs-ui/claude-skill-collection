# python3 -I ggall.py : 모든 주인공의 포식 동작을 차수 순서로 한눈에 (GIF 두 장)
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,re,sys,os
R=ROOT+'';sys.path[:0]=[R+'big'];os.chdir(R+'big')
from PIL import Image,ImageDraw,ImageFont
import mk2;PC=mk2.PCH
O=json.load(open('eat/_npe.json'));N=json.load(open('ntier.json'));F1=ImageFont.truetype('/usr/share/fonts/opentype/unifont/unifont_jp.otf',16)
K=sorted([k for k in O],key=lambda k:(N[k][1],'HASB'.index(O[k][3])));NC=10;CW,CH=172,172;T=26
def frames(k):
    pal,F,sq,_=O[k];L=[(0,0,0,0)]+[tuple(int(pal[i+q:i+q+2],16) for q in(0,2,4))+(255,) for i in range(0,len(pal),6)];D={}
    for u in dict.fromkeys(sq.split()):
        w,h,ox,oy,r=F[u];d=[]
        for m in re.finditer(r'(\D)(\d*)',r):d+=[PC.index(m[1])]*int(m[2] or 1)
        im=Image.new('RGBA',(w,h));im.putdata([L[v] for v in d]);D[u]=(im.resize((w*2,h*2),0),ox*2,oy*2)
    return [D[u] for u in sq.split()]
def make(ks,out):
    A=[frames(k) for k in ks];nr=-(-len(ks)//NC);fr=[]
    for t in range(T):
        im=Image.new('RGB',(NC*CW,nr*CH),(46,58,50));g=ImageDraw.Draw(im)
        for j,k in enumerate(ks):
            x,y=j%NC*CW,j//NC*CH;L=A[j];s,ox,oy=L[min(len(L)-1,int(t*len(L)/(T-3)))];c=im.crop((x,y,x+CW,y+CH));c.paste(s,(76-ox,CH-10-oy),s);im.paste(c,(x,y))
            g.text((x+4,y+2),f'{N[k][1]}차 {N[k][0]}',font=F1,fill={'H':(255,190,150),'A':(255,225,120),'S':(140,230,220),'B':(200,190,255)}[O[k][3]])
        fr.append(im.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
    fr[0].save(out,save_all=True,append_images=fr[1:],duration=[70]*(T-1)+[500],loop=0);print(out,len(ks),im.size,round(os.path.getsize(out)/1e6,1))
a=[k for k in K if N[k][1]<=5];b=[k for k in K if N[k][1]>5];q=sys.argv[1]
make(a if q=='a' else b,R+('포식동작_1~5차.gif' if q=='a' else '포식동작_6~10차.gif'))
