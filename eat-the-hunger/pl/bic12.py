# 새 아이콘(IC12, IC13, IC14)을 proto79/pic.js에 더한다. 뽑은 그림 가운데 나은 쪽을 고른다
from enc import *
import re,os,sys
exec(open('small.py').read())
PICK={'sk:spear':'sk:spear#','sk:rend':'sk:rend#','sk:rock':'sk:rock#','sk:frost':'sk:frost#','sk:guard':'sk:guard#','sk:roar':'sk:roar#','sk:shell':'sk:shell#','sk:link':'sk:link#','sk:gale':'sk:gale#','sk:maw':'sk:maw#','v:rend0':'sk:rend'}
SK={'nr:hunt','nr:dark','past','nr:heir','nr:bowl'} if os.path.exists('IC14.sel') else {'nr:hunt'}
A={}
for n in('IC12','IC13'):
    for i,k in enumerate(json.load(open(n+'.json'))):A[k]=Image.open(f'{n}_{i}.png').convert('RGBA')
I={}
for k in A:
    if k.endswith('#') or k in SK:continue
    I[k]=A[PICK.get(k,k)]
if os.path.exists('IC14.sel'):
    P14=json.load(open('pick14.json')) if os.path.exists('pick14.json') else {}
    L=json.load(open('IC14.json'))
    for i,k in enumerate(L):
        if '#' in k:continue
        j=P14.get(k,i);I[k]=Image.open(f'IC14_{j}.png').convert('RGBA')
S16='star play redo skip seed disk learn snd1 snd0 mus1 mus0 sword warn goal nt named trk evo n:mat seal menu up right arrows'.split()
W22={};W16={}
for k,m in I.items():
    c=m.crop(m.getbbox());r=Image.new('RGBA',(22,22));
    if max(c.size)>22:c=small(c,22);c=c.crop(c.getbbox())
    r.paste(c,((22-c.width)//2,(22-c.height)//2));W22[k]=r
    if k in S16:W16[k]=small(m)
def pack(D):
    o={}
    for k,m in D.items():
        f=flat(m);P,M=reduce([f],24);o[k]=[hx(P),rle(f,M)]
    return o
R='../proto79/pic.js';s=open(R).read();s=s.split('\n// 새 아이콘')[0].rstrip('\n')+'\n'
s+='// 새 아이콘: 포식 스킬과 갈래, 특기, 작은 단추, 악몽, 이야기\nObject.assign(IC22,'+json.dumps(pack(W22),separators=(',',':'))+');Object.assign(IC16,'+json.dumps(pack(W16),separators=(',',':'))+');\n'
open(R,'w').write(s);print(len(s),len(W22),len(W16))
Z=list(W16);T=Image.new('RGB',(18*16,18*((len(Z)+15)//16)),(86,92,94))
for i,k in enumerate(Z):T.paste(W16[k],(i%16*18+1,i//16*18+1),W16[k])
T.resize((T.width*4,T.height*4),0).save('_s16.png')
