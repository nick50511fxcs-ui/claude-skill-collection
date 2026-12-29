# python3 gif.py 전.json 후.json 이름 출력
import sys,json,base64,io,os
from PIL import Image,ImageDraw,ImageFont
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',n)
A,B=[json.load(open(f)) for f in sys.argv[1:3]];n=min(len(A),len(B));W,H=420,312;O=[]
im=lambda s:Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')
for i in range(n):
    o=Image.new('RGB',(W*2+10,H+34),(20,18,24));g=ImageDraw.Draw(o)
    for x,(L,t,c) in enumerate(((A,'지금',(190,184,200)),(B,'새로',(255,216,74)))):
        o.paste(im(L[i][1]),(x*(W+10),34));g.text((x*(W+10)+10,6),f'{sys.argv[3]}  {t}  {L[i][0]}',font=F(19),fill=c)
    O.append(o)
pal=Image.new('RGB',(W*2+10,(H+34)*8))
for j in range(8):pal.paste(O[j*(n-1)//7],(0,j*(H+34)))
P=pal.quantize(160,method=Image.MEDIANCUT);Q=[o.quantize(palette=P,dither=Image.NONE) for o in O]
Q[0].save(sys.argv[4],save_all=True,append_images=Q[1:],duration=67,loop=0,optimize=False);print(n,os.path.getsize(sys.argv[4])//1024,'KB')
S=Image.new('RGB',((W//2)*10,(H//2+17)*4))
for j in range(20):
    f=O[j*(n-1)//19];S.paste(f.crop((0,34,W,34+H)).resize((W//2,H//2)),((j%10)*(W//2),(j//10)*2*(H//2+17)));S.paste(f.crop((W+10,34,W*2+10,34+H)).resize((W//2,H//2)),((j%10)*(W//2),((j//10)*2+1)*(H//2+17)))
S.save(sys.argv[4].replace('.gif','_s.png'))
