# 시간의 군주(먼저 진화한 자) → ../proto79/fst.js. 무기는 옛 자료(EWP)를 그대로 쓴다
import sys,re;sys.argv=['x']
from bake3 import *
import enc
D='eld2/';FX,FY=118,163;G={}
def L(n):return clean(Image.open(D+n+'.png').convert('RGBA'))
G['i']=L('LORD')
USE=dict(w=range(1,9),a=(1,2,3,4,5,6,8),b=(2,3,4,5,6),c=(2,3,4,5,6,7,8),d=(3,4,5,6,7,8),e=range(1,9),l=range(1,9),k=range(1,9),r=range(1,9))
for q,I in USE.items():
    for i in I:G[q+str(i)]=L(f'A{q}_{i}')
p=G['a8'].load()
for y in range(112,168):
    for x in range(100,192):
        c=p[x,y]
        if c[3] and c[0]>170 and c[1]>90 and c[0]>c[2]+25:p[x,y]=(0,0,0,0)
# 번쩍여 하얗게 날아간 뼈를 다른 장면과 같은 밝기로
for y in range(168):
    for x in range(192):
        c=p[x,y]
        if c[3] and min(c[:3])>150 and max(c[:3])-min(c[:3])<45 and not(130<=x<=160 and 80<=y<=104):v=c[0]*.299+c[1]*.587+c[2]*.114;k=.74 if v>205 else .82;p[x,y]=(int(c[0]*k),int(c[1]*k),int(c[2]*k*1.06),255)
def clus(m,f):
    p=m.load();S={(x,y) for y in range(m.height) for x in range(m.width) if p[x,y][3] and f(*p[x,y][:3])};R=[]
    while S:
        C=[S.pop()]
        for a,d in C:
            for i in(-2,-1,0,1,2):
                for j in(-2,-1,0,1,2):
                    if (a+i,d+j) in S:S.discard((a+i,d+j));C.append((a+i,d+j))
        R.append(C)
    return sorted(R,key=len,reverse=True)
A={}
for q,m in G.items():
    # 낱점 지우기
    p=m.load()
    for C in clus(m,lambda r,g,b:True)[1:]:
        if len(C)<14:
            for u in C:p[u]=(0,0,0,0)
    Y=clus(m,lambda r,g,b:r>185 and g>110 and b<150 and r>b+70);cr=min((C for C in Y if len(C)>25),key=lambda C:sum(u[1] for u in C)/len(C))
    cx=sum(u[0] for u in cr)/len(cr);cb=max(u[1] for u in cr)
    W=[C for C in clus(m,lambda r,g,b:r>238 and g>225 and b>130) if sum(u[1] for u in C)/len(C)>cb+(2 if q[0]!='e' else 0)]
    s=W[0] if W else None
    if q=='d8':s=None
    A[q]={'e':[round(cx-4-FX),cb+5-FY]};
    if s and len(s)>3:A[q]['s']=[round(sum(u[0] for u in s)/len(s)-FX),round(sum(u[1] for u in s)/len(s)-FY)]
A['a8']['s']=[31,-76]
for q in('r4','r5','r6','r7','r8'):A[q]={'e':[16,-138],'s':[19,-114]}
for q in A:print(q,A[q],end=' ')
b=G['i'];f=b.crop((124,11,166,53))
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
old=open('../pre97/fst.js').read();EWP=old[old.index(',EWP=')+5:].rstrip().rstrip(';')
s='// 먼저 진화한 자 = 시간의 군주 (PixelLab). ELPT: 장면마다 눈(e)과 가슴의 별(s) 자리\nNPD.m_elder='+json.dumps([enc.hx(Pp),F,{},[rle(flat(x),M) for x in FC]],separators=(',',':'))+';\nconst ELPT='+json.dumps(A,separators=(',',':'))+',EWP='+EWP+';\n'
open('../proto79/fst.js','w').write(s);print('\n',len(s),len(G),len(EWP))
S=Image.new('RGB',(24*8*2+20,24*8),(74,86,92))
for i,x in enumerate(FC):z=x.resize((192,192),0);S.paste(z,(i*200,0),z)
S.save('eld2/face.png')
