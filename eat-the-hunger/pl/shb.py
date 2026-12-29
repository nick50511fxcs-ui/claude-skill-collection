import sys
from PIL import Image
# 여러 동작을 한 장에: python3 shb.py out scale name...
o,z=sys.argv[1],float(sys.argv[2]);N=sys.argv[3:];R=[[Image.open(f'{n}_{i}.png').convert('RGBA') for i in range(9)] for n in N]
w=max(f.width for r in R for f in r);h=[r[0].height for r in R];S=Image.new('RGB',(w*9,sum(h)),(88,96,110));y=0
for r in R:
    for i,f in enumerate(r):S.paste(f,(i*w+(w-f.width)//2,y),f)
    y+=r[0].height
S.resize((int(S.width*z),int(S.height*z)),0).save(o)
