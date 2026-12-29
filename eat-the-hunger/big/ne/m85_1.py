# 85종 동작 뽑기: python3 m85.py 씨앗 형태_w ...  (캔버스는 몸 크기에 맞춰 스스로 정한다. n85.run이 640회 전에 멈춘다)
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys,os
sys.path.insert(0,ROOT+'big/nd')
from m14 import WK,WD,FL,SWG,BITE,SLAM,RAISE,EH,EA,EB,KW,TT,TF,BN
from n85 import *
from ndcl import clean
NF=' It has no face, no eyes, no mouth. ';ST='All parts stay attached to the body, nothing flies away.'
GL=lambda n,x='':f'Striding move cycle of the {n} to the right. Big steps under the long robe, the hem of the robe swings to the front and to the back, the cape streams behind to the left and waves, the shoulders roll, the body leans forward and rises and sinks. {x} '+TT
SH=lambda n,x='':f'Heavy hopping move cycle of the {n} to the right. First it squashes down flat and wide, then it stretches up tall and hops a little off the ground, then it lands and squashes again. {x} '+ST+NF+TT
SA=lambda n,x='':f'Body slam attack with the whole body of the {n}. First it pulls the whole body far back to the left, pressed together and tilted back like a spring. Then it throws itself forward to the right, stretched very long and low over the ground, the front end reaches far out to the right. Finally it wobbles back upright. {x} '+ST+NF+TT
SU=lambda n,x='':f'Great power burst of the {n}. First it squashes down very flat and wide like a pancake. Then it shoots up very tall, swells up big and wide and trembles with power. Stays big. {x} '+ST+NF+TT
SE=lambda n,x='':f'Engulfing and digesting prey. The jelly body of the {n} leans far to the right, stretches forward along the ground like a big wave and folds over the spot in front of it, covers it completely as a low wide dome, then squeezes together, swells up fat and round, and wobbles back to its normal shape at the starting place. The body stays one single connected blob. {x}'+NF+TT
FW=lambda n,x='':f'Two giant fists sweep with the whole body. First the {n} twists the torso to the left, bends the knees and slowly pulls both giant fists far back to the left behind the body at hip height. Then the whole body turns and both fists swing in a wide flat half circle at belly height from the far left across the front to the far right. At the end both arms are straight, both fists far out to the right, one foot steps forward. {x} '+TT
CA=lambda n,w,x='',t=TT:f'Mighty thrust with the whole body. First the {n} leans far back to the left, bends deep and slowly pulls the {w} far back to the left behind the body. Then the whole body shoots forward and thrusts the {w} with a straight arm far out to the right at chest height, the body stretched long, the cloth whips behind. The {w} keeps its shape and size, nothing flies away. {x} '+t
GAL=lambda n,x='':f'Fast gallop of the {n} to the right. The body is stretched low and long, the head pointing forward, the front legs reach far forward together while the hind legs push far back, then the legs gather under the belly and the back arches, the tail streams behind. {x} '+TT
ROAR=lambda n,x='':f'Mighty roar with the whole body. First the {n} crouches low, the head pulled down and back to the left. Then it rises up tall, the chest out, throws the head high up and forward to the right and opens the jaws extremely wide, trembling. Stays in this pose. Nothing comes out of the mouth. {x} '+TT
SPIN=lambda n,w,x='':f'Spin attack. First the {n} curls together, the {w} held close behind the back on the left. Then the whole body whirls around, the cloth flares out wide and the {w} sweeps around in a full flat circle, first to the left, then far out to the right. At the end the arms are stretched to the right. The {w} keeps its shape and size. {x} '+TT
OPEN=lambda n,x='',t=TT:f'Great spell with the whole body. First the {n} curls together low, the head bowed, all arms pressed to the chest. Then it rises up very tall, the chest out, the head thrown back, and spreads all arms wide out to both sides. Stays in this pose. {x} '+t
B2=' The skull has no eyes, the eye sockets stay black.'
T8=T85=G
def D(n,w,a,u,e):return dict(w=w,a=a,u=u,e=e)
def g_(k):return G[k][1]
def slime(k,x='',ax='',ux='',w=None,ex=''):
    n=g_(k);return D(n,w or SH(n,x),SA(n,ax),SU(n,ux),SE(n,ex))
def hero(k,w,mode='SWG',u=None,e='H',wx='',ax='',ux='',ex=None,fl=0,skel=0,walk=None,free='free hand'):
    n=g_(k);t=TF if fl else TT;b=BN if skel else ''
    W=(FL(n,wx) if fl else (walk or WK)(n,wx))+b
    A={'SWG':lambda:SWG(n,w,ax),'CA':lambda:CA(n,w,ax,t),'FW':lambda:FW(n,ax)}[mode]()+b
    U=(u(n) if u else RAISE(n,w,ux))+b
    kw=KW(w) if ex is None else ex
    E=EH(n,kw,t) if e=='H' else EB(n,kw,t,'skull' if skel else 'head','bony hand' if skel else 'hand')
    return D(n,W,A,U,E)
def beast(k,u,wx='',ax='',ex='',sk=0,walk=None):
    n=g_(k);b=BN if sk else '';return D(n,(walk or WD(n,wx))+b,BITE(n,ax)+b,u(n)+b,EA(n,ex)+b)
C='The long cape waves behind to the left. '
P={
# 10차
'worldgiant':hero('worldgiant','both giant fists','FW',lambda n:f'The {n} lifts the ground. First he crouches very deep and pushes both giant hands down to the ground in front. Then he stands up slowly with straining arms and lifts both open hands high above the head as if carrying a huge heavy rock, the back arched. Stays in this pose with both arms up. The hands are empty. '+TT,ex='No weapon.',wx='The waterfalls swing. '),
'ruingod':hero('ruingod','six broken burning weapons',wx='The six arms sway. ',ax='All weapons swing together. ',u=lambda n:OPEN(n,'All six weapons point up and out like a star. '),ex='The weapons stay in the other hands.'),
'archfiend':hero('archfiend','two hands with purple hellfire','CA',wx='The big wings lift and sink slowly, the robe streams behind. ',u=lambda n:OPEN(n,'The big red wings spread extremely wide open. ',TF),e='B',ex='The wings are folded.',fl=1),
'deathself':hero('deathself','gigantic scythe',wx='The robe streams far behind to the left and waves, the blue ghost fire at the hem flickers. ',ax='The robe whips around. ',fl=1,skel=1,e='B'),
'voidself':D('',FL(g_('voidself'),'The black flame tatters stream far behind to the left and wave, the arms swing slowly. The violet core stays in the chest. '),f'Claw attack with the whole body. First the {g_("voidself")} leans far back to the left and pulls both long arms far back to the left behind the body. Then the whole body shoots forward and both arms stretch very long far out to the right with spread sharp fingers, the body is bent long to the right. The violet core stays in the chest. '+TF,OPEN(g_('voidself'),'The violet core in the chest becomes huge and round. ',TF),EB(g_('voidself'),'No weapon.',TF,'head','hand')),
'firstbeast':beast('firstbeast',GAL,'The fire mane streams backwards. ','The fire mane flares. '),
'lifesea':slime('lifesea',w=f'Rolling move cycle of the {g_("lifesea")} to the right. The white crest curls forward and down again and again, the back of the wave rises up and flows into the crest, the whole wave heaves up and down and surges forward. The island and corals inside swing. '+ST+NF+TT,ax='The white crest crashes down in front on the right. ',ux='The wave rises up like a tower with a huge white crest. '),
'coverall':slime('coverall',w=f'Surging move cycle of the {g_("coverall")} to the right. The hill rises up tall and leans forward like a wave, then sinks down flat and wide and flows on, then rises again, the golden crown on top bounces, the pink base ripples. '+ST+NF+TT,ax='The golden crown stays on top. ',ux='The golden crown stays on top. '),
'onceall':D('',FL(g_('onceall'),'The two big wings beat slowly up and down, the long rainbow gown ripples and streams behind to the left. ')+NF,f'Blade attack with the whole body of the {g_("onceall")}. First it bends far back to the left, the golden blade arm is pulled far back to the left, both wings raised high. Then the body shoots forward, the golden blade sweeps from the left across the front and points far out to the right, the wings spread behind to the left. '+NF+TF,OPEN(g_('onceall'),'Both wings spread extremely wide open. ',TF)+NF,SE(g_('onceall'))),
'endlesswar':hero('endlesswar','gigantic notched greatsword',wx=C+'The red banners wave. ',ax='The red cape whips around, the front leg steps forward. ',skel=1,e='B'),
'bonemount':beast('bonemount',lambda n:f'First the {n} rears up tall on the hind legs, the front claws high in the air, the skull thrown back. Then the whole front body drops down hard and the front claws and the horned skull slam into the ground on the right side, the hips high up. Stays there. '+TT,'The bones on the back rattle. ',sk=1),
'undyingsoul':hero('undyingsoul','burning bony hand','CA',wx=C+'The fire crown streams backwards. ',u=lambda n:OPEN(n,'The fire crown and the fire in the chest blaze up huge. '),e='B',ex='No weapon.',skel=1),
# 9차
'suragod':D('',FL(g_('suragod'),'He stays sitting cross-legged, the golden weapons behind the back turn slowly like a wheel, the red sash streams behind to the left. '),f'Weapon storm of the {g_("suragod")}. He stays sitting cross-legged in the air. First the body leans back to the left and all golden weapons are pulled far back to the left behind him. Then the body tilts forward and all golden weapons sweep together from the left across the front and point far out to the right like a fan. '+TF,f'Prayer spell of the {g_("suragod")}. He stays sitting cross-legged. First the head bows deep, both hands press together at the chest, all golden weapons are pulled close behind the back. Then he sits up very straight, the sun halo grows, and all golden weapons spread out long in all directions like the rays of a star. Stays in this pose. '+TF,EH(g_('suragod'),'He stays sitting cross-legged.',TF)),
'underking':hero('underking','tall black and blue trident','CA',wx='The long robe and cape stream behind to the left, the golden scales swing. ',ax='The golden scales swing. ',ux='The golden scales stay in the lower hand. ',fl=1,skel=1,e='B',ex='The trident stays in the other hand.'),
'chaosdragon':D('',f'Rolling move cycle of the {g_("chaosdragon")} to the right. The whole ring rolls and slides like a wheel, the colorful scales and the golden spikes run around the ring, the red dragon head at the top right nods up and down, the ring gets a little flatter and rounder with each step. The ring always stays closed and in the same size. '+TT,f'Bite attack of the {g_("chaosdragon")}. First the ring opens, the red dragon head is pulled far back to the left and coils like a spring. Then the dragon head shoots far out to the right on a long colorful neck with wide open jaws and snaps shut, the rest of the body stays as a half ring on the left. '+TT,f'The {g_("chaosdragon")} spins on the spot. First the ring shrinks together tight, the head bowed. Then the ring becomes big again, stretched wide, and the red head lifts up at the top with wide open jaws roaring to the sky, all golden spikes stand up. Stays in this pose. '+TF,EA(g_('chaosdragon'),'The ring opens a little.')),
'gobemperor':hero('gobemperor','tall golden scepter',wx=C),
'elementmother':slime('elementmother',w=f'Walk cycle of the {g_("elementmother")} to the right. The body sways from side to side and goes up and down with heavy steps, the four arms pump up and down one after the other, the flame flickers backwards, the gems in the dark belly roll around. '+NF+TT,ax='All four arms punch far out in front to the right together. ',ux='All four arms are stretched high up and out like a star. '),
'swarmhand':slime('swarmhand',w=f'Walk cycle of the {g_("swarmhand")} to the right. The hand rocks forward and backward and goes up and down, the five fingers bend and stretch one after the other like a wave, the slimy base ripples forward. '+NF+TT,ax='The five fingers are bent back to the left first, then they reach far out to the right and close to a fist. ',ux='All five fingers are stretched very long and wide open. '),
'mimicgod':D('',f'Heavy walk cycle of the {g_("mimicgod")} to the right. The body leans forward and stomps up and down, the red wing flaps, the red tail swings, the golden sword arm and the blue orb hand swing one after the other. '+NF+TT,f'Sword slash with the whole body of the {g_("mimicgod")}. First it turns far back to the left, the golden sword pulled far back to the left behind the body, the red wing raised. Then it lunges forward to the right, the golden sword sweeps across from the left to the right and points far out to the right at the full length of the arm, the body bent low, the wing spread behind. '+NF+TT,f'Great spell of the {g_("mimicgod")}. First it crouches down low with the sword and the orb crossed in front of the chest. Then it rises up very tall, the red wing spreads wide open, the golden sword points straight up and the blue star orb is held high. Stays in this pose. '+NF+TT,SE(g_('mimicgod'))),
'deepslime':slime('deepslime',w=f'Swimming move cycle of the {g_("deepslime")} to the right. The body waves up and down like a whale, the tail fin on the left beats up and down strongly, the side fins row, the body rises at the front and sinks again, the shipwreck inside swings. '+NF+TT,ax='The tail fin whips behind. ',ux='The tail fin stands straight up. '),
'graveyard':D('',f'Walk cycle of the {g_("graveyard")} to the right. The many bone legs below step one after another like a spider, each lifts high and reaches far forward, the earth with the tombstones sways up and down, the dead tree bends, the blue flames flicker backwards. '+TT,f'Attack of the {g_("graveyard")}. First the bone legs bend and the whole earth hill tilts far back to the left, two long bone arms are pulled back to the left. Then the hill tilts forward to the right and both long bone arms swing across the front and slam far out to the right. The tombstones and the tree keep their shape. '+TT,SLAM(g_('graveyard'),'two long front bone arms','The tree and tombstones shake. '),f'Big clear eating movement. The {g_("graveyard")} bends the bone legs and tilts far forward to the right, two long bone arms reach down to the ground on the right, grab, and pull back up under the earth, the hill presses down flat, squeezes twice, then lifts up again and stands straight as before. '+TT),
'eternalflame':D('',FL(g_('eternalflame'),'The flame tail below streams behind to the left and waves, the many flaming arms wave one after the other like a wheel. ')+BN,CA(g_('eternalflame'),'many flaming arms','All arms punch out together. ',TF)+BN,OPEN(g_('eternalflame'),'All flaming arms are stretched out long like the rays of a star. ',TF)+BN,EB(g_('eternalflame'),'The other arms stay spread.',TF)),
'lastbier':D('',f'Walk cycle of the {g_("lastbier")} to the right. The four skeletons walk with big steps in rhythm, the knees lift high, the shrine on the beams rocks left and right and up and down, the lanterns and ribbons swing backwards. '+TT+BN,f'Ram attack of the {g_("lastbier")}. First the skeletons lean back to the left and pull the whole shrine far back to the left, the knees bent. Then they run forward together and the shrine with the long beams shoots far out to the right like a battering ram, tilted forward, the ribbons stream behind. '+TT+BN,f'The {g_("lastbier")}. First the skeletons crouch down deep under the weight and the shrine touches the ground. Then they jump up with straight arms and lift the whole shrine high above their heads, the red curtain opens and the lanterns fly up. Stays in this pose. '+TT+BN,f'Big clear eating movement. The skeletons kneel down on the right side, the {g_("lastbier")} tilts far forward to the right until the roof nearly touches the ground, the red curtain opens wide and sucks something in, the shrine shakes twice, then it is lifted up again and stands straight as before. '+TT+BN),
# 8차
'titan':hero('titan','enormous golden war hammer',wx=C+'The star stays in the raised hand. ',ax='The star stays in the other hand. ',u=lambda n:f'The {n} throws down the star. First he bends back and lifts the blazing star very high above the head with a straight arm, looking up. Then the whole body bends forward and he presses the star down to the ground on the right side, one knee down. Stays there. The golden hammer stays in the other hand. '+TT,ex='The star floats behind the shoulder. The hammer stays in the other hand.'),
'mountain':hero('mountain','both giant stone fists','FW',lambda n:SLAM(n,'both giant stone fists'),ex='No weapon.'),
'wargod':hero('wargod','giant golden glaive',wx=C+'The white beard swings. ',u=lambda n:SLAM(n,'giant golden glaive','The glaive stands upright on the ground at the end. ')),
'asuraking':hero('asuraking','six golden weapons',wx='The six arms sway like a wheel. ',ax='All golden weapons swing together. ',u=lambda n:OPEN(n,'All six arms with the golden weapons are stretched out like the rays of a sun. '),ex='The weapons stay in the other hands.'),
'demonlord':hero('demonlord','gigantic blazing lava greatsword',wx='The big wings lift and sink with the steps. ',ax='The wings spread. ',u=lambda n:SLAM(n,'gigantic blazing lava greatsword')),
'calamity':hero('calamity','twisted black staff with the violet crystal','CA',walk=GL,wx='The three magic orbs circle above the head.',ux='The three orbs rise high above the hat. ',e='B'),
'firstvamp':hero('firstvamp','clawed hand','CA',walk=GL,wx='The bat wings lift and sink.',ax='The bat wings spread wide behind. ',u=lambda n:OPEN(n,'The big red bat wings spread extremely wide open. '),e='B',ex='The golden cup stays in the other hand.'),
'deadking':D('',FL(g_('deadking'),'The king stays sitting on the bone throne, the whole throne sways like a boat, the green ghost flames stream backwards. ')+BN,f'Scepter strike. The {g_("deadking")} stays sitting on the throne. First the whole throne tilts back to the left and the arm with the golden skull scepter is pulled far back to the left. Then the throne tilts forward to the right and the arm with the scepter swings across the front and points far out to the right, the green flames stream behind. '+TF+BN,f'Great spell. First the {g_("deadking")} sits bowed low with the scepter at the chest. Then he stands up from the throne very tall and lifts the golden skull scepter straight up high above the head, the other arm spread wide, the green ghost flames on the throne blaze up high. Stays in this pose. '+TF+BN,EB(g_('deadking'),'He stays sitting on the throne. The scepter stays in the other hand.',TF)),
'lavasea':slime('lavasea',w=f'Rolling move cycle of the {g_("lavasea")} to the right. The crest curls forward and down again and again, the back of the wave rises up and flows into the crest, the whole wave heaves up and down and surges forward, the glowing drop inside swings. '+ST+NF+TT,ax='The burning crest crashes down in front on the right. ',ux='The wave rises up like a tower, the flames on top stand high. '),
'thundersea':slime('thundersea',w=f'Swimming move cycle of the {g_("thundersea")} to the right. The bell squeezes together and opens again, all long tentacles curl up and then push down and stream behind to the left, the body rises and sinks. The golden star stays in the bell. '+NF+TF,ax='All long tentacles whip far out in front to the right together. ',ux='All tentacles spread out wide to both sides. '),
'rotqueen':slime('rotqueen',w=f'Gliding move cycle of the {g_("rotqueen")} to the right. She leans forward, the long gown ripples from front to back and its hem lifts and drops, the purple vine arms wave up and down like snakes one after the other. The green gem stays in the chest. '+NF+TT,ax='All purple vine arms whip far out in front to the right together. ',ux='All purple vine arms are stretched high up and out, the flowers open. '),
'slimecity':slime('slimecity',w=f'Move cycle of the {g_("slimecity")} to the right. The rows of cubes hop one after another like a wave going through the city from the bottom to the top, the whole city leans forward and back again, the flags wave. Every cube keeps its color. '+ST+NF+TT,ax='All cubes slide along the ground to the right in one long row like an avalanche, still touching each other. ',ux='The towers grow tall. '),
'mirrorlord':D('',f'Gliding dance move cycle of the {g_("mirrorlord")} to the right. She leans forward, the wide dress swings from side to side and its hem flares out, the arms move like a dancer, the golden mirrors circle around her. '+NF+TT,f'Mirror strike with the whole body of the {g_("mirrorlord")}. First she turns and bends far back to the left, both arms and all golden mirrors are pulled far back to the left. Then she lunges forward, both arms and all golden mirrors sweep from the left across the front and point far out to the right like a fan, the dress streams behind. '+NF+TT,OPEN(g_('mirrorlord'),'All golden mirrors spread out in a big circle around her. ')+NF,f'Big clear movement, absorbing something from the ground. The {g_("mirrorlord")} bends very low to the right, the wide dress spreads flat over the ground on the right like a wave and covers it, the crystal core glows, then the dress swells up round and fat, she trembles twice and stands up straight again as before. '+NF+TT),
'bonewarlord':D('',f'Trot cycle of the {g_("bonewarlord")} to the right. The four horse legs alternate with big clear steps, the knees lift high, the horse head nods, the rider rises and sinks in the saddle, the cape and the blue mane stream behind to the left. The silver glaive keeps its shape and size. '+TT+BN,f'Glaive swing from the saddle. First the {g_("bonewarlord")} twists the torso far to the left and pulls the gigantic silver glaive far back to the left behind the horse, the horse steps back. Then the rider turns and the glaive swings in a wide flat half circle from the far left across the front to the far right, the horse rears a little. At the end the arms are straight and the glaive points far out to the right. '+TT+BN,GAL(g_('bonewarlord'),'The rider bends low and holds the glaive pointing forward. ')+BN,f'Big clear body movement. The {g_("bonewarlord")}: the horse bends the front legs and lowers its head to the ground on the right, the rider leans far down to the right out of the saddle, the free bony hand reaches to the ground and scoops up to the open jaw like drinking from a cup, then the rider sits up, tips the skull far back to the sky, the jaw snaps shut, and both stand straight again. '+TT+BN),
'bonefort':D('',f'Heavy walk cycle of the {g_("bonefort")} to the right. The thick bone legs step one after another, each foot lifts and stamps down, the horned skull nods forward and back, the castle on the back sways left and right, the red flags wave. '+TT+BN,f'Head ram of the {g_("bonefort")}. First it pulls the horned skull and the neck far back to the left into the shell, crouching low. Then it springs forward and the skull shoots far out to the right on a long bone neck, the horns in front, the jaws snap, the castle tilts forward. '+TT+BN,f'The {g_("bonefort")} hides. First it lifts the body up tall on straight legs. Then it drops down flat to the ground, the skull and all legs pulled under the shell, only the big bone shell with the stone castle and the red flags is left standing on the ground, closed tight. Stays closed. '+TT+BN,EA(g_('bonefort'),'The castle stays on the back.')+BN),
'bonestorm':D('',FL(g_('bonestorm'),'The whole tornado spins fast, the rib ring at the top turns around, the thin tip below whips to the left and right. ')+BN,f'Spin strike of the {g_("bonestorm")}. First the whole tornado bends far back to the left like a bow, the bone blades pulled back to the left. Then it whips forward and bends far out to the right, stretched long, the horned skull with open jaws and the bone blades in front on the right. '+TF+BN,OPEN(g_('bonestorm'),'The tornado becomes very wide and all bones spread out in a big spinning ring around the skull. ',TF)+BN,f'Big clear eating movement. The {g_("bonestorm")} bends down to the right until the horned skull is close to the ground, the jaws open extremely wide and suck in, the tornado spins and gets fat, the jaws snap shut twice, then it straightens up again as before. '+TF+BN),
'soulguide':hero('soulguide','gigantic wooden staff with the golden lantern',walk=GL,wx='The lantern swings on the staff.',skel=1,e='B'),
'requiemchoir':D('',FL(g_('requiemchoir'),'The organ pipes rise and sink one after the other like a wave, the row of skulls opens and closes the jaws, the king sways and waves the arms. ')+BN,f'Loud song attack of the {g_("requiemchoir")}. First the whole organ tilts back to the left, the king bends backward to the left with both arms pulled back. Then the organ tilts forward to the right, the king throws the whole upper body and both arms far out to the right with an extremely wide open jaw, all skulls below open their jaws. '+TF+BN,OPEN(g_('requiemchoir'),'All organ pipes grow tall like a fan and all skulls sing with open jaws. ',TF)+BN,EB(g_('requiemchoir'),'The organ stays behind him.',TF)),
}
from m85b import P7
P.update({k:v(globals()) if callable(v) else v for k,v in P7.items()})
SEED={}
def base(k):
    f=k+'_new.png'
    if not os.path.exists(f):Image.fromarray(clean(f'D_{k}_{SEED.get(k,21)}_0.png',k)).save(f)
    return Image.open(f).convert('RGBA')
r4=lambda v:int(-(-v//4)*4)
def size(k,m):
    a=base(k);x0,y0,x1,y1=a.getbbox();w,h=x1-x0,y1-y0
    if m=='w':
        W,H=r4(w+14),r4(h+14)
        while W*H>8192 and (W>w+6 or H>h+8):
            if W-w>H-h-4 and W>w+6:W-=4
            else:H-=4
    elif m=='e':
        W,H=r4(w+36),r4(h+12)
        while W*H>8192 and W>w+20:W-=4
        if W*H>8192:W,H=r4(w+44),r4(h+14)
    elif m=='a':
        W,H=r4(w+78),r4(h+34)
        while W*H>16384:
            if H>h+16 and (H-h)*2.2>W-w:H-=4
            else:W-=4
    else:
        W,H=r4(w+52),r4(h+58)
        while W*H>16384:
            if H-h>W-w:H-=4
            else:W-=4
        if k in U1:W,H=size(k,'w')[:2]
    return W,H,w,h
U1=set()
def go(a):
    q,_,z=a.partition('@');k,m=q[:-2],q[-1];W,H,w,h=size(k,m);dx=0
    if z:
        z,_,d=z.partition('+');dx=int(d or 0)
        if z:W,H=map(int,z.split('x'))
    n=f'M_{q}_{SD}';b=base(k);bx=b.getbbox();A=Image.new('RGBA',(W,H));px=W//2-w//2+dx;g=min(8,max(2,H-h));py=H-g-h;assert px>=0 and py>=0 and px+w<=W,(k,W,H,w,h);A.paste(b.crop(bx),(px,py))
    PT=P[k][m] if (q,SD) not in PX else PX[q,SD];assert len(PT)<=1000,(q,len(PT));A.save(n+'_f.png');json.dump([px+w//2,H-g,W,H],open(n+'_f.json','w'))
    return run(n,'/animate-with-text-v3',{'first_frame':e(A),'action':PT,'frame_count':8,'no_background':True,'seed':int(SD)},math.ceil(W*H*8/65536))
from px85 import PX
if __name__=='__main__':
    SD=sys.argv[1]
    if SD=='cost':
        t=0
        for k in P:
            for m in 'waue':
                if len(P[k][m])>1000:print('길다',k,m,len(P[k][m]))
            c=[]
            for m in 'waue':W,H,w,h=size(k,m);c.append(math.ceil(W*H*8/65536))
            t+=sum(c)
        print(len(P),t);sys.exit()
    for r in ThreadPoolExecutor(6).map(go,sys.argv[2:]):print(r,flush=True)
    b=bal();print('남은',b,'쓴',B0-b)
