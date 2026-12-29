import sys;sys.argv=['x']
from sty import *
from PIL import Image
import base64
D='huge monstrous alpha dire wolf boss, strict side view facing right, standing low and ready to pounce, enormous blazing mane of fire-red and orange flames from head to shoulders, dark crimson fur body, black legs with long ivory claws, glowing yellow eyes, open jaws with big fangs, scarred muzzle, two broken arrows stuck in the back, long flame-tipped tail. Chunky low-resolution 16-bit pixel art game sprite, big readable pixels, thick near-black outline, flat 4-tone shading, strong contrast, full body, no background, no text'
def go(s):
    j=call('POST','/create-image-pixen',{'description':D,'image_size':{'width':128,'height':112},'no_background':True,'seed':s,'outline':'single color black outline','detail':'medium detail'})
    open(f's7/rm_{s}.png','wb').write(base64.b64decode(j['image']['base64'].split(',')[-1]));return s
with ThreadPoolExecutor(4) as P:print(list(P.map(go,[11,12,13,14])))
print(call('GET','/balance')['subscription']['generations'])
S=Image.new('RGB',(132*4,114),(70,80,76))
for i,s in enumerate([11,12,13,14]):
    m=Image.open(f's7/rm_{s}.png').convert('RGBA');S.paste(m,(i*132,1),m)
S.resize((S.width*2,S.height*2),0).save('../zs/bC.png')
