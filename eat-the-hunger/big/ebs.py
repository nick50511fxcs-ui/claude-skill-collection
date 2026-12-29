from PIL import Image,ImageDraw
import os,sys
B='lord hydra duo knight titan dragon hero elder hunger'.split();K='worldgiant wyvern lavasea reaper'.split();T=[16,30,46]
W,H=230,150
for n in range(3):
    im=Image.new('RGB',(W*6,H*6));g=ImageDraw.Draw(im)
    for r,b in enumerate(B[n*3:n*3+3]):
        for c,k in enumerate(K):
            for j,t in enumerate(T):
                f=f'_ep/{b}_{k}_{t}.png'
                if os.path.exists(f):
                    s=Image.open(f).convert('RGB').resize((384,240),0);x,y=((c%2)*3+j)*W,(r*2+c//2)*H;im.paste(s.crop((110,60,110+W,60+H)),(x,y));g.text((x+4,y+2),f'{b} {k} {t}',fill=(255,255,0))
    im.save(f'_eb{n}.png')
