import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;sys.path.insert(0,ROOT+'tz/rig')
from man import *
T=ROOT+'';F=ImageFont.truetype(T+'hr99/G11.ttf',22)
NUM=lambda k:np.array([*k[1],k[2],k[3],k[4],*k[5],*k[6],*k[7],*k[8]],float)
A=np.array([NUM(k) for k in K]);A[:,-2]=np.degrees(np.unwrap(np.radians(A[:,-2])))
def back(v,n):return(n,(v[0],v[1]),v[2],v[3],v[4],(v[5],v[6]),(v[7],v[8]),tuple(v[9:12]),(v[12],v[13]))
# 장면 사이 시간(칸, 40ms): 당김은 길게, 베는 순간은 순식간에, 끝에서 잠깐 머문다
D=[5,2,1,2,2,3,3,2,2,2,3,5,1,1,8]
fr=[];tr=[];names=['1타 옆으로 베기']*6+['2타 되돌려 베기']*5+['마무리 내려찍기']*4
for i in range(15):
    a=A[i];b=A[(i+1)%15].copy()
    if i==14:
        b=A[0].copy();b[12]=a[12]+((b[12]-a[12]+180)%360-180)
    m=D[i]
    hold=int(m*.6) if i in(0,11,14) else 0
    for j in range(m):
        u=0 if j<hold else (j-hold)/(m-hold);u=u*u*(3-2*u) if i in(0,11,14) else u;v=a*(1-u)+b*u
        if i==14 and u>0:tr=[]
        J=pose(back(v,''),MAN);tr.append(J['TIP']);I=draw(J,440,340,185,190,318,tr[-9:]);ImageDraw.Draw(I).text((10,8),names[i],font=F,fill=(255,240,190));fr.append(I)
P=Image.new('RGB',(440,340*4))
for i in range(4):P.paste(fr[i*len(fr)//4+3],(0,340*i))
P=P.quantize(128);q=[f.quantize(palette=P,dither=0) for f in fr];q[0].save(T+'show/two_hand_plan.gif',save_all=True,append_images=q[1:],duration=50,loop=0);print(len(fr))
S=Image.new('RGB',(1500,900))
for i,k in enumerate(K):S.paste(draw(pose(k,MAN)),(i%5*300,i//5*300))
S.save(T+'tz/rig/m0.png')
