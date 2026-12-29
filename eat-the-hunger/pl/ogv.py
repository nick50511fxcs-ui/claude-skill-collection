from PIL import Image
import sys,os
R=sys.argv[1].split(',');S=Image.new('RGB',(9*146,len(R)*138),(74,92,84))
for y,n in enumerate(R):
    for i in range(9):
        f=f'{n}_{i}.png'
        if os.path.exists(f):m=Image.open(f).convert('RGBA');S.paste(m,(i*146,y*138),m)
S.save('ogv.png')
