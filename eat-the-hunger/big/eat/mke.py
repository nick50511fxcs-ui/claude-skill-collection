# python3 mke.py [형태,..] : 포식 장면을 다듬어 npe.js로. 고기 색은 표시용 네 색(MT)으로 바꿔 두고, 게임이 먹는 상대에 맞춰 다시 칠한다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import json,sys,os,re,numpy as np
from PIL import Image
from scipy import ndimage as nd
R=ROOT+'';os.chdir(R+'big/eat');sys.path[:0]=[R+'big/eat',R+'big']
from eseq import SEQ,CUT,MX,MV,REDM,DT,PT,AL,OV
from eform import MC,F as EF
import subprocess
K8=np.ones((3,3));W=np.array([.3,.59,.11]);MT=[(90,16,25),(168,40,59),(216,96,107),(244,220,209)]
ks=sys.argv[1].split(',') if len(sys.argv)>1 else list(SEQ)
PCH=None
import importlib;mk2=importlib.import_module('mk2');PCH=mk2.PCH
def near(c,P):
    d=((np.array(P)-np.array(c))**2*W).sum(1);i=int(d.argmin());return i,float(d[i])
def rle(o):
    return re.sub(r'((\D)\2*)',lambda m:m[2]+(str(len(m[1])) if len(m[1])>1 else ''),o) if 0 else ''.join(ch+(str(n) if n>1 else '') for ch,n in runs(o))
def runs(o):
    L=[]
    for ch in o:
        if L and L[-1][0]==ch:L[-1][1]+=1
        else:L.append([ch,1])
    return L
def one(k):
    g,sq=SEQ[k];fx=json.load(open(f'{k}_e0.json'));P=[];use=list(dict.fromkeys(sq.split()));fr={};log=[];KEEP={}
    base=np.array(Image.open(f'{k}_e0.png').convert('RGBA'));bp=np.unique(base[base[...,3]>0][:,:3],axis=0).astype(int)
    bL,bc=nd.label(base[...,3]>127,K8);bs=sorted(nd.sum(base[...,3]>127,bL,range(1,bc+1)))[:-1];bdet=DT.get(k,max(3,min(bs)) if bs else 0);mc='r' if k in REDM else MC.get(k,'r')
    def key(a):
        r,gg,b=[a[...,q].astype(int) for q in range(3)]
        if k=='rakshasa':return (gg>r-40)&(gg>b+90)&(gg>120)
        if k=='elemental':return (gg>=r-8)&(gg>b+12)
        if k=='ifrit':return (gg>r-75)&(gg>b+90)&(r>120)&(b<90)
        return (r>gg+45)&(r>b+25) if mc=='r' else ((gg>b+45)&(gg>r+8)&(gg>95) if k!='oni' else (gg>r+20)&(gg>b-40)) if mc=='g' else (r>gg+60)&(b>gg+25)
    for u in use:
        sd,i=u.split('.');a=np.array(Image.open(f'{k}_e_{sd}_{i}.png' if i!='0' else f'{k}_e0.png').convert('RGBA'));dx,dy=MV.get(f'{k}_{u}',(0,0));a=np.array(Image.fromarray(a).transform((80,80),Image.AFFINE,(1,0,-dx,0,1,-dy)));on=a[...,3]>127;a[~on]=0
        if k in OV:
            # 사라지는 번개는 지우고, 원래 그림의 번개를 장면마다 한 칸씩 흔들어 다시 얹는다
            G=lambda q:(q[...,3]>127)&(q[...,0].astype(int)>150)&(q[...,0].astype(int)-q[...,2]>70)&(q[...,1].astype(int)>90)
            if u!='0':
                on&=~(G(a)|((a[...,:3].min(-1)>232) if k=='thunderhead' else np.zeros(on.shape,bool)));on&=~(nd.binary_dilation(G(a),K8)&(a[...,:3].max(-1)<60)&~nd.binary_opening(on,K8))
                L0,c0=nd.label(on,K8);on=L0==(int(np.argmax(nd.sum(on,L0,range(1,c0+1))))+1);a[~on]=0
        if k in AL and u!='0':
            bt=lambda q:int(np.where(q.any(1))[0].max());b0=base[...,3]>127
            if k in OV:b0=nd.binary_opening(b0&~G(base),K8)
            d=bt(b0)-bt(nd.binary_opening(on,K8) if k in OV else on)+AL[k].get(u,0);a=np.roll(a,d,0);on=np.roll(on,d,0)
        if k in OV and u!='0':
            dx,dy=OV[k].get(u,(0,0));g0=np.roll(np.roll(G(base),dy,0),dx,1);b1=np.roll(np.roll(base,dy,0),dx,1);a[g0]=b1[g0];on|=g0
        on0=on.copy();far=np.zeros(on.shape,bool);far[on]=[near(c,bp)[1]>260 for c in a[on][:,:3].astype(int)]
        for x0,y0,x1,y1,m in CUT.get(f'{k}_{u}',()):
            M=np.zeros(on.shape,bool);M[y0:y1,x0:x1]=1;Q=a.astype(int);on&=~(M&(far if m=='far' else (Q[...,:3].min(-1)>150) if m=='white' else ((Q[...,1]>Q[...,0]+14)&(Q[...,2]>140)) if m=='cy' else ((Q[...,0]>Q[...,2]+85)&(Q[...,0]>150)) if m=='fire' else (Q[...,0]>Q[...,1]+35)&(Q[...,0]>Q[...,2]+15) if m=='red' else True))
        for x0,y0,x1,y1,c in PT.get(f'{k}_{u}',()):
            M=np.zeros(on.shape,bool);M[y0:y1,x0:x1]=1;M&=on&((a[...,:3]*np.array([.3,.59,.11])).sum(-1)<95);a[M,:3]=c
        # 지운 자리에 남은 한 점짜리 선 지우기
        if (on0&~on).any():
            Z=nd.binary_dilation(on0&~on,K8,iterations=3)
            for _ in range(6):
                nb=nd.convolve(on.astype(int),np.array([[0,1,0],[1,0,1],[0,1,0]]),mode='constant');on&=~(Z&(nb<=1))
        # 떨어진 물방울, 핏방울 지우기
        L,c=nd.label(on,K8)
        if c>1:
            s=nd.sum(on,L,range(1,c+1));m=int(np.argmax(s))+1;keep=L==m;ne=nd.binary_dilation(keep,K8,iterations=3)
            for j in range(1,c+1):
                M=L==j
                if j==m:continue
                if g=='H' and s[j-1]>=9 and (key(a)&M).sum()>=5 and (ne&M).any():keep|=M
                elif bdet and s[j-1]>=bdet and (M&far).sum()<s[j-1]*.4:keep|=M
            on=keep
        far&=on;meat=np.zeros(on.shape,bool)
        if g=='H':
            mx=MX.get(f'{k}_{u}',MX.get(k))
            r,gg,b=[a[...,q].astype(int) for q in range(3)];far=(far|key(a))&on if k in('elemental','abyss') else far;red=on&far&key(a)
            if mx and mc!='r':red[:,:mx]=0
            elif mx:red=on&(r>gg+90)&(r>b+70)&(abs(gg-b)<45);red[:,:mx]=0;far=far|red
            L,c=nd.label(nd.binary_closing(red,K8)&on,K8)
            for j in range(1,c+1):
                M=L==j
                if (M&red).sum()>=(9 if mc=='r' else 2) and not(mx and np.where(M)[0].min()>50 and np.where(M)[1].max()<mx+6):
                    y,x=np.where(M);x0,x1,y0,y1=x.min(),x.max(),y.min(),y.max();Z=np.zeros(on.shape,bool);Z[y0:y1+1,x0:x1+1]=1;meat|=(nd.binary_dilation(M,K8)&far&on&Z)
            log.append((u,int(meat.sum())))
        if mc!='r' and meat.any():
            lu=(a[...,:3]*np.array([.3,.59,.11])).sum(-1);ln=meat&(lu<62);med=np.median(lu[meat&~ln]) if (meat&~ln).any() else 0;up=np.roll(meat&~ln,1,0);dn=np.roll(meat&~ln,-1,0)
            for y,x in zip(*np.where(meat&~ln)):a[y,x,:3]=MT[1 if lu[y,x]<med-26 or not dn[y,x] else 3 if lu[y,x]>med+24 or (not up[y,x] and lu[y,x]>=med) else 2]
        else:
          for y,x in zip(*np.where(meat)):
              c=a[y,x,:3].astype(int);l=c[0]*.3+c[1]*.59+c[2]*.11
              if l>=34:a[y,x,:3]=MT[1 if l<78 else 2 if l<185 else 3]
        KEEP[u]=(a,on,meat)
    # 색판: 고기 색이 먼저, 그다음 많이 쓰인 색부터
    from collections import Counter
    cnt=Counter(tuple(int(v) for v in c) for a,on,_ in KEEP.values() for c in a[on][:,:3]);P=[c for c in MT if c in cnt] if g=='H' else []
    for c,_ in cnt.most_common():
        if c in P:continue
        d=near(c,P)[1] if P else 1e9
        if d>=40 and len(P)<len(PCH)-1:P.append(c)
    for u,(a,on,meat) in KEEP.items():
        o=np.full(on.shape,-1,int)
        for y,x in zip(*np.where(on)):o[y,x]=near(tuple(int(v) for v in a[y,x,:3]),P)[0]
        ys,xs=np.where(on);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
        fr['E'+str(use.index(u)+1)]=[int(x1-x0),int(y1-y0),int(fx-x0),int(74-y0),rle(''.join(PCH[v+1] for v in o[y0:y1,x0:x1].ravel()))]
    return k,[''.join('%02x%02x%02x'%c for c in P),fr,' '.join('E'+str(use.index(u)+1) for u in sq.split()),g],('색',len(P),[q for _,q in log])
if __name__=='__main__':
  from multiprocessing import Pool
  OUT={}
  with Pool(4) as po:
    for k,v,l in po.imap(one,ks):OUT[k]=v;print(k,v[3],*l)
  json.dump(OUT,open('_npe.json','w'))
  open('npe.js','w').write('// 포식 동작(PixelLab): [색판, 장면, 순서, 묶음]\nfor(const[k,[c,F,e,g]]of Object.entries('+json.dumps(OUT,separators=(',',':'))+")){const D=NPD[k];Object.assign(D[1],F);D[2]={...D[2],e,g,ep:c}}\n")
