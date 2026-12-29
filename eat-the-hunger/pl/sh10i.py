from PIL import Image
import json
L=json.load(open('icons10.json'));W=Image.new('RGB',(16*52,4*62),(40,50,54))
from PIL import ImageDraw
d=ImageDraw.Draw(W)
for i,k in enumerate(L):
    m=Image.open(f'IC10_{i}.png').convert('RGBA');m=m.resize((m.width*2,m.height*2),0);x,y=i%16*52,i//16*62;W.paste(m,(x+2,y+2),m);d.text((x+1,y+50),k[-8:],fill=(255,255,255))
W.save('ic10.png')
