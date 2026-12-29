# 떠다니는 9종의 걷기를 proto79/npb.js 끝에 붙인다(다시 돌려도 한 번만)
from fix import *
import subprocess
P79=H+'proto79/';MK='\n// 떠다니는 9종의 걷기(v81)';js=open(P79+'npb.js').read().split(MK)[0];PCH="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~"
OLD=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm'),c=vm.createContext({});vm.runInContext(['npd','npd8','npd9','npd10','npm','npb'].map(f=>fs.readFileSync('%s'+f+'.js','utf8').split(%s)[0]).join('\\n')+';this.N=NPD',c);const o={};for(const k of %s)o[k]=[c.N[k][0],Object.keys(c.N[k][1])];console.log(JSON.stringify(o))"%(P79,json.dumps(MK),json.dumps(K))]))
from collections import Counter
D2=lambda a,b:(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11
def rle(a,C):
    ys,xs=np.nonzero(a[...,3]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;L=[0 if not p[3] else 1+C[tuple(int(v) for v in p[:3])] for p in a[y0:y1,x0:x1].reshape(-1,4)];o='';i=0
    while i<len(L):
        j=i
        while j<len(L) and L[j]==L[i]:j+=1
        o+=PCH[L[i]]+(str(j-i) if j-i>1 else '');i=j
    return [int(x1-x0),int(y1-y0),int(36-x0),int(74-y0),o]
out={}
for k in K:
    F=make(k);q=SEQ.get(k);F={n:f for n,f in F.items() if not q or n in q.split()};o0,o1=OLD[k];assert not any(n in o1 for n in F),k
    P=[tuple(int(o0[i+j:i+j+2],16) for j in(0,2,4)) for i in range(0,len(o0),6)];n0=len(P);C={};er=0
    for c,n in Counter(tuple(int(v) for v in p[:3]) for f in F.values() for p in f[f[...,3]>0]).most_common():
        d=min(range(len(P)),key=lambda i:D2(c,P[i]));e=D2(c,P[d])
        if e<60 or len(P)>=len(PCH)-1:C[c]=d;er=max(er,e*(n>30))
        else:P.append(c);C[c]=len(P)-1
    if 'w1' not in F:F['w1']=F[q.split()[0]]
    out[k]=[''.join('%02x%02x%02x'%c for c in P[n0:]),{n:rle(f,C) for n,f in F.items()},{'w':q} if q else {}];print(k,n0,len(P),round(er),end=' | ')
t=MK+'\nfor(const[k,[c,F,O]]of Object.entries('+json.dumps(out,separators=(',',':'))+')){const D=NPD[k];D[0]+=c;Object.assign(D[1],F);D[2]={...D[2],...O}}\n';open(P79+'npb.js','w').write(js+t);print(len(t))
