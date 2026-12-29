# 먼저 진화한 자 → ../proto/fst.js. 팔찌 색으로 손 자리를 찾아 무기를 코드로 쥐인다
import sys;sys.argv=['x']
from bake3 import *
import enc,colorsys
def L(q,i):return big(clean(Image.open(f'FS{q}__{i}.png').convert('RGBA')))
b=clean(Image.open('FSB.png').convert('RGBA'));fx,fy=72,134;G={'i':b}
for n in range(1,9):G['w%d'%n]=L('w',n)
for q,I in dict(a=(1,2,3,5,6,7),b=(2,3,4,5,6,7),c=(2,3,4,5,6),d=(2,4,7,8),r=(1,2,3,5),e=(2,3,4,5,7),l=(2,3,4,5,6,8),k=(2,3,4,5,7)).items():
    for i in I:G[q+str(i)]=L(q,i)
# 땅을 칠 때 흰 부스러기가 몸에 붙어 있으면 지운다
p=G['a6'].load() if 'a6' in G else None
for q in('a5','a6','a7'):
    if q in G:
        m=G[q];p=m.load()
        for y in range(96,136):
            for x in range(84,152):
                c=p[x,y]
                if c[3] and min(c[:3])>205:p[x,y]=(0,0,0,0)
        G[q]=big(m)
def cls(c):
    r,g,b_,a=c
    if not a:return None
    h,l,s=colorsys.rgb_to_hls(r/255,g/255,b_/255);h*=360
    if s<.45 or l<.18:return None
    if (h<14 or h>346) and .25<l<.8 and r>140:return'r'
    if 40<h<56 and r>225 and g>175:return'g'
    if 255<h<292 and l>.3:return'v'
    if 190<h<215 and l>.4:return'b'
A={}
for q,m in G.items():
    p=m.load();B={}
    for y in range(m.height):
        for x in range(m.width):
            c=cls(p[x,y])
            if c:B.setdefault(c,set()).add((x,y))
    o={}
    for c,S in B.items():
        best=[]
        S=set(S)
        while S:
            s0=S.pop();C=[s0]
            for a,d in C:
                for i in(-2,-1,0,1,2):
                    for j in(-2,-1,0,1,2):
                        u=(a+i,d+j)
                        if u in S:S.discard(u);C.append(u)
            C=[u for u in C if not(c=='r' and 62<=u[0]<=88 and 84<=u[1]<=104)]
            # 눈(노랑)과 팔찌를 가른다: 눈은 머리 높이의 가운데
            if c=='g':
                X=sum(u[0] for u in C)/max(1,len(C));Y=sum(u[1] for u in C)/max(1,len(C))
                if any(p[u][0]>250 and p[u][1]>250 for u in C):continue
            if len(C)>len(best):best=C
        if len(best)>9:o[c]=(round(sum(u[0] for u in best)/len(best)-fx),round(sum(u[1] for u in best)/len(best)-fy))
    A[q]=o
for q in A:print(q,A[q])
json.dump(A,open('fsA.json','w'))
W={n:clean(Image.open(f'BW_{n}.png').convert('RGBA')) for n in('sword','bone','staff','ball')}
use=list(G);hd=b.crop((52,18,102,58))
def shrink(m,W_):
    m=m.resize((W_*4,W_*4),0);o=Image.new('RGBA',(W_,W_));d=o.load();s=m.load()
    for y in range(W_):
        for x in range(W_):
            c=Counter(s[x*4+i,y*4+j] for i in range(4) for j in range(4)).most_common(1)[0][0]
            if c[3]:d[x,y]=c
    return o
f=b.crop((56,18,98,60));FC=[shrink(f,24),shrink(f,16)]
OR={'sword':(64,107),'bone':(64,105),'staff':(64,70),'ball':(32,30)}
Pp,M=reduce([flat(G[k]) for k in use]+[flat(x) for x in FC],40);F={}
for k in use:
    m=G[k];bb=m.getbbox();c=m.crop(bb);F[k]=[c.width,c.height,fx-bb[0],fy-bb[1],rle(flat(c),M)]
WP={}
for n,m in W.items():
    P2,M2=reduce([flat(m)],20);bb=m.getbbox();c=m.crop(bb);WP[n]=[enc.hx(P2),c.width,c.height,OR[n][0]-bb[0],OR[n][1]-bb[1],rle(flat(c),M2)]
s='// 먼저 진화한 자 (PixelLab). 무기는 따로 그려 손에 쥐인다: 팔찌 자리 b(왼쪽 위) v(오른쪽 위) r(왼쪽 아래) g(오른쪽 아래)\nNPD.m_elder='+json.dumps([enc.hx(Pp),F,{},[rle(flat(x),M) for x in FC]],separators=(',',':'))+';\nconst EHAND='+json.dumps(A,separators=(',',':'))+',EWP='+json.dumps(WP,separators=(',',':'))+';\n'
open('../proto/fst.js','w').write(s);print(len(s),len(use))
S=Image.new('RGB',(9*152,((len(use)+8)//9)*136),(74,92,84))
from PIL import ImageDraw
d=ImageDraw.Draw(S)
for j,k in enumerate(use):
    X,Y=j%9*152,j//9*136;S.paste(G[k],(X,Y),G[k]);d.text((X+2,Y+2),k,fill=(255,255,0))
    for c,(x,y) in A[k].items():
        col={'r':(255,0,0),'g':(255,220,0),'v':(255,0,255),'b':(0,200,255)}[c];d.ellipse((X+fx+x-6,Y+fy+y-6,X+fx+x+6,Y+fy+y+6),outline=col)
S.save('fsb9.png')
