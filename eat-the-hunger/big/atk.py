import json,sys,base64,io
from PIL import Image,ImageDraw
ks=sys.argv[2:];rows=[]
for k in ks:
    F=[f for f in json.load(open(f'cp/n_{k}.json')) if f[0]=='기본 공격'];rows.append((k,[Image.open(io.BytesIO(base64.b64decode(f[1].split(',')[1]))).convert('RGB') for f in F]))
n=24;w,h=rows[0][1][0].size;w2,h2=w//2,h//2
im=Image.new('RGB',(w2*12,h2*2*len(rows)));g=ImageDraw.Draw(im)
for r,(k,L) in enumerate(rows):
    for i,f in enumerate(L[:n]):im.paste(f.resize((w2,h2),0),((i%12)*w2,(r*2+i//12)*h2));g.text(((i%12)*w2+2,(r*2+i//12)*h2+2),(k if i==0 else '')+str(i),fill=(255,255,120))
im.save(sys.argv[1]);print(im.size,[len(L) for k,L in rows])
