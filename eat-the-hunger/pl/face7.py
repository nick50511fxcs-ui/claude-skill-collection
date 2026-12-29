from PIL import Image,ImageDraw
from an5 import B
S='hundred berg rakshasa yaksha archlich archdemon elemental vamplord bonedragon reaper shadowlord direwolf basilisk drake mimicking marshal thousandhand walkingtomb seadragon lighthouse maestro m_lizard m_ash m_fhound m_obs n_witch n_smith n_fox n_knight'.split()
W=Image.new('RGB',(10*150,3*165),(86,96,100));d=ImageDraw.Draw(W)
for i,k in enumerate(S):
    b=Image.open(B(k,'w')).convert('RGBA');b=b.crop(b.getbbox());X,Y=i%10*150+14,i//10*165+14
    m=b.resize((b.width*3,b.height*3),0);W.paste(m,(X,Y),m)
    for t in range(0,48,10):d.line([(X+t*3,Y-6),(X+t*3,Y-1)],fill=(255,255,0));d.line([(X-6,Y+t*3),(X-1,Y+t*3)],fill=(255,255,0));d.line([(X+t*3,Y),(X+t*3,Y+140)],fill=(120,120,60));d.line([(X,Y+t*3),(X+130,Y+t*3)],fill=(120,120,60))
    d.text((X+30,Y-14),k,fill=(255,255,255))
W.save('face7.png')
