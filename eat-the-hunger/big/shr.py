from ext import G
from PIL import Image,ImageDraw
import sys
S=Image.new('RGB',(5*330,4*200),(74,92,84));g=ImageDraw.Draw(S)
for z,k in enumerate(G):
    a=Image.open(f'base/{k}.png').convert('RGBA');b=Image.open(f'R_{k}_{sys.argv[1] if len(sys.argv)>1 else "150_7"}.png').convert('RGBA');b=b.crop(b.getbbox());x,y=z%5*330,z//5*200
    a=a.resize((a.width*3,a.height*3),0);b=b.resize((b.width*3,b.height*3),0)
    S.paste(a,(x+70-a.width//2,y+190-a.height),a);S.paste(b,(x+230-b.width//2,y+190-b.height),b);g.text((x+3,y+3),f'{k} {b.width//3}x{b.height//3}',fill=(255,240,120))
S.save('_r.png')
