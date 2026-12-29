from sty import *
from PIL import Image
def pad(n,k,sz):
    m=Image.open(f'S_{n}_{k}.png').convert('RGBA');b=m.getbbox();r=Image.new('RGBA',(sz,sz));c=m.crop(b);r.paste(c,((sz-c.width)//2,sz-12-c.height));r.save(f'B_{n}.png');return f'B_{n}.png'
F={'hob':pad('hob',14,96),'orc':pad('orc',4,96),'ogre':pad('ogre',0,128),'skel':pad('skel',0,96)}
W={'hob':'wooden spiked club','orc':'heavy stone axe carried on the shoulder','ogre':'giant tree-trunk club','skel':'broken bone'}
J=[]
for n,f in F.items():
    J.append(lambda n=n,f=f:anim(f'M_{n}_w',f,8,'walking in place, side view facing right, legs stepping alternately, weapon held steady, face unchanged',f))
    J.append(lambda n=n,f=f:anim(f'M_{n}_a',f,8,f'swinging the {W[n]} overhead and smashing it down to the right, side view, feet stay in place'))
def run(j):
    for _ in range(3):
        r=j()
        if 'concurrent' not in str(r) :return r
        time.sleep(12)
    return r
for r in ThreadPoolExecutor(8).map(run,J):print(r)
for n in F:sheet(f'm_{n}.png',[f'M_{n}_{q}_{k}.png' for q in 'wa' for k in range(9) if __import__('os').path.exists(f'M_{n}_{q}_{k}.png')],2,9)
