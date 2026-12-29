# 7차 동작. python3 an8.py [이름,..] [씨앗]
import an5
from an5 import *
D=an5.D;G='gliding forward, robe swaying';F4='running in place, four legs galloping'
A7={
'hundred':D('punching forward rapidly with many fists','raising all eight fists high above the head and pounding down'),
'berg':D('swinging the ice block hammer overhead and smashing it down','lifting the iceberg from the back high above the head with both hands'),
'rakshasa':D('slashing forward with both curved swords','leaping spin slash with both curved swords spread wide'),
'yaksha':D('thrusting the golden trident forward','leaning back and throwing the golden trident forward with full force'),
'archlich':D('swinging the golden staff forward to strike','raising the golden staff high with both hands, robe billowing',G),
'archdemon':D('thrusting the black trident forward','spreading the wings wide and raising both arms high'),
'elemental':D('punching forward with the rock arm','raising both arms wide, flame head flaring up','floating, whirlwind lower body spinning'),
'vamplord':D('slashing forward with the red longsword','raising the left hand high, wings spread wide, then throwing forward'),
'bonedragon':D('lunging forward and biting','rearing up, wings spread wide, head forward with open jaws','walking in place, legs stepping, tail swaying'),
'reaper':D('swinging the giant scythe forward in a wide slash','raising the giant scythe high with both hands','gliding forward, robe swaying'),
'shadowlord':D('slashing forward with the purple greatsword','stabbing the purple greatsword down into the ground with both hands'),
'direwolf':D('leaping forward and biting with open jaws','raising the head and howling at the sky, mane flaring',F4),
'basilisk':D('lunging forward and biting','rearing up tall and staring forward, crest flaring','walking in place, legs stepping, tail swaying'),
'drake':D('lunging forward and biting','crouching low then breathing forward with the head stretched out',F4),
'sunslime':D('the glowing ball squashes down then lunges forward to the right, stretching','the glowing ball swells up big, spikes flaring out in all directions'),
'stormeye':D('the whirlwind leans and lunges forward to the right','the whirlwind grows wide and spins violently'),
'plaguemother':D('the swamp mound squashes down then lunges forward to the right','the mound swells up, tubes stretch upward and puff'),
'livingnest':D('the honeycomb dome squashes down then lunges forward to the right','the honeycomb dome swells up and shakes'),
'mimicking':D('thrusting a mask forward with a jelly arm','all four masks raised high, body stretches tall'),
'crystalfort':D('the crystal castle leans back then rams forward to the right','the crystals grow taller and spread out in all directions'),
'marshal':D('slashing forward with the long sword','raising the long sword straight up high as a commander giving the order to charge'),
'thousandhand':D('drawing all the bows and releasing arrows forward','spreading all arms wide aiming the bows up at the sky, then releasing'),
'walkingtomb':D('punching forward with a massive bone fist','crouching low, then jumping up and slamming down'),
'seadragon':D('rearing back then lunging forward, biting with the horned skull','coiling low, then rising up tall with the wave surging','swaying, the wave flowing'),
'lighthouse':D('punching forward with a bone fist','raising both bone arms high, the lamp glowing bright'),
'maestro':D('swinging the baton forward','conducting wildly with both arms raised high'),
'm_lizard':D('leaping forward and biting','',F4),'m_ash':D('swiping forward with the burning claws','','floating, smoke tail swaying'),'m_fhound':D('leaping forward and biting','',F4),'m_obs':D('thrusting the long spear forward','')}
an5.ALL.update(A7)
S7={'sunslime','stormeye','plaguemother','livingnest','mimicking','crystalfort'}
AN={'bonedragon','direwolf','basilisk','drake','seadragon','m_lizard','m_ash','m_fhound'}
if __name__=='__main__':
    J=[];O=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else None;sd=int(sys.argv[2]) if len(sys.argv)>2 else 7
    for k,(a,u,w) in A7.items():
        if k not in S7:J.append((k,'w',w+', side view facing right, '+('plain animal body only, nothing above its back, no weapon, no objects, no effects' if k in AN else 'weapon held steady, face unchanged'),1))
        J.append((k,'a',a+', to the right, '+L,0))
        if u:J.append((k,'u',u+', '+L,0))
    if O:J=[j for j in J if j[0]+'_'+j[1] in O or j[0] in O]
    J=[j for j in J if sd!=7 or not os.path.exists(f'N_{j[0]}_{j[1]}_8.png')];print(len(J),flush=True)
    if '-n' in sys.argv:sys.exit()
    def run(j):
        k,q,t,l=j;f=B(k,'w' if q=='w' else 'a')
        for _ in range(20):
            r=anim(f'N_{k}_{q}',f,8,t,f if l else None,sd)
            if len(r)>2 or 'oncurrent' not in str(r):return r
            time.sleep(8)
        return r
    for r in ThreadPoolExecutor(10).map(run,J):print(r,flush=True)
