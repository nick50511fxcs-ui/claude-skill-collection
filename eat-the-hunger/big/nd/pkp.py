# 17종을 게임 자료로 묶는다: python3 pkp.py -> npn.js (NPD["x_"+k]=옛 그림, NPD[k]=새 그림) , 아이콘 보기 _ic.png
import sys;sys.argv=['x','n']
from pk import *
from multiprocessing import Pool
PCH="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~"
MT=[(90,16,25),(168,40,59),(216,96,107),(244,220,209)]
INF={q['k']:q for q in json.load(open('_info.json'))}
EO={'H':'E1 E1 E2 E2 E3 E4 E3 E4 E5 E4 E5 E6','A':'E1 E2 E3 E4 E3 E4 E5 E4 E5 E4 E5 E6','B':'E1 E2 E3 E4 E5 E4 E5 E4 E5 E5 E6 E6'}
Q={
'wyvern':dict(a='A1 A2 A3|A5 A6 A7 A8',b2='A2 A3 A3|A6 A7 A8 A8',c='U1 U2 U2 U3 U4 U5 U5|A5 A5 A6 A7 A8 A8',u='U1 U2 U3 U4 U5 U6 U6|A5 A6 A7 A7 A8 A8',b='A2 A3 A5 A6 A7 A8',h='A2',fly=1,f=(23,-51)),
'phantom':dict(a='U5 U6 U6|U7 U8 U8 U8',b2='U4 U5 U6|U7 U8 U8 U8',c='U1 U2 U3 U4 U5 U6 U6|U7 U7 U8 U8 U8 U8',u='U1 U3 U4 U6|U7 U7 U7 U7 U8 U8 U8 U8',b='U1 U5 U6 U7 U8 U8',h='U1',fly=1,bob=1,f=(-4,-41)),
'lich':dict(a='A4 A5 A6|A7 A8 A8 A8',b2='A5 A6 A6|A7 A8 A8 A8',c='A1 A2 A2 A3 A4 A5 A6|A7 A8 A8 A8 A8 A8',u='U1 U2 U3|U4 U5 U6 U7 U8 U7 U8 U7 U8',b='A4 A6 A7 A8 A8',h='U1',f=(2,-44)),
'frostgiant':dict(a='A4 A5 A6|A7 A8 A8 A8',b2='A3 A4 A6|A7 A8 A8 A8',c='U1 U1 U2 U2 U3 U3 U4|U6 U6 U7 U7 U8 U8',u='U1 U2 U3 U4|U6 U6 U7 U7 U7 U8 U8 U8',b='A4 A6 A7 A8 A8',h='U1',f=(4,-50)),
'drake':dict(a='A2 A3 A3|A4 A4 A8 A8',b2='A5 A6 A7|A8 A8 A4 A3',c='A3 A4 A5 A5 A6 A6 A7|A8 A8 A8 A4 A4 A3',u='U2 U3|U4 U5 U6 U7 U8 U1 U2 U3 U4 U5 U6 U7 U8',b='A3 A6 A7 A8 A4 A3',h='A2',f=(19,-57)),
'ifrit':dict(a='A3 A5 A6|A7 A8 A8 A8',b2='A4 A6 A6|A7 A8 A8 A8',c='A1 A2 A3 A3 A4 A5 A6|A7 A7 A8 A8 A8 A8',u='U1 U2 U4 U5|U6 U6 U7 U7 U6 U6 U7 U7',b='A4 A6 A7 A8 A8',h='A5',bob=1,f=(2,-46)),
'moonwolf':dict(a='A2 A3 A4|A5 A6 A7 A8',b2='A3 A4 A4|A6 A7 A8 A8',c='A1 A1 A2 A2 A3 A4 A4|A5 A6 A7 A7 A8 A8',u='U1 U2 U3|U4 U5 U6 U6 U7 U7 U8 U8',b='A2 A3 A6 A7 A8 A8',h='U2',f=(16,-34)),
'nightreaper':dict(a='A4 A5 A6|A7 A7 A8 A8',b2='A3 A5 A6|A7 A7 A8 A8',c='A1 A3 A4 A4 A5 A5 A6|A7 A7 A7 A8 A8 A8',u='U1 U2 U3|U4 U5 U6 U7 U8 U7 U8',b='A4 A6 A7 A8 A8',h='U1',f=(5,-39)),
'abyss':dict(a='A2 A3 A4|A5 A6 A7 A8',b2='A3 A4 A4|A6 A7 A8 A8',c='A1 A2 A2 A3 A3 A4 A4|A5 A5 A6 A7 A8 A8',u='U1 U2 U3|U4 U5 U6 U7 U4 U5 U6 U7',b='A3 A4 A5 A6 A7 A8',h='U1',f=(4,-49)),
'elderdragon':dict(a='A1 A2 A3|A5 A6 A7 A8',b2='A2 A3 A3|A6 A7 A8 A8',c='A1 A2 A2 A3 A3 A3 A4|A5 A5 A6 A7 A8 A8',u='U1 U2|U7 U8 U7 A3 U2 U7 U8 A3 U2 U7 U8 U2',b='A2 A3 A5 A6 A7 A8',h='A2',f=(21,-48)),
'worldwolf':dict(a='A1 A2 A3|A5 A6 A7 A8',b2='A2 A3 A4|A6 A7 A8 A8',c='A1 A2 A3 A3 A4 A4 A4|A5 A6 A6 A7 A8 A8',u='U1 U2 U3 U4|U5 U6 U6 U6 U6 U6',b='A2 A3 A5 A6 A7 A8',h='A2',f=(22,-33)),
'lastvanguard':dict(a='A4 A5 A5|A7 A8 A8 A8',b2='A3 A4 A6|A7 A8 A8 A8',c='U1 U2 U3 U3 U4 U4 U5|A7 A7 A8 A8 A8 A8',u='U1 U2 U3|U4 U5 U6 U7 U8 U6 U7 U8',b='A4 A5 A7 A8 A8',h='A1',f=(3,-45)),
'abysseye':dict(a='A4 A5 A6|A7 A7 A8 A8',b2='A3 A4 A6|A7 A7 A8 A8',c='A1 A2 A3 A4 A5 A6 A6|A7 A7 A8 A8 A8 A8',u='U1 U2 U3 U4|U5 U6 U6 U7 U7 U7 U7 U7',b='A4 A6 A7 A8 A8',h='U3',bob=1,fly=1,f=(0,-29)),
'eldertitan':dict(a='A5 A6 A7|A7 A8 A8 A8 A8 A8',b2='A8 A8 A8|A8 A8 A7 A6 A6 A6 A6',c='U1 U1 U2 U2 U3 U3 U4|U5 U5 U6 U6 U7 U8',u='U1 U2 U3 U4|U5 U5 U6 U6 U7 U7 U8 U8',b='A5 A7 A8 A8 A8',h='U1',f=(3,-55)),
'deathknight':dict(a='A3 A3 A4|A7 A7 A8 A8',b2='A3 A4 A5|A7 A7 A8 A8',c='A1 A2 A3 A3 A4 A4 A5|A6 A7 A7 A8 A8 A8',u='U1 U1 U3 U4|U5 U6 U6 U7 U7 U8 U8',b='A3 A5 A7 A8 A8',h='A2',f=(1,-44)),
'bonedragon':dict(a='A2 A3 A4|A7 A7 A8 A8',b2='A2 A3 A4|A7 A7 A8 A8',c='A2 A2 A3 A3 A4 A4 A4|A7 A7 A7 A8 A8 A8',u='U1 U2|U3 U4 U5 U6 U7 U8 U5 U6 U7 U8',b='A2 A3 A7 A7 A8 A8',h='A2',f=(22,-47)),
'demonking':dict(a='A2 A3 A4|A5 A6 A7 A8',b2='A2 A3 A4|A5 A6 A7 A8',c='A1 A2 A2 A3 A3 A4 A4|A5 A5 A6 A7 A8 A8 A8',u='U1 U2 U3|U4 U5 U6 U7 U8 U6 U7 U8',b='A2 A4 A5 A6 A7 A8',h='U1',bob=1,fly=1,f=(0,-48),f16=(0,-43)),
}
def meat(k,a,X,Y):
    r,g,b=rgb(a);on=a[...,3]>0;M=on&(r>195)&(r-g>140)&(r-b>120)&(g<112)
    if k in('ifrit','abyss'):M&=(g<45)&(b<60)
    H=np.zeros(on.shape,bool);x0,y0,x1,y1={'frostgiant':(4,-66,40,-4),'ifrit':(2,-56,34,-30),'abyss':(-6,-44,14,-22),'eldertitan':(-6,-60,40,-20)}[k];H[max(0,Y+y0):Y+y1,X+x0:X+x1]=1;M&=H
    L,c=nd.label(nd.binary_closing(M,K8)&on&H&(M|((r>g+60)&(r>b+40))),K8)
    for j in range(1,c+1):
        P=L==j
        if P.sum()<(4 if k=='abyss' else 9):continue
        up=np.roll(P,1,0);dn=np.roll(P,-1,0);ys,xs=np.nonzero(P);ym=ys.mean();xm=xs.mean()
        for y,x in zip(ys,xs):
            l=(a[y,x,:3]*W).sum()
            if l<34:continue
            i=1 if not dn[y,x] else 3 if (not up[y,x] and x<xm+1) else 2 if y<=ym+1 else 1;a[y,x,:3]=MT[i]
    return a
def reduce(L,N,fix=()):
    # 비슷한 색을 합쳐 N색 이하로. 많이 쓰인 색이 대표가 된다
    C=Counter(tuple(int(v) for v in p[:3]) for a in L for p in a[a[...,3]>0]);it=C.most_common();T=40
    while 1:
        P=[c for c in fix if c in C];A=np.array(P,float).reshape(-1,3)
        for c,n in it:
            if c in P:continue
            if len(A) and (((A-np.array(c))**2*W).sum(1)).min()<T:continue
            P.append(c);A=np.array(P,float)
            if len(P)>N:break
        if len(P)<=N:break
        T*=1.25
    U=np.array([c for c,_ in it],float);ix=((U[:,None]-A[None])**2*W).sum(-1).argmin(1);return P,{c:int(ix[i]) for i,(c,_) in enumerate(it)}
def rle(a,M,X,Y):
    ys,xs=np.nonzero(a[...,3]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;return [int(x1-x0),int(y1-y0),int(X-x0),int(Y-y0),enc(a[y0:y1,x0:x1],M)]
def enc(a,M):
    L=[1+M[tuple(int(v) for v in p[:3])] if p[3] else 0 for p in a.reshape(-1,4)];o='';i=0
    while i<len(L):
        j=i
        while j<len(L) and L[j]==L[i]:j+=1
        o+=PCH[L[i]]+(str(j-i) if j-i>1 else '');i=j
    return o
def one(k):
    o=S(k);q=Q[k];g=INF[k]['opt'].get('g') or {'deathknight':'B','bonedragon':'A','demonking':'B'}[k];e=EO[g]
    opt={'1':q['a'],'2':q['b2'],'3':q['c'],'u':q['u'],'b':q['b'],'nw':1}
    for t in('bob','fly'):
        if q.get(t):opt[t]=1
    if 'big' in INF[k]['opt']:opt['big']=INF[k]['opt']['big']
    use=['i']+['w%d'%i for i in range(1,9)]
    for t in('1','2','3','u','b'):use+=opt[t].replace('|',' ').split()
    use=list(dict.fromkeys(use));miss=[u for u in use+e.split() if u not in o];assert not miss,(k,miss)
    if g=='H':
        for u in set(e.split()):o[u]=(meat(k,*o[u]),)+o[u][1:]
    F={u:o[u] for u in use};F['h']=o[q['h']]
    a,X,Y=o['i'];ys,xs=np.nonzero(a[...,3]);c=np.rot90(a[ys.min():ys.max()+1,xs.min():xs.max()+1],1).copy();F['d']=(c,c.shape[1]//2,c.shape[0])
    ic=[]
    for w in(24,16):
        cx,cy=[v+z for v,z in zip((X,Y),q.get('f16',q['f']) if w<20 else q['f'])];t=np.zeros((w,w,4),np.uint8)
        for y in range(w):
            for x in range(w):
                v,z=cy-w//2+y,cx-w//2+x
                if 0<=v<a.shape[0] and 0<=z<a.shape[1]:t[y,x]=a[v,z]
        ic.append(t)
    P,M=reduce([f[0] for f in F.values()],74);E={u:o[u] for u in dict.fromkeys(e.split())};Pe,Me=reduce([f[0] for f in E.values()],74,MT if g=='H' else ())
    hx=lambda P:''.join('%02x%02x%02x'%c for c in P);D={u:rle(*((f[0],M)+tuple(f[1:]))) for u,f in F.items()};D.update({u:rle(f[0],Me,f[1],f[2]) for u,f in E.items()});opt.update(e=e,g=g,ep=hx(Pe))
    return k,[hx(P),D,opt,[enc(t,M) for t in ic]],(len(P),len(Pe),D['i'][:4],max(v[0] for v in D.values()),max(v[1] for v in D.values())),ic
if __name__=='__main__':
    out={};T=Image.new('RGB',(17*26*4,2*26*4),(60,70,76))
    with Pool(4) as p:
        for i,(k,r,m,ic) in enumerate(p.imap(one,KS)):
            out[k]=r;print(k,m,len(json.dumps(r)))
            for j,t in enumerate(ic):z=Image.fromarray(t);z=z.resize((z.width*4,z.height*4),0);T.paste(z,(i*104+4,j*104+4),z)
    T.save('_ic.png')
    js='// 6차부터의 새 디자인(PixelLab): 필드 몬스터와 겹치던 주인공 17종. 필드 몬스터는 옛 그림("x_" 이름)을 그대로 쓴다\n{const ND='+json.dumps(out,separators=(',',':'))+';for(const k in ND){NPD["x_"+k]=NPD[k];NPD[k]=ND[k]}}\n'
    open('npn.js','w').write(js);open(R+'proto79/npn.js','w').write(js);print(len(js))
