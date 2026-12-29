from boss1 import *
import boss3
from concurrent.futures import ThreadPoolExecutor as T
A='colossal frozen giant titan emerging from a glacier, upper body only from the waist up, pale blue icy skin covered with thick ice plates and icicles, long frozen beard, glowing cyan eyes, big glowing blue ice crystal embedded in the chest, side view facing left, huge shoulders, menacing'
F='giant clenched ice fist and thick forearm slamming down on the ground, pale blue icy skin with ice plates and icicles, glowing cyan cracks, side view'
J=[('T1a',A,200,184,None,0,5),('T1b',A,200,184,None,0,21),('T1c',A,200,184,None,0,44),('F1a',F,112,96,None,0,5),('F1b',F,112,96,None,0,21)]
with T(7) as X:
    f=[X.submit(px,*a) for a in J]+[X.submit(anim,'LBg','LB.png',8,'the boar charges at full speed, galloping wildly with all four legs stretching far apart, head lowered, tusks forward, side view facing right, stays in the center of the frame, no dust, no effects')]
    for r in f:print(r.result(),flush=True)
S=Image.new('RGB',(3*204+120,190+150),(74,92,84))
for i,n in enumerate(('T1a','T1b','T1c')):m=Image.open(n+'.png').convert('RGBA');S.paste(m,(i*204,0),m)
for i,n in enumerate(('F1a','F1b')):m=Image.open(n+'.png').convert('RGBA');S.paste(m,(616,i*100),m)
for i in range(9):
    m=Image.open(f'LBg_{i}.png').convert('RGBA').resize((80,72),0);S.paste(m,(i*80,240),m)
S.resize((S.width*2,S.height*2),0).save('b5.png')
