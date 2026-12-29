# 떠다니는 9종의 걷기 여덟 칸 다듬기. make(k) → {w1..w8: 80x80 배열}, SEQ 순서, UP 들뜨는 높이
from lib import *
import scipy.ndimage as nd
K8=np.ones((3,3),bool);S_='11'
ld=lambda n:np.array(Image.open(D+n+'.png').convert('RGBA'))
ch=lambda a:tuple(a[...,i].astype(int) for i in range(4))
SEQ={'demonking':'w3 w4 w5 w6 w8 w7 w6 w4','eternalflame':'w1 w6 w5 w4 w5 w6 w7 w8'}
UP={'underking':[0,1,2,2,1,0,-1,-1],'suragod':[0,1,2,3,3,2,1,0],'deathself':[0,1,1,2,2,1,1,0],'deadking':[0,1,2,2,2,1,0,0],'requiemchoir':[0,0,1,1,0,0,1,1]}
def comps(a,mask=None):
    L,c=nd.label(a[...,3]>0 if mask is None else mask,K8);return L,c
def clean(a):
    a=a.copy();a[a[...,3]<128]=0;a[a[...,3]>0,3]=255;return a
def voidf(a,i,b):
    r,g,bl,al=ch(a);on=al>0;L,c=nd.label(on,K8);sz=nd.sum(on,L,range(1,c+1));m=L==1+int(np.argmax(sz));o=np.zeros_like(a);o[m]=(0,0,0,255)
    ys,xs=np.nonzero(m);ed=m&~nd.binary_erosion(np.pad(m,1),K8)[1:-1,1:-1]
    y0=ys.min();hx=int(round(xs[ys<y0+9].mean()));cy=y0+17;cx=int(round(xs[(ys>=cy-1)&(ys<=cy+1)].mean()))
    # 가장자리 보랏빛: 원래 몸처럼 드문드문, 왼쪽 위에서 더 밝게
    rng=np.random.RandomState(7)
    for y,x in zip(*np.nonzero(ed)):
        q=(x*7+y*13+i*3)%9
        if q<3:o[y,x]=(90,30,178,255) if x<cx else (42,14,84,255)
        elif q==3 and x<cx:o[y,x]=(154,72,240,255)
    # 가슴의 별: 숨 쉬듯 커졌다 작아진다
    R=[3,4,5,5,4,3,2,3][i-1];Y,X=np.mgrid[:80,:80];d=abs(X-cx)+abs(Y-cy);inn=nd.binary_erosion(m)
    for rr,cc in((R+4,(42,14,84)),(R+2,(74,28,144)),(R+1,(154,72,240)),(R,(216,160,255))):o[(d<=rr)&inn]=(*cc,255)
    st=((abs(X-cx)<=0)&(abs(Y-cy)<=R+1))|((abs(Y-cy)<=0)&(abs(X-cx)<=R+1))|(d<=max(1,R-2));o[st&inn]=(255,255,255,255)
    for s in(-2,2):o[y0+5:y0+7,hx+1+s-(s<0)]=(255,255,255,255)
    # 둘레를 도는 조각 여섯
    for q in range(6):
        t=(q/6+i/8/6*2)*6.2832;px,py=int(round(cx+np.cos(t)*(15+q%2*2))),int(round(cy+4+np.sin(t)*19));w=1+q%2
        if 1<px<77 and 1<py<76:
            z=o[py-1:py+2,px-w:px+w+1];z[z[...,3]==0]=(18,8,38,255)
            if o[py-1,px-w,3]:o[py-1,px-w]=(154,72,240,255);o[py+1,px+w]=(216,160,255,255)
    return o
def make(k):
    b=ld(k+'_0');F={}
    for i in range(1,9):
        a=clean(ld(f'{k}_w_{S_}_{i}'))
        if k=='voidself':F[f'w{i}']=voidf(a,i,b);continue
        L,c=comps(a);main=1+int(np.argmax(nd.sum(L>0,L,range(1,c+1))));ys=np.nonzero(L==main)[0];top=ys.min()
        for j in range(1,c+1):
            if j==main:continue
            q=L==j;yy,xx=np.nonzero(q);r,g,bl,_=ch(a)
            if k=='demonking' and yy.min()<28 and yy.max()<30 and q.sum()>30:a[q]=0
            elif k=='eternalflame' and yy.mean()<top-7:a[q]=0
            elif q.sum()<2:a[q]=0
        if k=='deathself' and i>3:   # 옷자락의 푸른 불꽃이 사라져서 처음 그림의 불꽃을 다시 얹는다(걸을 때 뒤로 흐르고 깜빡인다)
            r,g,bl,al=ch(b);q=(al>0)&(bl>170)&(np.arange(80)[:,None]>=58)&(bl>r+50);z=np.zeros_like(b);z[q]=b[q];z=np.roll(z,(-(i%3),[-1,-3,-4,-3,-1][i-4]),(0,1));w=(z[...,3]>0)&(a[...,3]==0);a[w]=z[w]
        if k in UP:
            d=UP[k][i-1];a=np.roll(a,-d,0)
        F[f'w{i}']=a
    return F
if __name__=='__main__':
    KS=sys.argv[2].split(',') if len(sys.argv)>2 else K;Z=2;W=160;R=Image.new('RGB',(9*W,len(KS)*W),(70,84,78))
    for r,k in enumerate(KS):
        F=make(k);R.paste(Image.fromarray(ld(k+'_0')).resize((W,W),0),(0,r*W),Image.fromarray(ld(k+'_0')).resize((W,W),0))
        for i,n in enumerate(SEQ.get(k,'w1 w2 w3 w4 w5 w6 w7 w8').split()):m=Image.fromarray(F[n]).resize((W,W),0);R.paste(m,((i+1)*W,r*W),m)
    R.save(sys.argv[1])
