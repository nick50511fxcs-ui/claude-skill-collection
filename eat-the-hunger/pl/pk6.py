from PIL import Image
import json
N=dict(zip('cyclops frostgiant firegiant asura dullahan lich ifrit deathknight vampire phantom nightmare manticore chimera wyvern'.split(),range(14)))
pk=json.load(open('pk.json'))
def fill(m,B):
    q=m.load()
    for x0,y0,x1,y1 in B:
        for y in range(y0,y1+1):
            a,b=q[x0-1,y],q[x1+1,y]
            for x in range(x0,x1+1):q[x,y]=a if x-x0<=x1-x else b
E={'volcano':(6,[]),'thunderhead':(1,[(18,19,22,23),(26,18,29,22)]),'rotbog':(2,[(16,26,22,31),(26,24,31,28),(23,28,27,31)]),'thousand':(3,[(18,26,19,29),(24,28,26,32)]),'faceless':(4,[(16,14,20,17),(23,14,26,17)]),'obsidian':(5,[(20,11,24,15),(26,11,29,15)])}
for k,(i,B) in E.items():
    m=Image.open(f'SA_{i}.png').convert('RGBA');fill(m,B);q=m.load()
    if k=='volcano':
        for y in range(18,38):
            for x in range(12,31):
                d=((x-20.6)/8.6)**2+((y-27)/9)**2
                r=q[x,y]
                if d<1.0:q[x,y]=((120,10,16,255) if d>.8 else (214,34,14,255) if d>.55 else (255,96,8,255) if d>.3 else (255,160,30,255) if d>.09 else (255,230,120,255))
                elif r[0]>150:q[x,y]=(60,22,30,255)
        for x,y in((17,22),(18,21),(16,23),(24,31),(25,30),(23,32)):q[x,y]=(255,214,110,255)
    m.save(f'E_{k}.png');pk[k]='E_'+k
for k,i in N.items():pk[k]=f'GA_{i}'
for i,k in enumerate('general bonerain chariot centipede priest conductor'.split()):pk[k]=f'SA_{30+i}'
for i,k in enumerate('m_yeti m_golem m_spider m_harpy'.split()):pk[k]=f'GA_{56+i}'
json.dump(pk,open('pk.json','w'))
S=Image.new('RGB',(6*42*6,42*6),(74,92,84))
for i,k in enumerate(E):m=Image.open(f'E_{k}.png').resize((252,252),0);S.paste(m,(i*252,0),m)
S.save('eye2.png')
