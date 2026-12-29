# python3 pack.py : 다듬은 장면을 게임 자료로 → proto79/npb.js 끝에 붙인다(예전 장면, 고유 스킬, 먹기는 그대로)
import re,subprocess,sys
from collections import Counter
from multiprocessing import Pool
from fix import *
from seq18 import S
from old import fixed,XK
FX=fixed()
P79=H+'proto79/';MK='\n// 슬라임 18종(v80): 걷기, 서 있기, 맞기, 쓰러짐과 여덟 종의 공격'
js=open(P79+'npb.js').read().split(MK)[0];PCH="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~"
OLD=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm'),c=vm.createContext({});vm.runInContext(['npd','npd8','npd9','npd10','npm','npb'].map(f=>fs.readFileSync('%s'+f+'.js','utf8').split(%s)[0]).join('\\n')+';this.N=NPD',c);const o={};for(const k of %s)o[k]=[c.N[k][0],c.N[k][2],Object.keys(c.N[k][1]),c.N[k][1].i.slice(0,4)];console.log(JSON.stringify(o))"%(P79,json.dumps(MK),json.dumps(K+XK))]))
D2=lambda a,b:(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11
def rle(a,C):
    ys,xs=np.nonzero(a[...,3]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;L=[0 if not p[3] else 1+C[tuple(int(v) for v in p[:3])] for p in a[y0:y1,x0:x1].reshape(-1,4)];o='';i=0
    while i<len(L):
        j=i
        while j<len(L) and L[j]==L[i]:j+=1
        o+=PCH[L[i]]+(str(j-i) if j-i>1 else '');i=j
    return [int(x1-x0),int(y1-y0),int(36-x0),int(74-y0),o]
def new(k,o1,o2):
    F=make(k);q=S[k];O={'w':q.get('w','w1 w2 w3 w4 w5 w6 w7 w8'),'n':q['n']}
    if 'a' in q:O.update({'1':q['a'],'2':q['two'],'3':q['thr']})
    A=O.get('3',o2['3']).split('|');p,r=[z.split() for z in A];O['b']=' '.join([p[-2],p[-1]]+list(dict.fromkeys(r))[:4])
    need=set(re.findall(r'[A-Za-z]\d*',' '.join(O.values())))|{'h','d'};R={n:F[n] for n in F if n in need and (n!='i' or k in('rotqueen','slimecity'))};mis=[n for n in need if n not in F and n not in o1];assert not mis,(k,mis);cl=[n for n in R if n in o1 and n!='i'];assert not cl,(k,'겹침',cl)
    return R,O
def one(k):
    fx=FX.get(k,{});o0,o2,o1,oi=OLD[k];R={};O={}
    if k in S:R,O=new(k,o1,o2)
    assert all(n in o1 for n in fx);R.update(fx)
    P=[tuple(int(o0[i+j:i+j+2],16) for j in(0,2,4)) for i in range(0,len(o0),6)];n0=len(P);C={};cnt=Counter(tuple(int(v) for v in p[:3]) for f in R.values() for p in f[f[...,3]>0]);er=0
    for c,n in cnt.most_common():
        d=min(range(len(P)),key=lambda i:D2(c,P[i]));e=D2(c,P[d])
        if e<70 or len(P)>=len(PCH)-1:C[c]=d;er=max(er,e*(n>30))
        else:P.append(c);C[c]=len(P)-1
    return k,''.join('%02x%02x%02x'%c for c in P[n0:]),{n:rle(f,C) for n,f in R.items()},O,(n0,len(P),round(er),len(R))
if __name__=='__main__':
    out={}
    with Pool(4) as po:
        for k,c,F,O,l in po.imap(one,K+XK):out[k]=[c,F,O];print(k,*l,end=' | ')
    t=MK+'. 앞 장면 자료에 더한다\nfor(const[k,[c,F,O]]of Object.entries('+json.dumps(out,separators=(',',':'))+')){const D=NPD[k];D[0]+=c;Object.assign(D[1],F);D[2]={...D[2],...O}}\n'
    open(P79+'npb.js','w').write(js+t);print('\n더한 크기',len(t))
