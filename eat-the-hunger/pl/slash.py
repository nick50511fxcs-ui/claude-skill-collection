# 코드로 그리는 큰 검격: 도트를 하나씩 찍는다. 바깥은 밝고 안쪽으로 갈수록 색이 짙어지며, 꼬리가 먼저 갈라져 사라진다
import math,random
from PIL import Image
def hx(c):return tuple(int(c[i:i+2],16) for i in(1,3,5))+(255,)
def slash(W,H,cx,cy,rx,ry,a0,a1,th,ramp,n=7,seed=3,tilt=0,edge='#14181c',sp=10,px=1):
    # a0→a1: 도(0=오른쪽, 90=아래). th: 가장 두꺼운 두께, ramp: 밝은 색→짙은 색
    F=[];R=random.Random(seed);C=[hx(c) for c in ramp];E=hx(edge);w,h=W//px,H//px
    sp*=2;S=[(R.random(),R.uniform(.75,1.12),R.uniform(.5,1.3),R.choice(ramp[:3])) for _ in range(sp)]
    nz=[R.random() for _ in range(64)]
    for i in range(n):
        m=Image.new('RGBA',(w,h));P=m.load();u=(i+1)/n
        head=min(1,[.45,.88,1,1,1,1,1,1,1][i]);tail=[0,0,.06,.24,.46,.68,.86,.95,1][i] if n<9 else i/n
        fade=max(0,(i-2)/(n-2));G={}
        for y in range(h):
            for x in range(w):
                X=(x+.5)*px-cx;Y=(y+.5)*px-cy;t=math.radians(tilt);X,Y=X*math.cos(t)+Y*math.sin(t),-X*math.sin(t)+Y*math.cos(t)
                a=math.degrees(math.atan2(Y/ry,X/rx));k=None
                for q in(a-360,a,a+360):
                    v=(q-a0)/(a1-a0)
                    if 0<=v<=1:k=v
                if k is None or k>head or k<tail:continue
                r=math.hypot(X/rx,Y/ry);d=(1-r)*min(rx,ry)# 바깥 가장자리에서 안쪽으로 잰 거리
                e=(k-tail)/max(.01,head-tail);T=th*(math.sin(math.pi*min(1,e**1.35))**.75)*(1-fade*.62)
                T*=1-.35*fade*nz[int(k*40)%64]
                if e>.97:T*=.6
                if d<-.5*px or d>T or T<px*.9:continue
                z=d/max(T,1);c=0 if z<.34-.2*fade else 1 if z<.56-.2*fade else 2 if z<.78 else 3
                if fade>.35 and nz[(int(k*30)*7+int(z*4)*13)%64]<fade*.62-.15:continue
                G[x,y]=C[min(c,len(C)-1)]
        for(x,y),c in G.items():P[x,y]=c
        if fade<.75:# 바깥 테두리
            for(x,y) in list(G):
                for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
                    X,Y=x+dx,y+dy
                    if 0<=X<w and 0<=Y<h and (X,Y) not in G:P[X,Y]=E
        for s,(k,rr,v,c) in enumerate(S):# 불티: 궤적을 따라 떨어져 나간다
            if k>head or i<1:continue
            g=max(0,i-1-k*1.5);
            if g>4:continue
            a=math.radians(a0+(a1-a0)*min(1,k+g*.03));r=rr+g*.055*v;X=cx+math.cos(a+math.radians(tilt))*rx*r;Y=cy+math.sin(a+math.radians(tilt))*ry*r
            x,y=int(X/px),int(Y/px);z=3 if g<1 else 2 if g<3 else 1
            for dx in range(z):
                for dy in range(z):
                    if 0<=x+dx<w and 0<=y+dy<h:P[x+dx,y+dy]=hx(c)
        F.append(m.resize((W,H),0))
    return F
def over(*L):
    n=max(len(l) for l,_ in L);O=[]
    for i in range(n):
        m=None
        for l,d in L:
            if 0<=i-d<len(l):
                m=l[i-d].copy() if m is None else Image.alpha_composite(m,l[i-d])
        O.append(m)
    return O
GOLD=['#ffffff','#fff3b8','#ffd84a','#f08a24'];VIO=['#ffffff','#e6c8ff','#a864f0','#5a2aa0'];STEEL=['#ffffff','#cfe6f0','#7ab0c8','#3c6480'];RED=['#ffffff','#ffc8a0','#f0502a','#8a1c1c'];BONE=['#ffffff','#fff0c8','#e0b468','#8a5a30']
def cut(W,H,cx,cy,rx,ry,a0,a1,th,ramp,**k):
    # 큰 검격 하나에 안쪽 가는 궤적 둘을 겹친다
    k.setdefault('sp',14);q={**k,'sp':3};return over((slash(W,H,cx,cy,rx*.62,ry*.6,a0+8,a1-14,max(3,th*.16),ramp[1:]+ramp[-1:],**q),1),(slash(W,H,cx,cy,rx*.76,ry*.75,a0+4,a1-8,max(4,th*.2),ramp,**q),0),(slash(W,H,cx,cy,rx,ry,a0,a1,th,ramp,**k),0))
def claws(W,H,cx,cy,rx,ry,a0,a1,th,ramp,gap,seed=7):
    return over(*[(slash(W,H,cx-abs(j)*6,cy+j*gap,rx,ry,a0,a1,th*(1 if j==0 else .8),ramp,seed=seed+j,sp=5),0) for j in(-1,0,1)])
FXL={
 'c_cut':(cut(176,128,52,64,112,58,-105,95,32,GOLD,seed=3),52,64),
 'c_cut2':(cut(176,128,52,64,112,58,100,-100,30,GOLD,seed=4),52,64),
 'c_cut3':(cut(208,152,60,70,138,70,-115,100,40,GOLD,seed=8,sp=20),60,70),
 'c_sweep':(cut(232,128,72,60,150,58,-140,75,36,VIO,seed=5,sp=18),72,60),
 'c_sweepb':(cut(176,112,88,56,80,46,-160,110,26,VIO,seed=9),88,56),
 'c_tusk':(cut(168,152,44,112,112,100,45,-105,30,BONE,seed=6),44,112),
 'c_claw':(claws(168,136,20,68,132,46,-66,58,13,RED,26),20,68),
 'c_steel':(cut(176,128,52,64,112,58,-105,95,30,STEEL,seed=3),52,64),
 'c_steel2':(cut(176,128,52,64,112,58,100,-100,28,STEEL,seed=5),52,64),
}
if __name__=='__main__':
    R=[v[0] for v in FXL.values()];S=Image.new('RGB',(236*6,sum(r[0].height+4 for r in R)),(70,80,76));y=0
    for r in R:
        for i,m in enumerate(r[:6]):S.paste(m,(i*236,y),m)
        y+=r[0].height+4
    S.save('../zs/bB.png');print(S.size)
