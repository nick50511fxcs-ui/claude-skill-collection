from boss1 import *
import sys
# 새끼 그림을 세 배로 키워 밑그림으로 쓴다
m=Image.open('P10_m_hung.png').convert('RGBA');b=m.getbbox();m=m.crop(b);m=m.resize((m.width*3,m.height*3),0)
r=Image.new('RGBA',(128,128));r.paste(m,((128-m.width)//2,126-m.height));r.save('HGi.png')
A='gigantic starving shadow goblin monster, skinny black and dark purple body with visible ribs, huge ragged goblin ears, two small glowing white eyes, enormous wide open round mouth on the belly full of long white fangs with a starry purple void inside, very long thin arms with big claws reaching the ground, hunched, purple rim light, full body, facing right'
J=[('HGa',A,128,128,'HGi.png',200,5),('HGb',A,128,128,'HGi.png',120,11),('HGc',A,128,128,'HGi.png',280,33),('HGd',A,128,128,'BW_body.png',160,7)]
for r in ThreadPoolExecutor(2).map(lambda a:px(*a),J):print(r)
S=Image.new('RGB',(4*132,132),(74,92,84))
for i,j in enumerate(J):m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i*132+2,2),m)
S.resize((S.width*3,S.height*3),0).save('hg1.png')
print(call('GET','/balance',None)['subscription']['generations'])
