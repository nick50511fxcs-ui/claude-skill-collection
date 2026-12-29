from forms import *
import sys,os
from t4 import K as K4
pk=json.load(open('pk.json'));P=json.load(open('pick.json'))
from base import clean
def B(k,w):
    m=clean(Image.open((pk.get(k) or P[k])+'.png').convert('RGBA'));
    if k=='m_wolf':
        q=m.load()
        for y in range(42):
            for x in range(5):
                if y<22 and q[x,y][3]:q[x,y]=(0,0,0,0)
    c=m.crop(m.getbbox());q=c.load()
    if k in('beast','wolfking'):
        for y in range(c.height//3 if k=='wolfking' else 0,c.height*2//3):
            for x in range(c.width*2//3,c.width):
                p=q[x,y]
                if p[3] and p[2]>p[0]+25 and p[1]<p[2]:q[x,y]=(14,12,18,255)
    if k=='bluefire':
        for X in(11,12,13,16,17,18):
            for Y in(16,17,18):q[X,Y]=(10,14,40,255)
    r=Image.new('RGBA',(64,64));x=(64-c.width)//2 if w=='w' else (4 if c.width<46 else 0)
    r.paste(c,(x,58-c.height));f=f'C{"w" if w=="w" else "a"}_{k}.png';r.save(f);return f
L='side view facing right, feet stay in place, no magic effects, no particles'
def D(a,u,w='walking in place, legs stepping alternately'):return a,u,w
SK={'skl':D('punching forward with the bone held tightly in the hand, the bone never leaves the hand','leaning far back then smashing the bone down hard'),'soldier':D('slashing forward with the short sword','crouching behind the round shield and charging forward'),'collector':D('swinging the big club overhead and smashing it down','raising both arms high to command bones, hood fluttering'),'wisp':D('thrusting the hand with the blue flame forward','raising the blue flame high above the head with one hand'),
'spear':D('thrusting the long spear forward horizontally','rapidly stabbing forward with the long spear held horizontally with both hands'),'archer':D('drawing the bowstring back and releasing an arrow','aiming the bow up at the sky and releasing'),'fourarm':D('slashing forward with all four swords','spinning around with all four swords spread wide'),'bluefire':D('slashing forward with the burning blue sword','crouching then bursting upward with arms spread, blue flames flaring'),
'warden':D('swinging the heavy shovel overhead and smashing it down','lifting the shovel high with both hands and slamming it into the ground'),'bonearcher':D('drawing the big bone bow and releasing an arrow','drawing the big bow far back, holding it tense, then releasing'),'giant':D('punching forward with a massive bone fist','raising both fists high and stomping the ground'),'beast':D('leaping forward and biting with open jaws','crouching low then pouncing forward with open jaws','running in place, four legs galloping'),'soulmage':D('swinging the lantern staff forward to strike','raising both staffs high to cast a spell'),
'swordsman':D('fast diagonal slash forward with the long katana','sheathing stance, then one lightning fast horizontal slash forward'),'sniper':D('aiming the crossbow forward and shooting, recoil','kneeling down, aiming the crossbow for a long time, then shooting with strong recoil'),'siege':D('the cannon fires forward and the whole machine recoils','the cannon aims high and fires, the whole machine jumps from the recoil','rolling forward, wheels turning'),'wolfking':D('leaping forward and biting with open jaws','raising the head and howling at the sky, mane flaring','running in place, four legs galloping'),'lantern':D('swinging the green lantern pole forward to strike','raising the green lantern high, robe fluttering','gliding forward, robe swaying'),'musician':D('swinging the lute like a weapon forward','playing the lute wildly, leaning back')}
SL={k:D('body squashes down then lunges forward to the right as a slime tackle, stretching forward','body squashes flat, then stretches tall upward and slams down') for k in S}
SL.update(iron=D('body squashes then rams forward with the armor plates','curling into an armored ball and rolling'),storm=D('the cloud swells and strikes lightning forward','the cloud rises and lightning tentacles strike down'),shade=D('swiping forward with a shadow claw','rising tall with both shadow claws raised high'),maskeater=D('tentacles whip forward to the right','all the masks open and tentacles spread wide'),swarm=D('the pile of blobs tumbles forward to the right like an attack','the blobs jump apart in all directions and gather again'),colony=D('tentacles whip forward to the right','the blobs swell and pop outward, then gather'),bolt=D('lunging forward, spikes stretching to the right','crouching small then bursting with spikes stretched out'),mimic=D('lunging forward, stabbing with the dagger','the mask tilts and the body stretches up tall, waving'),twin=D('the front blob lunges forward to the right while the back blob squashes','the two blobs pull apart to both sides and snap back together'))
G5={'ogrelord':D('swinging the giant golden mace overhead and smashing it down','raising the mace high and pounding the ground with full force'),'rocktroll':D('raising both arms and smashing both fists down on the ground in front','pounding both fists on the chest, then curling up in a rock guard'),'oni':D('swinging the giant iron club overhead and smashing it down','swinging the giant iron club in a huge horizontal sweep'),'blackknight':D('swinging the greatsword overhead and slashing down','raising the greatsword straight up with both hands, then a heavy slash'),'highshaman':D('swinging the staff forward to strike','raising the staff high to the sky with both hands to call stars'),'demon':D('swiping forward with the burning hand','spreading wings and raising both hands high'),'vampspawn':D('swiping forward with long claws, cape flowing','wrapping the cape around the body, then throwing it wide open'),'boneknight':D('thrusting the lance forward','charging forward with the lance held low and shield raised'),'shade5':D('slashing forward with both shadow blades','raising both arms wide, the robe spreading like a curtain','floating, robe swaying'),'stalker':D('fast double dagger slash forward','leaping slash, spinning with both daggers'),'lycan':D('swiping forward with huge claws','furious double claw swipes, throwing the head back'),'minotaur':D('swinging the battle axe overhead and chopping down','lowering the horns and charging forward')}
G4={k:D(K4[k][2],K4[k][3]) for k in('troll','ogre','gladiator','ogremage','imp','wight','redcap','doppel','werewolf','gnoll')}
r4='running in place, four legs galloping'
MM={**{k:D('leaping forward and biting with open jaws','',r4) for k in('m_wolf','m_red','m_black','m_swolf')},**{k:D('lowering the head and goring forward with the tusks','',r4) for k in('m_boar','m_tusker','m_lord')},**{k:D('diving forward and biting','','flapping wings, flying in place') for k in('m_bat','m_dusk')},'m_first':D('swiping forward with a huge claw','spreading the wings and roaring'),'m_nameless':D('swinging the huge greatsword overhead and slashing down','holding the greatsword vertically in front as a guard'),'m_hydra':D('the neck stretches and the head bites forward with open jaws','','')}
ALL={**SK,**SL,**G5,**G4,**MM}
if __name__=='__main__':
    J=[]
    for k,(a,u,w) in ALL.items():
        sl=k in SL
        if not sl and w:J.append((k,'w',w+(', side view facing right, weapon held steady, face unchanged' if not k.startswith('m_') and k not in ('werewolf','beast','wolfking','rocktroll','shade5') else ', side view facing right, plain animal body only, nothing above its back, no weapon, no objects, no effects'),1))
        J.append((k,'a',a+', to the right, '+L,0))
        if u:J.append((k,'u',u+', '+L,0))
    if len(sys.argv)>1:J=[j for j in J if j[0]+'_'+j[1] in sys.argv[1].split(',') or j[0] in sys.argv[1].split(',')]
    sd=int(sys.argv[2]) if len(sys.argv)>2 else 7
    J=[j for j in J if sd!=7 or not os.path.exists(f'N_{j[0]}_{j[1]}_8.png')];print(len(J),flush=True)
    FN={(j[0],'w' if j[1]=='w' else 'a'):0 for j in J}
    for a in FN:FN[a]=B(*a)
    def run(j):
        k,q,t,l=j;f=FN[k,'w' if q=='w' else 'a']
        for _ in range(20):
            r=anim(f'N_{k}_{q}',f,8,t,f if l else None,sd)
            if len(r)>2 or 'oncurrent' not in str(r):return r
            time.sleep(8)
        return r
    if '-n' not in sys.argv:
        for r in ThreadPoolExecutor(10).map(run,J):print(r,flush=True)
