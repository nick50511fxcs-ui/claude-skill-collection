import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/k2.py').read().split("if __name__")[0])
P2={'titan_D2':('titan_S','left','The colossal ice giant punching down toward the lower left: his far arm is fully stretched down to the lower left with a clenched fist, torso leaning strongly to the left, head low, near shoulder rising high. Waist and trousers stay at the bottom.'),
'dragon_B2':('dragon_D','left','The black dragon breathing out: neck stretched far out straight to the left, jaws opened as wide as possible showing the bright orange throat, body low and stretched, wings raised behind. No rocks, no dirt under the claws.'),
'hunger_B2':('hunger_L','right','The dark hungry imp throwing its belly forward to the right: the round toothed belly mouth is twice as big and wide open, covering its whole torso, body arched forward, both arms thrown far back, legs in a wide lunge.')}
b0=bal();fs=[(lambda k=k:pix(k,P2[k][0],P2[k][2]+KE(P2[k][1]))) for k in P2]
S=' Plain body animation only, clean transparent background, nothing else in the picture.'
J={'I_up':('titan_i','The giant leans back and lifts his enormous far fist from his side up high above his head.'+S,'titan_U'),
'I_sweep':('titan_i','The giant twists his torso and reaches his enormous arm out far to the left in a wide horizontal reach, white hair swinging.'+S,'titan_S'),
'I_roar':('titan_i','The giant hunches down, then throws his chest out and both enormous arms wide apart and roars with his head tilted back.'+S,'titan_R'),
'D_paw':('dragon_i','The dragon rears up tall on its hind legs, wings unfolding high and wide, one front claw lifting very high.'+S,'dragon_P'),
'D_slam':('dragon_P','The rearing dragon drops its whole body forward to the left and lands low with its front claw planted far ahead, wings trailing up.'+S,'dragon_D'),
'D_flap':('dragon_W','The dragon beats its huge wings: wings sweep down and forward in front of its body, then lift up high again, body rocking back and forth.'+S,'dragon_W')}
fs+=[(lambda k=k:an(k,J[k][0],J[k][1],J[k][2])) for k in J]
par(fs,6);print(b0,'→',bal());sheet2('k3',list(P2),3)
