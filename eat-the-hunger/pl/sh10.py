from PIL import Image,ImageDraw
import os
S='eldertitan suragod demonking underking abysseye|worldwolf chaosdragon gobemperor elementmother swarmhand|mimicgod deepslime lastvanguard graveyard eternalflame|lastbier m_starbug m_fangel m_guard m_skeeper'.split('|')
for n,s in enumerate(S):
    K=s.split();W=Image.new('RGB',(9*132+4,len(K)*2*132),(86,96,100));d=ImageDraw.Draw(W)
    for r,k in enumerate(K):
        for j,h in enumerate('au'):
            for c in range(9):
                f=f'N_{k}_{h}_{c}.png'
                if h=='u' and not os.path.exists(f):f=f'N_{k}_w_{c}.png'
                if os.path.exists(f):
                    m=Image.open(f).convert('RGBA').resize((128,128),0);W.paste(m,(c*132+2,(r*2+j)*132+2),m)
                d.text((c*132+3,(r*2+j)*132+1),(k[:9]+' ' if c==0 else '')+h+str(c),fill=(255,255,120))
    W.save(f'sh10_{n}.png')
