# 9차 동작. python3 an10.py [이름,..] [씨앗]
import an5
from an5 import *
D=an5.D;NOF=', no face, no eyes'
A9={
'eldertitan':D('swinging the huge white marble pillar down from the shoulder in a big smash forward','lifting the huge white marble pillar high above the head with both arms then slamming it down'),
'suragod':D('sitting still, the many weapons behind the back swing forward together and slash','sitting still with hands pressed together, all the weapons behind the back spread wide like a fan and spin',''),
'demonking':D('thrusting one glowing violet hand forward to cast dark magic','raising both glowing violet hands high, the black sun between the horns grows bigger',''),
'underking':D('thrusting the black trident forward','raising the golden scales high, robe billowing, blue crown fire flaring',''),
'abysseye':D('the rift stretches forward to the right, black claws slash, the orange eye glares','the rift opens much wider, black claws spread out, the orange eye glows',''),
'worldwolf':D('leaping forward and biting with wide open jaws','crouching then opening the jaws extremely wide and biting down on the ground in front','running in place, four legs galloping'),
'chaosdragon':D('the dragon head lunges forward and bites to the right','the ring body spins fast like a wheel',''),
'gobemperor':D('swinging the golden scepter forward to strike','raising the golden scepter high to command, cape billowing'),
'elementmother':D('all four jelly arms throw forward to the right'+NOF,'all four jelly arms raise high and the round belly glows'+NOF),
'swarmhand':D('the giant hand slaps forward to the right with open palm','the giant hand opens wide then clenches into a tight fist'),
'mimicgod':D('punching forward with the giant ice fist'+NOF,'raising the golden sword and the ice fist high, red wing opens'+NOF),
'deepslime':D('the jelly whale lunges forward to the right, stretching, body ram'+NOF,'the jelly whale leaps up and slaps its tail down'+NOF),
'lastvanguard':D('thrusting the big silver lance forward','standing firm with legs wide, raising the big silver lance up high, blue banner waving'),
'graveyard':D('the walking graveyard rams forward to the right on its bone legs','the walking graveyard crouches low then stomps, tombstones shaking','walking in place, many bone legs stepping'),
'eternalflame':D('throwing blue fire forward with the bony hands','spreading all four bony hands wide, body fire flaring up tall',''),
'lastbier':D('the skeletons charge forward together ramming with the bier','the skeletons lift the bier up high above their heads and shake it','the skeletons march in place, legs stepping, carrying the bier'),
'm_starbug':D('the beetle jumps forward and rams','','legs scuttling in place, antennae moving'),
'm_fangel':D('thrusting the long black spear forward','','floating in place, black wings flapping slowly'),
'm_guard':D('swinging the heavy stone mace overhead and smashing it down',''),
'm_skeeper':D('raising the golden star staff forward to cast a spell','','')}
an5.ALL.update(A9)
S9={'elementmother','swarmhand','mimicgod','deepslime'};AN={'worldwolf','m_starbug','graveyard','lastbier'}
if __name__=='__main__':
    J=[];O=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else None;sd=int(sys.argv[2]) if len(sys.argv)>2 else 7
    for k,(a,u,w) in A9.items():
        if k not in S9 and w:J.append((k,'w',w+', side view facing right, '+('no extra objects, no effects' if k in AN else 'weapon held steady, face unchanged'),1))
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
