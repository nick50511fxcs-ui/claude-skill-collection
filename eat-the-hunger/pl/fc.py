from PIL import Image,ImageDraw
import sys;sys.argv=['x']
from bake3 import B
K='cyclops frostgiant firegiant asura dullahan lich ifrit deathknight vampire phantom nightmare manticore chimera wyvern faceless obsidian general bonerain chariot centipede priest conductor m_yeti m_golem m_spider m_harpy'.split()
S=Image.new('RGB',(9*200,3*230),(70,80,90));d=ImageDraw.Draw(S)
for i,k in enumerate(K):
    b=Image.open(B(k,'w')).convert('RGBA');b=b.crop(b.getbbox());m=b.resize((b.width*4,b.height*4),0);X,Y=i%9*200,i//9*230;S.paste(m,(X,Y+10),m)
    for q in range(0,50,10):d.line((X+q*4,Y+10,X+q*4,Y+200),fill=(255,255,0) if q%20==0 else (150,150,0));d.line((X,Y+10+q*4,X+190,Y+10+q*4),fill=(255,255,0) if q%20==0 else (150,150,0))
    d.text((X+2,Y),k,fill='white')
S.save('fc.png')
