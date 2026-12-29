from sty import *
from PIL import Image
m=Image.open('B64_m_nameless.png').convert('RGBA');c=m.crop(m.getbbox());c=c.resize((int(c.width*1.75),int(c.height*1.75)),Image.BICUBIC);c.putdata([(a,b,d,255 if e>120 else 0) for a,b,d,e in c.get_flattened_data()]);r=Image.new('RGBA',(128,128));r.paste(c,(22,122-c.height),c);r.save('KI.png')
def f(q):
    i,st,sd=q
    j=call('POST','/create-image-pixflux',{'description':'towering headless undead knight boss, blue ghost flame burning where the head should be, battered rusty bronze plate armor, torn dark red cape, holding a huge chipped greatsword low, side view facing right, pixel art, black outline','image_size':{'width':128,'height':128},'init_image':im('KI.png'),'init_image_strength':st,'no_background':True,'outline':'single color black outline','detail':'medium detail','seed':sd})
    if 'image' in j:open(f'KB{i}.png','wb').write(base64.b64decode(j['image']['base64'].split(',')[-1]))
    else:print(str(j)[:200])
list(ThreadPoolExecutor(4).map(f,[(0,40,5),(1,90,5),(2,130,8),(3,60,11)]))
S=Image.new('RGBA',(1550,390),(70,90,80,255))
for i in range(4):
    m=Image.open(f'KB{i}.png').convert('RGBA');m=m.resize((384,384),0);S.paste(m,(i*387,0),m)
S.save('kn.png')
