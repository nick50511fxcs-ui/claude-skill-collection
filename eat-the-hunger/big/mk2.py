# 새로 그린 형태 모두 → npb.js. 오거 로드는 앞서 만든 것(npb_og.js)을 그대로 넣는다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,re,subprocess,sys,os
from collections import Counter
from multiprocessing import Pool
from cl import *
from seq import S as SQ,SD
from ext import S as SL
from rsall import TI,SC
from tw import twin
H=ROOT+'';PCH="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~"
W,HH,AX,AY=150,130,70,112
def put2(a,ax,ay):
    o=np.zeros((HH,W,4),np.uint8);ys,xs=np.nonzero(a[...,3]);Y=ys-ay+AY;X=xs-ax+AX;m=(Y>=0)&(Y<HH)&(X>=0)&(X<W);o[Y[m],X[m]]=a[ys[m],xs[m]];return o
def rle(F,C):
    ys,xs=np.nonzero(F[...,3]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;L=[0 if not p[3] else 1+C[tuple(int(v) for v in p[:3])] for p in F[y0:y1,x0:x1].reshape(-1,4)];o='';i=0
    while i<len(L):
        j=i
        while j<len(L) and L[j]==L[i]:j+=1
        o+=PCH[L[i]]+(str(j-i) if j-i>1 else '');i=j
    return [int(x1-x0),int(y1-y0),int(AX-x0),int(AY-y0),o]
OLD=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm'),c=vm.createContext({});vm.runInContext(['npd','npd8','npd9','npd10','npm'].map(f=>fs.readFileSync('%sproto/'+f+'.js','utf8')).join('\\n')+';this.N=NPD',c);const o={};for(const k of %s)o[k]=[c.N[k][0],c.N[k][3]||null];console.log(JSON.stringify(o))"%(H,json.dumps(list(SQ)))]))
def scenes(k):
    c=SQ[k];need=set(re.findall(r'[AUPQ]\d',' '.join(str(v) for v in c.values())));F={}
    b=ld(B+f'F_{k}.png');b=clean(k,'i',b) if k in('eldertitan',) else b
    F['i']=put2(b,44+OX.get(k,0),yb(k)[3])
    for q in 'wAUPQ':
        for i in range(1,9):
            n=f'{q}{i}'
            if q!='w' and n not in need:continue
            F[n]=put2(*frame(k,q,SD.get(f'{k}_{q.lower()}',11),i))
    if k=='twin':twin(F,AX,AY)
    return F
def one(k):
    c=SQ[k];F=scenes(k);x=dict(zip(('h','b0','b1','e0','e1'),c['x'].split()))
    if k in SL and k!='obsidian':m=Image.fromarray(F[x['h']] if x['h'] in F else F['i'],'RGBA');m=m.crop(m.getbbox());m=m.resize((round(m.width*1.18),max(8,round(m.height*.5))),0)
    else:m=Image.fromarray(F['i'],'RGBA');m=m.crop(m.getbbox()).rotate(90,expand=True,resample=0)
    F['d']=put2(np.array(m),m.width//2,m.height)
    cnt=Counter(tuple(int(v) for v in p[:3]) for f in F.values() for p in f[f[...,3]>0]);P=[];C={};fc=OLD[k][1];hexs=lambda v:OLD[k][0][v*6-6:v*6];
    if fc:
        for z in fc:
            for ch,_ in re.findall(r'(\D)(\d*)',z):
                v=PCH.index(ch)
                if v:
                    q=tuple(int(hexs(v)[j:j+2],16) for j in(0,2,4))
                    if q not in P:P.append(q)
        fc=[''.join(PCH[0 if not PCH.index(ch) else 1+P.index(tuple(int(hexs(PCH.index(ch))[j:j+2],16) for j in(0,2,4)))]+n for ch,n in re.findall(r'(\D)(\d*)',z)) for z in fc]
    n0=len(P);D=lambda a,b:(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11
    for q,_ in cnt.most_common():
        d=min(range(len(P)),key=lambda i:D(q,P[i])) if P else 0
        if P and (D(q,P[d])<55 or len(P)>=len(PCH)-1):C[q]=d
        else:P.append(q);C[q]=len(P)-1
    R={n:rle(f,C) for n,f in F.items()}
    for n,q in x.items():R[n]=R[q]
    O={'1':c['a'],'2':c['two'],'3':c['thr'],'u':c['u'],**{q:c[q] for q in 'bwn' if q in c},'nw':1,'big':SC[TI[k]] if k in TI else 1}
    return k,[''.join('%02x%02x%02x'%p for p in P),R,O]+([fc] if fc else []),len(P)-0,
if __name__=='__main__':
    KS=sys.argv[1].split(',') if len(sys.argv)>1 else list(SQ);out={}
    with Pool(2) as p:
        for k,v,n in p.map(one,KS,chunksize=2):out[k]=v;print(k,n,v[1]['i'][:4],end=' | ')
    js='// 다시 그린 형태(PixelLab): 큰 몸, 걷기, 공격, 고유 스킬. 장면을 통째로 바꾼다. 네 번째 자리(먼 뒷모습)와 깃발은 예전 것을 잇는다\nfor(const[k,v]of Object.entries('+json.dumps(out,separators=(',',':'))+")){const O=NPD[k][2];for(const q of['fly','s','bob'])if(O[q]!==undefined)v[2][q]=O[q];NPD[k]=v}\n"
    open('npb2.js','w').write(js);print(len(js))
