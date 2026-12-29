import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/g.py').read())
def KE(d):return f' Keep exactly the same character: same size, same design, same colors, same pixel art style with dark outline. Facing {d}. Transparent background. No motion lines, no magic effects, no fire, no dust.'
fr('m_titan','i',256,256,125,250).save(D+'titan_i.png');fr('m_dragon','i',256,232,120,226).save(D+'dragon_i.png')
fr('m_hunger','i',240,200,100,194).save(D+'hunger_i.png');fr('m_elder','i',256,208,130,202).save(D+'elder_i.png');fr('m_hhead','i',128,96,62,62).save(D+'hhead_i.png')
P={'titan_U':('titan_i','left','The colossal ice giant leaning back with one enormous fist raised as high as possible above his head, chest arched, the other arm pulled down, about to smash the ground. Waist and trousers stay at the bottom.'),
'titan_D':('titan_i','left','The colossal ice giant bent far forward to the left after a crushing downward punch: one enormous arm fully extended down to the lower left, fist near the ground, shoulders and head low, back hunched.'),
'titan_S':('titan_i','left','The colossal ice giant sweeping his enormous arm wide: arm stretched out horizontally far to the left, torso twisted to the left, long white hair swinging.'),
'titan_R':('titan_i','left','The colossal ice giant roaring: chest pushed out, both enormous arms thrown wide apart to the left and right with clenched fists, head tilted back, mouth wide open.'),
'dragon_B':('dragon_i','left','The black dragon lunging: neck stretched far out to the left and low, jaws wide open, front claws gripping the ground, wings swept back, tail raised.'),
'dragon_P':('dragon_i','left','The black dragon rearing up tall on its hind legs, both wings spread high and wide, one front claw raised very high ready to strike down to the left, jaws open.'),
'dragon_D':('dragon_i','left','The black dragon slamming its front claw down on the ground far to the left, body low and stretched forward, head low and snarling, wings raised behind.'),
'dragon_W':('dragon_i','left','The black dragon with both huge wings swept forward and down in a mighty flap, body leaning back, head raised, tail curled.'),
'hunger_A':('hunger_i','right','The dark hungry imp stretches one monstrous long arm extremely far to the right with a huge open clawed hand, body leaning deep forward, other arm thrown back behind.'),
'hunger_W':('hunger_i','right','The dark hungry imp twisted far back to the left, one long clawed arm pulled back high behind its head, crouched on bent legs, mouth snarling.'),
'hunger_B':('hunger_i','right','The dark hungry imp lunging forward with its body thrown to the right, round toothed belly mouth gaping enormously wide and thrust forward, arms spread wide back, head tilted back.'),
'hunger_L':('hunger_i','right','The dark hungry imp galloping on all fours to the right, body low and stretched, long clawed arms reaching far forward, legs kicked back, mouth open.'),
'elder_G':('elder_i','right','The skeletal king with golden crown raises one bony arm straight up as high as possible with clawed hand open, body arched back, purple cape billowing up behind.'),
'elder_D':('elder_i','right','The skeletal king with golden crown in a very deep lunge to the right, bony hand slammed down to the ground far in front, body low, purple cape flying high behind.'),
'elder_S':('elder_i','right','The skeletal king with golden crown in a wide lunge to the right, one bony arm fully extended horizontally far to the right with clawed hand, other arm thrown back, purple cape streaming behind.'),
'hhead_O':('hhead_i','right','The green hydra head with jaws opened extremely wide, upper jaw thrown far up and lower jaw dropped far down, showing the pink throat and long fangs, about to bite.'),
'hhead_C':('hhead_i','right','The green hydra head snapping its jaws shut hard, teeth clenched, snout pushed far forward to the right, eyes narrowed, horns swept back.')}
if __name__=='__main__':
    b0=bal();par([(lambda k=k:pix(k,P[k][0],P[k][2]+KE(P[k][1]))) for k in P],6);print(b0,'→',bal());sheet2('k2',list(P),6)
