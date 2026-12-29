from PIL import Image,ImageDraw
import os
S='titan mountain wargod asuraking demonlord calamity firstvamp deadking|abyss nightreaper moonwolf elderdragon lavasea thundersea rotqueen slimecity|mirrorlord bonewarlord bonefort bonestorm soulguide requiemchoir m_silver m_xbow|m_hound m_doll m_garg m_griffin h_shield h_archer h_priest'.split('|')
for n,s in enumerate(S):
    K=s.split();W=Image.new('RGB',(19*66+10,len(K)*66),(86,96,100));d=ImageDraw.Draw(W)
    for r,k in enumerate(K):
        for c,q in enumerate(['w0','w3','w6']+['a%d'%i for i in range(1,9)]+['u%d'%i for i in range(1,9)]):
            f=f'N_{k}_{q[0]}_{q[1:]}.png'
            if os.path.exists(f):
                m=Image.open(f).convert('RGBA');W.paste(m,(c*66+1+(4 if c>2 else 0)+(4 if c>10 else 0),r*66+1),m)
        d.text((1,r*66),k[:9],fill=(255,255,120))
    W.save(f'sh9_{n}.png');print(W.size)
