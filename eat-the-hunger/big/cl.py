# 새 장면 다듬기 (모든 형태 공통): 원래 색에서 먼 자국과 떨어진 부스러기를 지운다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import numpy as np,os,sys
from PIL import Image,ImageDraw
from scipy import ndimage as nd
B=ROOT+'big/';K8=np.ones((3,3));W3=np.array([.3,.59,.11])
def ld(f):
    a=np.array(Image.open(f).convert('RGBA'));a[a[...,3]<128]=0;a[...,3][a[...,3]>0]=255;return a
PC={}
def pal(k):
    if k not in PC:a=ld(B+f'F_{k}.png');PC[k]=np.unique(a[a[...,3]>0][:,:3],axis=0).astype(int)
    return PC[k]
def dist(a,P):
    d=np.zeros(a.shape[:2]);m=a[...,3]>0;c,inv=np.unique(a[m][:,:3],axis=0,return_inverse=True)
    if len(c):d[m]=(((c[:,None].astype(int)-P[None])**2)*W3).sum(-1).min(-1)[inv.ravel()]
    return d
# CUT[형태_장면]=[(x0,y0,x1,y1,'all' | 'far' | 'wh')], KEEP: 떨어진 것도 남긴다(구슬, 후광), T: 먼 색 기준, FAR0: 먼 색 지우기 끔
from clfg import CUT,KEEP,TT,PASTE,REC,EDGE
def rule(m,a,d):
    r,g,b=[a[...,c].astype(int) for c in range(3)];lo=np.minimum(np.minimum(r,g),b);hi=np.maximum(np.maximum(r,g),b);L=r*.3+g*.59+b*.11
    return {'all':L>-1,'far':d>120,'wh':lo>198,'bl':(b>r+30)&(b>g+8)&(b>90),'cy':(g>150)&(b>150)&(r<g-40),'yl':(r>215)&(g>190)&(b<190),'pu':(r>110)&(b>150)&(g<95),'mist':(b>r-10)&(L>105),'pl':lo>150}[m]
def clean(k,n,a):
    P=pal(k);d=dist(a,P)
    for x0,y0,x1,y1,m in CUT.get(f'{k}_{n}',()):
        M=np.zeros(d.shape,bool);M[y0:y1,x0:x1]=1;a[M&(a[...,3]>0)&rule(m,a,d)]=0
    if f'{k}_{n}' in EDGE:
        x0,y0,x1,y1=EDGE[f'{k}_{n}'];o=a[...,3]>0;p=np.pad(o,1);e=o&~(p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:]);M=np.zeros(o.shape,bool);M[y0:y1,x0:x1]=1;a[e&M,:3]=(12,12,18)
    for x0,y0,x1,y1,c in REC.get(f'{k}_{n}',()):
        M=np.zeros(d.shape,bool);M[y0:y1,x0:x1]=1;a[M&(a[...,3]>0)&rule('wh',a,d),:3]=c
    T=TT.get(f'{k}_{n}',TT.get(k,420))
    if T:
        L,c=nd.label(dist(a,P)>T,K8)
        for j in range(1,c+1):
            if (L==j).sum()>=3:a[L==j]=0
    on=a[...,3]>0;L,c=nd.label(on,K8);q=KEEP.get(f'{k}_{n}',KEEP.get(k,0))
    if c>1 and q!=1:
        s=nd.sum(on,L,range(1,c+1));m=int(np.argmax(s))+1
        for j in range(1,c+1):
            if j!=m and (q==0 or s[j-1]<q):a[L==j]=0
    for f,x0,y0,x1,y1,dx,dy in PASTE.get(f'{k}_{n}',()):put(a,ld(B+f'F_{k}.png')[y0:y1,x0:x1],dx,dy)
    if k=='titan' and n[0]=='w':
        h=np.nonzero(a[:46,52:68,3]);y=h[0].min();x=52+h[1][h[0]<y+3].mean();s=ld(B+'F_titan.png')[36:48,58:71].copy();s[~rule('bl',s,0)&~rule('wh',s,0)]=0;put(a,s,int(round(x-7)),int(y-11))
    if k=='eldertitan' and n[0] in 'PQ':
        r,g,b=[a[...,c].astype(int) for c in range(3)];M=(a[...,3]>0)&(g>120)&(b>120)&(r<g-40);Lb,c=nd.label(M,K8)
        if c>1:q=[(nd.center_of_mass(Lb==j)[0],j) for j in range(1,c+1) if (Lb==j).sum()>5];y0=max(q)[0];a[np.isin(Lb,[j for y,j in [(nd.center_of_mass(Lb==j)[0],j) for j in range(1,c+1)] if y<y0-12]),:3]=(232,232,226)
    if k=='eldertitan':
        h=halo();r,g,b=[a[...,c].astype(int) for c in range(3)];M=(a[...,3]>0)&(g>170)&(b>150)&(r<90);Lb,c=nd.label(M,K8)
        if c:q=np.argmax(nd.sum(M,Lb,range(1,c+1)))+1;y,x=np.nonzero(Lb==q);put(a,h,int(round(x.mean()-1-h.shape[1]/2)),int(round(y.mean()-20)))
    return a
def put(a,p,dx,dy):
    for y,x in zip(*np.nonzero(p[...,3])):
        if 0<=y+dy<a.shape[0] and 0<=x+dx<a.shape[1]:a[y+dy,x+dx]=p[y,x]
def halo():
    a=ld(B+'R_eldertitan_150_7.png');L,c=nd.label(a[...,3]>0,K8);s=nd.sum(a[...,3]>0,L,range(1,c+1));m=int(np.argmax(s))+1
    if c>1:a[L==m]=0
    else:
        r,g,b=[a[...,q].astype(int) for q in range(3)];a[~((r>150)&(g>120)&(b<110))]=0;a[len(a)//3:]=0
    ys,xs=np.nonzero(a[...,3]);return a[ys.min():ys.max()+1,xs.min():xs.max()+1]
OX={'thunderhead':-3}
def frame(k,q,sd,i):
    a=ld(B+f'{k}_{q[0].lower()}_{sd}_{i}.png');y=yb(k)[3];return clean(k,q+str(i),a),*((36+OX.get(k,0),y-10) if a.shape[1]==80 else (44,y))
def yb(k):
    m=Image.open(B+f'F_{k}.png').convert('RGBA');return m.getbbox()
if __name__=='__main__':
    # python3 cl.py 형태_동작_씨앗 .. : 다듬은 뒤 모습
    L=sys.argv[1:];Z=2;S=Image.new('RGB',(9*96*Z,len(L)*(96*Z+2)),(74,92,84));g=ImageDraw.Draw(S)
    for r,n in enumerate(L):
        k,q,sd=n.rsplit('_',2)
        for i in range(9):
            if not os.path.exists(B+f'{n}_{i}.png'):continue
            a,ax,ay=frame(k,q if q=='w' else q.upper(),sd,i);m=Image.fromarray(a,'RGBA');o=(8*Z,10*Z) if m.width==80 else (0,0);m=m.resize((m.width*Z,m.height*Z),0);S.paste(m,(i*96*Z+o[0],r*(96*Z+2)+o[1]),m);g.text((i*96*Z+3,r*(96*Z+2)+3),f'{n} {i}' if i==0 else str(i),fill=(255,240,120))
    S.save(B+'_see.png')
