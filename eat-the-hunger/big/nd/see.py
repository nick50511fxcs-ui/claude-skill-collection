import sys;from PIL import Image,ImageDraw
L=sys.argv[2:];Z=2;R=Image.new('RGB',(128*Z*9,110*Z*len(L)),(74,92,84));g=ImageDraw.Draw(R)
for r,n in enumerate(L):
    for i in range(9):m=Image.open(f'M_{n}_11_{i}.png').convert('RGBA').crop((0,10,128,120)).resize((128*Z,110*Z),0);R.paste(m,(i*128*Z,r*110*Z),m);g.text((i*128*Z+4,r*110*Z+2),f'{n} {i}',fill=(255,240,90))
R.save(sys.argv[1])
