import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import sys,os,numpy as np
from PIL import Image,ImageDraw,ImageFont
B=ROOT+'mo/';F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',n)
NM={'titan':'티탄','swordsman':'백골 검객','demonking':'마왕'};k=sys.argv[1];W,H,Y=600,340,60;U={'titan':86,'swordsman':70,'demonking':80}[k];Bn={'titan':84,'swordsman':64,'demonking':76}[k]
im=lambda v,m,j:Image.open(B+f'g_{v}_{k}_{m}_{j:03d}.png').convert('RGB').crop((0,Y,W,Y+H))
C={}
Z=lambda a:a.resize((200,H//3),Image.NEAREST,box=(0,0,600,H//3*3)).resize((400,H//3*2),0)
GW,GH=400,H//3*2
def fr(m,j,t):
    if (m,j,t) in C:return C[m,j,t]
    o=Image.new('RGB',(GW,2*(GH+28)),(20,18,24));g=ImageDraw.Draw(o)
    for r,v in enumerate(('n0','n1')):
        y=r*(GH+28);o.paste(Z(im(v,m,j)),(0,y+28));g.text((8,y+5),['지금','새 동작'][r],font=F(17),fill=(178,172,188) if r==0 else (255,216,74));g.text((GW-8-F(14).getlength(t),y+7),t,font=F(14),fill=(214,208,220))
    C[m,j,t]=o;return o
A=[];T=[];n=NM[k]
def add(m,a,b,t,d):
    for i,j in enumerate(range(a,b,2)):A.append(fr(m,j,t));T.append((30 if i%3 else 40) if d==0 else d)
b='기본 공격 세 번';u='고유 스킬'
for r in range(1):add('b',6,Bn,f'{n}  {b}  원래 빠르기',0)
add('b',8,Bn-6,f'{n}  {b}  느리게',110)
add('u',6,U,f'{n}  {u}  원래 빠르기',0);add('u',8,U-20,f'{n}  {u}  느리게',110)
ix=np.linspace(0,len(A)-1,14).astype(int);pal=Image.new('RGB',(GW*2,2*(GH+28)*7+7*140))
for i,q in enumerate(ix):pal.paste(A[q],(i%2*GW,i//2*2*(GH+28)))
# 캐릭터와 이펙트 색을 더 많이 담는다
for i,q in enumerate(ix):pal.paste(A[q].crop((70,GH+28+110,290,GH+28+GH+28)),(i%2*220,14*(GH+28)+i//2*140))
P=pal.quantize(255,method=Image.MAXCOVERAGE);E=[];prev=None
for a in A:
    q=np.array(a.quantize(palette=P,dither=Image.NONE));m=q.copy()
    if prev is not None:m[q==prev]=255
    prev=q;e=Image.fromarray(m,'P');e.putpalette((P.getpalette()+[0]*768)[:765]+[0,0,0]);e.info['transparency']=255;E.append(e)
o=B+f'show/{ {"titan":1,"swordsman":2,"demonking":3}[k]}_{n.replace(" ","")}.gif'
E[0].save(o,save_all=True,append_images=E[1:],duration=T,loop=0,optimize=False,disposal=1,transparency=255);print(o,os.path.getsize(o)//1024,'KB',len(A),'장',sum(T)/1000,'초')
R=Image.open(o);S=Image.new('RGB',(GW*4,2*(GH+28)))
L={'titan':[('b',18),('b',24),('b',62),('u',52)],'swordsman':[('b',14),('b',18),('b',44),('u',22)],'demonking':[('b',16),('b',20),('b',50),('u',34)]}[k]
for i,(m,j) in enumerate(L):
    z=next(x for x,a in enumerate(A) if a is C.get((m,j,f'{n}  {b if m=="b" else u}  느리게')));R.seek(z);S.paste(R.convert('RGB'),(i*GW,0))
S.save(B+f's_{k}.png')
