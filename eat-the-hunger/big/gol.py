# python3 gol.py p|q 형태:씨앗.. : 골렘의 가로 휘두르기. p=왼쪽에서 오른쪽(1타), q=오른쪽에서 왼쪽(2타, 첫 장면은 1타의 끝 자세)
import os,sys,time,json,re
from rs import *
sys.path.insert(0,'../pl')
from mv import T,BN
NT='No motion blur, no trails, no swoosh, no flash, no dust, no effects. ';T=NT+T
D={'giant':('huge skeleton giant with big bony fists',BN),'rocktroll':('grey rock troll with glowing orange cracks and moss, big stone fists',''),'obsidian':('black obsidian golem with purple glowing edges, big black fists',''),'mountain':('green stone mountain giant with trees and snow on the back',''),'worldgiant':('brown world giant with a snowy mountain on the shoulders','')}
P=lambda n,x:f'Wide flat hook punch with the whole body. First the {n} twists the torso to the left, bends the knees and pulls one big fist far back behind the body to the left, the arm stretched out low at hip height. Then the torso turns fast and the straight arm swings in a wide flat circle in front of the belly, from the far left across the front to the far right. At the end the fist is stretched out far to the right at chest height, the front leg steps forward, the body leans to the right. The fist stays below the shoulders all the time, the arms never go above the head. No weapon. '+x+T
Q=lambda n,x:f'Wide flat backhand swing with the whole body. The {n} stands with the fist stretched out to the right. Then the torso turns back to the left and the straight arm sweeps in a wide flat low circle in front of the belly, from the far right across the front to the far left. At the end the arm is stretched out far to the left behind the body at hip height, the torso twisted to the left, the knees bent, the shoulder pointing to the right. The fist stays below the shoulders all the time, the arms never go above the head. No weapon. '+x+T
D2={'rocktroll':('grey rock troll with glowing orange cracks and moss','The arm is thick grey rock with glowing orange cracks, bent a little at the elbow, and ends in one big round closed stone fist with clear knuckles. ')}
def run(a):
    w,k,sd,src=a;n=f'{k}_{w}_{sd}'
    if os.path.exists(n+'_8.png'):return n,'있음'
    if src:m=Image.open(src).convert('RGBA')
    else:m=Image.open(f'F_{k}.png').crop((8,10,88,90))
    assert m.size==(80,80)
    t=(P if w=='p' else Q)(*(D2.get(k,D[k]) if int(sd)>21 else D[k]));assert len(t)<=1000,len(t)
    b={'first_frame':e(m),'action':t,'frame_count':8,'no_background':True,'seed':int(sd)}
    for _ in range(20):
        j=call('POST','/animate-with-text-v3',b);i=j.get('background_job_id')
        if i or not re.search('oncurrent|ate limit|429',json.dumps(j)):break
        time.sleep(6)
    if not i:return n,json.dumps(j)[:300]
    open(n+'.job','w').write(i);t=time.time()
    while time.time()-t<500:
        time.sleep(4);r=call('GET','/background-jobs/'+i)
        if r.get('status') in('completed','failed'):break
    L=(r.get('last_response') or {}).get('images') or []
    for z,g in enumerate(L):open(f'{n}_{z}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
    return n,r.get('status'),len(L),r.get('usage')
if __name__=='__main__':
    J=[(sys.argv[1],*(x.split(':')+[''])[:3]) for x in sys.argv[2:]]
    for r in ThreadPoolExecutor(5).map(run,J):print(r,flush=True)
