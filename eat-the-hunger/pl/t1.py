# 몸이 움직이는 공격 시험 (글로 지시). python3 t1.py [이름_동작,..] [씨앗] [꼬리표]
import sys,os,time
_A=sys.argv[:]
from sty import *
sys.argv=_A
from PIL import Image
W,H=96,96
if os.environ.get('SZ'):W=H=int(os.environ['SZ'])
def pad(k):
    a=Image.open(f'Ca_{k}.png').convert('RGBA');b=a.getbbox();c=a.crop(b);m=Image.new('RGBA',(W,H));m.paste(c,((44 if W==96 else W//2-3)-c.width//2,(84 if W==96 else W-6)-c.height));f=f't1/F_{k}.png' if W==96 else f't1/F{W}_{k}.png';m.save(f);return f
T='Side view facing right, same character, same colors, same size, the feet touch the same ground line. Clean plain motion of the body and the weapon only.'
P={
'titan_a':'Heavy two-handed hammer attack with the whole body. First the giant grabs the golden hammer with both hands, lifts it off the ground, twists his torso backwards and raises the hammer far behind his back over his shoulder, leaning back with bent knees. Then he takes a big step forward with the front leg, his torso rotates and bends deeply forward, both arms swing the hammer over his head in a huge arc and smash it into the ground in front of him. '+T,
'titan_u':'Charging power with the whole body. First the giant crouches very low, bending his knees and pulling both arms in to his chest with his head down. Then he explosively stands up tall on straight legs, chest out, thrusting the hammer straight up to the sky with one arm above his head, cape flying up. '+T,
'swordsman_a':'Samurai katana slash with the whole body. First he turns his torso away, steps his back foot back, bends his knees and pulls the katana with both hands far behind his body, blade pointing backwards. Then he lunges a long step forward with the front leg, hips and shoulders rotate, the torso leans low forward and both arms swing the katana across the front until the arms are fully stretched to the right. '+T,
'swordsman_u':'Samurai quick draw. First he crouches extremely low with a wide stance, the torso leaning forward, the hat tilted down, the katana held back at his left hip with both hands. Then he dashes forward in a deep lunge, body almost horizontal, one arm swinging the katana fully stretched out to the right. '+T,
'demonking_a':'The demon lord throws dark power with the whole body. First he leans his whole body backwards, the head and horns tilt back, the right arm pulls far back behind him with a clenched fist, the robe swings back. Then he lunges forward, the torso and horned head lean far forward, the arm thrusts straight out to the right with an open claw, the robe streams behind him. '+T,
'demonking_u':'The demon lord in a long closed floor-length robe casts a great spell with the whole body. First he hunches down low, the back rounded, the horned head lowered, both arms crossed over his chest. Then he rises up tall, the back arched, the head thrown back, both arms thrown high and wide above his head. The long robe always reaches the ground and covers the legs and feet completely, the hem flares out wide. '+T}
P2={
'demonking_u':'The demon lord in a long closed floor-length robe casts a great spell with the whole body. First he crouches down low, the back rounded, the horned head lowered to his chest, both arms folded in front of the belly. Then he rises up tall and stretches, chest pushed out, both arms spread wide out to the left and to the right like a big V, far away from the head, open claws. Both big white horns stay fully visible beside the head all the time. The long robe always covers the legs and feet and its hem swings outwards. '+T,
'demonking_a':'The demon lord strikes with dark claws using the whole body. First his entire body turns and leans far back to the left, the weight on the back leg, the horned head tilts back, one arm is pulled far behind his back with a big clenched fist, the other arm points forward to the right. Then the whole body dashes forward to the right, torso and horned head leaning far forward, the arm strikes straight out to the right with an open claw, the long robe streams out behind him. '+T,
'titan_u':'The giant calls the power of the sky with the whole body. First he crouches very low, both hands on the hammer handle near the ground, the head bowed, the back rounded. Then he jumps up to stand tall on straight legs, chest out, the head looking up, and lifts the golden hammer straight up high above his head with both arms stretched, the red cape flying up behind him. He stays in this pose holding the hammer up. '+T}
if os.environ.get('P2'):P.update(P2)
if __name__=='__main__':
    O=_A[1].split(',') if len(_A)>1 and _A[1] else list(P);sd=int(_A[2]) if len(_A)>2 else 11;tg=_A[3] if len(_A)>3 else 'x'
    F={k:pad(k) for k in {o.split('_')[0] for o in O}}
    def run(o):return anim(f't1/{o}_{tg}',F[o.split('_')[0]],8,P[o],None,sd)
    for r in ThreadPoolExecutor(6).map(run,O):print(r,flush=True)
