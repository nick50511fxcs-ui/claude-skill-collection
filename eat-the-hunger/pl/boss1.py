from sty import *
from PIL import Image
import sys
def init(o,f,W,H,z=1,dx=0,dy=0):
    m=Image.open(f).convert('RGBA');m=m.crop(m.getbbox());m=m.resize((round(m.width*z),round(m.height*z)),0);r=Image.new('RGBA',(W,H));r.paste(m,((W-m.width)//2+dx,H-4-m.height+dy));r.save(o)
def px(n,d,W,H,f=None,st=300,seed=5,g=8):
    b={'description':d+', thick chunky pixel art, big readable pixels, black outline','image_size':{'width':W,'height':H},'no_background':True,'outline':'single color black outline','detail':'medium detail','shading':'medium shading','seed':seed,'text_guidance_scale':g}
    if f:b.update(init_image=im(f),init_image_strength=st)
    j=call('POST','/create-image-pixflux',b)
    if 'image' in j:open(n+'.png','wb').write(base64.b64decode(j['image']['base64'].split(',')[-1]));return n,j.get('usage')
    return n,str(j)[:300]
if __name__=='__main__':
    init('I_lord.png','X_lidle0.png',128,112,1.18);init('I_head.png','X_hidle.png',80,64,1.2);init('I_body.png','X_hbody.png',176,128,1.2)
    L='colossal ancient armored boar boss, side view facing right, enormous curved ivory tusks with rune cracks, dark brown shaggy fur, spiked bony back plates, moss and a small dead tree on its back, battle scars, glowing orange eye, iron chain around the neck'
    H='ferocious swamp hydra dragon head, side view facing right, jaws closed, emerald scales, row of crimson spines, long horns, glowing yellow eye, sharp fangs, cut off at the neck'
    B='huge swamp hydra body without heads, side view, bulky emerald scaled torso half sunk in water, crimson back spines, pale yellow belly plates, long curled tail, moss, three neck stumps on the left'
    J=[(f'L1_{s}_{q}',L,128,112,'I_lord.png',s,q) for s,q in((150,5),(250,5),(250,9),(400,5))]+[(f'H1_{s}_{q}',H,80,64,'I_head.png',s,q) for s,q in((150,5),(250,5),(400,5))]+[(f'Y1_{s}_{q}',B,176,128,'I_body.png',s,q) for s,q in((200,5),(300,5),(420,5))]
    for r in ThreadPoolExecutor(4).map(lambda a:px(*a),J):print(r)
    N=[j[0]+'.png' for j in J];S=Image.new('RGB',(4*180,3*132),(74,92,84))
    for i,f in enumerate(N):
        m=Image.open(f).convert('RGBA');S.paste(m,((i if i<4 else i-4 if i<7 else i-7)*180,(0 if i<4 else 1 if i<7 else 2)*132),m)
    S.resize((S.width*2,S.height*2),0).save('b1.png')
