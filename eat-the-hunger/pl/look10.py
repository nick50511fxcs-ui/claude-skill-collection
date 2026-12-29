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

for k,v in o[1].items():
    if k[0]!='a':continue
    w,h=v[0],v[1];F=dec(v[4]);D={pal.index(c) for c in('5f3031','5f5748','c29a8a','948365')}
    print(k);[print(''.join('.' if F[y*w+x]<0 else '#' if pal[F[y*w+x]]=='16263f' else 'R' if pal[F[y*w+x]]=='5f3031' else 'g' if F[y*w+x] in D else '-' for x in range(20,w))) for y in range(8,22)] if k in('a6','a7') else 0
print('----')
for k in('a6','a5','a7'):
    v=o[1][k];w,h=v[0],v[1];F=dec(v[4])
    for y in range(10,20):print(k,y,' '.join('..' if F[y*w+x]<0 else '%02d'%F[y*w+x] for x in range(24,w)))
