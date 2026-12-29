# 장면마다 손질: ARC=궤적 지우기(색이 먼 덩이), CUT=손으로 자르기, KEEP=떨어진 조각이 원래 있는 것
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import numpy as np
from scipy import ndimage as nd
ARC={};CUT={}
KEEP={'mirrorlord_u','suragod_u','suragod_a','voidself_a','voidself_u','eternalflame_u','eternalflame_a','colony_u','archlich_a','archlich_u','nightreaper_a','nightreaper_u','m_fangel_a','maestro_u','ifrit_u','ifrit_a','deadking_a','deadking_u','lavasea_a'}
def grey(lo,sp=26):
    # 회색이나 흰색(붉은 기운이 없는 것)
    return lambda r,g,b:(np.minimum(np.minimum(r,g),b)>lo)&(np.maximum(np.maximum(r,g),b)-np.minimum(np.minimum(r,g),b)<sp)
def er(x0,y0,x1,y1,pred=None):
    def f(a,d):
        R=a[y0:y1,x0:x1];r,g,b=[R[...,c].astype(int) for c in range(3)];m=R[...,3]>0
        if pred:m&=pred(r,g,b)
        R[m]=0
    return f
def cut(n,I,*f):
    for i in I:CUT.setdefault((n,i),[]).extend(f)
SM=lambda r,g,b:(abs(r-g)<9)&(abs(g-b)<9)&(r>125)&(r<175)
WH=lambda r,g,b:np.minimum(np.minimum(r,g),b)>168
CY=lambda r,g,b:(b>r+60)&(g>r+30)
DROP={('conductor_u',6),('conductor_u',7),('conductor_u',8),('soulmage_a',6),('reaper_a',7),('deathself_a',7),('m_ash_a',5),('siege_a',2),('siege_a',3),('siege_a',4),('siege_a',5),('siege_a',6),('siege_a',7),('siege_a',8)}
SX=lambda r,g,b:((r==141)&(g==144))|((r==154)&(g==157))
WW=lambda r,g,b:(np.minimum(np.minimum(r,g),b)>200)&(b>r-9)
cut('siege_a',(2,3,5,7,8),er(0,0,80,50,SX),er(0,0,80,38,WW),er(0,0,80,38,CY))
cut('chimera_u',(4,5,6),er(0,0,80,34,grey(150)));cut('m_boar_a',(6,7),er(0,0,80,46,grey(170)))
cut('general_a',(7,),er(37,0,50,40,lambda r,g,b:~((r>g+50)&(r>b+50))))
cut('m_ash_a',(5,),er(38,0,80,32));cut('conductor_u',(6,7,8),er(0,0,80,40,grey(150)))
cut('lighthouse_a',(8,),er(52,46,80,80,CY))
# 태고의 티탄: 흩어진 머리 위 고리를 지우고 첫 그림의 고리를 머리에 맞춰 다시 얹는다
from PIL import Image as _I
def halo(dx,dy):
    def f(a,d):
        z=np.array(_I.open(ROOT+'pl/t5/F80_eldertitan.png').convert('RGBA'));gd=lambda q:(q[...,3]>127)&(q[...,0].astype(int)-q[...,2]>70)&(q[...,1].astype(int)-q[...,2]>45)&(q[...,0].astype(int)-q[...,1]<75)&(q[...,0]>120)
        g=gd(a);g[56:]=0;g[:,24:]=0;a[g]=0
        for y,x in zip(*np.nonzero(gd(z)[:42])):
            Y,X=y+dy,x+dx
            if 0<=Y<80 and 0<=X<80 and a[Y,X,3]==0:a[Y,X]=(*z[y,x,:3],255)
    return f
for i,(p,q) in {2:(-3,0),3:(-3,0),5:(2,1),7:(9,5),8:(9,6)}.items():cut('eldertitan_a',(i,),halo(p,q))
KEEP.add('eldertitan_a')
# 9차분
KEEP|={'lastbier_u','slimecity_u','ruingod_a','ruingod_u','undyingsoul_u','elemental_u','wisp_u'}
OG=lambda r,g,b:((r>215)&(g>75)&(g<185)&(b<110)&(r>g+45))|(np.minimum(np.minimum(r,g),b)>228)
cut('lycan_u',(1,2,4,6,7,8),er(0,0,80,80,OG))
MG=lambda r,g,b:(r>140)&(b>170)&(g<110)
cut('shade5_u',(5,),er(0,0,34,50,MG),er(0,0,26,40))
cut('firstbeast_u',(2,3,5,6,7),er(36,0,80,60,WW));cut('hundred_u',(7,),er(0,0,80,34,WW))
cut('storm_u',(5,6,7),er(0,0,80,60,WW));cut('bonemount_a',(6,7),er(0,0,80,40,WW))
cut('mirror_u',(4,6,7),er(0,0,80,80,lambda r,g,b:np.minimum(np.minimum(r,g),b)>236))
cut('minotaur_u',(6,7,8),er(0,0,80,80,lambda r,g,b:(r>215)&(g>165)&(b<200)))
