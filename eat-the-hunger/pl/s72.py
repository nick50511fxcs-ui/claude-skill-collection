import sys;ARG=sys.argv[1:];sys.argv=['x']
from sty import *
from PIL import Image
def full(m):# 바닥 띠: 가로로 거의 꽉 찬 줄의 첫 줄
    a=m.split()[3]
    for y in range(m.height//2,m.height):
        if sum(a.getpixel((x,y))>99 for x in range(m.width))>m.width*.93:return y
    return m.height
C={}
for k in('rock','ice','lava','grave'):
    m=Image.open(f's7/{k}.png').convert('RGBA');y=full(m);print(k,'바닥',y,m.size)
    m=m.crop((0,0,m.width,y));h=(m.height+3)//4*4;o=Image.new('RGBA',(m.width,h));o.paste(m,(0,h-m.height));C[k]=o
m=Image.open('s7/dust.png').convert('RGBA');C['dust']=m.crop((60,0,128,72));m=Image.open('s7/flame.png').convert('RGBA');C['flame']=m.crop((0,0,140,96))
C['pool']=Image.open('s7/pool.png').convert('RGBA');C['bite']=Image.open('s7/bite.png').convert('RGBA')
for k,m in C.items():
    if k=='flame':
        q=m.load()
        for y in range(96):
            for x in range(140):
                pass
    m.save(f's7/A_{k}.png')
AN={'rock':(8,'rock slabs crack apart and crumble, stones fly outward and fall down, bright flash fades, dust clouds spread wide and dissolve until nothing is left'),
'ice':(8,'ice crystals shatter into small shards that fly outward and fall, snow puff spreads and dissolves until nothing is left'),
'lava':(8,'lava bursts upward, basalt slabs crumble and fall, embers fly, fire dies down to dark smoke until nothing is left'),
'grave':(8,'skeletal hand grabs and claws forward, then sinks back down and ghost flame fades until nothing is left'),
'dust':(6,'dust cloud rolls and billows to the right, puffs grow and dissolve, looping'),
'flame':(8,'fire breath roars and flickers violently to the left, flames ripple, continuous looping jet'),
'pool':(6,'poison puddle bubbles rise and pop, surface ripples, looping'),
'bite':(6,'jaws snap shut hard, fangs interlock, venom splashes outward and fades')}
if ARG and ARG[0]=='go':
    K=ARG[1:] or list(AN)
    with ThreadPoolExecutor(4) as P:
        for r in P.map(lambda k:anim('s7/F_'+k,f's7/A_{k}.png',AN[k][0],AN[k][1]),K):print(r)
    print(call('GET','/balance')['subscription']['generations'])
import glob,os
R=[]
for k in AN:
    L=sorted(glob.glob(f's7/F_{k}_*.png'),key=lambda f:int(f.split('_')[-1][:-4])) or [f's7/A_{k}.png']
    R.append([Image.open(f).convert('RGBA') for f in L])
W=max(sum(m.width+2 for m in r) for r in R);H=sum(r[0].height+4 for r in R);S=Image.new('RGB',(W,H),(70,80,76));y=0
for r in R:
    x=0
    for m in r:S.paste(m,(x,y),m);x+=m.width+2
    y+=r[0].height+4
S.save('../zs/bC.png');print(S.size)
