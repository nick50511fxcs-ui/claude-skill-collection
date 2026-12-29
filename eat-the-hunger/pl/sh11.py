from PIL import Image,ImageDraw
import os,sys
S='worldgiant ruingod archfiend deathself|voidself firstbeast lifesea coverall|onceall endlesswar bonemount undyingsoul m_hung'.split('|')
for n,s in enumerate(S):
    K=s.split();R=[(k,h) for k in K for h in 'auw' if os.path.exists(f'N_{k}_{h}_0.png')];W=Image.new('RGB',(9*132+4,len(R)*132),(86,96,100));d=ImageDraw.Draw(W)
    for r,(k,h) in enumerate(R):
        for c in range(9):
            f=f'N_{k}_{h}_{c}.png'
            if os.path.exists(f):
                m=Image.open(f).convert('RGBA').resize((128,128),0);W.paste(m,(c*132+2,r*132+2),m)
            d.text((c*132+3,r*132+1),(k[:9]+' ' if c==0 else '')+h+str(c),fill=(255,255,120))
    W.save(f'sh11_{n}.png');print(W.size)
