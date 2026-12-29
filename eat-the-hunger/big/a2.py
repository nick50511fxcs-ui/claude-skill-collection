import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/k1.py').read().split("if __name__")[0])
S=' Plain body animation only, clean transparent background, nothing else in the picture.'
fr('m_alpha','a6',X=95).save(D+'alpha_a6.png')
def ogp():
    pix('ogre2_PW','ogre2_i','The two-headed ogre with his torso twisted far back to the left, bare fist pulled back behind his hip, weight on the bent back leg, front foot stretched ahead, club hanging low behind him.'+KE,9);an('O_punch2','ogre2_PW','The two-headed ogre pushes off his back leg, turns his torso and extends his bare fist far to the right into a deep lunge.'+S,'ogre2_P')
def ogr():
    pix('ogre2_R','ogre2_i','The two-headed ogre running to the right with an enormous stride: front knee lifted very high, back leg kicked far behind, torso leaning forward, club dragged behind him in his left-side hand.'+KE,9);an('O_run2','ogre2_R','Heavy run cycle to the right: the ogre\'s legs cross and swap in huge strides, knees high, body bobbing up and down, the club stays behind him in the same hand. He stays in the center.'+S,'ogre2_R')
def al():an('A_swipe2','alpha_S','The wolf standing on its hind legs drops forward onto the right, its raised front paw reaching down and far forward, and lands low on its front legs.'+S,'alpha_a6')
b0=bal();par([ogp,ogr,al],3);print(b0,'→',bal())
