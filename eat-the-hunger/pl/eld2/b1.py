import sys,os;sys.path.insert(0,os.path.abspath('..'))
D=os.getcwd();os.chdir('..')
from boss1 import *
os.chdir(D)
from PIL import ImageDraw
K=(12,10,20,255)
m=Image.open('ML90.png').convert('RGBA');b=m.getbbox();c=m.crop(b);print(b)
# 넉넉한 화판, 등 뒤에 큰 망토와 뼈 어깨를 밑그림으로 깐다
W,H=192,168;r=Image.new('RGBA',(W,H));d=ImageDraw.Draw(r)
def P(p,f):d.polygon(p,fill=f);d.line(p+[p[0]],fill=K,width=2)
ox,oy=(W-c.width)//2+4,H-4-c.height
P([(130,34),(98,24),(66,34),(40,60),(8,64),(22,78),(2,96),(24,100),(6,124),(32,120),(22,146),(48,136),(52,160),(74,142),(90,158),(112,130),(140,90)],(58,22,104,255));P([(100,40),(70,60),(40,100),(50,120),(80,110),(110,90)],(26,12,46,255))
r.alpha_composite(c,(ox,oy));d=ImageDraw.Draw(r)
sx,sy=ox+68,oy+28
P([(sx-16,sy+8),(sx-18,sy-6),(sx-26,sy-20),(sx-10,sy-12),(sx-8,sy-28),(sx+2,sy-12),(sx+12,sy-20),(sx+14,sy+2),(sx+6,sy+12)],(222,210,184,255))
q=r.load()
for y in range(oy,oy+36):
    for x in range(ox+84,ox+c.width):
        p=q[x,y]
        if p[3] and p[0]>150 and p[1]<90 and p[2]<90:q[x,y]=(255,216,90,255)
r.save('JB.png')
T='gigantic ancient time lord skeleton king, hunched broad shoulders with huge spiked bone pauldrons, enormous torn violet and black cape spread wide behind the back, tall golden crown, menacing skull face with one burning golden eye, blazing golden star inside the exposed rib cage, long arms with huge claws, torn violet robe, simple chunky low-resolution pixel art, few colors, hard 3-tone shading, terrifying near-final boss, high contrast, whole body inside the frame, side view facing right'
J=[('LB140',T,W,H,'JB.png',140,9),('LB240',T,W,H,'JB.png',240,9)]
for z in ThreadPoolExecutor(2).map(lambda a:px(*a),J):print(str(z)[:200])
S=Image.new('RGB',(196*3,172),(74,86,92))
for i,f in enumerate(['JB','LB140','LB240']):a=Image.open(f+'.png').convert('RGBA');S.paste(a,(i*196+2,2),a)
S.resize((S.width*3,S.height*3),0).save('b1.png')
