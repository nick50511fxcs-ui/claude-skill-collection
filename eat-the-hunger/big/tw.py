import numpy as np
def parts(f):# 파랑과 초록 덩어리를 가른다
    a=f[...,:3].astype(int);on=f[...,3]>0;xs=np.nonzero(on.any(0))[0];g=[x for x in range(xs[0],xs[-1]) if not on[:,x].any()]
    c=g[len(g)//2];B=f.copy();B[:,c:]=0;G=f.copy();G[:,:c]=0;return B,G
def mv(f,dx,dy):
    o=np.zeros_like(f);ys,xs=np.nonzero(f[...,3]);Y,X=ys+dy,xs+dx;m=(Y>=0)&(Y<f.shape[0])&(X>=0)&(X<f.shape[1]);o[Y[m],X[m]]=f[ys[m],xs[m]];return o
def at(f,x,y,AX,AY):# 덩어리의 가운데 아래를 (x,y)에
    ys,xs=np.nonzero(f[...,3]);return mv(f,AX+x-(xs.min()+xs.max()+1)//2,AY+y-ys.max())
def over(a,b):
    o=a.copy();m=b[...,3]>0;o[m]=b[m];return o
def twin(F,AX,AY):
    B8,G8=parts(F['U8']);B6,G6=parts(F['U6']);B7,G7=parts(F['U7']);P=lambda f,x,y:at(f,x,y,AX,AY)
    F['C1']=over(P(B8,-10,0),P(G8,2,-17));F['C2']=over(P(B8,-10,0),P(G6,8,-30));F['C3']=over(P(B8,-9,0),P(G6,24,-26));F['C4']=over(P(B8,-8,0),P(G8,30,0));F['C5']=over(P(B8,-6,0),P(G8,22,-4))
    F['C6']=mv(F['w3'],0,-4)
