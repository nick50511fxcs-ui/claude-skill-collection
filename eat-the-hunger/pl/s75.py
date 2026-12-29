import sys;sys.argv=['x']
from sty import *
from PIL import Image
def cutfloor(k):
    m=Image.open(f's7/{k}c.png').convert('RGBA');a=m.split()[3];y=m.height
    for j in range(m.height//2,m.height):
        if sum(a.getpixel((x,j))>99 for x in range(m.width))>m.width*.93:y=j;break
    m=m.crop((0,0,m.width,y));h=(y+3)//4*4;o=Image.new('RGBA',(m.width,h));o.paste(m,(0,h-y));o.save(f's7/A_{k}.png');print(k,y)
J={'srock':(6,'rock chunks fly outward and fall, dust puffs spread and dissolve until nothing is left'),'slava':(6,'lava bursts outward, chunks fly and fall, fire turns to dark smoke and fades until nothing is left'),'sice':(6,'ice shards fly outward and fall, snow puffs dissolve until nothing is left')}
for k in J:cutfloor(k)
with ThreadPoolExecutor(3) as P:
    for r in P.map(lambda k:anim('s7/F_'+k,f's7/A_{k}.png',*J[k]),J):print(r)
print(call('GET','/balance')['subscription']['generations'])
S=Image.new('RGB',(640,230),(70,80,76));y=0
for k in J:
    for i in range(7):
        m=Image.open(f's7/F_{k}_{i}.png').convert('RGBA');S.paste(m,(i*90,y),m)
    y+=m.height+4
S.resize((1280,460),0).save('../zs/bC.png')
