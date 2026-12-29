# 8차 동작. python3 an9.py [이름,..] [씨앗]
import an5
from an5 import *
D=an5.D;G='gliding forward, robe swaying';F4='running in place, four legs galloping'
A8={
'titan':D('swinging the giant golden axe forward in a wide slash','lifting the glowing blue star orb high above the head with both arms'),
'mountain':D('punching forward with a massive rock fist','raising both rock fists high and pounding the ground'),
'wargod':D('slashing forward with the big white blade','raising the halberd straight up high, war banners waving'),
'asuraking':D('punching forward rapidly with many arms','all arms spread wide, then throwing forward together'),
'demonlord':D('swinging the flaming greatsword forward in a wide slash','wings open wide, lifting the flaming greatsword with both hands then stabbing it down into the ground'),
'calamity':D('swinging the wooden staff forward to strike','raising the wooden staff high with both hands, robe billowing',G),
'firstvamp':D('slashing forward with a clawed hand','spreading both arms and all red blade wings wide open',G),
'deadking':D('pointing one bony hand forward from the throne','raising both bony arms high from the throne, green flames flaring',''),
'abyss':D('thrusting the golden trident forward','raising the glowing orb high, tentacles rising up','gliding forward, tentacles crawling'),
'nightreaper':D('swinging both golden scythes forward in a wide slash','raising both golden scythes high and crossing them above the head','gliding forward, robe swaying'),
'moonwolf':D('leaping forward and swiping with the front paws, moon held in the mouth','raising the head high and throwing the moon forward from the mouth',F4),
'elderdragon':D('lunging forward and biting','spreading both wings wide and flapping up, head stretched forward with open jaws','walking in place, legs stepping, tail swaying'),
'lavasea':D('the lava wave curls and lunges forward to the right, stretching','the lava wave swells up tall then crashes down'),
'thundersea':D('the jellyfish leans and whips all tentacles forward to the right','the jellyfish bell squeezes then opens wide, tentacles spreading out'),
'rotqueen':D('whipping both purple tendril arms forward to the right','raising both tendril arms high, crown blooming, body swelling'),
'slimecity':D('the block tower leans back then rams forward to the right, blocks staying together','the block tower jumps and the blocks spread apart in the air then stack again'),
'mirrorlord':D('thrusting both hands forward, mirrors flying forward','raising both arms wide, mirrors circling around'),
'bonewarlord':D('swinging the long polearm forward in a wide slash from horseback','the horse rears up, the rider raises the polearm high','running in place, horse legs galloping'),
'bonefort':D('lunging forward and biting with the turtle skull head','pulling the head and legs into the shell, castle standing','walking in place, thick legs stepping'),
'bonestorm':D('the bone tornado leans and lunges forward to the right','the bone tornado grows wide, bones spreading outward','spinning in place, wind rings rotating'),
'soulguide':D('swinging the lantern staff forward to strike','raising the lantern staff high, blue flame glowing bright',G),
'requiemchoir':D('the skeleton king points forward with both arms, skulls open their jaws','the skeleton king raises both arms high, all skulls singing with open jaws',''),
'm_silver':D('thrusting the long spear forward behind the shield',''),'m_xbow':D('aiming the crossbow forward and shooting, recoil',''),'m_hound':D('leaping forward and biting','',F4),'m_doll':D('swinging the huge hammer fist forward',''),'m_garg':D('leaping forward and slashing with stone claws','','flapping wings, hovering in place'),'m_griffin':D('leaping forward and slashing with the front talons, wings up','',F4),
'h_shield':D('bashing forward with the big shield',''),'h_archer':D('drawing the bowstring back and releasing an arrow',''),'h_priest':D('raising the golden cross staff high to cast a spell','')}
an5.ALL.update(A8)
S8={'lavasea','thundersea','rotqueen','slimecity','mirrorlord'}
AN={'moonwolf','elderdragon','bonefort','m_hound','m_garg','m_griffin'}
if __name__=='__main__':
    J=[];O=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else None;sd=int(sys.argv[2]) if len(sys.argv)>2 else 7
    for k,(a,u,w) in A8.items():
        if k not in S8 and w:J.append((k,'w',w+', side view facing right, '+('no extra objects, no effects' if k in AN else 'weapon held steady, face unchanged'),1))
        J.append((k,'a',a+', to the right, '+L,0))
        if u:J.append((k,'u',u+', '+L,0))
    if O:J=[j for j in J if j[0]+'_'+j[1] in O or j[0] in O]
    J=[j for j in J if sd!=7 or not os.path.exists(f'N_{j[0]}_{j[1]}_8.png')];print(len(J),flush=True)
    if '-n' in sys.argv:sys.exit()
    def run(j):
        k,q,t,l=j;f=B(k,'w' if q=='w' else 'a')
        for _ in range(40):
            r=anim(f'N_{k}_{q}',f,8,t,f if l else None,sd)
            if len(r)>2 or 'oncurrent' not in str(r):return r
            time.sleep(8)
        return r
    for r in ThreadPoolExecutor(10).map(run,J):print(r,flush=True)
