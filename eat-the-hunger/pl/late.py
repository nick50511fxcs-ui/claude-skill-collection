from sty import *;import os,glob
for f in glob.glob('K_*.job')+glob.glob('A_*.job'):
    n=f[:-4]
    if os.path.exists(n+'_0.png'):continue
    j=call('GET','/background-jobs/'+open(f).read());L=(j.get('last_response') or {}).get('images') or [];print(n,j.get('status'),len(L))
    for k,g in enumerate(L):open(f'{n}_{k}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
