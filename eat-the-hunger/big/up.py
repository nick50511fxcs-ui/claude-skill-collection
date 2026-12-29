# 점 크기를 그대로 두고 그림만 키운다: EPX 두 번(4배) 뒤, 칸마다 가장 많은 색을 고른다. 외곽선은 살린다
import sys,numpy as np
from PIL import Image
from collections import Counter
def epx(a):
    h,w=a.shape[:2];p=np.pad(a,((1,1),(1,1),(0,0)));eq=lambda x,y:(x==y).all(-1)
    P=p[1:-1,1:-1];A=p[:-2,1:-1];B=p[1:-1,2:];C=p[1:-1,:-2];D=p[2:,1:-1];o=np.zeros((h*2,w*2,4),a.dtype)
    f=lambda c,v:np.where(c[...,None],v,P)
    o[::2,::2]=f(eq(C,A)&~eq(C,D)&~eq(A,B),A);o[::2,1::2]=f(eq(A,B)&~eq(A,C)&~eq(B,D),B)
    o[1::2,::2]=f(eq(D,C)&~eq(D,B)&~eq(C,A),C);o[1::2,1::2]=f(eq(B,D)&~eq(B,A)&~eq(D,C),D);return o
def up(m,s):
    a=np.array(m);a[a[...,3]<128]=0;a[...,3][a[...,3]>0]=255;b=epx(epx(epx(a)));h,w=a.shape[:2];H,W=round(h*s),round(w*s);o=np.zeros((H,W,4),np.uint8);lum=lambda c:c[0]*.3+c[1]*.59+c[2]*.11
    for y in range(H):
        for x in range(W):
            y0,y1,x0,x1=y*8/s,(y+1)*8/s,x*8/s,(x+1)*8/s;q=b[int(y0):max(int(y0)+1,int(np.ceil(y1))),int(x0):max(int(x0)+1,int(np.ceil(x1)))].reshape(-1,4);c=Counter(map(tuple,q));n=len(q);t=c.most_common()
            v=t[0][0]
            if v[3]:
                d=[(k,m_) for k,m_ in t if k[3] and lum(k)<40 and m_>n*.4]
                if d:v=d[0][0]
            o[y,x]=v
    return Image.fromarray(o,'RGBA')
if __name__=='__main__':
    m=Image.open(sys.argv[1]).convert('RGBA');m=m.crop(m.getbbox());r=up(m,float(sys.argv[3]));print(m.size,r.size);r.save(sys.argv[2])
