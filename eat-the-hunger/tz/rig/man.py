# 두 손으로 휘두르는 사람 뼈대. x=앞(오른쪽), y=위, z=보는 사람 쪽. 키 1 기준
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import numpy as np
from PIL import Image,ImageDraw,ImageFont
r=np.radians
def yawv(a,p=0):return np.array([np.cos(r(a))*np.cos(r(p)),np.sin(r(p)),np.sin(r(a))*np.cos(r(p))]) # a: 0=앞, 90=보는 사람 쪽, 180=뒤, -90=먼 쪽
# 골반(x,y) 골반각 가슴각 앞숙임 | 뒷발(x,들림) 앞발(x,들림) | 손(x,y,z) | 칼 방향(각,높이각)
# 몸각: 90=정면(보는 사람 쪽)으로 열림, 0=앞을 봄, 음수=등이 보임
K=[
('당김',      (-.10,.44), 60, 95, -10,(-.24,0),(.16,0),  (-.17,.80,.12),(158,42)),
('허리 먼저', (-.04,.42), 25, 80,  -4,(-.24,0),(.20,0),  (-.05,.74,.20),(166,18)),
('칼이 따라옴',(.03,.41), 10, 45,   6,(-.24,0),(.24,0),  (.16,.68,.22),(105,4)),
('벤다',      (.07,.40),  0, 12,  14,(-.24,.02),(.24,0),(.43,.66,.05),(12,-8)),
('지나감',    (.08,.40),-12,-22,  14,(-.24,.03),(.24,0),(.32,.58,-.20),(-58,-16)),
('감김',      (.07,.41),-22,-50,   8,(-.23,.03),(.24,0),(.06,.56,-.25),(-152,-6)),
('들어 올림', (.03,.45),-15,-55,  -4,(-.23,.01),(.24,0),(-.03,.90,-.16),(-150,46)),
('허리 먼저', (.05,.43), 10,-30,   2,(-.24,0),(.24,0),  (.12,.88,-.10),(-128,26)),
('되돌려 벤다',(.07,.40),20, 15,  12,(-.24,0),(.24,0),  (.43,.70,-.02),(-10,2)),
('지나감',    (.05,.40), 32, 48,  12,(-.24,0),(.24,0),  (.22,.56,.20),(72,-12)),
('감김',      (-.03,.41),45, 92,   4,(-.24,0),(.22,0),  (-.12,.52,.20),(168,-14)),
('머리 위로', (-.05,.49),40, 70,  -14,(-.22,0),(.16,.07),(-.05,1.10,.06),(172,-38)),
('당겨 내림', (.04,.46), 18, 35,  2,(-.23,0),(.24,.03), (.14,1.06,.05),(172,28)),
('떨어짐',    (.09,.42),  5, 15,  18,(-.24,.02),(.28,0),(.34,.86,.02),(20,52)),
('내려찍음',  (.12,.36),  0,  5,  34,(-.25,.03),(.30,0),(.52,.42,.02),(4,-22)),
]
def ik(a,b,l1,l2,hint):
    d=b-a;L=np.linalg.norm(d);u=d/L;L2=min(L,(l1+l2)*.995);c=(l1*l1+L2*L2-l2*l2)/(2*L2);h=np.sqrt(max(l1*l1-c*c,0));n=hint-u*np.dot(hint,u);n/=np.linalg.norm(n)+1e-9;return a+u*c+n*h,a+u*L2,L-(l1+l2)
def pose(k,P):
    nm,(px,py),hy,cy,ln,bf,ff,hd,(wa,wp)=k;J={};s=P['leg'];hip=np.array([px,py*s,0]);J['HIP']=hip
    side=lambda a:np.array([-np.sin(r(a)),0,np.cos(r(a))]) # 몸이 a를 볼 때 오른쪽 방향
    up=np.array([np.sin(r(ln)),np.cos(r(ln)),0]);neck=hip+up*P['torso'];J['NECK']=neck
    sh=side(cy)*P['sh'];J['RIGHT SHOULDER']=neck+sh-up*.03;J['LEFT SHOULDER']=neck-sh-up*.03
    hs=side(hy)*P['hw'];J['RIGHT HIP']=hip+hs;J['LEFT HIP']=hip-hs
    # 왼발이 앞, 오른발이 뒤(오른어깨 베기의 기본 자세)
    for n,(fx,fu),z in(('RIGHT',bf,.07),('LEFT',ff,-.05)):
        a=np.array([fx*P['st'],.04+fu,z]);kn,an,_=ik(J[n+' HIP'],a,P['th'],P['shk'],np.array([1.,.1,.15 if n=='RIGHT' else -.1]));J[n+' KNEE']=kn;J[n+' LEG']=an
    w=yawv(wa,wp);H=np.array(hd)*np.array([1,1,1]);H=np.array([H[0]*P['ax'],hip[1]+(H[1]-py)*P['ay'],H[2]])
    er=0
    for _ in range(3):
        for n,q in(('RIGHT',.0),('LEFT',-P['grip'])):
            t=H+w*q;el,ha,e=ik(J[n+' SHOULDER'],t,P['ua'],P['fa'],np.array([-.35,-1,.35 if n=='RIGHT' else -.35]));J[n+' ELBOW']=el;J[n+' ARM']=t;er=max(er,e)
            if e>0:H=H-(t-J[n+' SHOULDER'])/np.linalg.norm(t-J[n+' SHOULDER'])*e
    for n,q in(('RIGHT',.0),('LEFT',-P['grip'])):
        el,ha,e=ik(J[n+' SHOULDER'],H+w*q,P['ua'],P['fa'],np.array([-.35,-1,.35 if n=='RIGHT' else -.35]));J[n+' ELBOW']=el;J[n+' ARM']=H+w*q
    hdv=np.array([1,0,.25]);hdv/=np.linalg.norm(hdv);c=neck+up*P['head']*.62;J['HEAD']=c
    J['NOSE']=c+hdv*P['head']*.42-np.array([0,.02,0]);sd=np.array([-hdv[2],0,hdv[0]])
    for n,g in(('RIGHT',1),('LEFT',-1)):J[n+' EYE']=c+hdv*P['head']*.36+sd*g*P['head']*.18+np.array([0,.03,0]);J[n+' EAR']=c+sd*g*P['head']*.4
    J['BUTT']=H-w*(P['grip']+.05);J['GUARD']=H+w*P['guard'];J['MID']=H+w*P['wl']*.55;J['TIP']=H+w*P['wl'];J['w']=w;J['er']=er;return J
MAN=dict(leg=1,torso=.36,sh=.13,hw=.07,th=.23,shk=.22,ua=.18,fa=.18,head=.15,grip=.16,guard=.07,wl=.78,st=1,ax=1,ay=1)
B=[('LEFT SHOULDER','LEFT ELBOW'),('LEFT ELBOW','LEFT ARM'),('LEFT HIP','LEFT KNEE'),('LEFT KNEE','LEFT LEG'),('HIP','NECK'),('LEFT HIP','RIGHT HIP'),('LEFT SHOULDER','RIGHT SHOULDER'),('RIGHT HIP','RIGHT KNEE'),('RIGHT KNEE','RIGHT LEG'),('RIGHT SHOULDER','RIGHT ELBOW'),('RIGHT ELBOW','RIGHT ARM')]
def draw(J,W=300,H=300,s=165,cx=130,gy=280,trail=()):
    I=Image.new('RGB',(W,H),(38,48,46));D=ImageDraw.Draw(I);q=lambda v:(cx+v[0]*s+v[2]*s*.10,gy-v[1]*s+v[2]*s*.28)
    D.line([(0,gy),(W,gy)],fill=(80,96,90),width=2)
    if len(trail)>1:
        for i in range(1,len(trail)):D.line([q(trail[i-1]),q(trail[i])],fill=(70,110+i*8 if i<18 else 254,220),width=3)
    L=[((J[a][2]+J[b][2])/2,a,b) for a,b in B]+[((J['MID'][2]+J['BUTT'][2])/2+.01,'BUTT','TIP'),(J['HEAD'][2],'HEAD','HEAD')]
    for z,a,b in sorted(L,key=lambda t:t[0]):
        if b=='TIP':D.line([q(J['BUTT']),q(J['GUARD'])],fill=(170,120,70),width=7);D.line([q(J['GUARD']),q(J['TIP'])],fill=(240,244,250),width=5);continue
        if a=='HEAD':
            c=q(J['HEAD']);R=17;D.ellipse([c[0]-R,c[1]-R,c[0]+R,c[1]+R],fill=(226,214,186),outline=(20,20,20));n=q(J['NOSE']);D.ellipse([n[0]-3,n[1]-3,n[0]+3,n[1]+3],fill=(190,90,70));continue
        c=(255,150,110) if a[0]=='R' and b[0]=='R' else (110,160,250) if a[0]=='L' and b[0]=='L' else (224,224,224);D.line([q(J[a]),q(J[b])],fill=(18,20,20),width=13);D.line([q(J[a]),q(J[b])],fill=c,width=9)
    for n,c in(('LEFT ARM',(60,110,235)),('RIGHT ARM',(240,90,50))):p=q(J[n]);D.ellipse([p[0]-6,p[1]-6,p[0]+6,p[1]+6],fill=c,outline=(255,255,255))
    return I
if __name__=='__main__':
    T=ROOT+'';F=ImageFont.truetype(T+'hr99/G11.ttf',22);S=Image.new('RGB',(1500,900))
    for i,k in enumerate(K):
        J=pose(k,MAN);I=draw(J);ImageDraw.Draw(I).text((8,6),f'{i+1} {k[0]}',font=F,fill=(255,240,190));S.paste(I,(i%5*300,i//5*300));print(i+1,k[0],'팔이 모자란 길이 %.2f'%max(0,J['er']))
    S.save(T+'tz/rig/m0.png')
