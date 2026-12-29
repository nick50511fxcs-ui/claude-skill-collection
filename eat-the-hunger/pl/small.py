from PIL import Image
from collections import Counter
def small(m,W=16):
    c=m.crop(m.getbbox());s=min(1,W/max(c.size));w,h=max(1,round(c.width*s)),max(1,round(c.height*s));r=Image.new('RGBA',(W,W));q=c.load();o=r.load();ox,oy=(W-w)//2,(W-h)//2
    for y in range(h):
        for x in range(w):
            C=Counter();x0,x1,y0,y1=x/s,(x+1)/s,y/s,(y+1)/s
            for j in range(int(y0),min(c.height,int(y1-1e-6)+1)):
                for i in range(int(x0),min(c.width,int(x1-1e-6)+1)):
                    a=(min(i+1,x1)-max(i,x0))*(min(j+1,y1)-max(j,y0));p=q[i,j];k=p if p[3]>127 else 0
                    if k:a*=1.25 if sum(p[:3])>120 else .9
                    C[k]+=a
            k=C.most_common(1)[0][0]
            if k:o[ox+x,oy+y]=k
    return r
