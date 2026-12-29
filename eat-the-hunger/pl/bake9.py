import bake3
from bake3 import *
from cfg import W,LL,CFG,fin
import cfg
from multiprocessing import Pool
NINE={
'eldertitan':W('a1 a2|a4 a5 a1 i','a2 a1|u4 u5 a1 i','u1 u2 u2|u3 u4 u5 u1 i','u1 u2 u2|u3 u4 u5 u6 u7'),
'suragod':W('a1 a2|a5 a6 a7 a8','a7 a8|a5 a6 a1 i','a1 a1 a2|a5 a5 a6 a7 a8','u1 u1 u2|u4 u5 u6 u7',bob=1,fly=1),
'demonking':W('a1 a2|a5 a6 a7 a8','u1 u2|a6 a7 a8','u1 u2 u3|a5 a5 a6 a7 a8','u1 u2 u3 u4|u5 u6 u7 u8',bob=1,fly=1),
'underking':W('a1 a2|a5 a6 a7 a8','a8 a7|a5 a6 a7','a1 a1 a2|a5 a5 a6 a7 a8','u1 u2 u3|u6 u7 u8 u8',bob=1,fly=1),
'abysseye':W('a1 a2|a3 a4 a5 a8','a8 a2|a4 a3 a8','a1 a1 a2|a3 a3 a4 a5 a8','i u1 u1|a2 a3 a4 a8',bob=1,fly=1),
'worldwolf':W('u1 u2|u5 u6 a7 i','a7 u1|u4 u5 a8','u1 u1 u2|u3 u5 u5 u6 i','u1 u2 u3 u3|u5 u5 u6 u7',b='u1 u1 u2 u3 u5 u5 u6 i'),
'chaosdragon':W('i a1|a2 a2 a1 i','a1 i|a2 a1 i','i s1 s2|s3 s4 s5 s6 s7 i','i s7 s6 s5|s4 s3 s2 s1 i'),
'gobemperor':W('a1 a2|a6 a6 a7 a8','a8 a7|a6 a7 a1','u1 u2 a2|a6 a6 a7 a8','u1 u2 u3|u4 u5 u6 u7'),
'elementmother':W('l0 l1|l2 l2 l3 l4 i','l1 l0|l2 l3 l4 i','u1 u1 u6|l2 l2 l3 l4 i','i u6 u7|u3 u4 u6 u7',s=1),
'swarmhand':W('l0 l1|l2 l2 l3 l4 i','l1 l0|l2 l3 l4 i','a7 u4 l1|l2 l2 l3 l4 i','a3 a4 a5|u4 u6 u7 u8',s=1),
'mimicgod':W('l0 l1|l2 l2 l3 l4 i','l1 l0|l2 l3 l4 i','u1 l0 l1|l2 l2 l3 l4 i','u1 u1|u5 u6 u7 u8',s=1),
'deepslime':LL(u='l0 l1|l2 l3 l4 i'),
'lastvanguard':W('a1 a2|a3 a4 a5 a7','a8 a2|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a7','u1 u2|u3 u4 u6 u7'),
'graveyard':W('a1 w3|w4 w5 w6 i','w7 w8|w3 w4 w5','a1 a1 w2|w4 w5 w6 w7 i','a1 u3|u5 u6 u7 i'),
'eternalflame':W('i a1|a5 a6 a7 a8','a8 a7|a5 a6 a7','i a1 a1|a5 a5 a6 a7 a8','i i u1|i i i i',bob=1,fly=1),
'lastbier':W('a1 a2|a3 a4 a5 i','a2 a1|a4 a5 i','u1 u2 u3|a3 a4 a4 a5 i','u1 u2|u3 u5 u6 u7'),
'm_starbug':{'1':'a1 a2|a3 a5 a6 a8','2':'i i|i i','3':'i i|i i','u':'a1 a2|a3 a5 a6 a8','n':32},
'm_fangel':{'1':'a1 a2|a3 a4 a5 a6','2':'i i|i i','3':'i i|i i','u':'a1 a2|a3 a4 a5 a6','n':32,'fly':1},
'm_guard':{'1':'a1 a2|a5 a6 a7 a8','2':'i i|i i','3':'i i|i i','u':'a1 a2 a4|a5 a6 a7 a8','n':34},
'm_skeeper':{'1':'a1 a2|a4 a5 a6 a7','2':'i i|i i','3':'i i|i i','u':'a1 a2 a3|a4 a5 a6 a7','n':32,'bob':1}}
KEEP={'eldertitan','suragod','demonking','gobemperor','m_fangel','graveyard','eternalflame','underking','worldwolf'}
for k in NINE:NINE[k]['big']=1
CFG.update(NINE);fin()
FC9=dict(eldertitan=(32,29),suragod=(32,30),demonking=(32,28),underking=(31,28),abysseye=(32,38),worldwolf=(41,36),chaosdragon=(44,26),gobemperor=(32,29),elementmother=(32,27),swarmhand=(32,30),mimicgod=(33,30),lastvanguard=(31,29),graveyard=(32,32),eternalflame=(32,28),lastbier=(32,32),m_starbug=(32,38),m_fangel=(31,31),m_guard=(33,27),m_skeeper=(33,33))
for k,v in FC9.items():FACE=cfg.FACE;FACE[k]=('raw',)+v
bake3.FACE.update({k:('raw',)+v for k,v in FC9.items()})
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
def BG9(k,G):
    if k not in NINE:return
    b,ox,oy=G['i'];B=b.getbbox();L,Rr=B[0]-ox,B[2]-ox
    for q in list(G):
        m,x0,y0=G[q];C=comps(m);keep=C[0][:]
        if k in KEEP or q=='i':
            for c in C[1:]:
                X=[p[0]-x0 for p in c]
                if len(c)>=3 and min(X)>=L-3 and max(X)<=Rr+(3 if k!='eldertitan' else -6) and not(q[0]=='w' and len(c)<4):keep+=c
        if k=='eldertitan' and q[0] in 'au':
            for c in C[1:]:
                if len(c)>60:keep+=c
        r=Image.new('RGBA',m.size);o=r.load();p=m.load()
        for u in keep:o[u]=p[u]
        G[q]=(r,x0,y0)
    if k=='chaosdragon':
        c=b.crop(B);S=max(c.size);sq=Image.new('RGBA',(S+2,S+2));sq.paste(c,((S+2-c.width)//2,(S+2-c.height)//2))
        z=4;big_=sq.resize((sq.width*z,sq.height*z),0)
        for n in range(8):
            R=big_.rotate(-45*n,0,expand=True);W_,H_=R.width//z,R.height//z;o=Image.new('RGBA',(W_,H_));s=R.load();d=o.load()
            for y in range(H_):
                for x in range(W_):
                    t=Counter(s[x*z+i,y*z+j] for i in range(z) for j in range(z)).most_common(1)[0][0]
                    if t[3]:d[x,y]=t
            bb=o.getbbox();o=o.crop(bb);f=Image.new('RGBA',(64,64));f.paste(o,((64-o.width)//2,58-o.height))
            G['s%d'%n if n else 's0']=(f,32,58);G['w%d'%(n+1)]=(f,32,58)
    if k=='m_guard':pass
bake3.BG=BG9
if __name__=='__main__':
    out={};n=0
    with Pool(4) as P:
        for k,r,c,m in P.imap(one,list(NINE)):
            if m:print(k,'빠짐',m)
            if r:out[k]=r;n+=c
    js='// 9차 형태와 별이 진 심연 (PixelLab)\nObject.assign(NPD,'+json.dumps(out,separators=(',',':'))+');\n'
    open('../proto/npd9.js','w').write(js);print(len(out),n,len(js))
