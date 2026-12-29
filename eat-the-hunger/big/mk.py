# 커진 형태 → npb.js (npm.js 다음에 읽는다). 장면 이름: i w1..w8 A* U* 그리고 나머지는 늘린 것
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,re,subprocess,sys,numpy as np
from collections import Counter
from PIL import Image
from scipy import ndimage as nd
H=ROOT+''
PCH="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~"
exec(open('cfgb.py').read())
OLD=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm'),c=vm.createContext({});vm.runInContext(['npd','npd8','npd9','npd10','npm'].map(f=>fs.readFileSync('%sproto/'+f+'.js','utf8')).join('\\n')+';this.N=NPD',c);const o={};for(const k of %s)o[k]=c.N[k];console.log(JSON.stringify(o))"%(H,json.dumps(list(CFG)))]))
def dec(P,r):
    a=np.zeros((r[1],r[0],4),np.uint8);i=0
    for ch,n in re.findall(r'(\D)(\d*)',r[4]):
        v=PCH.index(ch);n=int(n or 1)
        if v:
            c=[int(P[v*6-6+z:v*6-4+z],16) for z in(0,2,4)]
            for q in range(i,i+n):a[q//r[0],q%r[0]]=(*c,255)
        i+=n
    return a,r[2],r[3]
def load(f,crop=None):
    a=np.array(Image.open(f).convert('RGBA'));a[a[...,3]<128]=0;a[...,3][a[...,3]>0]=255;return a
def clean(a,cut=()):
    # 흰 휘두른 자국과 떨어진 부스러기를 지운다. 붉은 망토와 맞닿은 흰 털은 남긴다
    r,g,b=[a[...,c].astype(int) for c in range(3)];on=a[...,3]>0;wh=on&(np.minimum(np.minimum(r,g),b)>150);red=on&(r>120)&(g<70)&(b<70)
    for x0,y0,x1,y1,m in cut:
        M=np.zeros_like(on);M[y0:y1,x0:x1]=1;a[M&(on if m=='all' else wh)]=0
    on=a[...,3]>0;wh&=on;L,n=nd.label(wh,np.ones((3,3)));R=nd.binary_dilation(red,np.ones((3,3)))
    for j in range(1,n+1):
        M=L==j
        if M.sum()>=3 and (M&R).sum()<2 and not (nd.binary_dilation(M,np.ones((3,3)))&on&~wh).sum()>M.sum()*1.2:a[M]=0
    L,n=nd.label(a[...,3]>0,np.ones((3,3)))
    if n:
        s=nd.sum(np.ones_like(L),L,range(1,n+1));m=int(np.argmax(s))+1
        for j in range(1,n+1):
            if j!=m and s[j-1]<14:a[L==j]=0
    return a
def rle(F,C):
    ys,xs=np.nonzero(F[...,3]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;L=[0 if not p[3] else 1+C[tuple(int(v) for v in p[:3])] for p in F[y0:y1,x0:x1].reshape(-1,4)];o='';i=0
    while i<len(L):
        j=i
        while j<len(L) and L[j]==L[i]:j+=1
        o+=PCH[L[i]]+(str(j-i) if j-i>1 else '');i=j
    return x0,y0,x1,y1,o
out={};SH=[]
for k,c in CFG.items():
    P0,S0,O0=OLD[k][:3];F={};s=c['s'];W=112;AX,AY=52,102
    def put(a,ax,ay):
        o=np.zeros((116,W,4),np.uint8);ys,xs=np.nonzero(a[...,3]);Y=ys-ay+AY;X=xs-ax+AX;m=(Y>=0)&(Y<116)&(X>=0)&(X<W);o[Y[m],X[m]]=a[ys[m],xs[m]];return o
    F['i']=put(clean(load(c['i'][0]),c.get('ci',())),*c['i'][1:])
    for i in range(1,9):F[f'w{i}']=put(clean(load(f"{c['w'][0]}_{i}.png"),c.get('cut',{}).get(f'w{i}',())),*c['w'][1:])
    for q in 'AU':
        n,ax,ay=c[q][:3]
        for i in c[q][3]:F[f'{q}{i}']=put(clean(load(f'{n}_{i}.png'),c.get('cut',{}).get(f'{q}{i}',())),ax,ay)
    for n,r in S0.items():
        if n in F or not isinstance(r,list) or re.match(r'[aAuUw]\d',n):continue
        a,ox,oy=dec(P0,r);im=Image.fromarray(a,'RGBA');m=np.array(im.resize((round(im.width*s),round(im.height*s)),0));F[n]=put(m,round(ox*s),round(oy*s))
    for n,q in c.get('x',{}).items():
        if q=='rot':
            m=Image.fromarray(F['i'],'RGBA');m=m.crop(m.getbbox()).rotate(90,expand=True,resample=0);F[n]=put(np.array(m),m.width//2,m.height)
        else:F[n]=F[q].copy()
    cnt=Counter(tuple(int(v) for v in p[:3]) for f in F.values() for p in f[f[...,3]>0]);P=[tuple(int(P0[i+j:i+j+2],16) for j in(0,2,4)) for i in range(0,len(P0),6)];C={};D=lambda a,b:(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11
    for q,_ in cnt.most_common():
        d=min(range(len(P)),key=lambda i:D(q,P[i])) if P else 0
        if P and (D(q,P[d])<c.get('tol',60) or len(P)>=len(PCH)-1):C[q]=d
        else:P.append(q);C[q]=len(P)-1
    R={}
    for n,f in F.items():x0,y0,x1,y1,o=rle(f,C);R[n]=[int(x1-x0),int(y1-y0),int(AX-x0),int(AY-y0),o]
    out[k]=[''.join('%02x%02x%02x'%p for p in P),R,{**O0,**c['o'],'nw':1,'big':s},*OLD[k][3:]];SH.append((k,F));print(k,len(P),{n:R[n][:4] for n in('i','w4','A8')})
open('npb.js','w').write('// 거인과 용: 크게 다시 그린 형태 (PixelLab). 장면을 통째로 바꾼다\nfor(const[k,v]of Object.entries('+json.dumps(out,separators=(',',':'))+'))NPD[k]=v;\n')
Z=2;S=Image.new('RGBA',(W*Z*10,116*Z*3*len(SH)),(74,92,84,255))
for r,(k,F) in enumerate(SH):
    for q,L in enumerate((['i']+[f'w{i}' for i in range(1,9)],[n for n in F if n[0]=='A']+[n for n in F if n[0]=='U'][:2],[n for n in F if n[0]=='U'][2:]+[n for n in F if n in('b0','b1','e0','h','d')])):
        for x,n in enumerate(L[:10]):S.alpha_composite(Image.fromarray(F[n],'RGBA').resize((W*Z,116*Z),0),(x*W*Z,(r*3+q)*116*Z))
S.save('_e.png')
