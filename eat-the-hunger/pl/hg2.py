from boss1 import *
import math
m=Image.open('HGb.png').convert('RGBA');b=m.getbbox();m=m.crop(b);h=126;w=min(128,round(m.width*h/m.height*1.12));m=m.resize((w,h),0)
r=Image.new('RGBA',(128,128));r.paste(m,((128-w)//2,1));q=r.load()
cx,cy,rx,ry=64,80,21,20
for y in range(128):
    for x in range(128):
        e=((x-cx)/rx)**2+((y-cy)/ry)**2
        if e<1:q[x,y]=(150,30,60,255) if e>.82 else (20,6,40,255)
        elif e<1.18:q[x,y]=(14,6,22,255)
for i in range(16):
    a=i/16*6.283
    for j in range(10):
        R=1-j*.055;wd=2.4*(1-j/10)
        for k in range(-3,4):
            if abs(k)<=wd:
                x=round(cx+math.cos(a)*rx*R*.95-math.sin(a)*k);y=round(cy+math.sin(a)*ry*R*.95+math.cos(a)*k)
                q[x,y]=(250,246,230,255)
for x,y in((58,78),(70,84),(64,72),(66,88)):q[x,y]=(190,140,255,255)
r.save('HGj.png')
A='gigantic starving shadow goblin baby monster, dark purple black skin, visible ribs, huge ragged goblin ears, two glowing white round eyes, open mouth with fangs, second enormous round mouth in the belly ringed with long white fangs and a starry purple void inside, very long thin arms with big claws, purple rim light, full body, facing right'
J=[('HGe',A,128,128,'HGj.png',300,5),('HGf',A,128,128,'HGj.png',420,11),('HGg',A,128,128,'HGj.png',220,21)]
for r in ThreadPoolExecutor(3).map(lambda a:px(*a),J):print(r)
S=Image.new('RGB',(4*132,132),(74,92,84))
for i,j in enumerate(['HGj']+[j[0] for j in J]):m=Image.open(j+'.png').convert('RGBA');S.paste(m,(i*132+2,2),m)
S.resize((S.width*3,S.height*3),0).save('hg2.png')
