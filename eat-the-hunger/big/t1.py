import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/g.py').read())
KE=' Keep exactly the same character: same size, same face, same outfit, same colors, same chunky pixel art style with dark outline. Side view facing right. Transparent background. No motion lines, no magic effects, no glow, no dust, no ground.'
C={'ogrelord':('ogrelord_i','The fat ogre king with golden crown, white fur collar and red cape','his long iron-shafted mace with a big golden spiked star head'),
'cyclops':('cyclops_i','The one-eyed blue armored cyclops','his huge dark iron block-headed warhammer with a long shaft'),
'titan':('titan_A2','The colossal golden-armored red-bearded titan with horned golden helmet and red cape','his gigantic golden double-bladed greataxe with a long shaft')}
Q={'SW':'{a} winding up a massive two-handed swing: feet planted very wide apart, torso twisted far back to the left, knees deeply bent, weight on the back leg, both hands gripping {w} stretched far out behind him on the left at shoulder height, head looking to the right over the shoulder.',
'SH':'{a} at the end of a huge two-handed horizontal swing: very deep long lunge to the right with the front knee bent and the back leg stretched far behind, torso leaning far forward and twisted, both arms fully extended, {w} stretched far out to the right in front of him at chest height, mouth roaring.',
'VW':'{a} rearing up for a devastating overhead smash: standing tall on tiptoes with one foot lifted, back arched far backward, both arms raised as high as possible, {w} held with both hands straight up high above and behind his head, mouth wide open roaring.',
'VH':'{a} at the end of a devastating overhead smash: very low deep lunge, torso bent far forward and down, both arms fully extended, {w} slammed on the ground far in front of him on the right, weapon head touching the ground, back leg stretched far behind.'}
if __name__=='__main__':
    b0=bal();par([(lambda k=k,q=q:pix(f'{k}_{q}',C[k][0],Q[q].format(a=C[k][1],w=C[k][2])+KE)) for k in C for q in Q],6);print(b0,'→',bal());sheet2('t1',[f'{k}_{q}' for k in C for q in Q],4,1.6)
