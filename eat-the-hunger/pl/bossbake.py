# 새 보스 그림을 게임 자료로 → ../proto/bos.js
import sys;sys.argv=['x']
from enc import *
from base import clean
from bake3 import big
from PIL import Image
import os
out=''
def emit(name,G,use,ox,oy,n,face):
    global out
    FC=[]
    for W in(24,16):
        b=G['i'];x,y,s=face;f=b.crop((x-s//2,y-s//2,x+s//2,y+s//2));
        if s!=W:
            q=f.load();g=Image.new('RGBA',(W,W));d=g.load()
            for Y in range(W):
                for X in range(W):
                    c=q[int((X+.5)*s/W),int((Y+.5)*s/W)];d[X,Y]=c
            f=g
        FC.append(f)
    Pp,M=reduce([flat(G[q]) for q in use]+[flat(f) for f in FC],n);F={}
    for q in use:
        m=G[q];b=m.getbbox();c=m.crop(b);F[q]=[c.width,c.height,ox-b[0],oy-b[1],rle(flat(c),M)]
    s='NPD.%s='%name+json.dumps([hx(Pp),F,{},[rle(flat(f),M) for f in FC]],separators=(',',':'))+';\n';out+=s;print(name,len(s),len(Pp))
L=lambda p,i:big(clean(Image.open(f'{p}_{i}.png').convert('RGBA')))
# 큰 어금니
G={'i':big(clean(Image.open('LB.png').convert('RGBA')))};U=['i']
for t,k,I in(('n','LBi',(2,4,6)),('g','LBg',(1,2,3,4,5,6,7,8)),('u','LBu',(2,3,4,6,8)),('s','LBs',(2,3,4,5,7)),('o','LBo',(2,3,4,5,6)),('d','LBd',(3,4,5,6,7,8))):
    for i in I:G[t+str(i)]=L(k,i);U.append(t+str(i))
emit('m_tusk',G,U,80,136,46,(112,66,44))
# 히드라 머리: 목 아래는 게임이 이어 그린다
def cut(m):
    p=m.load()
    for y in range(m.height):
        for x in range(m.width):
            if y>=77 or (y<30 and min(p[x,y][:3])>205):p[x,y]=(0,0,0,0)
    return big(m)
G={'i':cut(L('HBc',7))};U=['i']
for t,k,i in(('c4','HBc',4),('c3','HBc',2),('b1','HBb',1),('b2','HBb',2),('b4','HBb',4)):G[t]=cut(L(k,i));U.append(t)
emit('m_hhead',G,U,62,58,40,(74,50,48))
Y=big(clean(Image.open('Y4b.png').convert('RGBA')))
# 몸통의 초록을 머리의 청록빛 초록에 맞춘다
import colorsys
p=Y.load()
for y in range(Y.height):
    for x in range(Y.width):
        r,g,b,a=p[x,y]
        if a:
            h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255)
            if .2<h<.5 and s>.18:h,s=.43,min(1,s*1.25);r,g,b=[round(c*255) for c in colorsys.hsv_to_rgb(h,s,v*.96)];p[x,y]=(r,g,b,255)
            elif (h<.06 or h>.9) and s>.4:h=.945;r,g,b=[round(c*255) for c in colorsys.hsv_to_rgb(h,min(1,s*1.2),v)];p[x,y]=(r,g,b,255)
emit('m_hbody',{'i':Y},['i'],86,122,36,(60,90,48))
# 얼어붙은 거인. 아래 얼음은 코드로 다시 그리므로 잘라 낸다
def ti(m):
    p=m.load()
    for y in range(m.height):
        for x in range(m.width):
            r,g,b,a=p[x,y]
            if y>=150 and a and x<200:pass
    return m
G={'i':ti(L('TBi',0))};U=['i']
for t,k,I in(('n','TBi',(1,2)),('a','TBa',(2,3,4)),('o','TBo',(2,3,4,5)),('d','TBd',(2,4,6,8))):
    for i in I:G[t+str(i)]=ti(L(k,i));U.append(t+str(i))
emit('m_titan',G,U,100,184,46,(72,38,56))
F=clean(Image.open('F1b.png').convert('RGBA'));p=F.load()
for y in range(F.height):
    for x in range(F.width):
        r,g,b,a=p[x,y]
        if a and y>82 and abs(r-g)<26 and abs(g-b)<34 and r>80:p[x,y]=(0,0,0,0)
F=big(F);emit('m_fist',{'i':F},['i'],38,90,34,(38,72,40))
# 화산룡: 발밑의 불꽃과 흰 점은 지운다
def dr(m):
    p=m.load()
    for y in range(m.height):
        for x in range(m.width):
            r,g,b,a=p[x,y]
            if a and (y>=150 and (r>200 and g>90 and b<120 or min(r,g,b)>190)):p[x,y]=(0,0,0,0)
    return m
def nosm(m):
    p=m.load();W,H=m.size;seen=set()
    for y in range(H):
        for x in range(W):
            if (x,y) in seen or not p[x,y][3] or min(p[x,y][:3])<200:continue
            st=[(x,y)];C=[];seen.add((x,y))
            while st:
                a,b=st.pop();C.append((a,b))
                for c,d in((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
                    if 0<=c<W and 0<=d<H and (c,d) not in seen and p[c,d][3] and min(p[c,d][:3])>=200:seen.add((c,d));st.append((c,d))
            if len(C)>34 and min(c[0] for c in C)<62 and min(c[1] for c in C)>74:
                for c in C:p[c]=(0,0,0,0)
    return m
G={'i':dr(L('DRi',0))};U=['i']
for t,k,I in(('n','DRi',(1,2,3)),('f','DRf',(2,3,4,5,6)),('h','DRn',(1,3,5,7)),('s','DRs',(2,3,4,6,8)),('o','DRo',(2,3,4,6,8))):
    for i in I:G[t+str(i)]=dr(nosm(L(k,i)) if t=='o' else L(k,i));U.append(t+str(i))
emit('m_dragon',G,U,100,172,48,(58,62,60))
open('../proto/bos.js','w').write(out)
S=Image.new('RGB',(500,260),(88,96,110));S.paste(cut(L('HBc',7)),(0,0),cut(L('HBc',7)));S.paste(Y,(110,0),Y);S.paste(F,(290,0),F);S.resize((1000,520),0).save('v7.png')
