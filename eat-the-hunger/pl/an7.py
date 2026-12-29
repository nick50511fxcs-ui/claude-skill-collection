# 6차 동작. python3 an7.py [이름,..] [씨앗]
import an5
from an5 import *
D=an5.D;G='gliding forward, robe swaying';F4='running in place, four legs galloping'
A6={
'cyclops':D('swinging the huge war hammer overhead and smashing it down','raising the war hammer high with both hands and pounding the ground with full force'),
'frostgiant':D('swinging the ice axe overhead and chopping down','spinning a wide horizontal sweep with the ice axe'),
'firegiant':D('swinging the greatsword overhead and slashing down','raising the greatsword straight up high, then a heavy slash to the ground'),
'asura':D('punching forward rapidly with many arms','all six arms spread wide, then striking forward together'),
'dullahan':D('slashing forward with the long sword','raising the sword high to the sky, cape billowing'),
'lich':D('swinging the skull staff forward to strike','raising the skull staff high with both hands to cast a spell',G),
'ifrit':D('punching forward with a burning fist','raising both burning fists high above the head','floating, flame tail swaying'),
'deathknight':D('swinging the greatsword overhead and slashing down','thrusting the greatsword down into the ground with both hands'),
'vampire':D('fast forward thrust with the rapier','pointing the rapier forward and raising the left hand high, cape stays attached and billows'),
'phantom':D('swinging the scythe forward in a wide slash','raising the scythe high, shroud spreading wide','floating, shroud swaying'),
'nightmare':D('rearing and kicking forward with the front hooves','rearing up on hind legs, mane flaring',F4),
'manticore':D('leaping forward and swiping with a front paw, mouth closed','crouching low then pouncing forward with both front paws raised, mouth closed',F4),
'chimera':D('lunging forward and biting with both heads','both heads raised roaring at the sky',F4),
'wyvern':D('lunging forward and biting, wings half spread','spreading the wings wide and flapping up','flapping wings, flying in place'),
'volcano':D('body squashes down then lunges forward to the right, stretching','the mountain body swells up and shakes, then slams down'),
'thunderhead':D('the cloud swells and strikes lightning forward','the cloud rises and lightning strikes down'),
'rotbog':D('body squashes down then lunges forward to the right, stretching','body swells up tall, then collapses flat'),
'thousand':D('body squashes down then lunges forward to the right, stretching','the jelly body bulges outward in all directions, then gathers'),
'faceless':D('thrusting the mask forward with a jelly arm','bowing deeply like an actor then opening the cloak wide'),
'obsidian':D('punching forward with a massive fist','raising both fists high and slamming the ground'),
'general':D('swinging the halberd overhead and chopping down','raising the halberd high as a commander giving the order to charge'),
'bonerain':D('drawing the golden bow and releasing an arrow','aiming the bow up at the sky, wings spread, releasing arrows'),
'chariot':D('thrusting the lance forward from the chariot','the chariot rears up then charges forward with the lance','rolling forward, wheels turning'),
'centipede':D('rearing back then lunging forward, ramming with the horned skull','coiling the long body, then bursting upward','crawling in place, many legs moving'),
'priest':D('swinging the censer forward to strike','raising the burning censer high to the sky with both hands',G),
'conductor':D('swinging the violin and baton forward','conducting wildly with both arms raised high'),
'm_yeti':D('swinging both huge arms and smashing down',''),'m_golem':D('punching forward with a massive ice fist',''),'m_spider':D('leaping forward and biting','','crawling in place, legs moving'),'m_harpy':D('diving forward with the talons','','flapping wings, flying in place')}
an5.ALL.update(A6)
S6={'volcano','thunderhead','rotbog','thousand'}
if __name__=='__main__':
    J=[];O=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else None;sd=int(sys.argv[2]) if len(sys.argv)>2 else 7
    for k,(a,u,w) in A6.items():
        if k not in S6:J.append((k,'w',w+', side view facing right, '+('plain animal body only, nothing above its back, no weapon, no objects, no effects' if k in('nightmare','manticore','chimera','wyvern','m_spider','m_harpy','centipede','m_yeti','m_golem') else 'weapon held steady, face unchanged'),1))
        J.append((k,'a',a+', to the right, '+L,0))
        if u:J.append((k,'u',u+', '+L,0))
    if O:J=[j for j in J if j[0]+'_'+j[1] in O or j[0] in O]
    J=[j for j in J if sd!=7 or not os.path.exists(f'N_{j[0]}_{j[1]}_8.png')];print(len(J),flush=True)
    def run(j):
        k,q,t,l=j;f=B(k,'w' if q=='w' else 'a')
        for _ in range(20):
            r=anim(f'N_{k}_{q}',f,8,t,f if l else None,sd)
            if len(r)>2 or 'oncurrent' not in str(r):return r
            time.sleep(8)
        return r
    for r in ThreadPoolExecutor(10).map(run,J):print(r,flush=True)
