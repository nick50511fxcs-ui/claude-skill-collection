# 새 장면 다듬기: 떠다니는 이펙트를 지우고 기준점을 맞춰 게임 자료로 바꾼다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import os,sys,json,re,numpy as np
from PIL import Image
from scipy import ndimage as nd
D=ROOT+'pl/t1/'
SRC={'titan':{'a':('titan_a_x',96),'u':('titan_u_z',80)},'swordsman':{'a':('swordsman_a_x',96),'u':('swordsman_u_x',96)},'demonking':{'a':('demonking_a_x',96),'u':('demonking_u_z',80)}}
def load(n,i,sz):
    a=np.array(Image.open(D+f'{n}_{i}.png').convert('RGBA'));a[a[...,3]<128]=0;a[...,3][a[...,3]>0]=255
    ax,ay=(44,84) if sz==96 else (37,74);return a,ax,ay
def comps(a,keep=8,far=3):
    # 몸에서 떨어진 작은 조각을 지운다
    L,n=nd.label(a[...,3]>0,np.ones((3,3)));s=nd.sum(np.ones_like(L),L,range(1,n+1));m=np.argmax(s)+1
    for j in range(1,n+1):
        if j!=m and s[j-1]<keep:a[L==j]=0
    return a
def clean(k,q,i,a):
    r,g,b=[a[...,c].astype(int) for c in range(3)];on=a[...,3]>0
    if k=='titan':
        blue=on&(b>r+30)&(b>g+8)&(b>90)
        a[blue]=0;on=a[...,3]>0
        r,g,b=[a[...,c].astype(int) for c in range(3)]
        # 파랑과 붙어 있던 흰 점: 금색, 검정, 갈색 도트와 맞닿지 않으면 지운다
        wh=on&(np.minimum(np.minimum(r,g),b)>185);nb=nd.binary_dilation(blue,np.ones((3,3)));sol=on&~wh
        L,n=nd.label(wh,np.ones((3,3)))
        for j in range(1,n+1):
            M=L==j;t=(nd.binary_dilation(M,np.ones((3,3)))&sol).sum()
            if (M&nb).any() and t<4:a[M]=0
    return comps(a)
if __name__=='__main__':
    Z=[]
    for k in SRC:
        for q in 'au':
            n,sz=SRC[k][q]
            for i in range(1,9):
                a,ax,ay=load(n,i,sz);a=clean(k,q,i,a);c=np.zeros((92,110,4),np.uint8);y0=84-ay;x0=48-ax;h,w=a.shape[:2]
                ys,xs=np.nonzero(a[...,3])
                for y,x in zip(ys,xs):
                    if 0<=y+y0<92 and 0<=x+x0<110:c[y+y0,x+x0]=a[y,x]
                np.save(ROOT+f'mo/c_{k}_{q}{i}.npy',c);Z.append(c)
    S=Image.new('RGB',(110*8,92*6),(74,92,84))
    for j,c in enumerate(Z):m=Image.fromarray(c,'RGBA');S.paste(m,(j%8*110,j//8*92),m)
    S.resize((S.width*2,S.height*2),0).save(ROOT+'mo/clean.png')
