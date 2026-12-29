# 장면끼리 몸이 얼마나 달라지는지(겹침으로 1-IoU): 작은 순서
from first import *
import numpy as np
def f(n):
    k,q=n.rsplit('_',1);tg,p,s=SP[n];P=PAL(k);A=[clean(k,q,tg,i,P)[...,3]>0 for i in dict.fromkeys(list(p)+list(s))]
    return max(1-(a&b).sum()/max(1,(a|b).sum()) for a in A for b in A),n
if __name__=='__main__':
    with Pool(2) as pool:R=sorted(pool.map(f,list(SP),chunksize=6))
    print(len(R),' '.join(f'{n}:{v:.2f}' for v,n in R[:26]))
