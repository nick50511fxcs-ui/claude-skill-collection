import sys,os;sys.path.insert(0,os.path.abspath('..'))
D=os.getcwd();os.chdir('..')
from boss1 import *
os.chdir(D)
from PIL import ImageDraw
K=(12,10,20,255)
def P(d,p,c):d.polygon(p,fill=c);d.line(p+[p[0]],fill=K,width=2)
# L: 다리를 지우고 찢어진 로브 꼬리로, 고블린 귀
m=Image.open('NL3.png').convert('RGBA');q=m.load()
for y in range(97,160):
    for x in range(56,140):q[x,y]=(0,0,0,0)
d=ImageDraw.Draw(m);V=(44,30,74,255);V2=(70,46,112,255)
P(d,[(86,92),(128,92),(124,112),(130,132),(116,126),(112,152),(100,132),(84,158),(84,134),(60,150),(70,124),(78,108)],V);P(d,[(96,94),(118,94),(112,118),(104,140),(98,118)],V2)
P(d,[(131,22),(98,8),(110,24),(128,34)],(64,92,120,255));P(d,[(140,14),(136,2),(142,8),(146,0),(149,8),(156,4),(152,18)],(240,190,80,255));m.save('JL.png')
# Q: 큰 귀, 목 안의 별빛, 몸의 금
m=Image.open('NQ3.png').convert('RGBA');d=ImageDraw.Draw(m);Y=(255,206,90,255)
P(d,[(112,42),(84,14),(92,40),(108,54)],(40,56,110,255))
for L in([(70,60),(80,70),(76,84),(88,92)],[(54,84),(48,98),(54,112)],[(92,50),(102,60),(98,72)],[(70,108),(78,122),(74,136)]):d.line(L,fill=Y,width=2)
d.ellipse([136,78,148,88],fill=(255,240,170,255));m.save('JQ.png')
# K: 투구 대신 고블린 얼굴, 가슴의 별
m=Image.open('NK3.png').convert('RGBA');d=ImageDraw.Draw(m);G=(92,120,62,255)
P(d,[(84,34),(52,14),(60,34),(82,46)],G);P(d,[(98,34),(128,8),(122,32),(100,46)],(66,92,48,255));d.ellipse([78,24,104,50],fill=K);d.ellipse([80,26,102,48],fill=G);d.rectangle([86,40,102,46],fill=K)
for x in range(87,102,4):d.polygon([(x,40),(x+3,40),(x+1,45)],fill=(250,240,215,255))
d.ellipse([93,30,100,37],fill=Y)
P(d,[(78,26),(80,12),(85,22),(90,6),(95,22),(101,12),(104,26)],(236,220,184,255));P(d,[(90,54),(94,64),(104,68),(94,72),(90,84),(86,72),(76,68),(86,64)],Y);m.save('JK.png')
S=', simple chunky low-resolution pixel art, few colors, hard 3-tone shading, terrifying near-final boss, high contrast, whole body inside the frame, facing right'
T={'L':'gigantic floating ancient goblin time king wraith, no legs, lower body is a long torn violet and black robe tail trailing in the air, gaunt long blue-grey torso with exposed ribs, two long thin arms with huge claws, long torn goblin ears, broken golden crown, one burning golden eye, blazing golden star inside the rib cage',
'Q':'gigantic four-legged goblin beast that devours stars, huge front claws, massive hunched shoulders, spiky bone mane, long torn goblin ears, jaws wide open full of fangs with blinding golden starlight inside the throat, one burning golden eye, old broken swords stuck in its back, midnight blue fur with glowing golden cracks',
'K':'gigantic ancient goblin warlord king, green goblin face with long torn ears, snarling fangs, one burning golden eye, tall jagged bone crown, massive black iron plate armor with blazing golden star burning through the broken chest plate, golden cracks, colossal jagged greatsword, long torn dark cape'}
J=[(f'M{k}{s}',T[k]+S,176,160,f'J{k}.png',s,9) for k in 'LQK' for s in(90,190)]
for r in ThreadPoolExecutor(3).map(lambda a:px(*a),J):print(str(r)[:200])
print(call('GET','/balance',None)['subscription']['generations'])
S=Image.new('RGB',(180*3,328),(74,86,92))
for i,j in enumerate(J):m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i//2*180+2,i%2*164+2),m)
S.resize((S.width*3,S.height*3),0).save('n2.png')
