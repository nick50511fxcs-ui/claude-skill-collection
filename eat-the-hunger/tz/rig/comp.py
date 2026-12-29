# 몸(두 배로 뽑은 것)을 줄이고 색을 맞춘 뒤, 한 가지 모양의 무기를 두 손에 쥐여 준다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;sys.path.insert(0,ROOT+'tz/rig')
import f2,fm;from fm import *;from scipy import ndimage as ND
D=T+'tz/n/';PX,PY,PW,PH=60,30,256,176     # 넓은 판: 무기가 잘리지 않게
K0=(10,9,14)
BACK={0,1,4,5,6,7,11,12}
def pal(k):
    a=np.array(Image.open(D+k+'_i.png').convert('RGBA'));p=a[a[...,3]>127][:,:3];u,c=np.unique(p,axis=0,return_counts=True);b=np.array(Image.open(D+k+'_n.png').convert('RGBA'));q=np.unique(b[b[...,3]>127][:,:3],axis=0);u=u[c>=2] if k!='firegiant' else np.unique(np.concatenate([u[c>=2],q]),axis=0);return u.astype(int)
def small(k,o,i,P):
    up=k=='firegiant' and i in(11,12)
    if k=='firegiant':fm.PR[k].update(ua=18 if up else 13.5,fa=17 if up else 13.5);f2.UP.update({11:30,12:30})
    a=np.array(Image.open(D+(f'firegiant_M_{i-11}.png' if up else f'{o}_{i}.png')).convert('RGBA')).astype(int)
    if up and i==11:a[174:,138:]=0
    h,w=a.shape[0]//2,a.shape[1]//2;b=a.reshape(h,2,w,2,4).transpose(0,2,1,3,4).reshape(h,w,4,4);A=b[...,3]>127;n=A.sum(-1);R=np.zeros((h,w,4),np.uint8);wt=np.array([3,4,2])
    ys,xs=np.where(n>=2)
    for y,x in zip(ys,xs):
        c=b[y,x][A[y,x]][:,:3];d=((c[:,None]-P[None])**2*wt).sum(2);j=d.argmin(1);v,m=np.unique(j,return_counts=True)
        # 네 칸 가운데 가장 많은 색, 비기면 평균에 가까운 색
        z=v[m==m.max()]
        if len(z)>1:mu=c.mean(0);z=z[[((P[q]-mu)**2*wt).sum() for q in z].index(min(((P[q]-mu)**2*wt).sum() for q in z))] if False else z[int(np.argmin([((P[q]-mu)**2*wt).sum() for q in z]))]
        else:z=z[0]
        R[y,x]=(*P[z],255)
    l,c=ND.label(R[...,3]>0,np.ones((3,3)));s=ND.sum(R[...,3]>0,l,range(1,c+1))
    for t in range(c):
        if s[t]<(4 if k!='firegiant' else 2):R[l==t+1]=0
    # 외톨이 점: 둘레 여덟 칸에 같은 색이 없고 넷 이상이 한 색이면 그 색으로
    S=R.copy()
    for y in range(1,h-1):
        for x in range(1,w-1):
            if not R[y,x,3]:continue
            N=[tuple(R[y+j,x+i]) for j in(-1,0,1) for i in(-1,0,1) if(i or j) and R[y+j,x+i,3]];me=tuple(R[y,x])
            if N and me not in N:
                q=max(set(N),key=N.count)
                if N.count(q)>=3:S[y,x]=q
    return S
def poly(pts,U,V):
    ins=np.zeros(U.shape,bool);n=len(pts)
    for i in range(n):
        (x1,y1),(x2,y2)=pts[i],pts[(i+1)%n];c=(y1>V)!=(y2>V)
        with np.errstate(all='ignore'):ins^=c&(U<(x2-x1)*(V-y1)/(y2-y1+1e-12)+x1)
    return ins
def weapon(k,J,i):
    g=np.array(fm.PR[k]['grip'],float);q=lambda v:np.array([PX+CX+v[0]+v[2]*.12,PY+GY-v[1]+v[2]*.22]);h=q(J[RA]);l=q(J[LA]);w3=J['weapon head']-J['weapon grip'];L3=np.linalg.norm(w3);d=q(J['weapon head'])-q(J['weapon grip']);L=np.linalg.norm(d);e=d/L;f=L/L3
    if k=='reaper' and i in(9,14):e=np.array([.995,.1]) if i==14 else np.array([.94,.34])
    n=np.array([-e[1],e[0]]) # 화면에서 오른쪽을 볼 때 아래쪽
    if n[1]<0 and abs(e[1])<.93:n=-n
    if abs(e[1])>=.93 and n[0]<0:n=-n
    YY,XX=np.mgrid[:PH,:PW];dx,dy=XX+.0-h[0],YY+.0-h[1];U=(dx*e[0]+dy*e[1]);V=dx*n[0]+dy*n[1];V=V/({1:.72,2:.8,3:.6,4:.6,5:.6,8:.62,9:.55,10:-.8,14:.55}.get(i,1) if k=='reaper' else 1);I=np.zeros((PH,PW,4),np.uint8);ff=max(f,.8)
    def put(m,c):I[m]=(*c,255)
    if k=='general':
        a=-(g+10)*f;b=33*f;put((U>=a)&(U<=b)&(abs(V)<=1),(38,30,30));put((U>=a)&(U<=b)&(V>-1.0)&(V<=0),(92,66,40));put((U>=a-2)&(U<a+1)&(abs(V)<=1.3),(222,152,30))
        X=(U-26*f)/ff
        for s in(1,-1):
            v=V*s
            put(poly([(-3,0),(3,0),(3,5),(-3,5)],X,v),(222,152,30));put(poly([(-3.2,3.5),(3.2,3.5),(6.6,8),(7.4,10.6),(-7.4,10.6),(-6.6,8)],X,v),(150,158,160));put(poly([(-6.4,7.4),(6.4,7.4),(7.6,10.8),(-7.6,10.8)],X,v),(236,248,248))
        put((abs(X)<=2.6)&(abs(V)<=2.2),(252,212,66));put((X>2.6)&(X<=7)&(abs(V)<=1.4-(X-2.6)*.18),(214,222,222))
    if k=='reaper':
        a=-(g+12)*f;b=30*f;put((U>=a)&(U<=b)&(abs(V)<=1),(44,42,46));put((U>=a)&(U<=b)&(V>-1)&(V<=0),(78,74,78))
        X=(U-30*f)/ff
        out=[(2,-1),(3,8),(4,16),(3,24),(0,32),(-5,39),(-11,45)];inn=[(-6.5,1),(-4.5,9),(-2.5,16),(-3,24),(-5,31),(-8.5,38),(-11,45)]
        put(poly([(2.5,0),(1.5,-5),(-5,-10),(-2.5,-4.5),(-5,0)],X,V),(44,42,46));put(poly(out+inn[::-1],X,V),(74,72,76));put(poly([(o[0]*.42+j[0]*.58,o[1]*.42+j[1]*.58) for o,j in zip(out,inn)]+inn[::-1],X,V),(236,8,16));put(poly([(4,-2.5),(4,2.5),(-7,2),(-7,-2)],X,V),(44,42,46))
    if k=='firegiant':
        f=max(f,.58);a=-(g+5)*f;r=np.random.RandomState(100+i);S=52*f
        for u0 in np.linspace(10,49,9):
            u1=u0*f;hh=r.uniform(6,11)*(1 if u0>16 else .6);sw=r.uniform(-3,-.5);put(poly([(u1-4,0),(u1+3.5,0),(u1-1+sw,-hh-2)],U,V),(244,72,12));put(poly([(u1-3,0),(u1+2.5,0),(u1-.5+sw*.7,-hh+1.5)],U,V),(255,150,14));put(poly([(u1-1.6,0),(u1+1.4,0),(u1-.2,-hh*.55)],U,V),(255,204,40))
        put(poly([(6*f,-4.6),(43*f,-4),(S+1,0),(43*f,4.2),(6*f,4.6)],U,V),(255,150,14));put(poly([(6*f,-3.5),(42*f,-3),(S-2,0),(42*f,3.1),(6*f,3.5)],U,V),(140,136,136));put(poly([(6*f,-2.4),(41*f,-2),(S-5,-.2),(6*f,.2)],U,V),(238,234,222));put(poly([(6*f,2.2),(41*f,1.9),(S-4,.8),(41*f,3.1),(6*f,3.5)],U,V),(98,92,94))
        put((U>=a)&(U<=6*f)&(abs(V)<=1.3),(70,34,22));put((abs(U-5*f)<=1.6)&(abs(V)<=6.6),(236,152,16));put((U>=a-2.5)&(U<a+1)&(abs(V)<=2.2),(236,152,16))
    A=I[...,3]>0
    if k=='firegiant':ring=ND.binary_dilation((abs(V)<=6.6)&(U<7*f)&A)&~A
    else:ring=ND.binary_dilation(A)&~A
    I[ring]=(*K0,255);return I,U,h,l,f
HB={'general':(101,125,120,146),'reaper':(100,124,120,142),'firegiant':(106,114,124,131)}
SKULL=(93,130,102,141)
def head(k,s,J):
    a=np.array(Image.open(D+k+'_n.png').convert('RGBA'));x0,y0,x1,y1=HB[k];t=a[y0:y1,x0:x1];m=t[...,3]>127
    ox=round(CX+J['NOSE'][0]-(IDLE[k]['NOSE'][0]-x0));oy=round(GY-J['NOSE'][1]-(IDLE[k]['NOSE'][1]-y0));best=None
    for dy in range(-7,8):
        for dx in range(-7,8):
            X,Y=ox+dx,oy+dy
            if X<0 or Y<0 or X+t.shape[1]>s.shape[1] or Y+t.shape[0]>s.shape[0]:continue
            q=s[Y:Y+t.shape[0],X:X+t.shape[1]].astype(int);e=np.where(q[...,3]>0,np.abs(q[...,:3]-t[...,:3]).sum(-1),420)[m].mean()
            if best is None or e<best[0]:best=(e,X,Y,dx,dy)
    e,X,Y,dx,dy=best;s[Y:Y+t.shape[0],X:X+t.shape[1]][m]=t[m];return round(e),dx,dy
def skull(s):
    a=np.array(Image.open(D+'general_n.png').convert('RGBA'));x0,y0,x1,y1=94,131,101,140;t=a[y0:y1,x0:x1]
    R,G_,B_=[s[...,i].astype(int) for i in range(3)];g=(s[...,3]>0)&(R>190)&(G_>120)&(B_<130);l,n=ND.label(g,np.ones((3,3)));xs=np.where(s[...,3]>0)[1].min();b=None
    for i in range(1,n+1):
        y,x=np.where(l==i)
        if len(x)>=14 and x.mean()<xs+34 and y.mean()<GY-24 and(b is None or len(x)>b[0]):b=(len(x),x.mean(),y.mean(),l==i)
    if not b:return 0
    red=np.array([140,14,34,255],np.uint8);s[b[3]]=red;X,Y=round(b[1]-3),round(b[2]-4);m=(t[...,0]>190)&(t[...,1]>120)|(t[...,:3].astype(int).sum(-1)<90);m&=t[...,3]>0;q=s[Y:Y+9,X:X+7];q[m&(q[...,3]>0)]=t[m&(q[...,3]>0)];return b[0]
HR={'general':3.2,'reaper':3.0,'firegiant':5.6}
def frame(k,o,i,P):
    B=np.zeros((PH,PW,4),np.uint8);s=small(k,o,i,P);J=f2.fp(k,i);b0=s.copy();e=head(k,s,J);z=skull(s) if k=='general' else 0;print(k,i,e,z);B[PY:PY+H,PX:PX+W]=s;R0=np.zeros_like(B);R0[PY:PY+H,PX:PX+W]=b0;w,U,h,l,f=weapon(k,J,i);M=np.zeros_like(B);YY,XX=np.mgrid[:PH,:PW];put=lambda a,m:M.__setitem__(m,a[m])
    b=B[...,3]>0;v=w[...,3]>0;g=fm.PR[k]['grip']
    if i in BACK:put(w,v);put(B,b);seg=v&(U>=-(g+4)*f)&(U<=4*f);put(w,seg);hd=v&(U>=(17 if k=='general' else 17)*f) if k!='firegiant' else v&False;put(w,hd)
    else:put(B,b);put(w,v)
    for c in(h,l):put(R0,(R0[...,3]>0)&((XX-c[0])**2+(YY-c[1])**2<=HR[k]**2))
    M[PY+GY+4:]=np.where(b[PY+GY+4:,:,None],M[PY+GY+4:],0)
    return Image.fromarray(M)
if __name__=='__main__':
    ks=sys.argv[1].split(',');z=2
    for k in ks:
        P=pal(k);S=Image.new('RGB',(170*5*z,122*3*z),(74,92,84))
        for i in range(15):
            m=frame(k,k+'_N',i,P);m.save(D+f'{k}_W_{i}.png');m=m.crop((48,18,218,140));m=m.resize((m.width*z,m.height*z),0);S.paste(m,(i%5*170*z,i//5*122*z),m)
        S.save(T+f'tz/rig/c_{k}.png');print(k,len(P))
