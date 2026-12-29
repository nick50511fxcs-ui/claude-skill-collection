from boss1 import *
from base import clean
from PIL import ImageDraw
import math
m=clean(Image.open('OGa.png').convert('RGBA'));print(m.getbbox())
r=Image.new('RGBA',(128,128));r.paste(m,(9,6));d=ImageDraw.Draw(r)
# 큰 가시 몽둥이를 대충 그려 넣는다
hx,hy=37,86;ex,ey=13,113
def cap(x0,y0,x1,y1,w0,w1,c):
    for i in range(41):
        t=i/40;x=x0+(x1-x0)*t;y=y0+(y1-y0)*t;w=w0+(w1-w0)*t;d.ellipse([x-w,y-w,x+w,y+w],fill=c)
cap(hx+7,hy-8,ex,ey,3,11,(20,14,16,255));cap(hx+7,hy-8,ex,ey,2,10,(94,58,36,255));cap(hx+4,hy-6,ex-2,ey-3,1,6,(140,92,54,255))
for a in range(0,360,45):
    x=ex+math.cos(math.radians(a))*9;y=ey+math.sin(math.radians(a))*9;x2=ex+math.cos(math.radians(a))*14;y2=ey+math.sin(math.radians(a))*14
    d.line([x,y,x2,y2],fill=(20,14,16,255),width=4);d.line([x,y,x2,y2],fill=(214,206,186,255),width=2)
r.save('OGI.png')
A='giant two-headed ogre boss, left head red-faced and furious, right head grey-green and stupid with a big underbite, fat muscular grey-green body, red shoulder plates, leather belt with skull, holding a huge spiked wooden club low in the back hand, big clenched fist in front, facing right, full body, standing'
J=[('OG2a',A,128,128,'OGI.png',330,5),('OG2b',A,128,128,'OGI.png',220,9)]
for q in ThreadPoolExecutor(2).map(lambda a:px(*a),J):print(q)
S=Image.new('RGB',(3*132,132),(74,92,84))
for i,j in enumerate(['OGI','OG2a','OG2b']):m=Image.open(j+'.png').convert('RGBA');S.paste(m,(i*132+2,2),m)
S.resize((S.width*3,S.height*3),0).save('og1.png')
