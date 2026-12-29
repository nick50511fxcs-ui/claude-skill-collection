import sys,glob
from PIL import Image
o=sys.argv[1];d=sys.argv[2];n=[int(v) for v in sys.argv[3].split(',')]
L=sorted(glob.glob(d+'/*.png'));I=[Image.open(L[min(k,len(L)-1)]).convert('RGB') for k in n];w,h=I[0].size
s=Image.new('RGB',(w*4,h*((len(I)+3)//4)))
for i,m in enumerate(I):s.paste(m,(i%4*w,i//4*h))
s.save(o)
