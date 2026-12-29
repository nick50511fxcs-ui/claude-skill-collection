# 뽑은 동작 다듬기(횟수 0). F(k) -> {장면:128칸 그림}
import os,sys,numpy as np
sys.argv=[sys.argv[0]]+sys.argv[1:]
from nd import *
from ndcl import clean,fill
from PIL import ImageDraw
from collections import Counter
FX,FY=58,112
def comps(a):
    h,w=a.shape[:2];lab=np.zeros((h,w),int);n=0;S=[0]
    for y in range(h):
        for x in range(w):
            if a[y,x,3] and not lab[y,x]:
                n+=1;st=[(y,x)];lab[y,x]=n;c=0
                while st:
                    Y,X=st.pop();c+=1
                    for dy in(-1,0,1):
                        for dx in(-1,0,1):
                            v,u=Y+dy,X+dx
                            if 0<=v<h and 0<=u<w and a[v,u,3] and not lab[v,u]:lab[v,u]=n;st.append((v,u))
                S.append(c)
    return lab,S
def main_only(a,keep=0):
    lab,S=comps(a);m=int(np.argmax(S));
    for i,c in enumerate(S):
        if i and i!=m and c<=(keep or 10**9):a[lab==i]=0
    return a
def pal(k):
    a=np.array(Image.open(k+'_first.png').convert('RGBA'));return np.array([c for c,_ in Counter(tuple(int(v) for v in p[:3]) for p in a[a[...,3]>0]).most_common()],float)
def snap(a,P):
    m=a[...,3]>0;c=a[m][:,:3].astype(float);d=((c[:,None]-P[None])**2*np.array([.3,.59,.11])).sum(-1);a[m]=np.concatenate([P[d.argmin(1)],np.full((len(c),1),255)],1).astype(np.uint8);return a
def load(q,i):
    a=np.array(Image.open(f'M_{q}_11_{i}.png').convert('RGBA'));a[a[...,3]<128]=0;a[...,3][a[...,3]>0]=255;return a
def wing(a):
    # 날개 막은 짙은 보라, 가슴의 불만 밝게(불이 돋보이게)
    r,g,b=[a[...,i].astype(int) for i in(0,1,2)];pu=(a[...,3]>0)&(b>g+45)&(b>95);t=np.zeros_like(a);t[pu]=255;lab,S=comps(t)
    ys,xs=np.nonzero(a[...,3]);
    for i in range(1,len(S)):
        m=lab==i;y,x=np.nonzero(m);fire=y.mean()>72 and x.mean()>58
        if fire:continue
        for Y,X in zip(y,x):
            c=a[Y,X,:3].astype(int);v=c.max();a[Y,X,:3]=(132,44,190) if v>225 else (102,30,152) if v>150 else (74,20,112)
    return a
def F(k):
    P=pal(k);o={'i':np.array(Image.open(k+'_first.png').convert('RGBA'))}
    if k=='deathknight':
        for i in range(1,9):o['w%d'%i]=snap(main_only(load(k+'_w',i),2),P);o['A%d'%i]=snap(main_only(load(k+'_a',i),2),P)
    if k=='bonedragon':
        for i in range(1,9):o['w%d'%i]=snap(main_only(load(k+'_w',i),12),P)
        for i in range(1,9):
            a=load(k+'_a',i);rgb=a[...,:3].astype(int);r,g,b=rgb[...,0],rgb[...,1],rgb[...,2];on=a[...,3]>0
            sw=on&(((r>150)&(g<70)&(b>200)&(r>b-75)&(r-g>150))|((r>215)&(g>195)&(b>225)))
            a[sw]=0
            ys,xs=np.mgrid[:128,:128];pu=(a[...,3]>0)&(a[...,2].astype(int)>a[...,1]+45)&(a[...,2]>95)
            if i in(2,3,4):a[(xs>=55)&(ys<45)]=0
            if i==1:a[pu&(xs>=76)&(ys<66)]=0
            if i==4:
                a[(xs>=60)&(ys<47)&(a[...,3]>0)&pu]=0
            if i==6:
                for y,x in zip(*np.nonzero(pu&(xs>=84)&(ys>=62)&(ys<=112))):a[y,x]=[209,195,166,255] if y<92 and x<97 else 0
            if i==7:a[pu&(xs>=81)&(ys>=93)]=0;a[pu&(xs>=84)&(ys<80)]=0
            if i==1:a[(xs>=79)&(ys<58)]=0
            if i==3:a[pu&(xs>=50)&(ys<50)]=0
            if i==7:
                for y,x in zip(*np.nonzero(pu&(xs>=74)&(xs<81)&(ys>=99))):a[y,x]=[196,124,20,255]
            a=main_only(a);fill(a)
            for x0,x1,y0,y1 in{4:[(81,85,60,64)],7:[(90,94,84,87)]}.get(i,[]):a[y0:y1,x0:x1][a[y0:y1,x0:x1,3]>0]=[12,12,18,255]
            o['A%d'%i]=snap(a,P)
        for n in o:o[n]=wing(o[n])
    if k=='demonking':
        # 걷기는 망토가 뒤로 날리는 자세(A5~A8)를 이어 미끄러지듯 나아가게 하고, 떨어져 나온 불 조각은 지운다
        for i in range(1,9):a=snap(main_only(load(k+'_a',i),24),P);o['A%d'%i]=a
        for n,i in(('w1',8),('w2',7),('w3',6),('w4',5)):o[n]=o['A%d'%i].copy()
        for n in('w1','w2','w3','w4'):o[n]=main_only(o[n],60)
    return o
SEQ={'deathknight':{'1':'A3 A3 A4|A7 A7 A8 A8','2':'A3 A4 A5|A7 A7 A8 A8','3':'A1 A2 A3 A3 A4 A4 A5|A6 A7 A7 A8 A8 A8','u':'A3 A4 A5|A6 A7 A8 A8'},
'bonedragon':{'1':'A2 A3 A4|A7 A7 A8 A8','2':'A2 A3 A4|A7 A7 A8 A8','3':'A2 A2 A3 A3 A4 A4 A4|A7 A7 A7 A8 A8 A8','u':'A2 A3 A4|A7 A8 A8 A8','b':'A2 A3 A7 A7 A8 A8','w':'w2 w3 w4 w5 w6 w7 w8 w3','big':1.3},
'demonking':{'1':'A2 A3 A4|A5 A6 A7 A8','2':'A2 A3 A4|A5 A6 A7 A8','3':'A1 A2 A2 A3 A3 A4 A4|A5 A5 A6 A7 A8 A8 A8','u':'A2 A3 A4|A5 A6 A7 A8','bob':1,'fly':1,'w':'w1 w2 w3 w4 w4 w3 w2 w1'}}
if __name__=='__main__':
    k=sys.argv[1];CR=[int(v) for v in sys.argv[3].split(',')] if len(sys.argv)>3 else 0;L=sys.argv[2].split(',');o=F(k);Z=4;C=5;R=Image.new('RGB',(C*112*Z,-(-len(L)//C)*100*Z),(74,92,84));g=ImageDraw.Draw(R)
    for j,n in enumerate(L):m=Image.fromarray(o[n]).crop((10,16,122,116)).resize((112*Z,100*Z),0);R.paste(m,(j%C*112*Z,j//C*100*Z),m);g.text((j%C*112*Z+4,j//C*100*Z+3),n,fill=(255,240,90))
    R.save('_f.png')
