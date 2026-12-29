# python3 addog.py : npb_og.js(앞서 만든 오거 로드)에 가로 휘두르기 장면 P, Q를 더해 npb_og2.js로
import json,re
from cl import *
from seq import GW,SD
import mk2
s=open(B+'npb_og.js').read();i=s.index('Object.entries(')+15;d=json.JSONDecoder();o,j=d.raw_decode(s[i:]);v=o['ogrelord'];P=[tuple(int(v[0][q*6+z:q*6+z+2],16) for z in(0,2,4)) for q in range(len(v[0])//6)]
need=sorted(set(re.findall(r'[PQ]\d',' '.join(GW['ogrelord']))));D=lambda a,b:(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11
for n in need:
    f=mk2.put2(*frame('ogrelord',n[0],SD['ogrelord_'+n[0].lower()],int(n[1])));C={}
    for c in{tuple(int(q) for q in p[:3]) for p in f[f[...,3]>0]}:
        d=min(range(len(P)),key=lambda q:D(c,P[q]))
        if D(c,P[d])>90 and len(P)<len(mk2.PCH)-1:P.append(c);d=len(P)-1
        C[c]=d
    v[1][n]=mk2.rle(f,C)
v[0]=''.join('%02x%02x%02x'%p for p in P);a,t=GW['ogrelord'];pad=lambda q:(lambda w,h:w+'|'+' '.join(h+[h[-1]]*(7-len(h))))(q.split('|')[0],q.split('|')[1].split())
v[2]['1']=pad(a);v[2]['2']=pad(t);v[2]['3']=' '.join(t.split()[-2:])+' '+v[2]['3'].split(' ',2)[2];print(len(P),v[2])
open(B+'npb_og2.js','w').write(s[:i]+json.dumps(o,separators=(',',':'))+s[i+j:])
