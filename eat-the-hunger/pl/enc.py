# 그림 묶음을 게임 자료로: 색표 + (색 글자, 반복 수). 같은 그림은 한 번만 담는다
from PIL import Image
import json
CH=[c for c in map(chr,range(35,127)) if c not in "0123456789\\'\"`<$&"]
def flat(m):
    q=m.load();return [q[x,y][:3] if q[x,y][3]>127 else None for y in range(m.height) for x in range(m.width)]
def reduce(L,n):
    """여러 그림의 색을 n개로 줄인다. 많이 쓴 색을 남기고 가장 가까운 색으로 옮긴다"""
    from collections import Counter
    C=Counter(p for F in L for p in F if p);P=[]
    D=lambda a,b:(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11
    th=30
    while 1:
        P=[]
        for c,_ in C.most_common():
            if all(D(c,p)>th for p in P):P.append(c)
        if len(P)<=n:break
        th*=1.35
    M={c:min(range(len(P)),key=lambda i:D(c,P[i])) for c in C};return P,M
def rle(F,M):
    o=[];i=0
    while i<len(F):
        j=i
        while j<len(F) and F[j]==F[i]:j+=1
        o.append((CH[0] if F[i] is None else CH[1+M[F[i]]])+(str(j-i) if j-i>1 else ''));i=j
    return ''.join(o)
hx=lambda P:''.join('%02x%02x%02x'%p for p in P)
