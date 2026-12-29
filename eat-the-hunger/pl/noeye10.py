# npd10.js에서 onceall의 공격 장면에 생긴 눈을 몸 색으로 덮는다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import re,json,sys
from PIL import Image
P=ROOT+'proto/npd10.js';s=open(P).read()
i=s.index('"onceall":')+10;d=0;j=i
while True:
    c=s[j]
    if c=='"':
        j+=1
        while s[j]!='"':j+=2 if s[j]=='\\' else 1
    elif c=='[' or c=='{':d+=1
    elif c==']' or c=='}':
        d-=1
        if d==0:break
    j+=1
o=json.loads(s[i:j+1]);pal=[o[0][k:k+6] for k in range(0,len(o[0]),6)]
print(len(pal),pal);print({k:v[:4] for k,v in o[1].items()});print(o[1]['a5'][4][:200])
sys.path.insert(0,ROOT+'pl')
CH=[c for c in map(chr,range(35,127)) if c not in "0123456789\\'\"`<$&"]
def dec(t):
    F=[]
    for m in re.finditer(r'(\D)(\d*)',t):F+= [CH.index(m[1])-1]*int(m[2] or 1)
    return F
def enc(F):
    o=[];i=0
    while i<len(F):
        j=i
        while j<len(F) and F[j]==F[i]:j+=1
        o.append(CH[F[i]+1]+(str(j-i) if j-i>1 else ''));i=j
    return ''.join(o)
R=pal.index('5f3031');Wt=pal.index('f2e9cd');L=pal.index('16263f');E={R,Wt};n=0
for k,v in o[1].items():
    w,h=v[0],v[1];F=dec(v[4]);assert len(F)==w*h,(k,len(F),w*h)
    seeds=[(x,y) for y in range(1,h-1) for x in range(1,w-1) if all(F[(y+b)*w+x+a] in E for a in(-1,0,1) for b in(-1,0,1))]
    if not seeds:continue
    S=set(seeds);q=list(seeds)
    while q:
        x,y=q.pop()
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            p=(x+a,y+b)
            if p not in S and F[p[1]*w+p[0]] in E:S.add(p);q.append(p)
    G=F[:]
    for x,y in S:
        l=x
        while (l,y) in S:l-=1
        r=x
        while (r,y) in S:r+=1
        a,b=F[y*w+l],F[y*w+r]
        c=a if x-l<=(r-x)*.6 else b
        if c in(-1,L):c=b if c==a else a
        G[y*w+x]=c
    v[4]=enc(G);n+=1;print(k,len(S),sorted(S)[:2])
open(P,'w').write(s[:i]+json.dumps(o,separators=(',',':'),ensure_ascii=False)+s[j+1:]);print('고친 장면',n)
