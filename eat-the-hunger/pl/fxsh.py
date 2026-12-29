import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import sys
from PIL import Image,ImageDraw
R=ROOT+'pixelfx/records/'
L=sys.argv[2:];S=Image.new('RGB',(2000,(len(L)+3)//4*300));d=ImageDraw.Draw(S)
for i,k in enumerate(L):
    m=Image.open(R+k+'/contact.png').convert('RGB');s=min(495/m.width,280/m.height);m=m.resize((int(m.width*s),int(m.height*s)));x,y=i%4*500,i//4*300;S.paste(m,(x,y+14));d.text((x+2,y+1),k+' %dx%d'%(m.width/s,m.height/s),fill=(255,255,0))
S.save(sys.argv[1])
