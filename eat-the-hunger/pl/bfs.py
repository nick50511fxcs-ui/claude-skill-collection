import sys,math
from PIL import Image,ImageDraw
o,z,c=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);L=sys.argv[4:];M=[Image.open(f).convert('RGBA') for f in L];W=max(m.width for m in M)*z+8;H=max(m.height for m in M)*z+18
S=Image.new('RGB',(W*c,H*math.ceil(len(M)/c)),(52,60,70));D=ImageDraw.Draw(S)
for i,m in enumerate(M):
    m=m.resize((m.width*z,m.height*z),0);S.paste(m,(i%c*W+4,i//c*H+16),m);D.text((i%c*W+4,i//c*H+2),L[i].split('/')[-1][:-4]+' %dx%d'%M[i].size,fill=(255,255,90))
S.save(o)
