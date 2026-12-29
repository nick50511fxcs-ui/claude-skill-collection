from boss3 import *
import sys as _s
if not os.path.exists('HGB.png'):
    m=clean(Image.open('HGf.png').convert('RGBA'));b=m.getbbox();c=m.crop(b);r=Image.new('RGBA',(152,136));r.paste(c,((152-c.width)//2-6,134-c.height));r.save('HGB.png')
T=', whole body stays in frame, feet stay in place, no effects, no particles, no dust, no smoke'
F='HGB.png'
J={'w':('HGw_',F,'walking forward slowly and heavily with long dangling arms, hunched, facing right, no effects',F),
'a':('HGa_',F,'raising one very long arm back and high, then sweeping the clawed hand low across the ground far to the right'+T,None),
'b':('HGb_',F,'throwing the head back and spreading both arms wide, the round belly mouth opens much bigger with its fangs spread'+T,None),
'c':('HGc_',F,'crouching back then lunging the whole belly forward to the right, the round belly mouth snapping shut'+T,None),
'd':('HGd_',F,'holding the belly with both hands, leaning forward and vomiting with the head mouth wide open'+T,None),
'k':('HGk_',F,'exhausted, falling down on the knees and hands, the head hanging down, belly mouth closing'+T,None)}
go([J[k] for k in _s.argv[1]]);print(call('GET','/balance',None)['subscription']['generations'])
