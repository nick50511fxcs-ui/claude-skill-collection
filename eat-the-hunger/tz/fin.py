# 고른 장면 → 다듬기 → 발 맞추기. f_이름_장면.png (판 260x190, 기준점 120,184)
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import sys;_a=sys.argv;sys.argv=['x']
exec(open(ROOT+'tz/p8.py').read())
sys.argv=_a
st('oni',e='e2',f='f2');st('minotaur',e='e2',d='d2',f='f2');st('swordsman',c='c2',f='f2',e='a2')
st('general',e='a2');st('yaksha',c='f');st('deathknight',c='f');st('deathself',f='c2');st('firegiant',f='c2');st('dullahan',f='c')
NOTE=1
import math,numpy as np
from scipy import ndimage as ND
CW,CH,OX,OY=280,200,120,192
def src(k,q):return Image.open(D+f"{k}_{P[k].get(q,q)}.png").convert('RGBA')
S8=np.ones((3,3),int)
def clean(k,q,m):
    a=np.array(m);A=a[...,3]>127;a[~A]=0;a[A,3]=255;R,G_,B_=[a[...,i].astype(int) for i in range(3)]
    lab,n=ND.label(A,S8);sz=ND.sum(A,lab,range(1,n+1));big=int(np.argmax(sz))+1
    # 떨어진 조각: 몸에서 떨어진 작은 것과 바닥의 흙
    keep={'berg':0}.get(k,0);ys,xs=np.where(A);bot=ys.max()
    for i in range(1,n+1):
        if i==big:continue
        yy,xx=np.where(lab==i)
        ember=k in('ruingod','yaksha','deathself','firegiant','underking','dullahan') and yy.mean()<bot-18 and sz[i-1]>=1
        weapon=sz[i-1]>=60 and k not in('demonlord',)
        if not(ember or weapon):a[yy,xx]=0
    return Image.fromarray(a)
def rub(a,f):
    A=a[...,3]>0;R,G_,B_=[a[...,i].astype(int) for i in range(3)];Y,X=np.mgrid[:a.shape[0],:a.shape[1]];a[A&f(R,G_,B_,X,Y)]=0
def feet(a,k,q):
    A=a[...,3]>0;ys,xs=np.where(A);bot=ys.max();x0,x1=xs.min(),xs.max();row=np.where(A[bot-3:bot+1].any(0))[0];C=[];s=e=row[0]
    for x in row[1:]:
        if x>e+2:C.append((s,e));s=x
        e=x
    C.append((s,e));w=x1-x0
    if q in'cf':C=[c for c in C if c[0]<x0+w*.6] or C[:1]
    if q in'ae':C=[c for c in C if c[1]>x0+w*.3] or C[-1:]
    return C[0][0],C[-1][1]
