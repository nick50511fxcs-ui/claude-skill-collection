# 붉은 갈기 → ../proto79/npal.js. ALPT: 장면마다 눈과 갈기 윗선
import sys;sys.argv=['x']
from bake3 import *
import enc
G={}
def L(k,i,dy=0):
    m=Image.open(f's7/R_{k}_{i}.png').convert('RGBA');o=Image.new('RGBA',(168,136));o.paste(m,(8,16+dy) if m.width==144 else (0,dy));m=o;p=m.load()
    for y in range(136):
        for x in range(168):
            if p[x,y][3]<128:p[x,y]=(0,0,0,0)
            else:p[x,y]=p[x,y][:3]+(255,)
    # 몸에서 떨어진 조각 지우기
    S={(x,y) for y in range(136) for x in range(168) if p[x,y][3]};R=[]
    while S:
        C=[S.pop()]
        for a,d in C:
            for i2 in(-1,0,1):
                for j2 in(-1,0,1):
                    u=(a+i2,d+j2)
                    if u in S:S.discard(u);C.append(u)
        R.append(C)
    for C in sorted(R,key=len)[:-1]:
        for u in C:p[u]=(0,0,0,0)
    return m
U={'i':('idle',0),'i1':('idle',1),'i2':('idle',2),'i3':('idle',3),**{f'w{j}':('run',j) for j in range(1,9)},'a1':('leap',1),'a2':('leap',2),'a3':('leap',3),'a4':('leap',5),'a5':('leap',6),'a6':('leap',7),'a7':('leap',8),'b0':('leap',2),'b1':('leap',4),'b2':('leap',6),'h0':('howl',3),'h':('howl',7),'h1':('howl',8),'d0':('down',5),'d1':('down',6),'d2':('down',7),'d':('down',8)}
for k,(n,i) in U.items():G[k]=L(n,i)
FY=G['i'].getbbox()[3]-3;FX=78;A={}
lu=lambda c:c[0]*.3+c[1]*.59+c[2]*.11
fire=lambda c:c[3] and c[0]>190 and c[0]>c[2]+90
for k,m in G.items():
    p=m.load();b=m.getbbox();E=[]
    for y in range(b[1],b[3]):
        for x in range(FX+10,b[2]):
            c=p[x,y]
            if c[3] and c[0]>210 and c[1]>190 and c[2]<130:
                n=sum(1 for i in range(-3,4) for j in range(-3,4) if 0<=x+i<168 and 0<=y+j<136 and p[x+i,y+j][3] and lu(p[x+i,y+j])<62)
                if n>19:E.append((n,x,y))
    rim=[]
    for x in range(FX-10,FX+44,3):
        for y in range(b[1],b[3]):
            if p[x,y][3]:
                if fire(p[x,y]) or fire(p[x,min(135,y+2)]):rim.append([x-FX,y-FY])
                break
    A[k]={'rim':rim}
    if E:e=max(E);A[k]['e']=[e[1]-FX,e[2]-FY]
A['i2']['e']=[43,-59]
for k in A:print(k,G[k].getbbox(),A[k].get('e'),len(A[k]['rim']),end=' | ')
if __name__=='__main__':
    b=G['i'].getbbox();f=G['i'].crop((b[2]-50,b[1]+12,b[2],b[1]+62))
    def shrink(m,W_):
        m=m.resize((W_*4,W_*4),0);o=Image.new('RGBA',(W_,W_));d=o.load();s=m.load()
        for y in range(W_):
            for x in range(W_):
                c=Counter(s[x*4+i,y*4+j] for i in range(4) for j in range(4)).most_common(1)[0][0]
                if c[3]:d[x,y]=c
        return o
    FC=[shrink(f,24),shrink(f,16)]
    Pp,M=reduce([flat(G[k]) for k in G]+[flat(x) for x in FC],44);F={}
    for k,m in G.items():
        bb=m.getbbox();c=m.crop(bb);F[k]=[c.width,c.height,FX-bb[0],FY-bb[1],rle(flat(c),M)]
    s='// 붉은 갈기 (PixelLab)\nNPD.m_alpha='+json.dumps([enc.hx(Pp),F,{},[rle(flat(x),M) for x in FC]],separators=(',',':'))+';\nconst ALPT='+json.dumps(A,separators=(',',':'))+';\n'
    open('../proto79/npal.js','w').write(s);print('\n',len(s))
    S=Image.new('RGB',(172*7,140*4),(74,86,92))
    for i,k in enumerate(G):
        q=G[k].copy()
        if 'e' in A[k]:
            for d in range(-2,3):q.putpixel((A[k]['e'][0]+FX+d,A[k]['e'][1]+FY),(0,255,255,255))
        S.paste(q,(i%7*172,i//7*140),q)
    S.paste(FC[0],(0,0),FC[0]);S.save('../zs/bC.png')
