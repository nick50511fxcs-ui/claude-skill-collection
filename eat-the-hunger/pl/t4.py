from sty import *
from PIL import Image
import sys,os
# 형태: (고른 그림, 무기, 공격, 고유 스킬)
K={
'hob':('S_hob_14','wooden spiked club','swinging the club overhead and smashing it down','raising the club high with both hands, then pounding the ground hard in front'),
'scout':('K_scout_15','dagger','quick forward dagger slash','dashing slash, body low, dagger sweeping across'),
'sham':('K_sham_0','skull staff','swinging the staff forward to strike','lifting the skull staff high above the head to cast a spell, then lowering it'),
'orc':('S_orc_4','stone axe','swinging the axe overhead and smashing it down','spinning the whole body around in place with the axe held out, whirlwind attack'),
'fighter':('K_fighter_5','two curved sabers','slashing forward with one saber then the other','crossing both sabers in front in a guard stance, then a wide counter slash'),
'bugbear':('K_bugbear_3','iron spiked mace','swinging the mace overhead and smashing it down','crouching, leaping up with arms spread, then slamming down with the whole body'),
'assassin':('K_assassin_10','two dark blades','fast double slash forward','crouching low and crossing both blades in front of the face, scarf fluttering'),
'shaman':('K_shaman_14','crystal staff','swinging the staff forward to strike','raising the crystal staff high above the head with both hands to cast a spell'),
'ghoul':('K_ghoul_19','big claws','swiping forward with long claws','slamming both hands down onto the ground, then pulling them back up'),
'troll':('K_troll_4','big claws','swinging a huge arm and clawing down','reaching down to the ground with both hands, then heaving both arms up and throwing forward'),
'ogre':('OG8','giant tree-trunk club','swinging the club overhead and smashing it down','lifting the club high with both hands, then smashing the ground with full force'),
'gladiator':('K_gladiator_9','sword and round shield','slashing forward with the sword','bashing forward with the round shield, then a wide sword slash'),
'ogremage':('K_ogremage_2','golden orb staff','swinging the staff forward to strike','raising the orb staff high with one hand and spreading the other hand to cast a spell'),
'imp':('K_imp_15','burning trident','thrusting the trident forward','flying forward horizontally with wings flapping and trident pointed ahead'),
'wight':('K_wight_3','ghostly blue sword','slashing forward with the sword','raising an open hand high to command the dead, cape billowing'),
'redcap':('K_redcap_0','halberd axe','swinging the halberd overhead and chopping down','jumping up with knees bent and stomping down with both iron boots'),
'doppel':('K_doppel_15','thin silver blade','fast slash forward','spreading both arms wide as the shadow half trembles, then returning'),
'werewolf':('K_werewolf_0','huge claws','swiping forward with huge claws','throwing the head back and howling at the sky with arms spread'),
'gnoll':('K_gnoll_14','barbed glaive','swinging the glaive overhead and chopping down','thrusting the glaive far forward to hook, then pulling it back with a wide slash')}
if __name__=='__main__':
    ks=sys.argv[1].split(',');ms=sys.argv[2] if len(sys.argv)>2 else 'wabu';sd=int(sys.argv[3]) if len(sys.argv)>3 else 7;J=[]
    for n in ks:
        f,w,a,u=K[n];m=Image.open(f+'.png').convert('RGBA');c=m.crop(m.getbbox());r=Image.new('RGBA',(96,96));r.paste(c,((96-c.width)//2,88-c.height));B=f'B_{n}.png';r.save(B)
        T={'w':('walking in place, side view facing right, legs stepping alternately, weapon held steady, face unchanged',B),'a':(f'{a} to the right, holding {w} firmly in hand, side view, feet stay in place',None),
           'b':('lunging the head forward to the right and biting with open jaws, then closing the mouth, side view, weapon stays in hand, no effects',None),'u':(f'{u}, side view facing right, holding {w}, no magic effects, no particles',None)}
        for q in ms:J.append((f'A_{n}_{q}',B)+T[q])
    def run(j):
        n,B,a,l=j
        if os.path.exists(n+'_8.png') and sd==7:return n,'있음'
        for _ in range(12):
            r=anim(n,B,8,a,l,sd)
            if len(r)>2 or 'oncurrent' not in str(r):return r
            time.sleep(10)
        return r
    for r in ThreadPoolExecutor(8).map(run,J):print(r,flush=True)
