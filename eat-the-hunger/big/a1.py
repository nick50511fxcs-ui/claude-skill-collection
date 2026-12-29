import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/k1.py').read().split("if __name__")[0])
S=' Same creature, same size, same colors in every frame. No magic effects, no trails, no sparks, no dust.'
J={'A_leap':('alpha_i','Big exaggerated full-body motion. The giant wolf sinks into a deep coiled crouch with hips high, then explodes into a long flying pounce to the right with front claws reaching.'+S,'alpha_L'),
'A_swipe':('alpha_S','Big exaggerated full-body motion. The giant wolf rearing on its hind legs smashes its raised claw down and across to the right in a huge slash, its whole body following through and landing low on the front legs.'+S,None),
'A_run':('alpha_L','Big exaggerated gallop cycle of the giant wolf sprinting right: body stretches out long in the air, then all four legs gather and cross under the belly with the back arched, then stretches again. Stays in the center.'+S,'alpha_L'),
'T_run':('tusk_R','Big exaggerated gallop cycle of the giant boar charging right: body stretches with legs reaching far, then hooves gather under the belly with the back hunched, then stretches again, head lowered with tusks forward. Stays in the center.'+S,'tusk_R'),
'T_stomp':('tusk_S','Big exaggerated full-body motion. The giant boar rearing on its hind legs crashes its whole body down, both front hooves slam onto the ground to the right, body squashes low with bent legs, head bounces, then it recovers.'+S,None),
'O_smash':('ogre2_B','Big exaggerated full-body motion. The two-headed ogre swings the raised club down in a huge arc to the right and smashes it on the ground far in front, torso folding forward into a deep lunge.'+S,'ogre2_D'),
'O_punch':('ogre2_i','Big exaggerated full-body motion. The two-headed ogre twists far back pulling his bare fist behind him, then throws a huge straight punch to the right with a deep lunge.'+S,'ogre2_P'),
'O_run':('ogre2_i','Big exaggerated heavy run cycle to the right. The two-headed ogre charges with huge stomping strides, knees lifting high, legs crossing, shoulders swinging left and right, club swinging. Stays in the center.'+S,'ogre2_i'),
'K_slash':('knight_W','Big exaggerated full-body motion. The flame-headed knight unwinds and swings the greatsword in a huge horizontal arc from behind him to the far right, stepping into a very deep lunge.'+S,'knight_S'),
'K_leap':('knight_J','Big exaggerated full-body motion. The flame-headed knight falling from the air swings the greatsword straight down and crashes it into the ground on the right, landing in a deep crouch.'+S,None)}
if __name__=='__main__':
    b0=bal()
    fs=[lambda:pix('tusk_U2','tusk_i','Tilt the head and neck of this giant boar up high so its tusks point to the sky at the end of an upward gore, front legs lifted off the ground, body tilted up on bent hind legs. The mossy green patch, the swords and the golden cross stuck in its back must stay exactly there.'+KE,9)]+[(lambda k=k:an(k,J[k][0],J[k][1],J[k][2])) for k in J]
    par(fs,6);print(b0,'→',bal())
