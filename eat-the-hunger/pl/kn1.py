from sty import *
from PIL import Image
m=Image.open('B64_m_nameless.png').convert('RGBA');c=m.crop(m.getbbox());c=c.resize((c.width*2,c.height*2),0);r=Image.new('RGBA',(128,128));r.paste(c,(26,122-c.height));r.save('KI.png')
for i,st in enumerate((250,420)):
    j=call('POST','/create-image-pixflux',{'description':'towering headless undead knight boss, blue ghost flame burning where the head should be, battered rusty bronze plate armor, torn dark red cape, holding a huge chipped greatsword pointing down to the right, side view facing right, thick chunky pixel art, black outline','image_size':{'width':128,'height':128},'init_image':im('KI.png'),'init_image_strength':st,'no_background':True,'outline':'single color black outline','detail':'medium detail','seed':5})
    print(str(j)[:300] if 'image' not in j else (j.get('usage'),j['image'].keys()))
    if 'image' in j:
        import base64;open(f'KB{i}.png','wb').write(base64.b64decode(j['image']['base64'].split(',')[-1]))
print(call('GET','/balance',None) if 1 else 0)
