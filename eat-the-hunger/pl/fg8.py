import sys;sys.argv=['x','-n']
from an5 import *
import an9
K='titan mountain wargod asuraking demonlord calamity firstvamp deadking abyss nightreaper moonwolf elderdragon lavasea thundersea rotqueen slimecity mirrorlord bonewarlord bonefort bonestorm soulguide requiemchoir m_silver m_xbow m_hound m_doll m_garg m_griffin h_shield h_archer h_priest'.split()
from PIL import ImageDraw
W=Image.new('RGB',(8*200,4*208),(86,96,100));d=ImageDraw.Draw(W)
for n,k in enumerate(K):
    b=Image.open(B(k,'w')).convert('RGBA');X,Y=n%8*200,n//8*208
    if n==0:print(b.size,b.getbbox())
    c=b.crop((8,8,58,60)).resize((200,208),0);W.paste(c,(X,Y),c)
    for g in range(0,50,10):
        d.line((X+g*4,Y,X+g*4,Y+207),fill=(120,130,134));d.line((X,Y+g*4,X+199,Y+g*4),fill=(120,130,134));d.text((X+g*4+1,Y),str(g+8),fill=(255,255,0));d.text((X,Y+g*4),str(g+8),fill=(0,255,255))
    d.text((X+90,Y+196),k,fill=(255,255,255))
W.save('fg8.png')
