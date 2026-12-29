from boss3 import *
from PIL import Image
m=clean(Image.open('DRb.png').convert('RGBA'));p=m.load()
# 발밑 용암 고리와 불꽃을 지운다: 노랑 선만 있는 바닥 둘레
for y in range(m.height):
    for x in range(m.width):
        r,g,b,a=p[x,y]
        if a and y>158 and (r>200 and g>150 and b<130):p[x,y]=(0,0,0,0)
m=m.transpose(Image.FLIP_LEFT_RIGHT);m.save('DR.png');print(m.getbbox(),m.size)
go([('DRi','DR.png','breathing slowly and heavily, wings swaying slightly, chest glowing','DR.png'),
('DRf','DR.png','stretching the neck forward and breathing a stream of fire from the wide open mouth, facing left',None),
('DRn','DR.png','raising the head high and inhaling deeply, chest swelling and glowing bright orange, wings spread wide',None),
('DRs','DR.png','raising the front claw high and smashing it down on the ground in front, facing left',None),
('DRo','DR.png','choking and collapsing forward, head and neck falling down to the ground, eyes closed, exhausted',None)])
