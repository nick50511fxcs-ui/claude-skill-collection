from boss1 import *
import sys,os
from base import clean
def go(J):
    def run(j):
        n,f,a,l=j
        if os.path.exists(n+'_8.png'):return n,'있음'
        for _ in range(60):
            r=anim(n,f,8,a,l)
            if len(r)>2 or 'oncurrent' not in str(r):return r
            time.sleep(6)
        return r
    for r in ThreadPoolExecutor(8).map(run,J):print(r,flush=True)
if __name__=='__main__':
    m=clean(Image.open('L2c.png').convert('RGBA'));b=m.getbbox();print(b);c=m.crop(b);r=Image.new('RGBA',(160,144));r.paste(c,((160-c.width)//2,136-c.height));r.save('LB.png')
    m=clean(Image.open('H2d.png').convert('RGBA'));print(m.getbbox());r=Image.new('RGBA',(112,112));r.paste(m,(4,16));r.save('HB.png')
    T=', side view facing right, whole body stays in frame, no effects, no particles, no dust'
    go([('LBi','LB.png','standing and breathing heavily, mane swaying slightly'+T,'LB.png'),('LBr','LB.png','running in place, four legs galloping, head low'+T,'LB.png'),('LBu','LB.png','lowering the head to the ground then swinging the tusks upward violently'+T,None),('LBs','LB.png','rearing up on the hind legs with front hooves raised high, then stomping both front hooves down'+T,None),('LBo','LB.png','raising the head and roaring with the mouth wide open'+T,None),('LBd','LB.png','legs give out, collapsing onto the belly, lying stunned on the ground with eyes closed'+T,None),
     ('HBc','HB.png','slowly closing the mouth completely, jaws shut, neck stays in place',None),('HBb','HB.png','opening the jaws extremely wide then snapping them shut in a bite, neck stays in place',None)])
