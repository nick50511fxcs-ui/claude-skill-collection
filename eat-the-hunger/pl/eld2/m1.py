import sys,os;sys.path.insert(0,os.path.abspath('..'))
D=os.getcwd();os.chdir('..')
from boss1 import *
os.chdir(D)
T=', the crown stays on the head, the whole body and cape stay inside the frame, no weapons, no effects, no particles, no smoke'
F='LORD.png'
J={'w':('w','gliding forward slowly with heavy menace, legs dangling, cape waving behind, looping',F),
'a':('a','raising the right clawed hand very high above the head, then slamming it straight down to the ground in front, body bending forward'+T,None),
'b':('b','twisting the body back with one long arm pulled far behind, then sweeping the claw in a wide horizontal arc forward'+T,None),
'c':('c','slowly raising both long arms high to the sky with open claws, head looking up, cape spreading wide open'+T,None),
'd':('d','pulling one hand back to the chest, then thrusting the open claw straight forward with the arm fully stretched'+T,None),
'e':('e','bringing both claws to the mouth and greedily devouring something, jaw opening and closing, hunched'+T,None),
'l':('l','crouching low, then lunging forward with both claws and biting with jaws wide open'+T,None),
'k':('k','losing strength, falling down on the knees, then on both hands, head hanging low, cape settling on the ground'+T,None),
'r':('r','throwing the head back and roaring with the jaw wide open, arms spread, the huge cape flaring open'+T,None)}
def g(k):n,a,l=J[k];return anim('A'+n,F,8,a,l,seed=int(sys.argv[2]) if len(sys.argv)>2 else 7)
for z in ThreadPoolExecutor(3).map(g,sys.argv[1]):print(z,flush=True)
print(call('GET','/balance',None)['subscription']['generations'])
