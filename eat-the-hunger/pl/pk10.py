# 10차 첫 그림 고르기: 슬라임 얼굴처럼 보이는 곳을 지운다
from PIL import Image,ImageDraw
import json
O=lambda n:Image.open(f'TD_{n}.png').convert('RGBA')
pk=json.load(open('pk.json'))
def put(k,m):m.save(f'P10_{k}.png');pk[k]=f'P10_{k}'
for k,n in dict(worldgiant=36,ruingod=1,archfiend=14,deathself=3,voidself=16,firstbeast=5,lifesea=6,endlesswar=45,bonemount=34,undyingsoul=23).items():put(k,O(n))
m=O(55);q=m.load()
G1,G2,G3=(104,232,152,255),(136,240,176,255),(76,196,124,255)
for y in range(12,32):
    for x in range(12,31):
        c=q[x,y]
        if c[3] and not(c[1]>c[0]+40 and c[1]>c[2]+20) and not(x>=24 and y<16) and not(x<14) and not(y>26 and not(c[0]>c[1]+30)):
            q[x,y]=G2 if x<17 else G3 if x>27 else G1
# 안에 잠긴 성탑 하나 (얼굴처럼 보이지 않게 비스듬히)
T=[(20,15,'g'),(22,15,'g'),(24,15,'g')]+[(x,y,'g' if x<23 else 'd') for y in range(16,24) for x in range(20,25)]
for x,y,c in T:q[x,y]=(150,190,160,255) if c=='g' else (110,150,128,255)
for x,y in((22,18),(22,19)):q[x,y]=(70,108,92,255)
put('coverall',m)
m=O(56);q=m.load();c=q[26,17]
for y in range(12,19):
    for x in range(22,30):
        a=q[x,y]
        if a[3] and ((a[0]>220 and a[1]<120) or (a[0]>235 and a[1]>225 and a[2]>200)):q[x,y]=(255,216,64,255) if x<26 else (120,232,150,255)
put('onceall',m)
m=O(63);q=m.load()
for y in range(m.height):
    for x in range(m.width):
        a=q[x,y]
        if a[3] and max(a[:3])-min(a[:3])<14 and max(a[:3])<110:
            l=max(a[:3]);q[x,y]=(18,10,26,255) if l<24 else (46,30,64,255) if l<42 else (78,54,104,255) if l<62 else (116,86,146,255)
for x,y in((14,6),(21,6)):pass
put('m_hung',m)
json.dump(pk,open('pk.json','w'))
W=Image.new('RGB',(13*150,140),(70,84,92))
for i,k in enumerate('worldgiant ruingod archfiend deathself voidself firstbeast lifesea coverall onceall endlesswar bonemount undyingsoul m_hung'.split()):
    a=Image.open(pk[k]+'.png');a=a.resize((a.width*3,a.height*3),0);W.paste(a,(i*150,4),a)
W=W.crop((0,0,1950,140));W.save('p10.png')
W=Image.new('RGB',(3*340,340),(70,84,92))
for i,k in enumerate(['coverall','onceall','m_hung']):
    a=Image.open(pk[k]+'.png');a=a.resize((a.width*8,a.height*8),0);W.paste(a,(i*340,0),a)
W.save('p10b.png')
