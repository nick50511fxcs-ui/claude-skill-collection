import json,numpy as np,sys
from multiprocessing import Pool
R=json.load(open('fr.json'))
def arr(f):
    w,h,ox,oy,c=f;a=np.zeros((h,w,4),np.int16)
    for i,v in enumerate(c.split(',')):
        if v and v[0]=='#':n=int(v[1:7],16);a[i//w,i%w]=(n>>16,n>>8&255,n&255,1)
    return a,ox,oy
S=200
def put(a,ox,oy):
    o=np.zeros((S,S+60,4),np.int16);h,w=a.shape[:2];y=S-40-oy;x=130-ox;y0=max(0,-y);x0=max(0,-x);h2=min(h,S-y);w2=min(w,S+60-x);o[y+y0:y+h2,x+x0:x+w2]=a[y0:h2,x0:w2];return o
def keep(I,F):
    # 가만히 있을 때의 몸 점이 그 자리(±1)에 비슷한 색으로 남아 있는 비율. 전체가 밀린 것은 뺀다
    ys,xs=np.nonzero(I[...,3]);C=I[ys,xs,:3];b=0
    for dy in range(-4,5):
        for dx in range(-8,9):
            m=np.zeros(len(ys),bool)
            y=np.clip(ys+dy,0,S-1);x=np.clip(xs+dx,0,S+59);G=F[y,x];m=(G[:,3]>0)&(np.abs(G[:,:3]-C).sum(1)<110);v=m.mean()
            if v>b:b=v
    return b
def one(k):
    d=R[k];g=d['fr'];
    if 'i' not in g:return k,None
    I=put(*arr(g['i']));o={}
    for cl in('a','u','b','w'):
        L=[f'{cl}{n}' for n in range(0,9) if f'{cl}{n}' in g]
        if L:o[cl]={f:round(keep(I,put(*arr(g[f]))),2) for f in L}
    return k,o
if __name__=='__main__':
    with Pool(4) as p:M=dict(p.map(one,list(R),chunksize=6))
    json.dump(M,open('met.json','w'));print(len(M))
