import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'tz/fin.py').read())
import re
st('shadowlord',c='f');st('reaper',f='c')
B0=ROOT+'';PC=re.search(r'const PCH="([^"]+)"',open(B0+'proto80/pic.js').read()).group(1);PAL=json.load(open(B0+'tz/pal.json'))
def fix(k,q,m):
    a=np.array(m);h,w=a.shape[:2];ys,xs=np.where(a[...,3]>0);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
    if k=='archdemon' and q in'ae':rub(a,lambda R,G,B,X,Y:(X>x0+(x1-x0)*.62)&(Y<y0+(y1-y0)*.2)&(X>x1-34))
    if k=='underking' and q in'ae':rub(a,lambda R,G,B,X,Y:(X<x0+(x1-x0)*.6)&(Y<y0+(y1-y0)*.34)&(B>120)&(B>R+50))
    if k=='bonewarlord' and q=='d':rub(a,lambda R,G,B,X,Y:(Y>=y1-3)&(abs(R-G)<14)&(abs(G-B)<20)&(R>60))
    if k=='dullahan' and q in'aeb':
        A=a[...,3]>0;R,G,B=[a[...,i].astype(int) for i in range(3)];g=(G>150)&(G>R+40)&(B<170)&A;lab,n=ND.label(g,S8);sz=ND.sum(g,lab,range(1,n+1));H=lab==int(np.argmax(sz))+1
        F_=ND.binary_fill_holes(ND.binary_closing(H,S8,2))&~H&A;a[F_,:3]=(70,214,84)
    return clean2(a)
def clean2(a):
    A=a[...,3]>0;lab,n=ND.label(A,S8);sz=ND.sum(A,lab,range(1,n+1))
    for i in range(1,n+1):
        if sz[i-1]<3 and i!=int(np.argmax(sz))+1 and 0:a[lab==i]=0
    return a
def place(k,q,a):
    f=feet(a,k,{'h1':'a','h2':'c','h3':'c'}.get(q,q));h=min(hgt(k)[0],80);w=f[1]-f[0];mid=(f[0]+f[1])/2;ys,xs=np.where(a[...,3]>0)
    if k=='eldertitan' and q in'cf':mid=xs.min()+ (62-0)*.8+ 0;mid=f[0]+50
    dx={'a':0,'e':-2,'b':0,'d':.14*h,'c':.17*h,'f':.15*h,'h1':-.1*h,'h2':.13*h,'h3':.17*h}[q]
    if k in SW:dx={'b':0,'d':.05*h,'c':.07*h,'f':.07*h}[q]
    if w<16 and q in'aeb':dx=-.09*h
    return xs.min(),ys.min(),xs.max()+1,ys.max()+1,mid-dx
def W(s):
    o=[]
    for t in s.split():
        q,_,n=t.partition('*');o+=['Y'+q]*int(n or 1)
    return ' '.join(o)
SEQ={'1':W('a*3 e*7 b*2')+'|'+W('d c*2 f*4'),'1c':W('f*3 a*2 e*5 b*2')+'|'+W('d c*2 f*4'),'2':W('f*3 c*9')+'|'+W('d b*6'),'3':W('b*1 a*2 e*5 b*4')+'|'+W('d c*3 f*3')}
st('firegiant',h1='u1',h2='m',h3='u3',a='u1',e='u1',b='vb',d='vd',c='c',f='c');st('general',h1='u1',h2='m',h3='t3',a='u1',e='a2',f='c');st('reaper',h1='a4',h2='m',h3='c',a='a4')
# 이어 그린 휘두르기: x=1타, y=2타. 판 안의 발 가운데(cx)를 모든 장면에 똑같이 써서 발이 미끄러지지 않는다
CLIP={k:{'x':118} for k in('firegiant','general','reaper')}   # 두 손 장면(rig/comp.py): 모든 장면이 같은 기준점
USE={k:' '.join('x%d'%i for i in range(15)) for k in CLIP}
_S={'1':('x0*7 x1*3 x2','x3 x4*2 x5*7'),'2':('x5*2 x6*5 x7*2','x8 x9*2 x10*7'),'3':('x10*2 x11*3 x12*5 x13','x14*9')}
SW={k:_S for k in CLIP}
MID=SW
def csrc(k,q):return Image.open(D+f"{k}_W_{q[1:]}.png").convert('RGBA')
def cbox(k,q,a):
    ys,xs=np.where(a[...,3]>0);return xs.min(),ys.min(),xs.max()+1,ys.max()+1,CLIP[k][q[0]]
def rle(j):
    o='';i=0;N=j.tolist()
    while i<len(N):
        e=i
        while e<len(N) and N[e]==N[i]:e+=1
        o+=PC[N[i]]+(str(e-i) if e-i>1 else '');i=e
    return o
def extra(PA,wt):
    # 백골 장수: 서기, 걷기, 포식, 고유 스킬 장면도 공격과 같은 양날 도끼 (rig/ax2.py)
    Z=np.load(B0+'tz/rig/x2.npz');ep=json.load(open(B0+'tz/rig/npd0.json'))['general'][2]['ep'];EP=np.array([[int(ep[i+j:i+j+2],16) for j in(0,2,4)] for i in range(0,len(ep),6)]);R={}
    for q in Z.files:
        a=Z[q];ys,xs=np.where(a[...,3]>0);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;c=a[y0:y1,x0:x1];v=c[...,:3].reshape(-1,3).astype(int);P=EP if q[0]=='E' else PA;j=((v[:,None]-P[None])**2*wt).sum(2).argmin(1)+1;j[c[...,3].ravel()==0]=0;R[q]=[int(x1-x0),int(y1-y0),int(90-x0),int(170-y0),rle(j)]
    return R
def one(k):
    I={q:np.array(clean(k,q,src(k,q))) for q in(['b','d','c','f'] if k in SW else['a','e','b','d','c','f'])};I={q:fix(k,q,Image.fromarray(a)) for q,a in I.items()}
    if k in SW:
        for q in USE[k].split():I[q]=np.array(csrc(k,q))
    hx=PAL[k][0];P0=[tuple(int(hx[i+j:i+j+2],16) for j in(0,2,4)) for i in range(0,len(hx),6)]
    al=np.concatenate([a[a[...,3]>0][:,:3] for a in I.values()]).astype(int);wt=np.array([3,4,2]);room=len(PC)-1-len(P0);add=[]
    for _ in range(room):
        PA=np.array(P0+add);d=((al[:,None]-PA[None])**2*wt).sum(2).min(1);bad=al[d>900]
        if len(bad)<25:break
        u,c=np.unique(bad//12,axis=0,return_counts=True);s=bad[(bad//12==u[c.argmax()]).all(1)];add.append(tuple(int(v) for v in s.mean(0).round()))
    PA=np.array(P0+add);G={};er=n=0;ext=None
    for q,a in I.items():
        x0,y0,x1,y1,ox=place(k,q,a) if q[0] not in'xy' else cbox(k,q,a);yb=y1 if q[0] not in'xy' else 137;c=a[y0:y1,x0:x1];h,w=c.shape[:2];v=c[...,:3].reshape(-1,3).astype(int);d=((v[:,None]-PA[None])**2*wt).sum(2);j=d.argmin(1)+1;j[c[...,3].ravel()==0]=0;er+=np.sqrt(d.min(1)[j>0]).sum();n+=(j>0).sum()
        o=rle(j)
        G['Y'+q]=[int(w),int(h),int(round(ox-x0)),int(yb-y0),o]
    if k=='general':G.update(extra(PA,wt))
    t=G['Yx14' if k in SW else 'Yc'];tip=t[0]-t[2];h=min(hgt(k)[0],80);hc=round(.9*h);gx=round(tip*.9);R=round(min(98,math.hypot(gx,hc)*.77))
    return k,G,''.join('%02x%02x%02x'%c for c in add),[4,hc,R,gx],round(er/n,1),len(add),G['Yb'][1]
def seq(k):
    if k not in MID:return SEQ
    r={n:W(a)+'|'+W(b) for n,(a,b) in SW[k].items()};r['sd']=1;return r
if __name__=='__main__':
    from multiprocessing import Pool
    out={};T={}
    with Pool(4) as p:
        for k,G,add,t,er,na,bh in p.imap(one,list(F)):out[k]=[G,seq(k),add];T[k]=t;print(k,t,'색',er,'더한 색',na,'머리 위 키',bh)
    json.dump(out,open(B0+'tz/out.json','w'));json.dump(T,open(B0+'tz/twa.json','w'))
