from PIL import Image,ImageDraw
W,H=176,160;K=(14,12,20,255)
def sh(c,k):return tuple(max(0,min(255,int(v*k))) for v in c[:3])+(255,)
class C:
    def __init__(s):s.m=Image.new('RGBA',(W,H));s.d=ImageDraw.Draw(s.m)
    def poly(s,P,c):
        s.d.polygon(P,fill=sh(c,1));s.d.line(P+[P[0]],fill=K,width=2)
    def limb(s,P,w,c):
        for q,k,o in((w+4,None,0),(w,.72,0),(w*.55,1.08,-w*.18)):
            col=K if k is None else sh(c,k);Q=[(x+o,y+o) for x,y in P];s.d.line(Q,fill=col,width=int(q),joint='curve')
            for x,y in Q:s.d.ellipse([x-q/2,y-q/2,x+q/2,y+q/2],fill=col)
    def ball(s,x,y,r,c,ry=None):
        ry=ry or r;s.d.ellipse([x-r-2,y-ry-2,x+r+2,y+ry+2],fill=K);s.d.ellipse([x-r,y-ry,x+r,y+ry],fill=sh(c,.72));s.d.ellipse([x-r*.85,y-ry*.9,x+r*.35,y+ry*.25],fill=sh(c,1.1))
    def band(s,x,y,c):s.d.rectangle([x-9,y-5,x+9,y+4],fill=K);s.d.rectangle([x-8,y-4,x+8,y+3],fill=c+(255,))
BAND=[(140,220,255),(150,70,240),(230,40,50),(255,210,70)]
# 팔 넷: 왼위, 오른위, 왼아래, 오른아래 (어깨, 팔꿈치, 손)
ARM=[[(60,62),(30,60),(22,32)],[(116,62),(146,58),(154,30)],[(58,76),(32,92),(30,122)],[(118,76),(146,90),(150,118)]]
def body(c,ar,skin,leg):
    c.limb([(76,112),(66,132),(62,150)],20,leg);c.limb([(102,112),(114,132),(118,150)],20,leg)
    for x in(60,122):c.ball(x+2,152,13,leg,6)
def arms(c,cols,w=17,idx=(0,1,2,3)):
    for i in idx:
        c.limb(ARM[i],w,cols[i]);x,y=ARM[i][2];c.ball(x,y,11,cols[i]);ax,ay=ARM[i][1];c.band(x+(ax-x)*.4,y+(ay-y)*.42,BAND[i])
def head(c,g,crown,eye=(255,220,60)):
    c.poly([(70,40),(30,14),(38,36),(68,54)],g);c.poly([(108,40),(150,10),(142,36),(110,54)],sh(g,.8))
    c.ball(90,44,22,g,19)
    c.d.rectangle([80,50,110,60],fill=K)
    for x in range(81,110,5):c.d.polygon([(x,50),(x+4,50),(x+2,56)],fill=(250,240,215,255));c.d.polygon([(x,60),(x+4,60),(x+2,55)],fill=(250,240,215,255))
    c.ball(100,40,5,eye);c.d.line([(80,38),(90,42)],fill=K,width=3)
    if crown:
        for i,x in enumerate(range(72,112,8)):h=[14,20,27,20,14][i];c.poly([(x-4,28),(x+4,28),(x,28-h)],crown)
        c.d.rectangle([68,26,112,32],fill=sh(crown,.7),outline=K)
# 1 뼈 갑옷 대군주
def A():
    c=C();G=(84,128,62);B=(62,56,74);I=(232,218,186)
    c.poly([(58,50),(120,50),(148,146),(132,140),(122,152),(100,142),(84,154),(64,142),(46,152),(30,142)],(110,22,44))
    arms(c,[sh(G,.75)]*4,16,(0,1));body(c,None,G,B)
    c.poly([(56,54),(122,54),(114,98),(106,118),(72,118),(64,98)],B)
    for y in range(66,108,9):c.d.line([(68,y),(86,y+4)],fill=I,width=3);c.d.line([(110,y),(92,y+4)],fill=I,width=3)
    c.d.line([(89,60),(89,110)],fill=I,width=4);c.poly([(66,108),(112,108),(108,130),(89,140),(70,130)],B)
    arms(c,[G]*4,18,(2,3))
    for x in(54,124):
        c.ball(x,58,17,B,14)
        for k in(-1,0,1):c.poly([(x+k*10-4,48),(x+k*10+4,48),(x+k*14,30)],I)
    head(c,G,I);return c.m
# 2 보스를 삼킨 괴물
def Bm():
    c=C();G=(58,72,48);co=[(120,190,225),(176,58,40),(222,212,190),(176,182,200)]
    arms(c,co,20,(0,1));body(c,None,G,G)
    c.poly([(46,56),(128,54),(122,96),(110,122),(68,122),(54,96)],G)
    c.ball(89,86,11,(120,255,120))
    for y in range(64,116,9):c.d.line([(66,y),(84,y+4)],fill=(222,212,190,255),width=3);c.d.line([(112,y),(94,y+4)],fill=(222,212,190,255),width=3)
    c.poly([(66,112),(112,112),(116,138),(100,128),(90,142),(78,128),(62,138)],(92,62,40))
    arms(c,co,20,(2,3))
    c.poly([(40,60),(48,30),(58,52)],co[0]);c.poly([(52,54),(64,28),(70,50)],co[0]);c.poly([(112,50),(122,26),(130,56)],co[1]);c.poly([(124,56),(140,34),(140,62)],co[1])
    head(c,G,None);c.poly([(76,28),(66,4),(86,24)],(235,225,200));c.poly([(100,26),(116,2),(110,30)],(150,40,34));return c.m
# 3 별에 잠식된 자
def S():
    c=C();N=(30,28,62);Y=(255,214,96)
    arms(c,[sh(N,.85)]*4,15,(0,1));c.limb([(78,112),(68,132),(64,150)],16,N);c.limb([(100,112),(112,132),(116,150)],16,N)
    c.poly([(54,54),(124,54),(112,96),(102,120),(76,120),(66,96)],N);c.ball(89,82,12,Y)
    for P in([(89,82),(70,64),(60,60)],[(89,82),(110,70),(122,62)],[(89,82),(84,104),(94,118)],[(89,82),(72,92)],[(89,82),(106,96)]):c.d.line(P,fill=Y+(255,),width=2)
    c.poly([(70,112),(110,112),(120,146),(104,136),(90,150),(76,136),(60,146)],(56,34,110))
    arms(c,[N]*4,16,(2,3));head(c,N,Y,(255,255,240));c.poly([(96,24),(114,30),(114,52),(100,48),(104,36)],Y);return c.m
for n,f in(('A',A),('B',Bm),('S',S)):f().save(f'I{n}.png')
R=Image.new('RGB',(W*3,H),(90,100,100))
for i,n in enumerate('ABS'):m=Image.open(f'I{n}.png');R.paste(m,(i*W,0),m)
R.resize((W*9,H*3),0).save('i.png')
