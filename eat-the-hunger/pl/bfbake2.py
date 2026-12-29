# 보스 이펙트 둘째 묶음: PixelLab 덩어리(r_*)와 코드 검격(c_*)
import re
src=open('bfbake.py').read();exec(src[:src.index("sheet('b_cut'")])
from slash import *
import slash as SL
G=lambda k,I:[Image.open(f's7/F_{k}_{i}.png').convert('RGBA') for i in I]
def rise(m,q):# 땅에서 솟는 앞 장면: 늘리지 않고 아래로 내린 뒤 땅 밑은 자른다
    o=Image.new('RGBA',m.size);d=int(m.height*(1-q));o.paste(m.crop((0,0,m.width,m.height-d)),(0,d));return o
def thin(m,q,seed=1):# 흩어지며 사라지기: 4칸 덩이로 솎는다
    R=random.Random(seed);k={};o=m.copy();p=o.load()
    for y in range(m.height):
        for x in range(m.width):
            c=(x//3,y//3)
            if c not in k:k[c]=R.random()
            if k[c]<q:p[x,y]=(0,0,0,0)
    return o
r=G('rock',range(9));sheet('r_rock',[rise(r[0],.45),rise(r[0],.8)]+r[:7]+[thin(r[7],.45)],88,88,20)
def small(F,z):# 줄이되 색은 원래 색 안에서만 고른다
    O=[]
    for m in F:
        w,h=round(m.width*z),round(m.height*z);o=Image.new('RGBA',(w,h));p=m.load();q=o.load()
        for y in range(h):
            for x in range(w):
                c={}
                for j in range(int(y/z),max(int(y/z)+1,int((y+1)/z))):
                    for i in range(int(x/z),max(int(x/z)+1,int((x+1)/z))):
                        if i<m.width and j<m.height:
                            v=p[i,j];v=v if v[3]>99 else 0;c[v]=c.get(v,0)+(1.3 if v and sum(v[:3])<90 else 1)
                k=max(c,key=c.get);q[x,y]=k if k else(0,0,0,0)
        O.append(o)
    return O
sheet('r_rocks',small([rise(r[0],.6)]+r[:7],.52),46,46,20)
r=G('ice',range(9));sheet('r_ice',[rise(r[0],.45),rise(r[0],.8),r[0],r[0]]+r[1:5]+[thin(r[6],.2),thin(r[7],.5)],88,93,20)
r=G('lava',range(9));sheet('r_lava',[rise(r[0],.45),rise(r[0],.8)]+r[:7]+[thin(r[7],.4),thin(r[8],.75)],88,97,20)
sheet('r_lavas',small([rise(r[0],.6)]+r[:7]+[thin(r[8],.5)],.5),44,49,20)
q=G('sice',range(7));sheet('r_ices',[rise(q[0],.5),q[0],q[1],q[3],q[4],thin(q[5],.4),thin(q[6],.7)],44,71,20)
clean=lambda m:each(m,lambda x,y,c:None if c[1]>c[0]+14 and c[1]>c[2]+14 else True)
r=[clean(m) for m in G('grave',range(9))];sheet('r_grave',[rise(r[0],.35),rise(r[1],.75)]+r[1:7]+[rise(r[7],.7),rise(r[7],.35)],39,77,15)
def dust(n=8,W=112,H=52,seed=4):# 돌진 먼지: 둥근 덩이들이 굴러 커지다 흩어진다(테두리 없이 세 단계 색)
    R=random.Random(seed);P=[(R.uniform(22,96),R.uniform(0,1),R.uniform(5,11),R.uniform(0,.35)) for _ in range(15)];O=[];C=[(232,214,170,255),(196,168,120,255),(140,112,78,255)]
    for i in range(n):
        m=Image.new('RGBA',(W,H));px=m.load();u=i/(n-1)
        for X,h,r,d in sorted(P,key=lambda q:q[1],reverse=True):
            v=(u-d)/(1-d)
            if v<0 or v>1:continue
            q=r*(.55+1.0*v**.6)*(1-max(0,v-.62)*2.1);x0=X-14*v;y0=H-3-q*.7-h*16-v*9*(.4+h)
            if q<1.5:continue
            for y in range(max(0,int(y0-q)),min(H,int(y0+q)+1)):
                for x in range(max(0,int(x0-q)),min(W,int(x0+q)+1)):
                    a,b=(x+.5-x0)/q,(y+.5-y0)/q
                    if a*a+b*b>1:continue
                    if v>.6 and (x//3*7+y//3*13+int(X))%11<(v-.6)*22:continue
                    k=b*.75+a*.35;px[x,y]=C[0 if k<-.32 else 1 if k<.4 else 2]
        O.append(m)
    return O
sheet('r_dust',dust(),66,49,16)
r=G('venom',range(9));sheet('r_ven',small([rise(r[0],.55)]+r[:7]+[thin(r[7],.5)],.62),34,45,18)
sheet('r_pool',small(G('pool',range(6)),.8),32,20,8)
def gush(n=9,W=176,H=104,seed=11):# 입에서 쏟아지는 걸쭉한 줄기: 덩이마다 포물선으로 날아가 바닥에 떨어진다
    R=random.Random(seed);C=[(226,132,222,255),(132,48,148,255),(88,30,110,255),(48,16,70,255)];E=(22,10,30,255);O=[]
    P=[(R.uniform(0,.5),R.uniform(150,250),R.uniform(-34,34),R.uniform(5,12)) for _ in range(54)]
    for i in range(n):
        T=(i+1)/n*.9;m=Image.new('RGBA',(W,H));px=m.load();D={}
        for d,vx,vy,r in P:
            t=T-d
            if t<0 or t>.62:continue
            X=6+vx*t;Y=26+vy*t+150*t*t;q=min(r,4+t*34)*(1-max(0,t-.44)*3.6)
            if Y>H-5:Y=H-5;q*=.8
            if q<1.4:continue
            for y in range(max(0,int(Y-q)),min(H,int(Y+q)+1)):
                for x in range(max(0,int(X-q)),min(W,int(X+q)+1)):
                    a,b=(x+.5-X)/q,(y+.5-Y)/q
                    if a*a+b*b<=1:
                        k=b*.8+a*.3;c=0 if k<-.7 else 1 if k<-.2 else 2 if k<.55 else 3
                        if (x,y) not in D or D[x,y]>c:D[x,y]=c
        for(x,y),c in D.items():
            px[x,y]=C[c]
        for(x,y) in D:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if 0<=x+a<W and 0<=y+b<H and (x+a,y+b) not in D:px[x+a,y+b]=E
        O.append(m)
    return O
sheet('r_slime',gush(),4,26,14)
# 굶주림의 심장: 뛰는 장면 하나에 금만 겹쳐 세 단계가 같은 모습을 지킨다
H0=[specks(m,9) for m in G('heart',(0,2,3,4,8,3,2,6))]
def crack(k,bright):
    q=Image.open(f's7/A_{k}.png').convert('RGBA').load();c={}
    for y in range(112):
        for x in range(96):
            v=q[x,y]
            if v[3]>99 and v[0]>185 and v[1]>130 and v[2]<200 and v[1]>v[2]+25:c[x,y]=v
    F=[]
    for i,m in enumerate(H0):
        o=m.copy();p=o.load()
        for(x,y),v in c.items():
            if p[x,y][3]:p[x,y]=v if bright[i] else (int(v[0]*.8),int(v[1]*.6),int(v[2]*.4),255)
        F.append(o)
    return F
sheet('b_hrt0',H0,48,103,10);sheet('b_hrt1',crack('heart1',(0,0,1,1,1,1,0,0)),48,103,10);sheet('b_hrt2',crack('heart2',(0,1,1,1,1,1,1,0)),48,103,10,64)
O=lambda k:Image.open(f's7/{k}.png').convert('RGBA')
sheet('r_icicle',[O('icicle')],24,106,1);sheet('r_boulder',[O('boulder')],32,32,1);sheet('r_spit',[O('spit')],24,24,1);sheet('r_met',[O('lrock')],32,32,1)
PINK=['#ffffff','#ffd0e4','#e0509c','#6a1c58']
SL.FXL['c_clawv']=(claws(168,136,20,68,132,46,-66,58,13,PINK,26),20,68)
SL.FXL['c_xs']=(cut(108,76,54,38,48,31,-160,110,16,VIO,seed=9,sp=8),54,38);SL.FXL['c_bite']=([over((a,0),(b,0))[0] for a,b in [([i],[ImageOps.flip(j)]) for i,j in zip(slash(120,92,60,-10,46,52,170,10,17,['#ffffff','#fff0c8','#c8d890','#5a7a4a'],seed=4,sp=6),slash(120,92,60,-10,46,52,170,10,17,['#ffffff','#fff0c8','#c8d890','#5a7a4a'],seed=6,sp=6))]],60,46)
for k,(F,ox,oy) in SL.FXL.items():sheet(k,F[:6 if k.startswith('c_claw') else 7],ox,oy,22,32)
open('../proto79/bfx2.js','w').write('Object.assign(window.FXS,'+json.dumps(OUT)+');\n');print(sum(len(v['src']) for v in OUT.values())//1024,'KB')
