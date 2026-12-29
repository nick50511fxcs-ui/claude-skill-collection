import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/g.py').read())
KE=' Keep exactly the same creature: same size, same design, same colors, same chunky pixel art style with dark outline. Side view facing right. Transparent background. No motion lines, no magic effects, no dust.'
for n in('alpha','tusk','ogre2','knight'):
    fr('m_'+n,'i',X=95 if n!='ogre2' else 105).save(D+n+'_i.png')
P={'alpha_L':('alpha_i','The giant fire-maned wolf in a huge flying pounce to the right: whole body stretched out long in the air, both front legs reaching far forward with claws spread, jaws wide open, hind legs fully stretched far behind, mane and tail streaming back.'),
'alpha_C':('alpha_i','The giant fire-maned wolf coiled before a pounce: chest pressed down to the ground, front legs stretched forward flat, hips raised high, hind legs deeply bent like springs, head low, teeth bared, tail raised.'),
'alpha_S':('alpha_i','The giant fire-maned wolf rearing up on its hind legs, body almost vertical, one front paw raised very high above its head with claws spread ready to swipe down, jaws open.'),
'tusk_R':('tusk_i','The giant boar in a furious full gallop charge to the right: body stretched long and low, head lowered with tusks pointing forward like a ram, front legs reaching far forward, hind legs kicked far back, all hooves off the ground.'),
'tusk_U':('tusk_i','The giant boar tossing its head up violently: head and tusks thrown high toward the sky at the end of an upward gore, neck fully extended, front legs lifted off the ground, body tilted up with weight on the bent hind legs.'),
'tusk_S':('tusk_i','The giant boar rearing up very high on its hind legs, body almost vertical, both front hooves raised high above ready to stomp down, mouth open roaring.'),
'ogre2_D':('ogre2_i','The two-headed ogre at the end of a crushing overhead club smash: deep forward lunge to the right, torso bent far forward, the right-side big spiked club slammed onto the ground far in front of him on the right, arm fully extended, back leg stretched behind.'),
'ogre2_P':('ogre2_i','The two-headed ogre throwing a huge straight punch to the right: deep lunge, torso twisted, bare left fist fully extended far to the right, club dragged far behind on the left.'),
'ogre2_B':('ogre2_i','The two-headed ogre leaning far back with both arms raised as high as possible, big spiked club held overhead behind his heads, fist raised, chest arched, one foot lifted, about to smash down.'),
'knight_S':('knight_i','The flame-headed armored knight at the end of a huge horizontal greatsword slash to the right: very deep lunge, body low and stretched, sword arm fully extended with the ice-blue jagged sword pointing far to the right, cape flying behind.'),
'knight_W':('knight_i','The flame-headed armored knight winding up a massive slash: body twisted far back to the left, knees bent, ice-blue jagged greatsword drawn far behind him over the shoulder with both hands, cape swinging.'),
'knight_J':('knight_i','The flame-headed armored knight leaping high in the air with knees tucked, ice-blue jagged greatsword raised with both hands high above and behind his head, body arched, cape flying up.')}
if __name__=='__main__':
    b0=bal();par([(lambda k=k:pix(k,P[k][0],P[k][1]+KE)) for k in P],5);print(b0,'→',bal());sheet2('k1',list(P),6)
