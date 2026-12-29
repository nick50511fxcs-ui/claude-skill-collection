from boss3 import *
import sys as _s
if not os.path.exists('OGB.png'):
    m=clean(Image.open('OG2b.png').convert('RGBA'));c=m.crop(m.getbbox());r=Image.new('RGBA',(144,136));r.paste(c,((144-c.width)//2+2,134-c.height));r.save('OGB.png');print(c.size)
T=', whole body stays in frame, feet stay in place, no effects, no particles, no dust'
J={'w':('OGw','OGB.png','walking heavily in place, belly bouncing, stomping steps, club dragging, facing right, whole body stays in frame, no effects','OGB.png'),
'c':('OGc_','OGB.png','the red head roars, raising the huge spiked club high overhead with the left arm, then smashing it down hard on the ground on the left side'+T,None),
'f':('OGf_','OGB.png','the green head roars, raising the right fist high overhead, then smashing the fist down hard on the ground on the right side'+T,None),
'b':('OGb_','OGB.png','raising both arms high overhead at the same time, club and fist up, then smashing both down on the ground on both sides'+T,None),
'a':('OGa_','OGB.png','the two heads turn to face each other and shout at each other angrily, shaking the free fist'+T,None),
'd':('OGd_','OGB.png','the two heads bang into each other hard, dizzy, knees buckle, falling down to sit on the ground, both heads hanging with eyes closed'+T,None)}
J['s']=('OGs_','OGB.png','exhausted, knees bend, slowly sitting down on the ground, shoulders slump, both heads droop forward with closed eyes, club resting on the ground'+T,None)
go([J[k] for k in _s.argv[1]])
print(call('GET','/balance',None)['subscription']['generations'])
