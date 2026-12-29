# python3 gg.py 꼬리표 칸수 출력 형태.. : 여러 형태를 한 GIF에 (걷기 → 기본 공격 → 고유 스킬)
import sys,json,base64,io,os,re
from PIL import Image,ImageDraw,ImageFont
T,C,OUT,KS=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4:]
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',n)
nm=json.load(open('names.json'));cx0,cy0,cw,ch=30,18,210,214 # 340x240 그림에서 잘라 낼 곳
D={k:json.load(open(f'cp/{T}_{k}.json')) for k in KS}
def seq(L):
    W=[s for t,s in L if t=='걷기'][:24];A=[s for t,s in L if t=='기본 공격'][:50];U=[s for t,s in L if t=='고유 스킬']
    return [('걷기',s) for s in W]+[('기본 공격',s) for s in A]+[('고유 스킬',U[min(i,len(U)-1)]) for i in range(40)]
Q={k:seq(D[k]) for k in KS};n=114;R=(len(KS)+C-1)//C;O=[]
im=lambda s:Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB').crop((cx0,cy0,cx0+cw,cy0+ch))
for i in range(0,n):
    o=Image.new('RGB',(C*(cw+6)-6,R*(ch+26)+4),(20,18,24));g=ImageDraw.Draw(o)
    for j,k in enumerate(KS):
        x,y=(j%C)*(cw+6),(j//C)*(ch+26);t,s=Q[k][i];o.paste(im(s),(x,y+22));g.text((x+4,y+2),nm[k],font=F(15),fill=(255,226,140));g.text((x+cw-4,y+3),t,font=F(13),fill=(170,166,190),anchor='ra')
    O.append(o)
pal=Image.new('RGB',(O[0].width,O[0].height*8))
for j in range(8):pal.paste(O[j*(n-1)//7],(0,j*O[0].height))
P=pal.quantize(200,method=Image.MEDIANCUT);Z=[o.quantize(palette=P,dither=Image.NONE) for o in O]
Z[0].save(OUT,save_all=True,append_images=Z[1:],duration=60,loop=0,optimize=False);print(OUT,O[0].size,n,os.path.getsize(OUT)//1024,'KB')
O[40].save(OUT.replace('.gif','_s.png'))
