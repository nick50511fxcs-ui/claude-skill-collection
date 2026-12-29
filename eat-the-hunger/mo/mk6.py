# 뽑은 장면을 다듬어 게임 자료로: python3 mk6.py [볼 것들] → fr6/{형태_동작}.npy, 붙인 그림
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import os,sys,json,re,numpy as np
from collections import Counter
from PIL import Image,ImageDraw
from scipy import ndimage as nd
H=ROOT+'';M=H+'mo/';sys.path.insert(0,M)
OLD=json.load(open(M+'old.json'))
W3=np.array([.3,.59,.11])
PAL=lambda k:np.array([[int(OLD[k][0][i+j:i+j+2],16) for j in(0,2,4)] for i in range(0,len(OLD[k][0]),6)])
K8=np.ones((3,3))
def load(k,q,tg,i):
    a=np.array(Image.open(f'{H}pl/t5/{k}_{q}_{tg}_{i}.png').convert('RGBA'));a[a[...,3]<128]=0;a[...,3][a[...,3]>0]=255;return a
def dist(a,P):
    d=(((a[...,None,:3].astype(int)-P[None,None])**2)*W3).sum(-1).min(-1);d[a[...,3]==0]=0;return d
def base(k,q,tg):
    b=np.array(Image.open(f'{H}pl/t5/F80_{k}.png').convert('RGBA')) if os.path.exists(f'{H}pl/t5/F80_{k}.png') else load(k,q,tg,0)
    ys,xs=np.nonzero(b[...,3]>127);i=OLD[k][1]['i'];w=xs.max()+1-xs.min();h=ys.max()+1-ys.min()
    return int(xs.min()+i[2]-(i[0]-w)//2),int(ys.max()+1-i[1]+i[3]),(w,h),i[:4]
from fix import ARC,CUT,KEEP,DROP
def clean(k,q,tg,i,P):
    n=f'{k}_{q}';a=load(k,q,tg,i);d=dist(a,P)
    for f in CUT.get((n,i),[]):f(a,d)
    if (n,i) in ARC:
        T=ARC[(n,i)] or 700;m=d>T;L,c=nd.label(m,K8)
        for j in range(1,c+1):
            if (L==j).sum()>=5:a[L==j]=0
    d=dist(a,P);on=a[...,3]>0;L,c=nd.label(on,K8)
    if c>1:
        s=nd.sum(on,L,range(1,c+1));m=int(np.argmax(s))+1;Mn=nd.binary_dilation(L==m,K8,iterations=3)
        for j in range(1,c+1):
            if j==m:continue
            G=L==j;z=s[j-1]
            if (n,i) in DROP:a[G]=0;continue
            far=(d[G]>500).mean()
            if n in KEEP and z>=4:continue
            if z<6 or far>.45 or (z<26 and not(G&Mn).any()):a[G]=0
    return a
if __name__=='__main__':
    from spec import SP
    os.makedirs(M+'fr6',exist_ok=True);out=sys.argv[1];L=sys.argv[2].split(',') if len(sys.argv)>2 else list(SP)
    if L[0].isdigit():z=int(L[0]);L=list(SP)[z*20:z*20+20]
    cw=128;ch=116;S=Image.new('RGB',(16*cw,((len(L)+1)//2)*ch),(84,100,94));g=ImageDraw.Draw(S)
    for r,n in enumerate(L):
        k,q=n.rsplit('_',1);tg,p,s=SP[n];P=PAL(k);D={}
        for j,i in enumerate(sorted(set(p+s))):
            D[i]=clean(k,q,tg,i,P);m=Image.fromarray(D[i],'RGBA').resize((144,144),0);x=(r//((len(L)+1)//2))*8*cw+j*cw;y=(r%((len(L)+1)//2))*ch
            S.paste(m,(x-8,y-22),m);g.text((x+4,y+100),str(i)+('*' if i in s else ''),fill=(255,220,120))
        g.text(((r//((len(L)+1)//2))*8*cw+4,(r%((len(L)+1)//2))*ch+2),n,fill=(255,255,140));np.save(M+f'fr6/{n}.npy',np.stack([D.get(i,np.zeros((80,80,4),np.uint8)) for i in range(9)]))
    S.save(M+out)
