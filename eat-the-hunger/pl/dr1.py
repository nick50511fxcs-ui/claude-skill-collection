from boss1 import *
from concurrent.futures import ThreadPoolExecutor as T
A='colossal volcano dragon rising out of a lava lake, upper body with two huge spread wings, long thick neck, horned head with open jaws showing fire, black volcanic rock scales with glowing orange lava cracks, side view facing left, menacing boss'
B='colossal ancient fire dragon boss, front half of the body, thick curved neck, big horned head facing left, folded huge wings on the back, obsidian black scales, glowing molten orange chest and throat, claws resting on rock, side view facing left'
J=[('DRa',A,200,184,None,0,5),('DRb',A,200,184,None,0,21),('DRc',B,200,184,None,0,5),('DRd',B,200,184,None,0,44)]
with T(4) as X:
    for r in X.map(lambda a:px(*a),J):print(r)
S=Image.new('RGB',(4*204,190),(74,92,84))
for i,j in enumerate(J):m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i*204,0),m)
S.resize((S.width*2,S.height*2),0).save('dr1.png')
