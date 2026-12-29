import json,sys
from PIL import Image,ImageDraw
def im(f,W=80,H=80,fx=36,fy=74,bg=None):
    m=Image.new('RGBA',(W,H),bg or (0,0,0,0));p=m.load()
    for i,c in enumerate(f['c']):
        if c:
            x=i%f['w']-f['ox']+fx;y=i//f['w']-f['oy']+fy
            if 0<=x<W and 0<=y<H:p[x,y]=tuple(int(c[j:j+2],16) for j in(1,3,5))+(255,)
    return m
if __name__=='__main__':
    D=json.load(open(sys.argv[1]));K=list(dict.fromkeys(k.rsplit('_',1)[0] for k in D));S=list(dict.fromkeys(k.rsplit('_',1)[1] for k in D))
    s=Image.new('RGB',(9*164,((len(K)+8)//9)*len(S)*164),(52,52,62));g=ImageDraw.Draw(s)
    for i,k in enumerate(K):
        for j,q in enumerate(S):
            m=im(D[k+'_'+q]).resize((160,160),0);x,y=i%9*164,(i//9*len(S)+j)*164;s.paste(m,(x,y),m);g.text((x+2,y+1),k,fill=(255,255,0))
    s.save(sys.argv[2])
