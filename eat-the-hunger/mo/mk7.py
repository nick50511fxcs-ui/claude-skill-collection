# 다듬은 장면 → proto/npm.js. 새 장면 이름은 A1..A8, U1..U8 (옛 장면과 섞이지 않게)
import sys,os,json,re,numpy as np
from collections import Counter
from multiprocessing import Pool
sys.argv=['x']
from mk6 import *
from spec import SP
PCH=re.search(r'PCH="((?:[^"\\]|\\.)*)"',open(H+'proto/pic.js').read()).group(1).encode().decode('unicode_escape')
MOB=('h_','m_')
USTR={'assassin','soldier','spear','gnoll','blackknight','boneknight','deathknight','phantom','marshal','nightreaper','wargod','demonlord','warden','yaksha','bluefire','wyvern','manticore'}
UX={'orc':'U4 U6|U8 U2','spear':'A3 A6|A4 A8','firstbeast':'A2 A3 A4|A5 A6 A7 A8 U5 U7 U8','fourarm':'U1 U2|U7 U8 U4 U6'}
def rs(L,n):
    return [L[min(len(L)-1,round(i*(len(L)-1)/max(1,n-1)))] for i in range(n)] if n>1 else [L[-1]]
def hold(L,n):return (L+[L[-1]]*n)[:max(n,len(L))]
def rle(F,P,C):
    ys,xs=np.nonzero(F[...,3]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;L=[0 if not p[3] else 1+C[tuple(int(v) for v in p[:3])] for p in F[y0:y1,x0:x1].reshape(-1,4)];o='';i=0
    while i<len(L):
        j=i
        while j<len(L) and L[j]==L[i]:j+=1
        o+=PCH[L[i]]+(str(j-i) if j-i>1 else '');i=j
    return x0,y0,x1,y1,o
def one(k):
    Q=[q for q in 'au' if f'{k}_{q}' in SP];F={}
    for q in Q:
        tg,p,s=SP[f'{k}_{q}'];P0=PAL(k);ax,ay,bs,oi=base(k,q,tg)
        for i in sorted(set(p+s)):F[q.upper()+str(i)]=clean(k,q,tg,i,P0)
    P=[tuple(int(v) for v in c) for c in PAL(k)];n0=len(P);C={};D=lambda a,b:(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11
    cnt=Counter(tuple(int(v) for v in p[:3]) for f in F.values() for p in f[f[...,3]>0])
    for c,_ in cnt.most_common():
        d=min(range(len(P)),key=lambda i:D(c,P[i]))
        if D(c,P[d])<200 or len(P)>=len(PCH)-1:C[c]=d
        else:P.append(c);C[c]=len(P)-1
    R={}
    for n,f in F.items():
        x0,y0,x1,y1,o=rle(f,P,C);R[n]=[int(x1-x0),int(y1-y0),int(ax-x0),int(ay-y0),o]
    old=OLD[k][2];O={'nw':1};nm=lambda q,L:[q+str(i) for i in L];J=lambda a,b:' '.join(a)+'|'+' '.join(b)
    if 'a' in Q:
        _,p,s=SP[k+'_a'];p=nm('A',p);s=nm('A',s);O['1']=J(rs(p,3),hold(s,4));O['2']=J([p[-2] if len(p)>1 else p[-1],p[-1],p[-1]],hold(s,4));a3=(p,s)
        if k in USTR and 'u' in Q:_,p3,s3=SP[k+'_u'];a3=(nm('U',p3),nm('U',s3))
        O['3']=J(rs(a3[0],5)+[a3[0][-1]]*2,hold(a3[1],6))
    if 'u' in Q:
        _,p,s=SP[k+'_u'];p=nm('U',p);s=nm('U',s);o=old.get('u') or 'u1 u2|u3 u4 u5 u6 u7 u8';h=[len(e.split()) for e in o.split('|')]
        fr=h[0]/sum(h) if len(h)==2 else .3;n=12;a=max(1,min(n-2,round(n*fr)));O['u']=J(rs(p,a),rs(s,n-a) if len(s)>n-a else hold([v for v in s for _ in range(max(1,(n-a)//len(s)))],n-a)[:n-a])
    elif k.startswith(MOB) and 'a' in Q:O['u']=J(rs(p,3),hold(s,4))
    if k in UX:O['u']=UX[k]
    return k,[''.join('%02x%02x%02x'%p for p in P),R,O],n0,len(P)
if __name__=='__main__':
    KS=sorted({n.rsplit('_',1)[0] for n in SP});out={}
    with Pool(4) as pool:
        for k,v,a,b in pool.map(one,KS,chunksize=4):
            out[k]=v
            if b>70:print(k,a,b)
    js='// 몸이 움직이는 공격 장면(PixelLab). 형태마다 색판을 넓히고 새 장면 A(기본 공격), U(고유 스킬)를 더한다\n{const Q='+json.dumps(out,separators=(',',':'))+';for(const k in Q){const D=NPD[k],[P,R,O]=Q[k];NPD[k]=[P,{...D[1],...R},{...D[2],...O},...D.slice(3)]}}\n'
    t=open(M+'npm.js').read();js+='// 티탄, 백골 검객, 마왕 (먼저 만든 세 형태)\n'+t+"for(const k of['titan','swordsman','demonking'])NPD[k][2].nw=1;\n"
    open(H+'g10/npm.js','w').write(js);print(len(out),len(js))
