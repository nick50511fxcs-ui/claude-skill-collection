import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/k2.py').read().split("if __name__")[0])
S=' Plain body animation only, clean transparent background, nothing else in the picture.'
b0=bal()
par([lambda:an('O_run3','O_R19','Heavy run cycle to the right in huge strides: legs cross and swap, knees lifting high, body bobbing up and down, the club stays raised over the shoulder in the same hand, the other fist pumps. He stays in the center.'+S,'O_R19'),
lambda:an('O_punch3','O_R13','The ogre lands from his stride into a deep lunge while his front fist pulls back beside his ribs and then drives fully out to the right, the club dropping behind him.'+S,'O_F13'),
lambda:an('I_down','titan_U','The giant brings his raised fist all the way down to the lower left in front of him, torso bending far forward and down, head low, white hair flying up.'+S),
lambda:pix('hunger_B3','hunger_i','The dark hungry imp arches its body far forward to the right, arms thrown wide back behind it, and the round toothed mouth in its belly is enormous, wider than its body, gaping open with long white teeth all around and pure black inside. Wide lunging legs.'+KE('right'),3),
lambda:pix('hunger_B4','hunger_i','The dark hungry imp leans far back with arms spread wide, its giant circular belly mouth stretched open to twice the size, long white teeth around a black hole.'+KE('right'),11)],5)
print(b0,'→',bal())
Q=[Image.open(D+f'{k}_{i}.png').convert('RGBA') for k in('O_run3','O_punch3','I_down') for i in range(1,9)]+[Image.open(D+f'hunger_B{i}.png') for i in(3,4)]
S=Image.new('RGB',(2048,176*2+256+200),(74,92,84))
for i,m in enumerate(Q):
    r=i//8;S.paste(m,(i%8*256,[0,176,352,608][r]),m)
S.save(D+'a5.png')
