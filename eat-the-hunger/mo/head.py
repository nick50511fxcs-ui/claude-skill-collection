import json,numpy as np
from multiprocessing import Pool
from met import R,arr,put,S
from cs import uniq
def tpl(I,a,b):
    ys,xs=np.nonzero(I[...,3]);y0,y1=ys.min(),ys.max()+1;h=y1-y0;m=(ys>=y0+a*h)&(ys<y0+b*h);return ys[m],xs[m]
def find(I,F,P,rx,ry):
    ys,xs=P;C=I[ys,xs,:3];best=(-1,0,0)
    for dy in range(-ry,ry+1):
        for dx in range(-rx,rx+1):
            G=F[np.clip(ys+dy,0,S-1),np.clip(xs+dx,0,S+59)];v=((G[:,3]>0)*np.clip(1-np.abs(G[:,:3]-C).sum(1)/180,0,1)).mean()-.002*(abs(dx)+abs(dy))
            if v>best[0]:best=(v,dx,dy)
    return best
def sil(F):
    ys,xs=np.nonzero(F[...,3]);return ys.max()-ys.min(),xs.max()-xs.min()
def one(k):
    d=R[k];fr=d['fr'];o={}
    if 'i' not in fr:return k,o
    I=put(*arr(fr['i']));sl=bool(d['sl']);H=tpl(I,0,.42);L=tpl(I,.62,1);T=tpl(I,.3,.7)
    for a in('1','u'):
        q=d['q'].get(a)
        if not q:continue
        W=[f for f in uniq(q[0]) if f in fr and f!='i'];Z=[f for f in uniq(q[1]) if f in fr and f!='i'][:5]
        if not W and not Z:continue
        if len(set(W+Z))<2:o[a]={'n':len(set(W+Z)),'none':1};continue
        P=[]
        for f in ['i']+W+Z:
            F=put(*arr(fr[f]));h=find(I,F,H,14,12);t=find(I,F,T,14,10);l=find(I,F,L,12,3);P.append((h,t,l))
        A=P[1:]
        g=lambda j,x:max(p[j][x] for p in A)-min(p[j][x] for p in A)
        # 머리와 몸통이 얼마나 오가는가 (이펙트는 재지 않는다)
        o[a]={'hx':g(0,1),'hy':g(0,2),'tx':g(1,1),'ty':g(1,2),'lx':g(2,1),'hc':round(min(p[0][0] for p in A),2),'lc':round(min(p[2][0] for p in A),2)}
    return k,o
if __name__=='__main__':
    with Pool(4) as p:M=dict(p.map(one,list(R),chunksize=4))
    json.dump(M,open('head.json','w'))
    def sc(x):return round((x['hx']**2+x['hy']**2)**.5*.6+(x['tx']**2+x['ty']**2)**.5*.4+(1-min(1,x['lc']/.7))*4,1)
    for a in('1','u'):
        L=sorted((sc(M[k][a]),k,R[k]['tier']) for k in M if a in M[k] and 'none' not in M[k][a]);print(a,len(L));print(' '.join(f'{k}:{t}:{s}' for s,k,t in L))
        print('장면 없음',[k for k in M if a in M[k] and 'none' in M[k][a]],[k for k in M if a not in M[k]])
