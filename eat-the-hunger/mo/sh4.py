import sys
from PIL import Image
d=sys.argv[1];I=[Image.open(f'{d}/{int(i):03d}.png') for i in sys.argv[3].split(',')];w,h=I[0].size;n=2;S=Image.new('RGB',(w*n,h*((len(I)+1)//n)))
for j,m in enumerate(I):S.paste(m,(j%n*w,j//n*h))
S.save(sys.argv[2]);print(S.size)
