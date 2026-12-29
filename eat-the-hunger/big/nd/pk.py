# 17종 새 디자인을 다듬는다. S(k) -> {장면:(그림,발x,발y)}   python3 pk.py see 형태 장면,.. [배율]
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import json,sys,os,numpy as np
from PIL import Image,ImageDraw
from collections import Counter
from scipy import ndimage as nd
R=ROOT+'';os.chdir(R+'big/nd');sys.path.insert(0,R+'big/nd')
def fill(a,mx=5):
    # 몸 안쪽의 아주 작은 구멍만 메운다(무기 자루와 몸 사이의 틈은 그대로)
    on=a[...,3]>0;L,c=nd.label(~on)
    if c<2:return a
    s=nd.sum(~on,L,range(1,c+1))
    for j in range(1,c+1):
        if s[j-1]<=mx:
            for y,x in zip(*np.nonzero(L==j)):
                if 0<y<a.shape[0]-1 and 0<x<a.shape[1]-1:
                    n=[tuple(int(v) for v in a[Y,X]) for Y in(y-1,y,y+1) for X in(x-1,x,x+1) if a[Y,X,3]];n=[p for p in n if sum(p[:3])>60] or n
                    if n:a[y,x]=Counter(n).most_common(1)[0][0]
    return a
K8=np.ones((3,3));W=np.array([.3,.59,.11])
KS='wyvern phantom lich frostgiant drake ifrit moonwolf nightreaper abyss elderdragon worldwolf lastvanguard abysseye eldertitan deathknight bonedragon demonking'.split()
SD={'frostgiant_a':2,'nightreaper_a':2,'bonedragon_w':3}
def ld(f):
    a=np.array(Image.open(f).convert('RGBA'));a[a[...,3]<128]=0;a[...,3][a[...,3]>0]=255;return a
def comps(a,keep=0,far=None):
    # 가장 큰 덩어리만. keep이 있으면 그보다 큰 덩어리도 남긴다
    on=a[...,3]>0;L,c=nd.label(on,K8)
    if c<2:return a
    s=nd.sum(on,L,range(1,c+1));m=int(np.argmax(s))+1
    for j in range(1,c+1):
        if j!=m and not(keep and s[j-1]>=keep):a[L==j]=0
    return a
def rgb(a):return [a[...,i].astype(int) for i in(0,1,2)]
def cut(a,box,cond):
    x0,y0,x1,y1=box;M=np.zeros(a.shape[:2],bool);M[y0:y1,x0:x1]=1;M&=cond&(a[...,3]>0);a[M]=0
    # 지운 자리에 홀로 남은 테두리 선도 지운다
    if M.any():
        Z=nd.binary_dilation(M,K8,iterations=2);dk=(a[...,:3]*W).sum(-1)<40
        for _ in range(4):
            on=a[...,3]>0;nb=nd.convolve(on.astype(int),np.array([[0,1,0],[1,0,1],[0,1,0]]),mode='constant');a[Z&on&dk&(nb<=1)]=0
    return a
NC=9
KEEP={'abysseye':22,'demonking':20}
ON=lambda a:np.ones(a.shape[:2],bool)
def fxcut(k,q,a,X,Y):
    r,g,b=rgb(a);H,Wd=a.shape[:2];m=k+'_'+q
    for qs,box,cf in CUTS.get(k,()):
        if q in qs.split():cut(a,tuple(max(0,v) for v in (box[0]+X,box[1]+Y,box[2]+X,box[3]+Y)),cf(a))
    return a
cyan=lambda a:(a[...,0]<70)&(a[...,1]>210)&(a[...,2]>190)
mag=lambda a:(a[...,0]>170)&(a[...,1]<110)&(a[...,2]>200)
yel=lambda a:(a[...,0]>225)&(a[...,1]>205)&(a[...,2]<110)
fir=lambda a:(a[...,0]>200)&(a[...,2]<110)
gry=lambda a:(a[...,:3].max(-1).astype(int)-a[...,:3].min(-1)<30)&(a[...,:3].min(-1)>120)
grn=lambda a:(a[...,1]>200)&(a[...,0]<130)&(a[...,2]<130)
AL=(-999,-999,999,999)
wht=lambda a:a[...,:3].min(-1)>200
CUTS={
'phantom':[('w2 w3 w4 w5 w6 w7',(-12,-80,12,-54),lambda a:(abs(a[...,0].astype(int)-78)<8)&(a[...,1]<26)&(abs(a[...,2].astype(int)-122)<10)),('U4',(-12,-120,20,-90),mag),('U5',(-32,-100,-10,-84),mag),('U5',(-42,-71,-33,-60),mag)],
'ifrit':[('E3',(12,-54,32,-34),fir)],
'nightreaper':[('A3 A4 A5 A6 A7 A8',AL,lambda a:(abs(a[...,0].astype(int)-253)<4)&(abs(a[...,1].astype(int)-235)<5)&(a[...,2]<30)),('E2',(6,-26,34,4),wht),('E3',(12,-58,34,-37),lambda a:wht(a)|yel(a))],
'elderdragon':[('A4',(37,-68,60,-50),wht)],
'deathknight':[('U3',(-20,-80,20,-55),ON),('U4',(-10,-14,60,2),lambda a:(a[...,0]<120)&(a[...,1]>238)&(a[...,2]>238)),('U5',(4,-5,60,2),lambda a:(a[...,0]<120)&(a[...,1]>238)&(a[...,2]>238))],
'lastvanguard':[('E3',(8,-74,24,-49),ON)],
'frostgiant':[('A8',(35,-13,62,-2),cyan),('U2 U3 U4',(-60,-130,-23,-60),ON)],
'abyss':[('A4',(-60,-120,60,-62),cyan),('A6 A7',(26,-60,70,0),cyan)],
'drake':[('A5',(28,-96,50,-79),fir),('A6',(16,-112,47,-82),fir),('A7',(18,-112,45,-79),fir),('U1 U2 U3',(-60,-120,60,-40),gry),('E4 E5',(-60,-7,60,1),wht),('w3 w4 w5 w6',(6,-90,26,-63),fir)],
'wyvern':[('U4',(20,-52,34,-38),grn),('U5 U6 U7 U8',(12,-90,32,-71),grn),('U8',(13,-40,30,-26),grn),('E3',(16,-60,40,-38),grn),('E3 E4 E5',(12,-12,40,2),grn)],
}
def raw(k,q):
    m,i=q[0],int(q[1:]);s=SD.get(k+'_'+m,1);return ld(f'M_{k}_{m}_{s}_{i}.png'),json.load(open(f'M_{k}_{m}_{s}_f.json'))[:2]
def S(k):
    from importlib import import_module
    o={}
    if k in('deathknight','bonedragon','demonking'):
        import fx;d=fx.F(k)
        if k=='bonedragon':
            for i in range(1,9):d.pop('w%d'%i)
        for q,a in d.items():o[q]=(a,fx.FX,fx.FY)
        if k=='demonking':
            for i in range(1,5):o.pop('w%d'%i,0)
    else:
        a=ld(k+'_new.png');y,x=np.nonzero(a[...,3]);x0=x.min();x1=x.max()+1;o['i']=(a,x0+(x1-x0)//2,y.max()+1)
    for m,n,c in(('w',8,'w'),('a',8,'A'),('u',8,'U'),('e',6,'E')):
        for i in range(1,n+1):
            q=c+str(i)
            if q in o or not os.path.exists(f'M_{k}_{m}_{SD.get(k+"_"+m,1)}_{i}.png'):continue
            a,(X,Y)=raw(k,m+str(i));a=fxcut(k,q,a,X,Y);a=comps(a,KEEP.get(k,0) if not(k=='moonwolf' and q in('U3','U4')) else 40);fill(a);o[q]=(a,X,Y)
    if k=='phantom':
        for q in o:
            a=o[q][0];r,g,b=rgb(a);on=a[...,3]>0;a[on&mag(a)]=[146,84,214,255]
            if q[0]=='E':a[on&(r>180)&(g<150)&(b<150)]=[8,8,18,255]
    if k=='abysseye':
        for q in o:
            a=o[q][0];r,g,b=rgb(a);L,c=nd.label(a[...,3]>0,K8);s=nd.sum(a[...,3]>0,L,range(1,c+1));m=int(np.argmax(s))+1;gd=(r>150)&(g>90)&(b<110)
            for j in range(1,c+1):
                if j!=m and (gd&(L==j)).sum()<5:a[L==j]=0
    if k=='eldertitan':
        for q in o:
            a,X,Y=o[q];L,c=nd.label(a[...,3]==0)
            for j in range(1,c+1):
                M=L==j;y,x=np.nonzero(M)
                if len(y)<45 and y.max()-Y<-55 and abs(x.mean()-X)<22:a[M]=[70,44,10,255]
    if k=='lastvanguard':
        a,X,Y=o['E2'];bx=a[Y-64:Y-38,X+8:X+25].copy()
        for q in('E3','E4','E5','E6'):
            a,X,Y=o[q];t=a[Y-64:Y-38,X+8:X+25];m=(t[...,3]==0)&(bx[...,3]>0);t[m]=bx[m];a[Y-64:Y-38,X+8:X+25]=t;comps(a)
    if k=='bonedragon':
        from fx import wing
        for q in list(o):o[q]=(chest(o[q][0],o[q][1],o[q][2],q),)+o[q][1:]
    return o
CW={'A7':(1,-34,24,-9),'A8':(1,-34,24,-9),'U2':(2,-47,24,-20),'U3':(2,-55,26,-26),'U4':(2,-58,26,-28),'U5':(2,-58,26,-26),'U6':(2,-56,26,-26),'U7':(2,-56,26,-26),'U8':(2,-54,26,-24),'E3':(2,-34,22,-10),'E4':(2,-32,22,-8),'E5':(2,-32,22,-8),'E6':(2,-38,22,-12)}
def chest(a,X,Y,q):
    # 가슴의 불을 갈비뼈 사이로 새어 나오는 불로 다시 칠하고, 날개 막은 짙은 보라로
    r,g,b=rgb(a);on=a[...,3]>0;pu=on&(b>g+45)&(b>95);x0,y0,x1,y1=CW.get(q,(1,-43,23,-15));M=np.zeros(on.shape,bool);M[Y+y0:Y+y1,X+x0:X+x1]=1;br=pu&M&(r>105);L,c=nd.label(br)
    for y,x in zip(*np.nonzero(pu)):
        v=a[y,x,:3].max();a[y,x,:3]=(132,44,190) if v>225 else (102,30,152) if v>150 else (74,20,112)
    if c:
        s=nd.sum(br,L,range(1,c+1));F=L==int(np.argmax(s))+1;ys,xs=np.nonzero(F);cy,cx=ys.mean(),xs.mean();h=max(4,ys.max()-ys.min()+1)/2;w=max(4,xs.max()-xs.min()+1)/2;E=F&~nd.binary_erosion(F)
        for y,x in zip(ys,xs):
            t=int(round(y-ys.min()+.045*(x-cx+3)**2))%4;d=((y-cy)/h)**2+((x-cx)/w)**2
            a[y,x,:3]=(46,14,70) if E[y,x] and t else ((216,199,152) if x>cx-3 else (150,128,92)) if t==0 else (246,206,255) if d<.16 else (196,92,255) if d<.5 else (112,34,170)
    return a
def see(k,L,Z=4,out='_p.png'):
    o=S(k);C=min(len(L),NC);M=[]
    B=[(lambda y,x,f,h:(x.min()-f,x.max()+1-f,y.min()-h,y.max()+1-h))(*np.nonzero(o[q][0][...,3]),o[q][1],o[q][2]) for q in L]
    x0=min(b[0] for b in B)-2;x1=max(b[1] for b in B)+2;y0=min(b[2] for b in B)-2;y1=max(b[3] for b in B)+2;w,h=x1-x0,y1-y0
    T=Image.new('RGB',(C*w*Z,-(-len(L)//C)*h*Z),(74,92,84));g=ImageDraw.Draw(T)
    for j in range(len(L)):
        for v in range(-200,100,20):
            if x0<=v<x1:g.line([((j%C*w+v-x0)*Z,j//C*h*Z),((j%C*w+v-x0)*Z,(j//C+1)*h*Z)],fill=(92,110,102) if v else (150,120,90));g.text(((j%C*w+v-x0)*Z+1,(j//C+1)*h*Z-11),str(v),fill=(200,220,210))
            if y0<=v<y1:g.line([(j%C*w*Z,(j//C*h+v-y0)*Z),((j%C+1)*w*Z,(j//C*h+v-y0)*Z)],fill=(92,110,102));g.text((j%C*w*Z+1,(j//C*h+v-y0)*Z),str(v),fill=(200,220,210))
    for j,q in enumerate(L):
        a,X,Y=o[q];m=Image.new('RGBA',(w,h));m.paste(Image.fromarray(a),(-x0-X,-y0-Y));m=m.resize((w*Z,h*Z),0);T.paste(m,(j%C*w*Z,j//C*h*Z),m);g.text((j%C*w*Z+4,j//C*h*Z+3),q,fill=(255,240,90))
    T.save(out);print(k,T.size,'왼위',x0,y0)
if __name__=='__main__' and sys.argv[1]=='see':see(sys.argv[2],sys.argv[3].split(','),int(sys.argv[4]) if len(sys.argv)>4 else 4,sys.argv[5] if len(sys.argv)>5 else '_p.png')
