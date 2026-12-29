# 뽑은 동작을 여러 형태 한 장에: python3 see2.py 출력 동작 형태.. (한 줄에 한 형태, 8장)
import sys,json
from PIL import Image,ImageDraw
def sheet(o,m,ks,Z=2,sd=None):
    rows=[]
    for k in ks:
        s=(sd or {}).get(k+'_'+m,1)
        try:
            F=[Image.open(f'M_{k}_{m}_{s}_{i}.png').convert('RGBA') for i in range(1,9)];X,Y,W,H=json.load(open(f'M_{k}_{m}_{s}_f.json'))
        except Exception as e:print(k,e);continue
        rows.append((k,F,X,Y,W,H))
    w=max(r[4] for r in rows);H=sum(r[5] for r in rows);C=2 if w*8*2*Z<2600 and len(rows)>4 else 1
    R=Image.new('RGB',(8*w*Z,H*Z),(112,134,126));g=ImageDraw.Draw(R);y=0
    for k,F,X,Y,W,h in rows:
        for i,f in enumerate(F):
            x=i*w*Z;f=f.resize((W*Z,h*Z),0);R.paste(f,(x,y),f);g.line([(x+X*Z,y+(Y+1)*Z),(x+X*Z,y+(Y+5)*Z)],fill=(255,60,60))
            g.line([(x+W*Z,y),(x+W*Z,y+h*Z)],fill=(90,110,104))
        g.text((3,y+2),f'{k}_{m}',fill=(255,240,90));g.line([(0,y),(R.width,y)],fill=(90,110,104));y+=h*Z
    R.save(o);print(R.size)
if __name__=='__main__':sheet(sys.argv[1],sys.argv[2],sys.argv[3:])
