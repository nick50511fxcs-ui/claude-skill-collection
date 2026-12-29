# python3 gls.py 출력 꼬리표 시작 개수 형태.. : 1/60초 장면을 한 장에
import json,sys,base64,io
from PIL import Image,ImageDraw
out,tag,a,n=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);ks=sys.argv[5:];C=12
rows=[]
for k in ks:
    F=json.load(open(f'cp/{tag}_{k}.json'));s=[i for i,f in enumerate(F) if f[0]=='a1'][0]+a;rows.append((k,F[s:s+n]))
w,h=170,96;R=(n+C-1)//C;im=Image.new('RGB',(w*C,h*R*len(ks)));g=ImageDraw.Draw(im)
for r,(k,L) in enumerate(rows):
    for i,f in enumerate(L):
        m=Image.open(io.BytesIO(base64.b64decode(f[2].split(',')[1]))).convert('RGB').resize((170,120),0).crop((0,14,170,110));X,Y=i%C*w,(r*R+i//C)*h;im.paste(m,(X,Y));g.text((X+2,Y+1),(k+' ' if i==0 else '')+f'{f[0]} {f[1]}',fill=(255,255,120))
im.save(out);print(im.size)
