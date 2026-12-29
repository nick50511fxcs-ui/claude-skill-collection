import sys;sys.argv=['x']
from sty import *
J={'slime':(6,'slime jet gushes forward to the left, blobs burst and drops fly, then thins out and falls until nothing is left')}
with ThreadPoolExecutor(2) as P:
    for r in P.map(lambda k:anim('s7/F_'+k,f's7/A_{k}.png',*J[k]),J):print(r)
print(call('GET','/balance')['subscription']['generations'])
