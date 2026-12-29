# 85종 다듬기와 장면 자동 고르기. python3 pk85.py sheet 출력 형태.. : 고른 장면을 한 줄씩
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys,os,json,numpy as np
R=ROOT+''
_a=sys.argv;sys.argv=['x','n'];sys.path.insert(0,R+'big/nd')
import pk;from pk import ld,comps,fill,cut,rgb,K8,nd
from PIL import Image,ImageDraw
os.chdir(R+'big/ne');sys.path.insert(0,R+'big/ne');sys.argv=_a
import t85
KS=list(t85.T);INF={q['k']:q for q in json.load(open('_info85.json'))}
SD={}   # 다시 뽑은 것: '형태_동작':씨앗
KEEP={} # 떨어진 조각을 남길 크기
CUT={}  # 형태:[(장면들,(x0,y0,x1,y1),조건)]
OV={}   # 고르기 손보기: 형태:{'1':..}
FP={}   # 얼굴 자리
exec(open('fix85.py').read()) if os.path.exists('fix85.py') else None
def base(k):
    a=ld(k+'_new.png');y,x=np.nonzero(a[...,3]);x0=x.min();x1=x.max()+1;return a,int(x0+(x1-x0)//2),int(y.max()+1)
def S(k):
    o={'i':base(k)}
    n0=(o['i'][0][...,3]>0).sum()
    for m,n,c in(('w',8,'w'),('a',8,'A'),('u',8,'U'),('e',8,'E')):
        s=SD.get(k+'_'+m,1);X,Y=json.load(open(f'M_{k}_{m}_{s}_f.json'))[:2]
        for i in range(1,n+1):
            f=f'M_{k}_{m}_{s}_{i}.png'
            if not os.path.exists(f):continue
            q=c+str(i);a=ld(f)
            for qs,bx,cf in CUT.get(k,()):
                if q in qs.split():cut(a,tuple(max(0,v) for v in(bx[0]+X,bx[1]+Y,bx[2]+X,bx[3]+Y)),cf(a))
            a=comps(a,KEEP.get(k,max(16,n0*.012)));fill(a);o[q]=(a,int(X),int(Y))
    return post(k,o)
def fwd(t):
    a,X,Y=t;y,x=np.nonzero(a[...,3]);return np.percentile(x,97)-X+(x.mean()-X)*1.5
def picks(k,o):
    f=[fwd(o['A%d'%i]) for i in range(1,9)];b=min(range(0,7),key=lambda i:f[i]);mx=max(f[b:]);mn=f[b]
    s=next(i for i in range(b,8) if f[i]>=mn+(mx-mn)*.72)
    if s==7 and f[6]-mn>(mx-mn)*.5:s=6
    if s<2:s=2
    W=['A%d'%(i+1) for i in range(0,s)];F=['A%d'%(i+1) for i in range(s,8)]
    p=lambda L,n:[L[round(i*(len(L)-1)/(n-1))] for i in range(n)] if n>1 else L[-1:]
    w3=W[-3:] if len(W)>=3 else [W[0]]*(3-len(W))+W;f4=(F+[F[-1]]*4)[:4] if len(F)>=3 else F+[F[-1]]*(4-len(F))
    H=[o['U%d'%i] for i in range(1,9)]
    r={'1':' '.join(w3)+'|'+' '.join(f4),'2':' '.join(([W[-min(len(W),4)]]+w3[-2:]))+'|'+' '.join(f4),'3':' '.join(p(W,7))+'|'+' '.join(p(F,6) if len(F)>2 else (F+[F[-1]]*6)[:6]),'u':'U1 U2 U3|U4 U5 U6 U7 U8 U7 U8 U7 U8','b':' '.join([W[0],W[-1]]+p(F,4)),'h':'A1','s':s+1}
    r.update(OV.get(k,{}));return r
def sheet(out,ks,Z=2):
    rows=[]
    for k in ks:
        o=S(k);P=picks(k,o);L=['i']+['A%d'%i for i in range(1,9)]+['U2','U5','U8']+['E2','E4','E6'];rows.append((k,o,P,L))
    im=[]
    for k,o,P,L in rows:
        B=[(x.min()-X,x.max()+1-X,y.min()-Y,y.max()+1-Y) for a,X,Y in[o[q] for q in L if q in o] for y,x in[np.nonzero(a[...,3])]]
        x0=min(b[0] for b in B)-1;x1=max(b[1] for b in B)+1;y0=min(b[2] for b in B)-1;y1=max(b[3] for b in B)+2;h=y1-y0
        ws=[]
        for q in L:
            a,X,Y=o.get(q,o['E%d'%max(i for i in range(1,9) if 'E%d'%i in o)]);xs=np.nonzero(a[...,3])[1];ws.append((q,a,X,Y,xs.min()-X,xs.max()+1-X))
        W=sum(w[5]-w[4]+4 for w in ws);t=Image.new('RGB',(W*Z,h*Z),(112,134,126));g=ImageDraw.Draw(t);px=0
        for q,a,X,Y,l,r in ws:
            m=Image.new('RGBA',(r-l+4,h));m.paste(Image.fromarray(a),(2-l-X,-y0-Y));m=m.resize((m.width*Z,h*Z),0);t.paste(m,(px*Z,0),m);hit=q[0]=='A' and int(q[1])==P['s'];g.text((px*Z+2,1),q+('*' if hit else ''),fill=(255,90,70) if hit else (255,240,90));px+=r-l+4
            g.line([(px*Z,0),(px*Z,h*Z)],fill=(90,110,104))
        g.text((2,h*Z-11),k+' '+INF[k]['n']*0,fill=(255,255,255));im.append(t)
    T=Image.new('RGB',(max(t.width for t in im),sum(t.height+2 for t in im)),(40,50,50));y=0
    for t in im:T.paste(t,(0,y));y+=t.height+2
    T.save(out);print(T.size)
if __name__=='__main__' and sys.argv[1]=='sheet':sheet(sys.argv[2],sys.argv[3:])
