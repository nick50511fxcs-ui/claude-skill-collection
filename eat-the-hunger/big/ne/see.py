import sys,json
from PIL import Image,ImageDraw
import n85,glob,os
def sh(o,ks,pre='D_%s_21_0.png',C=7,Z=3,W=96,H=96):
    S=json.load(open('../nd/_src85.json'));R=Image.new('RGB',(C*W*Z,-(-len(ks)//C)*H*Z),(118,140,132));g=ImageDraw.Draw(R)
    for i,k in enumerate(ks):
        f=pre%k
        if not os.path.exists(f):continue
        m=Image.open(f).convert('RGBA');b=m.getbbox();c=m.crop(b);c=c.resize((c.width*Z,c.height*Z),0);x,y=i%C*W*Z,i//C*H*Z;R.paste(c,(x+(W*Z-c.width)//2,y+H*Z-6-c.height),c);g.text((x+4,y+3),f'{k} {b[2]-b[0]}x{b[3]-b[1]}',fill=(255,240,90))
    R.save(o)
if __name__=='__main__':
    ks=sys.argv[2:] or list(n85.G);sh(sys.argv[1],ks)
