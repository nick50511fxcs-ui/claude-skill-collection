from lst import *
from PIL import ImageDraw,ImageFont
K=[k for k in sorted(Lk,key=lambda k:(R[k]['tier'] or 99,k)) if k not in('m_ogre2','n_sboar')]
for p in range(3):
    L=K[p*45:p*45+45];S=Image.new('RGB',(9*200,5*200),(84,100,94));g=ImageDraw.Draw(S)
    for i,k in enumerate(L):
        a=Image.open(B(k,'a')).convert('RGBA');b=a.getbbox();c=a.crop(b);c=c.resize((c.width*4,c.height*4),0);x,y=i%9*200,i//9*200;S.paste(c,(x+100-c.width//2,y+196-c.height),c);g.text((x+4,y+2),f"{R[k]['tier']} {k} {''.join(Lk[k])}",fill=(255,240,120))
    S.save(f'base{p}.png')
