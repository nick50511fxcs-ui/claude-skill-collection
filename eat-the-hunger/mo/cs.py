import json,numpy as np
from PIL import Image,ImageDraw,ImageFont
from multiprocessing import Pool
from met import R,arr,put,keep
F=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',12)
def uniq(L):
    o=[]
    for f in L:
        if f not in o:o.append(f)
    return o
def ws(k):
    d=R[k];o={}
    for a in('1','2','3','u'):
        q=d['q'].get(a)
        if not q:continue
        try:
            P=[put(*arr(d['fr'][f])) for f in uniq(q[0])[-2:] if f in d['fr']];Q=[put(*arr(d['fr'][f])) for f in uniq(q[1])[:3] if f in d['fr']]
            o[a]=round(min(keep(p,z) for p in P for z in Q),2) if P and Q else None
        except Exception as e:o[a]=None
    return k,o
CW,CH=62,70
def sheet(n,ks,W):
    im=Image.new('RGB',(1996,15*CH),(78,84,98));g=ImageDraw.Draw(im)
    for j,k in enumerate(ks):
        d=R[k];X=(j//15)*1000;Y=(j%15)*CH;fr=d['fr'];q=d['q']
        L=[('i',0)];
        for a in('1','u'):
            if a in q:L+=[(f,1) for f in uniq(q[a][0])[:3]]+[(f,2) for f in [x for x in uniq(q[a][1]) if x!='i'][:4]]
        for c,(f,t) in enumerate(L[:15]):
            if f not in fr:continue
            x=X+64+c*CW;g.rectangle([x,Y,x+CW-2,Y+CH-2],fill={0:(70,70,78),1:(66,84,110),2:(112,76,70)}[t])
            A,ox,oy=arr(fr[f]);h,w=A.shape[:2];px=np.zeros((h,w,4),np.uint8);px[...,:3]=A[...,:3];px[...,3]=A[...,3]*255
            s=Image.fromarray(px,'RGBA');bx=max(0,min(CW-2-w,26-ox)) if w<CW else (CW-2-w)//2;c2=Image.new('RGBA',(CW-2,CH-2));c2.paste(s,(bx,CH-4-oy));im.paste(c2,(x,Y),c2)
        g.text((X+2,Y+4),(d['name'] or k)[:6],font=F,fill=(255,255,255));g.text((X+2,Y+20),k[:9],font=F,fill=(200,200,210));w=W[k];g.text((X+2,Y+36),str(w.get('1')),font=F,fill=(255,216,74));g.text((X+2,Y+50),'u '+str(w.get('u')),font=F,fill=(255,216,74))
    im.save(f'cs{n}.png')
if __name__=='__main__':
    with Pool(4) as p:W=dict(p.map(ws,list(R),chunksize=6))
    json.dump(W,open('ws.json','w'))
    H=sorted([k for k in R if R[k]['tier']],key=lambda k:R[k]['tier']);M=[k for k in R if not R[k]['tier']]
    for n in range(0,len(H),30):sheet(n//30,H[n:n+30],W)
    for n in range(0,len(M),30):sheet(10+n//30,M[n:n+30],W)
    print(len(H),len(M))
