import sys,os;sys.path.insert(0,os.path.abspath('..'))
D=os.getcwd();os.chdir('..')
from boss1 import *
os.chdir(D)
T=', terrifying near-final boss of a dark fantasy game, dramatic silhouette, strong rim light, high contrast, whole body inside the frame, side view facing right'
P={'L':'gigantic floating undead goblin time lord, no legs, body ends in torn trailing black and violet robes, extremely gaunt long torso with exposed ribs, only two very long thin arms with huge claws, long torn pointed ears, tall crooked bone crown, hollow skull-like face with one burning golden eye, golden star glowing inside the chest',
'Q':'gigantic four-legged goblin beast, crouching predator, huge front claws, massive hunched shoulders, spiky bone mane, long torn pointed ears, wide jaws full of fangs with golden starlight inside the throat, one burning golden eye, old swords and spears stuck in its back, midnight blue black fur with glowing golden cracks, long bone tail',
'K':'gigantic armored goblin warlord king, only two arms, hunched massive body in black iron plate armor with golden starlight leaking from the cracks, horned iron crown helmet with long pointed ears, one burning golden eye in the dark visor, holding a colossal jagged greatsword resting on the ground, torn long dark cape'}
J=[(f'N{k}{s}',P[k]+T,176,160,None,300,s,9) for k in 'LQK' for s in(3,17)]
for r in ThreadPoolExecutor(3).map(lambda a:px(*a),J):print(str(r)[:200])
print(call('GET','/balance',None)['subscription']['generations'])
S=Image.new('RGB',(180*3,328),(74,86,92))
for i,j in enumerate(J):m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i//2*180+2,i%2*164+2),m)
S.resize((S.width*3,S.height*3),0).save('n1.png')
