import sys;ARG=sys.argv[1:];sys.argv=['x']
from sty import *
from PIL import Image
m=Image.open('s7/rm_11.png').convert('RGBA')
def pad(w,h,x):o=Image.new('RGBA',(w,h));o.paste(m,(x,h-112-4));return o
pad(144,120,8).save('s7/A_rmS.png');pad(168,136,16).save('s7/A_rmL.png')
A={'run':('S',8,'the flaming wolf gallops fast to the right in place, legs stretch and gather, mane of fire streams back, looping'),
'idle':('S',6,'the flaming wolf breathes heavily, growls, mane of fire flickers, stands in place, looping'),
'leap':('L',8,'the flaming wolf crouches very low, then leaps up and forward with both front claws stretched out and jaws wide open, then lands'),
'claw':('L',8,'the flaming wolf raises one front paw high above its head, then slashes it down hard to the right with claws spread, stays in the same place'),
'howl':('L',8,'the flaming wolf plants its feet, raises its head straight up to the sky and howls with open jaws, mane of fire flares up big'),
'down':('L',8,'the flaming wolf staggers, legs give way, collapses flat on its belly and lies exhausted, head on the ground, mane of fire shrinks')}
K=ARG or list(A)
with ThreadPoolExecutor(3) as P:
    for r in P.map(lambda k:anim('s7/R_'+k,f's7/A_rm{A[k][0]}.png',A[k][1],A[k][2]),K):print(r)
print(call('GET','/balance')['subscription']['generations'])
S=Image.new('RGB',(170*9,138*len(A)),(70,80,76))
import os
for j,k in enumerate(A):
    for i in range(9):
        f=f's7/R_{k}_{i}.png'
        if os.path.exists(f):q=Image.open(f).convert('RGBA');S.paste(q,(i*170,j*138),q)
S.save('../zs/bC.png')
