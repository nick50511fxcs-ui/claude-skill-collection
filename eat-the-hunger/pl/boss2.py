from boss1 import *
init('I_lord2.png','B64_m_lord.png',144,128,2.2);init('I_head2.png','B64_m_hydra.png',96,96,1.6)
L='colossal ancient demon boar boss, full body side view facing right, four thick legs, huge head with giant curved ivory tusks, bristling dark mane, bony armor plates on shoulders, glowing orange eyes, battle scars, moss on the back, menacing'
H='ferocious hydra dragon head and thick scaly neck, side view facing right, open jaws with long sharp fangs, emerald green scales, crimson crest spines, curved ivory horns, glowing yellow eye, menacing'
B='giant hydra beast lying down in swamp water, headless, bulky emerald scaled dragon torso with crimson back spines, pale yellow belly plates, clawed front legs, long tail, side view facing left'
J=[('L2a',L,144,128,'I_lord2.png',220,5),('L2b',L,144,128,'I_lord2.png',120,5),('L2c',L,144,128,None,0,5),('L2d',L,144,128,None,0,21),
('H2a',H,96,96,'I_head2.png',220,5),('H2b',H,96,96,'I_head2.png',100,8),('H2c',H,96,96,None,0,5),('H2d',H,96,96,None,0,21),('Y2a',B,176,128,None,0,5),('Y2b',B,176,128,None,0,21)]
for r in ThreadPoolExecutor(5).map(lambda a:px(*a),J):print(r)
S=Image.new('RGB',(5*180,3*132),(74,92,84))
for i,j in enumerate(J+[('B64_m_lord',),('B64_m_hydra',)]):
    m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i%5*180,i//5*132),m)
S.resize((S.width*2,S.height*2),0).save('b2.png')
