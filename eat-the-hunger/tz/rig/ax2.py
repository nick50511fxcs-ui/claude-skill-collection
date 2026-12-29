# 백골 장수의 공격이 아닌 장면: 한쪽 날 도끼를 지우고 공격과 같은 양날 도끼로 바꾼다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys
sys.path.insert(0,ROOT+'tz/rig')
import json
import comp;from comp import *;import all as A2
z=lambda x:np.array(x,float)
W0,H0,OX,OY=200,190,90,170
MAN={'A1':((74.2,91.3),(78,54.4)),'h':((74.2,92),(77.5,54.4)),'A7':((89.8,85),(29.4,78.3)),'d':((84.6,62.6),(46.2,62.6)),'A8':((48,76.5),(90.2,86.5)),'U1':((77.1,93),(77.1,53.3)),'U2':((70.4,53),(70.4,21.2)),'U3':((69,49),(69,18.6)),'U4':((73.8,52),(74.9,23.1)),'U5':((82.4,102),(83.5,75.3)),'U6':((82.4,102),(82.4,63.4)),'U7':((82.4,102),(82.4,64)),'U8':((82.4,102),(82.4,66))}
for i,x in enumerate((65.5,64,63.5,63.5,65.5,65.5,65.5,65.5)):MAN['E%d'%(i+1)]=((75.3,101),(x+9.8,62.8))
def axe(h,e):
    comp.PW,comp.PH=W0,H0;v=lambda p:np.array([p[0]-PX-CX,PY+GY-p[1],0.]);J={RA:v(h),LA:v(h+e*13),'weapon grip':v(h),'weapon head':v(h+e*32)};return weapon('general',J,-1)[0]
def upright(a):
    al=a[...,3]>0;dk=al&(a[...,:3].astype(int).sum(-1)<60);best=(0,)
    for x in range(OX+3,W0-3):
        r=0
        for y in range(H0):
            r=r+1 if dk[y,x] and dk[y,x-1] and dk[y,x+1] else 0
            if r>best[0]:best=(r,x,y)
    r,x,y=best;t=dk[:,x]&dk[:,x-1]&dk[:,x+1];g=0;q=y
    while q<H0-1 and g<8:
        q+=1
        if t[q]:y=q;g=0
        else:g+=1
    return r,x,y
def fix(k,key,pal):
    m,ax,ay=A2.dec(pal,O[key]);a=np.zeros((H0,W0,4),np.uint8);im=Image.fromarray(a);im.paste(m,(OX-ax,OY-ay));a=np.array(im)
    if key in MAN:b,hd=[z(q)+(OX-60,OY-102) for q in MAN[key]]
    else:
        n,x,y=upright(a);print(key,n,x-OX,y-OY);b=z((x,y+1.));RGB=a[...,:3].astype(int);g=(RGB[...,0]>190)&(RGB[...,1]>110)&(RGB[...,2]<110)&(a[...,3]>0);g[:,:x-3]=0;g[:,x+7:]=0;g[y-16:]=0;ys=np.where(g)[0];ys=ys[ys<ys.min()+9];hd=z((x,ys.mean()))
    e=(hd-b)/np.linalg.norm(hd-b);
    if key in('U2','U3','U4'):b=b-e*4
    YY,XX=np.mgrid[:H0,:W0];dx,dy=XX-hd[0],YY-hd[1];U=dx*e[0]+dy*e[1];V=dx*-e[1]+dy*e[0];S=a[...,:3].astype(int).sum(-1);dark=S<75
    up=key not in MAN or key[0]=='E' or key in('U1','U5','U6','U7','U8');head=(abs(U)<=9.5)&(V<=11.5)&(V>=(-3.6 if up or key in('A1','h') else -11))
    if key in('d','A8'):head=(U>-6)&(U<=16)&(abs(V)<=11.5)
    if key=='A7':head=(U>-6)&(U<=14)&(abs(V)<=11.5)
    if up or key[0]=='U' or key in('A1','h'):head|=(U>0)&(abs(V)<=2.2)&(U<16)
    L=np.linalg.norm(hd-b);sh=(abs(V)<=2.2)&(U<0)&(U>-L-6);hand=sh&~dark&(a[...,3]>0)&(U<-9);h0=a.copy();keep=h0*0;keep[hand]=h0[hand]
    a[head|(sh&dark)]=0
    # 몸 가장자리의 검은 외곽선이 함께 지워졌으면 다시 채운다
    A=a[...,3]>0;lab,n=ND.label(A,np.ones((3,3)));sz=ND.sum(A,lab,range(1,n+1))
    for t in range(n):
        if sz[t]<12:a[lab==t+1]=0
    A=a[...,3]>0;nb=ND.binary_dilation(A&(a[...,:3].astype(int).sum(-1)>75))&~A;a[nb&(h0[...,3]>0)]=(0,0,0,255)
    w=axe(b+e*(25 if up else 23),e);v=w[...,3]>0;a[v]=w[v];hk=hand|(ND.binary_dilation(hand)&(h0[...,3]>0)&dark&(abs(V)>1.2));
    if key!='d' :a[hand]=h0[hand]
    gy=OY+1;a[gy:]=0
    return a
if __name__=='__main__':
    A2.O=json.load(open(T+'tz/rig/npd0.json'));D=A2.O['general'];O=D[1];ks=['i']+['w%d'%i for i in range(1,9)]+['A1','A7','A8','h','d']+['U%d'%i for i in range(1,9)]+['E%d'%i for i in range(1,9)]
    R={};c,h=130,120;zz=2;S=Image.new('RGB',(c*zz*10,h*zz*3),(74,92,84))
    for i,q in enumerate(ks):
        a=fix('general',q,D[2]['ep'] if q[0]=='E' else D[0]);R[q]=a;m=Image.fromarray(a).crop((OX-60,OY-112,OX+70,OY+8)).resize((c*zz,h*zz),0);S.paste(m,(i%10*c*zz,i//10*h*zz),m)
    S.save(T+'tz/rig/x2.png');np.savez_compressed(T+'tz/rig/x2.npz',**R)
