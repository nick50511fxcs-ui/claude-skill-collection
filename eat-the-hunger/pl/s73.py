import sys;sys.argv=['x']
from sty import *
J={'dust':(6,'dust cloud swirls, puffs grow bigger, drift to the right and dissolve until nothing is left'),'venom':(8,'purple liquid crown splashes up, drops fly outward, then collapses into the puddle and fades until nothing is left')}
with ThreadPoolExecutor(2) as P:
    for r in P.map(lambda k:anim('s7/F_'+k,f's7/A_{k}.png',*J[k]),J):print(r)
print(call('GET','/balance')['subscription']['generations'])
