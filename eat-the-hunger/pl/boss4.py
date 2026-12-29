from boss1 import *
B='massive headless dragon torso like a scaly hill, teal green scales, row of big crimson spines along the back, pale yellow segmented belly, thick shoulders on the left side where necks were, heavy front claw leg, tail curling to the right, half submerged in dark swamp water'
m=Image.open('Y2a.png').convert('RGBA');q=m.load()
for y in range(128):
    for x in range(176):
        if x<46 or (y<40 and x>150) or (x<50 and y<40) or (x>160 and y>95):q[x,y]=(0,0,0,0)
m.save('I_body4.png')
J=[('Y4a',B,176,128,'I_body4.png',160,5),('Y4b',B,176,128,'I_body.png',90,5),('Y4c',B,176,128,None,0,5),('Y4d',B,176,128,None,0,33)]
for r in ThreadPoolExecutor(5).map(lambda a:px(*a),J):print(r)
S=Image.new('RGB',(4*180,132),(74,92,84))
for i,j in enumerate(J):m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i%5*180,0),m)
S.resize((S.width*2,S.height*2),0).save('b4.png')
