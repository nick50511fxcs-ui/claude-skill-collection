import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import json,base64,io
from PIL import Image,ImageDraw,ImageFont
S=ROOT+'';F=lambda n,z:ImageFont.truetype(S+'font/package/dist/%s.ttf'%n,z)
im=lambda s:Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')
K=[('deathknight','데스나이트 (6차)','40칸','56칸'),('bonedragon','본 드래곤 (7차)','49칸','66칸'),('demonking','마왕 (9차)','40칸','69칸')]
W,H=352,200;T=24;fr=[]
d={k:(json.load(open(f'_o_{k}.json')),json.load(open(f'_c_{k}.json'))) for k,*_ in K}
f1=F('Galmuri11',12)
for i in range(4,76):
    R=Image.new('RGB',(W*2+8,(H+T+6)*3),(22,24,30));g=ImageDraw.Draw(R)
    act='서 있기' if i<15 else '걷기' if i<39 else '평타'
    for r,(k,n,a,b) in enumerate(K):
        y=r*(H+T+6)
        for c in(0,1):R.paste(im(d[k][c][i]).crop((0,0,528,300)).resize((176,100),0).resize((W,H),0),(c*(W+8),y+T))
        g.text((8,y+6),f'지금  {n}  키 {a}',font=f1,fill=(170,180,190));g.text((W+16,y+6),f'시안  {n}  키 {b}',font=f1,fill=(255,224,130));g.text((W*2-44,y+6),act,font=f1,fill=(150,220,190))
    fr.append(R)
# 여러 장에서 색을 고르게 뽑아 한 색판으로
P=Image.new('RGB',(fr[0].width,fr[0].height*4))
for j,i in enumerate((5,22,38,48)):P.paste(fr[i],(0,j*fr[0].height))
pal=P.quantize(160,method=Image.Quantize.MEDIANCUT);q=[f.quantize(palette=pal,dither=0) for f in fr]
o=S+'새디자인_시안3종.gif';q[0].save(o,save_all=True,append_images=q[1:],duration=70,loop=0,optimize=False);fr[20].save('_g1.png');fr[36].save('_g2.png')
import os;print(os.path.getsize(o)//1024,'KB',len(q))
# 멈춘 그림: 옛 그림과 새 그림을 같은 크기로
