# 세 형태의 새 장면을 게임 자료로 넣는다 → proto_m/npm.js
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,re,subprocess,numpy as np
M=ROOT+'mo/'
from PIL import Image
G=lambda n:np.load(M+f'c_{n}.npy')
F={k:{q+str(i):G(f'{k}_{q}{i}') for q in 'au' for i in range(1,9)} for k in('titan','swordsman','demonking')}
t=F['titan'];a=t['a7'];a[:53,55:]=0;a[:64,61:67]=0
a=t['a8']
for d in range(1,7):a[74+d,69:82]=a[74-d,69:82]
a[81:,60:]=0;a[74:,82:]=0;a[81:84,33:60]=G('titan_a8')[81:84,33:60]
a=F['demonking']['a5']
for y in range(0,60):
    for x in range(40,62):
        p=a[y,x].astype(int)
        if p[3] and p[0]>190 and p[1]>150 and p[2]<110 and np.hypot(x-53.5,y-54)>6.4:a[y,x]=0
b=a[58:72,20:32].copy();a[58:72,20:32]=0
for y in range(14):
    for x in range(12):
        if b[y,x,3] and not a[58+y+3,27+x+0,3]:a[58+y+3,27+x]=b[y,x]
OLD=json.loads(subprocess.check_output(['node','-e',"""const fs=require('fs'),vm=require('vm'),c=vm.createContext({});for(const f of['npd','npd8','npd9','npd10'])vm.runInContext(fs.readFileSync('proto/'+f+'.js','utf8').replace(/^const /gm,'var '),c);console.log(JSON.stringify({titan:c.NPD.titan,swordsman:c.NPD.swordsman,demonking:c.NPD.demonking}))"""]))
s=open(ROOT+'proto/pic.js').read();PCH=re.search(r'PCH="((?:[^"\\]|\\.)*)"',s).group(1).encode().decode('unicode_escape')
D=lambda a,b:(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11
OPT={'titan':{'1':'a3 a4 a5|a7 a8 a8 a8','2':'a2 a4 a6|a7 a8 a8 a8','3':'a2 a3 a4 a4 a5 a5 a6|a7 a8 a8 a8 a8 a8 a8','u':'u1 u2 u3|u4 u5 u6 u7 u8'},
'swordsman':{'1':'a3 a5 a6|a7 a8 a8 a8','2':'u2 u3 u4|u5 u6 u7 u8','3':'a2 a3 a4 a4 a5 a6 a6|a7 a8 a8 a8 a8 a8 a8','u':'u1 u2 u3 u4|u5 u6 u7 u8'},
'demonking':{'1':'a2 a4 a5|a6 a7 a8 a8','2':'a3 a4 a5|a6 a7 a8 a8','3':'u1 a2 a3 a4 a4 a4 a5|a6 a7 a8 a8 a8 a8 a8','u':'u1 u1 u2 u3|u4 u5 u6 u7 u8'}}
out={}
for k in F:
    P=[tuple(int(OLD[k][0][i+j:i+j+2],16) for j in(0,2,4)) for i in range(0,len(OLD[k][0]),6)];n0=len(P);C={}
    from collections import Counter
    cnt=Counter(tuple(int(v) for v in p[:3]) for f in F[k].values() for p in f[f[...,3]>0])
    for c,_ in cnt.most_common():
        d=min(range(len(P)),key=lambda i:D(c,P[i]))
        if D(c,P[d])<260 or len(P)>=78:C[c]=d
        else:P.append(c);C[c]=len(P)-1
    R=dict(OLD[k][1])
    for q,f in F[k].items():
        ys,xs=np.nonzero(f[...,3]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;L=[0 if not p[3] else 1+C[tuple(int(v) for v in p[:3])] for p in f[y0:y1,x0:x1].reshape(-1,4)];o='';i=0
        while i<len(L):
            j=i
            while j<len(L) and L[j]==L[i]:j+=1
            o+=PCH[L[i]]+(str(j-i) if j-i>1 else '');i=j
        R[q]=[int(x1-x0),int(y1-y0),int(48-x0),int(84-y0),o]
    out[k]=[''.join('%02x%02x%02x'%p for p in P),R,{**OLD[k][2],**OPT[k]}]+OLD[k][3:];print(k,n0,len(P))
open(ROOT+'mo/npm.js','w').write('Object.assign(NPD,'+json.dumps(out,separators=(',',':'))+');\n')
S=Image.new('RGB',(110*8,92*3),(74,92,84))
for r,(k,L) in enumerate((('titan',['a4','a5','a7','a8','u2','u3','u4','u8']),('demonking',['a4','a5','a6','a8','u2','u3','u4','u7']),('swordsman',['a3','a5','a6','a7','a8','u3','u5','u8']))):
    for j,q in enumerate(L):m=Image.fromarray(F[k][q],'RGBA');S.paste(m,(j*110,r*92),m)
S.resize((S.width*2,S.height*2),0).save(M+'fixed.png')
