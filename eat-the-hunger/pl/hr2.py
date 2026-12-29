from boss3 import *
import sys as _s
if not os.path.exists('HRB.png'):
    m=clean(Image.open('HRd.png').convert('RGBA'));p=m.load()
    for y in range(108,128):
        for x in range(128):
            r,g,b,a=p[x,y]
            if a and abs(r-g)<34 and b>r+22 and b>g and r+g+b<430 and r+g+b>150 and (y>=117 or x<27 or x>84):p[x,y]=(0,0,0,0)
    c=m.crop(m.getbbox());print(m.getbbox())
    r=Image.new('RGBA',(152,136));r.paste(c,((152-c.width)//2-2,134-c.height));r.save('HRB.png');r.resize((608,544),0).save('hrb.png')
T=', whole body stays in frame, no effects, no particles, no dust'
J={'w':('HRw_','HRB.png','walking forward slowly and heavily, tired old warrior, cape swaying, sword held in the same hand, facing right'+T,'HRB.png'),
'a':('HRa_','HRB.png','swinging the big golden sword from above forward and down to the right in a wide slash'+T,None),
'h':('HRh_','HRB.png','raising the big golden sword high overhead with both hands, then smashing it straight down to the ground in front on the right'+T,None),
'p':('HRp_','HRB.png','lowering the sword, raising a red potion bottle to the mouth with the left hand and drinking, head tilted back'+T,None),
'k':('HRk_','HRB.png','knees buckle, falling down on one knee, planting the sword into the ground and leaning on it, head bowed down, exhausted'+T,None),
'c':('HRc_','HRB.png','crouching down very low and curling up into a tight ball behind the round shield'+T,None),
'b':('HRb_','HRB.png','raising the golden sword straight up to the sky with one arm, shouting, cape billowing in the wind'+T,None)}
if len(_s.argv)>1:
    go([J[k] for k in _s.argv[1]]);print(call('GET','/balance',None)['subscription']['generations'])
    S=Image.new('RGB',(9*154,len(_s.argv[1])*138),(74,92,84))
    for r,k in enumerate(_s.argv[1]):
        for i in range(9):
            f=f'{J[k][0]}_{i}.png'
            if os.path.exists(f):m=Image.open(f).convert('RGBA');S.paste(m,(i*154,r*138),m)
    S.save('hr2.png')
