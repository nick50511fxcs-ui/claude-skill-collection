# 뽑은 장면 다듬기: 형태별 규칙. 장면마다 80×80, 발 자리 (36,74). make(k) → {장면: 배열}
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;sys.path.insert(0,ROOT+'big/sl')
from lib import *
from scipy import ndimage as nd
K8=np.ones((3,3));INK=(12,12,18)
def ld(n):
    a=np.array(Image.open(D+n+'.png').convert('RGBA'));a[a[...,3]<128]=0;a[...,3][a[...,3]>0]=255;return a
def ch(a):return[a[...,c].astype(int) for c in range(4)]
def box(x0,y0,x1,y1):
    M=np.zeros((80,80),bool);M[max(0,y0):y1,max(0,x0):x1]=1;return M
def mv(a,dx,dy):
    o=np.zeros_like(a);ys,xs=np.nonzero(a[...,3]);Y,X=ys+dy,xs+dx;m=(Y>=0)&(Y<80)&(X>=0)&(X<80);o[Y[m],X[m]]=a[ys[m],xs[m]];return o
def put(a,p,under=False):
    m=(p[...,3]>0)&((a[...,3]==0) if under else True);a[m]=p[m]
def big(a,mn=0):
    L,c=nd.label(a[...,3]>0,K8)
    if c<2:return a
    s=nd.sum(L>0,L,range(1,c+1));m=int(np.argmax(s))+1
    for j in range(1,c+1):
        if j!=m and not(mn and s[j-1]>=mn):a[L==j]=0
    return a
def fill(a,M):
    # M 자리를 둘레의 가장 가까운 색으로 메운다
    M=M&(a[...,3]>0);ok=(a[...,3]>0)&~M;ok&=a[...,:3].max(-1)>70
    i=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True);a[M]=a[i[0][M],i[1][M]];return a
def holes(a,mx=60):
    on=a[...,3]>0;H=nd.binary_fill_holes(on)&~on;L,c=nd.label(H)
    for j in range(1,c+1):
        M=L==j
        if M.sum()<=mx:a[M]=(0,0,0,255);fill(a,M)
    return a
def far(a,b,T):
    P=np.unique(b[b[...,3]>0][:,:3],axis=0).astype(int);m=a[...,3]>0;o=np.zeros((80,80),bool);o[m]=((a[m][:,None,:3].astype(int)-P[None])**2*np.array([.3,.59,.11])).sum(-1).min(-1)>T;return o
def bot(a):return int(np.nonzero(a[...,3].any(1))[0].max())
def top(a):return int(np.nonzero(a[...,3].any(1))[0].min())
def lift(a,h):return mv(a,0,73-h-bot(a))
def outline(a):
    # 잘라 낸 자리의 바깥 점을 선으로
    o=a[...,3]>0;p=np.pad(o,1);return o&~(p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:])
def flat(a,sx=1.18,sy=.5):
    m=Image.fromarray(a);m=m.crop(m.getbbox());m=m.resize((round(m.width*sx),max(8,round(m.height*sy))),0);o=np.zeros((80,80,4),np.uint8);p=np.array(m);x=36-m.width//2;o[74-m.height:74,x:x+m.width]=p;return o
HOP=[0,2,5,8,8,6,3,0]
def W(k,sd,f=None,hop=None,mn=0):
    b=ld(k+'_0');R={}
    for i in range(1,9):
        a=ld(f'{k}_w_{sd}_{i}');a=f(a,i,b) if f else a;a=big(a,mn);R[f'w{i}']=lift(a,(hop or [0]*8)[i-1]) if hop is not False else a
    return R
def Afr(k,sd,ids,f=None,sh={},mn=0,ground=True):
    b=ld(k+'_0');R={}
    for i in ids:
        a=ld(f'{k}_a_{sd}_{i}');a=f(a,i,b) if f else a;a=big(a,mn);dx,h=sh.get(i,(0,0));a=lift(a,h) if ground else a;R[f'A{i}']=mv(a,dx,0)
    return R
def mirror():
    F=W('mirror',11,hop=[0,1,4,7,8,6,3,0])
    def f(a,i,b):
        if i==5:a[box(0,67,80,80)]=0
        if i==6:a[box(44,40,80,53)]=0;a[box(49,40,80,55)]=0;a[box(0,64,80,80)]=0
        if i in(7,8):
            c,n=(37,8) if i==7 else (38,3);a[box(0,64,80,80)]=0 if i==7 else a[box(0,64,80,80)];o=np.zeros_like(a);y=slice(50,78);o[y,:c]=a[y,:c]
            for q in range(n*2):o[y,c+q]=a[y,c-1]
            r=a[y,:c][:,::-1];w=min(c,80-c-n*2);o[y,c+n*2:c+n*2+w]=r[:,:w];a=o
        return a
    F.update(Afr('mirror',12,range(1,9),f,{1:(-1,0),2:(-4,0),3:(-6,0),4:(-3,1),5:(9,3),6:(9,1),7:(2,0),8:(2,0)}));F['h']=F['A2'];F['d']=F['A7'];return F
def colony():
    F=W('colony',11);F['h']=F['w1'];F['d']=flat(ld('colony_0'),1.2,.55);return F
def shade():
    F=W('shade',11);F['h']=F['w5'];F['d']=flat(F['w5'],1.25,.4);return F
def storm():
    def f(a,i,b):
        M=far(a,b,260);r,g,bl,_=ch(a);M|=(bl>150)&(g>120)&(r<170)&(bl>g+25)&box(0,0,80,48);M|=(r<30)&(bl>45)&(bl>r+30)&box(0,0,80,50)
        cl=(a[...,3]>0)&~M;cl=nd.binary_opening(cl&box(0,0,80,52),K8);ys=np.nonzero(cl.any(1))[0];t=ys.min() if len(ys) else 30
        inside=nd.binary_fill_holes(nd.binary_closing(np.pad(cl,8),K8,iterations=3)[8:-8,8:-8]);a[M&~inside]=0;a[box(0,0,80,t)]=0;fill(a,M&inside)
        return a
    F=W('storm',11,f,hop=[0,1,2,2,1,0,1,0]);F['h']=F['w5'];F['d']=flat(ld('storm_0'),1.25,.42);return F
def plague():
    b=ld('plague_0');r,g,bl,al=ch(b);S=(al>0)&(g>r+12)&(g>110)&box(0,0,80,51);L,c=nd.label(S,K8);s=nd.sum(S,L,range(1,c+1));S=np.isin(L,[j+1 for j in range(c) if s[j]>12]);pf=b.copy();pf[~S]=0
    dy={4:-21,5:-20,6:-9,7:-4,8:0}
    def f(a,i,b):
        if i in dy:
            r,g,bl,al=ch(a);M=(al>0)&(g>r+12)&(g>110)&box(0,0,80,{4:36,5:30,6:42,7:46,8:50}[i]);a[M]=0;a[box(0,0,80,{4:0,5:24,6:35,7:40,8:43}[i])]=0;put(a,mv(pf,0,dy[i]),True);holes(a)
        return a
    F=W('plague',11,f,hop=[0,1,5,8,7,3,1,0],mn=8);F['h']=F['w8'];F['d']=flat(F['w1'],1.2,.5);return F
def queen():
    b=ld('queen_0');r,g,bl,al=ch(b);t=top(b);cr=b.copy();ys=np.nonzero(((r>200)&(g>140)&(bl<120)).any(1))[0];y1=t+9;cr[~box(0,0,80,y1)]=0;cb=y1-1
    def f(a,i,b):
        if i>=4:
            r,g,bl,al=ch(a);M=(al>0)&(r>120)&(bl<140)&box(0,0,80,50);L,c=nd.label(a[...,3]>0,K8);big(a)
            if i==4:a[box(0,0,80,top(a)+9)]=0
            put(a,mv(cr,0,top(a)+1-cb-1))
        return a
    F=W('queen',11,f,hop=[0,1,2,3,3,2,1,0]);F['h']=F['w5'];F['d']=flat(b,1.2,.48);return F
def maskeater():
    F=W('maskeater',11);F['h']=F['w4'];F['d']=flat(ld('maskeater_0'),1.2,.45);return F
def volcano():
    F=W('volcano',11,hop=[0,1,4,7,5,1,0,0]);F.update(Afr('volcano',11,range(1,9),None,{1:(-2,0),2:(-4,0),3:(-5,0),4:(-3,0),5:(2,0),6:(2,0),7:(1,0)}));F['h']=F['A4'];F['d']=flat(F['w7'],1.2,.5);return F
def stormeye():
    b=ld('stormeye_0');yl=lambda q:(q[...,3]>0)&(q[...,0]>170)&(q[...,1]>110)&(q[...,2]<120)&box(0,47,80,80);s=b.copy();s[~yl(b)]=0;SW=[0,1,2,1,0,-1,-2,-1]
    def f(a,i,b):
        M=yl(a);a[M]=0;holes(a)
        if i==8:a[box(0,0,80,36)]=0;a[(box(0,0,22,40)|box(57,0,80,40))]=0
        a=big(a)
        if i==8:a[(a[...,:3].min(-1)>205)&(box(20,34,60,38))]=0;a=big(a)
        return a
    F=W('stormeye',11,f,hop=[1,2,3,3,2,1,0,1])
    for i in range(8):put(F[f'w{i+1}'],mv(s,SW[i]*2,[0,-1,-2,-1,0,1,1,0][i]))
    F['h']=F['w4'];F['d']=flat(F['w1'],1.2,.42);return F
def plaguemother():
    def f(a,i,b):
        r,g,bl,al=ch(a);M=(al>0)&(r>205)&(g>170)&(bl>120)&~((r-g<20)&(bl>210));a[M]=0;return a
    F=W('plaguemother',12,f,hop=[0,2,6,8,7,3,1,0])
    def h(a,i,b):
        if i==6:
            r,g,bl,al=ch(a);a[(al>0)&box(0,0,22,47)&(r>g+15)]=0;a[box(0,0,24,28)]=0;a[box(24,0,34,30)]=0
        if i==7:a[box(0,0,21,46)]=0
        if i==8:a[box(0,0,30,44)&~box(22,40,30,44)]=0
        return a
    F.update(Afr('plaguemother',12,range(1,9),h,{1:(-1,0),2:(-4,0),3:(-4,0),4:(-5,0),5:(6,2),6:(8,1),7:(7,0),8:(3,0)}));F['h']=F['A2'];F['d']=flat(F['A2'],1.2,.6);return F
def livingnest():
    F=W('livingnest',13,hop=[0,2,5,8,7,5,2,0])
    def f(a,i,b):
        r,g,bl,al=ch(a);on=al>0
        # 붉은 조각과 성냥 같은 돌기, 흰 점을 지운다
        red=on&(r>150)&(g<60)&(bl<75);cream=on&(r>235)&(g>200)&(bl>95)&(bl<215);wt=on&(a[...,:3].min(-1)>=215);bad=red|cream
        P=np.pad(on,8);op=nd.binary_opening(P,np.hypot(*np.mgrid[-5:6,-5:6])<5.4) if i>2 else nd.binary_opening(P,np.ones((9,9)));core=(nd.binary_dilation(op,K8) if i<3 else op)[8:-8,8:-8]&on;L,c=nd.label(on&~core,K8)
        for j in range(1,c+1):
            if i!=1 and ((bad&nd.binary_dilation(L==j,K8)).any() or i>2 and np.nonzero(L==j)[0].mean()<np.nonzero(core)[0].mean()+2):a[L==j]=0
        if i in(3,5,7,8):fill(a,(red|cream|wt)&core)
        a=big(a);e=outline(a);a[e,:3]=INK
        return a
    F.update(Afr('livingnest',12,[1,2,3,5,7,8],f,{1:(-1,0),2:(-4,0),3:(-6,1),5:(12,5),7:(13,1),8:(10,0)}));F['h']=F['A2'];F['d']=flat(F['w1'],1.2,.5);return F
def lavasea():
    F=W('lavasea',11);F['h']=F['w1'];F['d']=flat(ld('lavasea_0'),1.25,.4);return F
def rotqueen():
    EB={0:box(30,45,43,50),1:box(30,45,43,51),2:box(31,38,47,48),3:box(32,37,46,47),4:box(32,37,46,47),5:box(32,37,46,48),6:box(30,41,43,49),7:box(30,41,43,49),8:box(30,44,43,50)}
    def ey(a,i):
        r,g,bl,al=ch(a);G=(g>r+30);M=(al>0)&EB[i]&~nd.binary_dilation(G,K8)&(((r>g+12)&(bl>g-5))|(r+g+bl<300));o=nd.binary_erosion(np.pad(al>0,1),K8,iterations=2)[1:-1,1:-1];return fill(a,M&o)
    def f(a,i,b):
        ey(a,i)
        r,g,bl,al=ch(a);P=(al>0)&(r>g+18)&(bl>g+10);L,c=nd.label(P,K8)
        for j in range(1,c+1):
            M=L==j;n=M.sum();ys,xs=np.nonzero(M)
            if n<=14 and ys.max()<54 and xs.min()>24 and xs.max()<50 and not (a[nd.binary_dilation(M,K8)][:,3]==0).any():fill(a,M|nd.binary_dilation(M,K8)&(a[...,:3].astype(int).sum(-1)<330)&~(P&~M))
        if i>1:
            y=bot(a);q=np.nonzero(a[...,3].sum(1)>255*22)[0].max();a[box(0,int(q)+1,80,80)]=0
        return a
    F=W('rotqueen',12,f,hop=[0,1,2,2,1,1,0,0]);F['i']=ey(ld('rotqueen_0'),0);F['h']=F['w4'];F['d']=flat(F['i'],1.2,.42);return F
CB=[(15,39,8,8,1),(11,46,9,8,2),(19,46,8,8,2),(8,53,8,7,3),(15,53,8,7,3),(22,53,8,7,3),(4,59,8,8,4),(11,59,8,8,4),(18,59,9,8,4),(26,59,8,8,4),(0,66,9,7,5),(8,66,8,7,5),(15,66,8,7,5),(22,66,9,7,5),(30,66,8,7,5)]
def slimecity():
    b=ld('slimecity_0');S=[]
    for x,y,w,h,r in CB:
        s=b[y:y+h,17+x:17+x+w].copy();m=nd.median_filter(s,size=(3,3,1));in_=s[1:-1,1:-1];d=in_[...,:3].astype(int).sum(-1)<200;in_[d]=m[1:-1,1:-1][d];t=np.zeros((8,8,4),np.uint8);t[...,3]=255;t[...,:3]=(62,30,44);yy=np.linspace(0,in_.shape[0]-1,6).round().astype(int);xx=np.linspace(0,in_.shape[1]-1,6).round().astype(int);t[1:7,1:7]=in_[yy][:,xx];S.append(t)
    fl=b[34:39,17+18:17+25].copy()
    def dr(P,fx=None):
        a=np.zeros((80,80,4),np.uint8)
        for j in sorted(range(15),key=lambda j:-P[j][1]):
            x,y=P[j]
            for v in range(8):
                for u in range(8):
                    if 0<=y+v<80 and 0<=x+u<80:a[y+v,x+u]=S[j][v,u]
        x,y=P[0];f=fl if fx is None else fl[:,::-1]
        for v in range(5):
            for u in range(7):
                X,Y=x+(3 if fx is None else -2)+u,y-5+v
                if f[v,u,3] and 0<=X<80 and 0<=Y<80:a[Y,X]=f[v,u]
        return a
    B0=[(17+x,{1:38,2:45,3:52,4:59,5:66}[r]) for x,y,w,h,r in CB];R=[c[4] for c in CB];F={}
    # 걷기: 아래 줄이 하나씩 앞으로 미끄러지고, 위로 갈수록 늦게 튀어 오른다
    H=[0,2,4,3,1,0,0,0]
    for t in range(8):
        P=[]
        for j,(x,y) in enumerate(B0):
            r=R[j]
            if r==5:q=j-10;s=(t-(4-q)*.8)%8;P.append((x+round(1.6*np.sin(s/8*6.283)),y-(1 if 1<=s<3 else 0)))
            else:P.append((x+round((5-r)*.9*np.sin((t-(5-r)*.7)/8*6.283)),y-H[int(t-(5-r))%8]))
        F[f'w{t+1}']=dr(P)
    def lean(L,D=0):return[(x+L[5-R[j]],y+D) for j,(x,y) in enumerate(B0)]
    F['A1']=dr(lean([0,-1,-3,-5,-7]));F['A2']=dr(lean([-1,-4,-8,-12,-16]))
    # 뒤로 휘었다가 앞으로 무너져 쏟아진다
    F['A3']=dr([(60,30),(50,30),(58,40),(40,33),(49,40),(57,50),(26,44),(35,46),(44,50),(53,59),(18,66),(26,59),(34,60),(43,66),(62,66)])
    F['A4']=dr([(66,59),(58,59),(71,66),(38,52),(48,59),(63,66),(22,59),(30,59),(39,59),(55,66),(14,66),(23,66),(31,66),(39,66),(47,66)])
    F['A5']=dr([(56,59),(48,59),(69,66),(34,52),(41,59),(61,66),(18,59),(26,59),(33,59),(53,66),(14,66),(22,66),(30,66),(38,66),(46,66)])
    F['A6']=dr([(40,45),(34,52),(48,59),(26,52),(41,59),(58,66),(18,59),(26,59),(33,59),(50,66),(14,66),(21,66),(28,66),(35,66),(42,66)])
    F['h']=dr(lean([0,-2,-4,-5,-7]));F['d']=dr([(63,66),(30,59),(55,66),(22,59),(44,59),(6,66),(38,59),(70,66),(14,66),(47,66),(0,66),(22,66),(30,66),(38,66),(52,59)][:15]);F['i']=dr(B0);return F
def mirrorlord():
    b=ld('mirrorlord_0');L,c=nd.label(b[...,3]>0,K8);s=nd.sum(L>0,L,range(1,c+1));m=int(np.argmax(s))+1;SH=[]
    for j in range(1,c+1):
        if j!=m and s[j-1]>12:
            ys,xs=np.nonzero(L==j);SH.append(b[ys.min():ys.max()+1,xs.min():xs.max()+1]*(L[ys.min():ys.max()+1,xs.min():xs.max()+1]==j)[...,None].astype(np.uint8))
    F={}
    for t,(i,h) in enumerate([(8,0),(7,1),(6,2),(5,3),(4,3),(5,2),(6,1),(7,0)]):
        a=ld(f'mirrorlord_w_11_{i}');a[box(0,0,80,{4:38}.get(i,0))]=0;a=lift(big(a),h);o=np.zeros_like(a)
        for back in(1,0):
            for q in range(4):
                th=(t/8+q/4)*6.283+.4;z=np.sin(th)
                if (z<0)==bool(back):
                    s=SH[q%len(SH)];x=int(round(36+19*np.cos(th)-s.shape[1]/2));y=int(round(52+7*z-s.shape[0]/2))-h
                    for v,u in zip(*np.nonzero(s[...,3])):
                        if 0<=x+u<80:o[y+v,x+u]=s[v,u]
            if back:put(o,a)
        F[f'w{t+1}']=o
    F['h']=F['w4'];F['d']=flat(ld('mirrorlord_0'),1.25,.4);return F
def elementmother():
    b=ld('elementmother_0');Y=lambda a:(a[...,3]>0)&(a[...,0]>195)&(a[...,1]>140)&(a[...,2]<150);bb=b.copy();bb[~(nd.binary_dilation(Y(b)&box(44,30,60,47),K8)&box(44,30,60,45)&((b[...,0].astype(int)-b[...,2])>50))]=0;yb=bot(bb);xb=int(np.nonzero(bb[...,3])[1].mean())
    def f(a,i,b):
        M=(a[...,3]>0)&((a[...,0].astype(int)-a[...,2])>50)&box(43,0,80,51);a[M]=0;a=big(a,14);on=(a[...,3]>0)&box(46,0,66,56);y,x=np.nonzero(on);t=y.min();x0=int(round(x[y<=t+2].mean()));put(a,mv(bb,x0-xb,t-yb+[0,1,0,1,0,1,0,1][i-1]))
        return a
    F=W('elementmother',11,f,mn=14)
    def ice(a,M):
        r,g,bl,al=ch(a);M=M&(al>0)&(r-bl>45);l=(r*.3+g*.59+bl*.11)
        for lo,c in((0,(20,70,170)),(95,(35,130,230)),(150,(90,200,250)),(200,(200,240,255))):a[M&(l>=lo),:3]=c
        return a
    def belly(a):
        dk=(a[...,3]>0)&(a[...,:3].max(-1)<75);dk=nd.binary_opening(dk,K8);L,c=nd.label(nd.binary_closing(dk,K8,iterations=2));q=L==(int(np.argmax(nd.sum(L>0,L,range(1,c+1))))+1);return nd.binary_fill_holes(q)&(a[...,3]>0)
    Bb=belly(b);gm=b.copy();gm[~(Bb&(b[...,:3].max(-1)>85))]=0;L_,c_=nd.label(gm[...,3]>0,K8)
    for j in range(1,c_+1):
        if (L_==j).sum()<9:gm[L_==j]=0
    gy,gx=[v.mean() for v in np.nonzero(Bb)]
    def h(a,i,b):
        if i==1:return f(a,1,b)
        if i==2:r,g,bl,al=ch(a);a[box(48,0,80,66)]=0
        if i in(3,4,5,6):
            r,g,bl,al=ch(a);l=(r*.3+g*.59+bl*.11);sat=(al>0)&(a[...,:3].max(-1).astype(int)-a[...,:3].min(-1)>60);T=box(26,48,46,60 if i==3 else 57)&sat&(i<6)&(bl>g+10 if i==4 else bl>r+30);lo_=box(25,57,46,70) if i<6 else box(44,61,54,70);Q=lo_&sat&(bl>r+50)&(bl>g+25);V=lo_&sat&(r>g+40)&(r>bl+50)
            for lo,c1,c2,c3 in((0,(24,120,90),(96,24,150),(200,130,20)),(70,(46,180,120),(150,44,205),(245,185,30)),(130,(130,235,180),(214,120,240),(255,232,130))):a[Q&(l>=lo),:3]=c1;a[V&(l>=lo),:3]=c2;a[T&(l>=lo),:3]=c3
        if i==7:ice(a,box(56,54,80,64)|box(54,62,80,75))
        if i==8:ice(a,box(56,54,80,65)|box(56,64,80,75))
        return a
    F.update(Afr('elementmother',12,range(1,9),h,{1:(-1,0),2:(-2,0),3:(-4,0),4:(-5,0),5:(-6,0),6:(0,0),7:(6,0),8:(5,0)},mn=5));F['h']=F['A5'];F['d']=flat(F['w4'],1.2,.45);return F
def mimicgod():
    b=ld('mimicgod_0');blu=lambda a:(a[...,3]>0)&(a[...,2].astype(int)>a[...,0].astype(int)+45);q=ld('mimicgod_w_11_3');fl=q.copy();m=nd.binary_closing(blu(q)&box(40,30,70,70),K8,iterations=2)&(q[...,3]>0);L,c=nd.label(m,K8);m=L==(int(np.argmax(nd.sum(m,L,range(1,c+1))))+1);fl[~m]=0;fy,fx=np.nonzero(m);cx,cy=fx.mean(),fy.mean()
    C={4:(49,54),5:(49,55),6:(49,55),7:(49,56),8:(49,58)}
    def f(a,i,b):
        if i in C:
            X,Y=C[i];gold=(a[...,3]>0)&(a[...,0].astype(int)-a[...,2]>50);gold|=nd.binary_dilation(gold,K8)&(a[...,:3].max(-1)<110);M=(box(43,42,80,68)&~gold)&(blu(a)|(a[...,:3].min(-1)>215)|(box(47,42,80,68)&(a[...,2]>a[...,0]+20)));a[M]=0
            p=mv(fl,int(round(X-cx)),int(round(Y-cy)));p[gold]=0;put(a,p)
        return a
    F=W('mimicgod',11,f,hop=[0,0,1,1,0,0,0,0])
    def h(a,i,b):
        if i==6:a[blu(a)&box(50,51,80,70)&~box(48,56,68,60)]=0;r,g,bl,al=ch(a);a[(al>0)&(bl>r+20)&box(50,55,80,61),:3]=(255,214,64);a=big(a)
        if i==7 or i==8:
            r,g,bl,al=ch(a);M=(al>0)&box(49,54,80,64)&((bl>r+20)|(a[...,:3].min(-1)>200));l=(r*.3+g*.59+bl*.11);a[M&(l<110),:3]=(214,148,30);a[M&(l>=110),:3]=(255,214,64);a[M&(l>=205),:3]=(255,244,190)
        return a
    F.update(Afr('mimicgod',11,range(1,9),h,{1:(-1,0),2:(-2,0),3:(-4,0),4:(-5,0),5:(4,0),6:(5,0),7:(5,0),8:(5,0)}));F['h']=F['A3'];m=Image.fromarray(b);F['d']=flat(b,1.2,.45);return F
def coverall():
    EY={1:box(34,16,56,30),2:box(34,12,56,30),3:box(34,12,56,30),4:box(34,18,56,26),5:box(36,44,56,56),6:box(34,44,60,62),7:box(34,44,60,60),8:box(34,44,60,60)}
    def f(a,i,b):
        r,g,bl,al=ch(a);t=np.nonzero(((al>0)&(r>200)&(bl<110)).any(1))[0].min();pk=(r>g+40)&(bl>g+20);wh=a[...,:3].min(-1)>215;dk=(a[...,:3].max(-1)<75)
        E=EY[i]&(al>0)&(wh|dk|pk|((bl>g+15)&(bl>120)));cr=nd.binary_dilation((r>200)&(g>120)&(bl<110)&(al>0),K8,iterations=2);E&=~(cr&~box(0,0,80,0));E=nd.binary_dilation(E,K8)&EY[i]&~cr&((wh|dk|pk)|(a[...,:3].astype(int).sum(-1)<300)|((abs(r-g)<30)&(l_(a)<190)));return fill(a,E)
    l_=lambda a:a[...,:3].astype(int)@np.array([.3,.59,.11])
    F=W('coverall',11,f,mn=0)
    def h(a,i,b):
        r,g,bl,al=ch(a);cy=(al>0)&(bl>200)&(g>190)&(r<120);wh=(al>0)&(a[...,:3].min(-1)>225);E=cy|wh;edge=nd.binary_dilation(a[...,3]==0,K8,iterations=2);body=nd.binary_opening((al>0)&~E,np.ones((5,5)));a[E&~body&~nd.binary_erosion(nd.binary_dilation(body,K8),K8)]=0;fill(a,E)
        if i==7:a[box(0,0,80,53)&~box(20,45,58,53)]=0;a[box(40,30,56,54)]=0
        return a
    F.update(Afr('coverall',11,range(1,9),h,{1:(-2,0),2:(-5,0),3:(-6,0),4:(-3,0),5:(4,0),6:(8,0),7:(9,0),8:(6,0)}));F['h']=F['w6'];F['d']=F['A7'];return F
def make(k):return globals()[k]()
if __name__=='__main__':
    # python3 fix.py 출력 형태,형태.. : 두 배로 모아 보기
    ks=sys.argv[2].split(',');rows=[]
    for k in ks:
        F=make(k);F={'i':F.get('i',ld(k+'_0')),**F};L=list(F.items());rows+=[(k,L[j:j+12]) for j in range(0,len(L),12)]
    Z=2;R=Image.new('RGB',(12*80*Z,len(rows)*(80*Z+2)),(70,84,78));g=ImageDraw.Draw(R)
    for y,(k,L) in enumerate(rows):
        g.line((0,y*(80*Z+2)+74*Z,R.width,y*(80*Z+2)+74*Z),fill=(95,110,104))
        for x,(n,a) in enumerate(L):
            m=Image.fromarray(a).resize((80*Z,80*Z),0);g.line((x*80*Z+36*Z,y*(80*Z+2)+60*Z,x*80*Z+36*Z,y*(80*Z+2)+80*Z),fill=(110,120,90));R.paste(m,(x*80*Z,y*(80*Z+2)),m);g.text((x*80*Z+3,y*(80*Z+2)+2),(k+' ' if x==0 else '')+n,fill=(255,255,0))
    R.save(sys.argv[1])
