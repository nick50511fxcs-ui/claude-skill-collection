import sys
from pk85 import *
from multiprocessing import Pool
sys.argv=['x']
def one(a):
    k,L=a;o=S(k);r=[]
    for q in L:
        if q not in o:continue
        a,X,Y=o[q];y,x=np.nonzero(a[...,3]);r.append((a[:,x.min():x.max()+1],Y-y.min(),y.max()+1-Y))
    h=max(t[1] for t in r)+max(0,max(t[2] for t in r))+1;w=sum(t[0].shape[1]+3 for t in r);T=Image.new('RGBA',(w,h+9),(112,134,126,255));up=max(t[1] for t in r);x=0
    for (a,u,d) in r:
        ys=np.nonzero(a[...,3])[0];m=Image.fromarray(a[ys.min():ys.max()+1]);T.paste(m,(x,up-u),m);x+=a.shape[1]+3
    ImageDraw.Draw(T).text((1,h-2),k,fill=(255,255,120));return T
def run(out,ks,L,W=2560):
    with Pool(4) as p:im=p.map(one,[(k,L) for k in ks])
    rows=[[]];x=0
    for t in im:
        if x+t.width>W and rows[-1]:rows.append([]);x=0
        rows[-1].append(t);x+=t.width+6
    H=sum(max(t.height for t in r)+3 for r in rows);T=Image.new('RGB',(W,H),(40,50,50));y=0
    for r in rows:
        x=0;h=max(t.height for t in r)
        for t in r:T.paste(t,(x,y+h-t.height));x+=t.width+6
        y+=h+3
    T.save(out);print(T.size)
if __name__=='__main__':
    run('_mw.png',KS,['w%d'%i for i in range(1,9)])
