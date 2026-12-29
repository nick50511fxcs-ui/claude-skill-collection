import bake3
from bake3 import *
from cfg import W,LL,CFG,fin
import cfg
from multiprocessing import Pool
TEN={
'worldgiant':W('u1 u2|u6 u7 u8 i','u1|u6 u7 i','u2 u3 u4|u6 u6 u7 u8','u1 u2 u3 u4|u6 u6 u7 u8'),
'ruingod':W('a1 a2|a5 a6 a7 i','a8 a7|a5 a6 i','u1 u1 u2|a5 a5 a6 a7 i','u1 u1 u2 u2|a5 a6 a7 i'),
'archfiend':W('a1 a2|a5 a6 a7 a8','u1 u2|a5 a7 a8','u2 u3 u4|a5 a5 a6 a7','u1 u2 u3 u4|u5 u6 u7 u8',bob=1,fly=1),
'deathself':W('a1 a2|a5 a6 a7 a8','u2 u1|u6 u7 u8','u1 u2 u2|a5 a5 a6 a7','u1 u2 u3|u5 u6 u7 u8',bob=1,fly=1),
'voidself':W('a1 a2|a3 a4 a5 i','a2 a1|a4 a5 i','u1 u2|a3 a3 a4 a5 i','u1 u1 u2|u1 u2 u4 i',bob=1,fly=1),
'firstbeast':W('b0 b0|b1 u5 u6 i','w5 b0|b1 u6 i','b0 b0 a1|b1 b1 u5 u6 i','b0 b0 a1|b1 u5 u6 u7'),
'lifesea':LL(u='u1 u2 u3|u5 u6 u7 u8'),
'coverall':LL(u='a1 a2|a2 a1 i'),
'onceall':W('a1 a2|a4 a5 a6 a7','a8 a7|a4 a5 a8','u1 u2 u3|a4 a5 a6 a7','u1 u2 u3 u4|u5 u6 u7 u8',s=1),
'endlesswar':W('a1 a2|a4 a5 a6 a7','a8 a7|a4 a5 i','u5 u6 u6|a4 a4 a5 a6 a7','u3 u4 u5 u6|u7 u8 u8 i'),
'bonemount':W('a1 a2|a4 a5 a6 a7','a3 a2|a5 a6 a8','u1 u3 u4|a5 a5 a6 a7','u2 u3 u4 u5|u6 u7 u8 i'),
'undyingsoul':W('u1 u2|a4 a5 a6 a7','a8 a1|a5 a6 a7','u1 u2 u3|a4 a5 a6 a7','u1 u2 u3 u3|u4 u5 u6 i'),
'm_hung':{'1':'i a4|a4 a5 a6 a8','2':'i i|i i','3':'i i|i i','u':'i a4|a4 a5 a6 a8','n':28}}
KEEP={'ruingod','deathself','lifesea','coverall','voidself','archfiend'}
for k in TEN:TEN[k]['big']=1
CFG.update(TEN);fin()
FT=dict(worldgiant=(36,22,13),ruingod=(1,21,17),archfiend=(14,20,15),deathself=(3,20,15),voidself=(16,21,9),firstbeast=(5,32,18),lifesea=(6,24,10),coverall=(55,17,10),onceall=(56,26,14),endlesswar=(45,24,15),bonemount=(34,32,27),undyingsoul=(23,25,10),m_hung=(63,24,16))
FC={}
for k,(n,x,y) in FT.items():
    b=clean(Image.open(f'P10_{k}.png').convert('RGBA')).getbbox();FC[k]=(x-b[0]+(64-(b[2]-b[0]))//2,y-b[1]+58-(b[3]-b[1]))
for k,v in FC.items():cfg.FACE[k]=('raw',)+v
bake3.FACE.update({k:('raw',)+v for k,v in FC.items()})
def comps(m):
    q=m.load();seen=set();R=[]
    for y in range(m.height):
        for x in range(m.width):
            if (x,y) in seen or not q[x,y][3]:continue
            C=[(x,y)];seen.add((x,y))
            for a,b in C:
                for i in(-1,0,1):
                    for j in(-1,0,1):
                        u=(a+i,b+j)
                        if 0<=u[0]<m.width and 0<=u[1]<m.height and u not in seen and q[u][3]:seen.add(u);C.append(u)
            R.append(C)
    return sorted(R,key=len,reverse=True)
def BG10(k,G):
    if k not in TEN:return
    b,ox,oy=G['i'];B=b.getbbox();L,Rr=B[0]-ox,B[2]-ox
    for q in list(G):
        m,x0,y0=G[q];C=comps(m);keep=C[0][:]
        if k in KEEP or q=='i':
            for c in C[1:]:
                X=[p[0]-x0 for p in c]
                if len(c)>=3 and min(X)>=L-3 and max(X)<=Rr+(3 if 1 else -6) and not(q[0]=='w' and len(c)<4):keep+=c
        if 0:
            for c in C[1:]:
                if len(c)>60:keep+=c
        r=Image.new('RGBA',m.size);o=r.load();p=m.load()
        for u in keep:o[u]=p[u]
        G[q]=(r,x0,y0)
bake3.BG=BG10
if __name__=='__main__':
    out={};n=0
    with Pool(4) as P:
        for k,r,c,m in P.imap(one,list(TEN)):
            if m:print(k,'빠짐',m)
            if r:out[k]=r;n+=c
    js='// 10차 형태와 굶주림의 새끼 (PixelLab)\nObject.assign(NPD,'+json.dumps(out,separators=(',',':'))+');\n'
    open('../proto/npd10.js','w').write(js);print(len(out),n,len(js))
