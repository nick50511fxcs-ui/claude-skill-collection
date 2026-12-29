from PIL import Image,ImageDraw,ImageOps
import json
O=lambda n:Image.open(n+'.png').convert('RGBA')
FL=ImageOps.mirror
def put(k,m):m.save(f'P9_{k}.png');pk[k]=f'P9_{k}'
pk=json.load(open('pk.json'))
for k,n in dict(eldertitan='GD_8',suragod='GD_9',demonking='GD_10',underking='GD_19',abysseye='GD_12',gobemperor='GD_7',swarmhand='SD_1',lastvanguard='SD_40',graveyard='SD_33',eternalflame='SD_42',lastbier='SD_35',m_starbug='GD_48',m_fangel='GD_49',m_guard='GD_50',m_skeeper='GD_51').items():put(k,O(n))
for k,n in dict(worldwolf='GD_13',chaosdragon='GD_6').items():put(k,FL(O(n)))
# 원소의 어머니: 눈 자국을 지운다
m=O('SD_8');q=m.load();A,B,C=q[20,17],q[17,17],q[24,11]
for y in range(11,16):
    for x in range(17,25):
        if q[x,y][3]:
            l=.3*q[x,y][0]+.59*q[x,y][1]+.11*q[x,y][2]
            if l<165:q[x,y]=q[20,16]
q[17,13]=q[17,12];put('elementmother',m)
# 만상의 의태신: 눈과 입을 지우고 엄니를 뿔로 옮긴다
m=O('SD_2');q=m.load();g=q[20,24];hi=q[17,14]
for y in range(14,27):
    for x in range(14,25):
        c=q[x,y];l=.3*c[0]+.59*c[1]+.11*c[2]
        if c[3] and (l<150 or (c[0]>c[2]+8)):q[x,y]=(172,184,204,255) if x>18 else (196,208,224,255)
for y in range(18,26):
    for x in range(17,24):
        if q[x,y][0]>215 and q[x,y][2]<235:q[x,y]=(172,184,204,255)
K=(44,40,52,255);I=(250,240,214,255);J=(214,190,140,255)
def horn(P):
    for x,y in P:
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            if 0<=x+a<42 and 0<=y+b<42 and q[x+a,y+b][3]==0:q[x+a,y+b]=K
    for i,(x,y) in enumerate(P):q[x,y]=I if i%3<2 else J
horn([(14,13),(13,12),(12,11),(12,10),(13,11),(11,9),(11,8),(12,9),(11,7),(12,6),(12,7),(13,5)])
horn([(22,12),(23,11),(24,10),(24,9),(23,10),(24,8),(24,7),(23,8),(23,6)])
put('mimicgod',FL(m))
# 심해의 대점액: 배를 비치는 몸 안으로 옮기고 눈과 입을 지운다
m=O('SD_3');q=m.load();ship={}
for y in range(5,24):
    for x in range(11,33):
        c=q[x,y]
        if c[3] and c[0]>=c[2]-2 and not(x<13 and c[0]>140) and c[1]<140 and not(c[0]>200 and c[2]>120):
            ship[x,y]=c;q[x,y]=(0,0,0,0)
D,M,L=(20,70,74,255),(48,170,156,255),(76,214,186,255)
for x in range(4,30):
    ys=[y for y in range(15,41) if q[x,y][3]]
    if x>=12 and ys:
        t=min(ys)
        if x>=17:
            t=min(t,22+max(0,(x-20))//4)
            for y in range(t,max(ys)):
                if not q[x,y][3]:q[x,y]=M
        q[x,t]=D;
        if t+1<41:q[x,t+1]=L
for y in range(30,33):
    for x in range(13,18):q[x,y]=(48,170,156,255)
for y in range(32,37):
    for x in range(4,19):
        c=q[x,y]
        if c[3] and sum(c[:3])<230 and x>4 and x<18:q[x,y]=(48,170,156,255)
cx,cy=18,31
for y in range(42):
    for x in range(42):
        e=((x-cx)/12.5)**2+((y-cy)/7.2)**2
        if e<1:q[x,y]=(16,66,78,255) if e<.8 else (30,116,118,255)
sm=Image.new('RGBA',(22,19))
for (x,y),c in ship.items():sm.putpixel((x-11,y-5),c)
b=sm.getbbox();sm=sm.crop(b);sm=sm.resize((17,12),0);s=sm.load()
for y in range(sm.height):
    for x in range(sm.width):
        if s[x,y][3]:
            c=s[x,y];q[cx-8+x,cy-6+y]=tuple(int(c[i]*.86+(20,70,76)[i]*.3) for i in range(3))+(255,)
for x,y in((9,28),(27,29),(26,35),(10,34)):q[x,y]=(150,240,230,255)
for x in range(8,16):q[x,25]=(180,255,240,255) if x<13 else q[x,25]
put('deepslime',FL(m))
json.dump(pk,open('pk.json','w'))
K9='eldertitan suragod demonking underking abysseye worldwolf chaosdragon gobemperor elementmother swarmhand mimicgod deepslime lastvanguard graveyard eternalflame lastbier m_starbug m_fangel m_guard m_skeeper'.split()
W=Image.new('RGB',(7*220,3*220),(74,92,84))
for i,k in enumerate(K9):
    m=Image.open(pk[k]+'.png').convert('RGBA').resize((210,210),0);W.paste(m,(i%7*220+5,i//7*220+5),m)
W.save('z9.png')
