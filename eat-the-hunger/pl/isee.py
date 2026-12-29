import json,sys
from PIL import Image,ImageDraw
n=sys.argv[1];K=json.load(open(n+'.json'));Z=3
T=Image.new('RGB',(16*130,4*146),(52,46,58));g=ImageDraw.Draw(T)
for i in range(64):
    try:a=Image.open(f'{n}_{i}.png').convert('RGBA')
    except Exception:continue
    b=a.getbbox();a=a.crop(b);z=max(1,min(4,126//max(a.size)));a=a.resize((a.width*z,a.height*z),0);x,y=i%16*130,i//16*146;T.paste(a,(x+(128-a.width)//2,y+(126-a.height)//2),a);g.text((x+4,y+132),f'{i} {K[i]}',fill=(255,240,160))
T.save('_'+n+'.png');print(a.size,b)
