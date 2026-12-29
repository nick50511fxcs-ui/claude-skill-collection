from boss3 import *
import sys as _s
if not os.path.exists('FSB.png'):
    m=clean(Image.open('FSb.png').convert('RGBA'));p=m.load();print(m.getbbox())
    def rc(x0,y0,x1,y1,R,f):
        for y in range(y0,y1):
            for x in range(x0,x1):
                r,g,b,a=p[x,y]
                if a and f(r,g,b):
                    l=.3*r+.59*g+.11*b;p[x,y]=R[0 if l<130 else 1 if l<205 else 2]+(255,)
    GN=lambda r,g,b:not(g>r+12 and g>b+12) and r+g+b>200
    rc(8,32,24,46,((40,120,190),(60,180,250),(190,240,255)),GN)
    rc(96,32,116,48,((110,40,190),(160,80,240),(220,170,255)),GN)
    rc(20,58,42,69,((150,20,40),(230,40,60),(255,120,120)),GN)
    rc(84,56,104,68,((200,120,10),(255,190,20),(255,230,110)),GN)
    for y in range(76,96):
        for x in range(60,80):
            r,g,b,a=p[x,y]
            if a and r>150 and g<110:p[x,y]=(132,28,34,255) if (x+y)%5 else (92,18,28,255)
    b=m.getbbox();c=m.crop(b);r=Image.new('RGBA',(152,136));r.paste(c,((152-c.width)//2-4,134-c.height));r.save('FSB.png');r.resize((608,544),0).save('fsb.png')
T=', the four colored metal bracers stay on the wrists, hands stay empty, whole body stays in frame, no weapons, no effects, no particles, no dust'
F='FSB.png'
J={'w':('FSw_',F,'walking forward slowly and heavily, hunched, facing right'+T,F),
'a':('FSa_',F,'raising the front right arm with the golden bracer high overhead, then smashing the fist straight down to the ground in front on the right, body bending forward'+T,None),
'b':('FSb_',F,'twisting the body back, then swinging the left arm with the red bracer in a wide low horizontal sweep to the right in front of the body'+T,None),
'c':('FSc_',F,'raising the back arm with the purple bracer straight up to the sky, looking up, then pointing it forward'+T,None),
'd':('FSd_',F,'swinging the back arm with the blue bracer in a big circle above the head and then throwing it forward to the right'+T,None),
'r':('FSr_',F,'spreading all four arms wide open and roaring with the mouth wide open, head up'+T,None),
'e':('FSe_',F,'bringing both front hands to the mouth and greedily eating, chewing'+T,None),
'l':('FSl_',F,'crouching low then leaping forward to the right with the mouth wide open to bite, arms reaching forward'+T,None),
'k':('FSk_',F,'exhausted, falling down on knees and hands, head hanging down, panting on the ground'+T,None)}
if len(_s.argv)>1:
    go([J[k] for k in _s.argv[1]]);print(call('GET','/balance',None)['subscription']['generations'])
