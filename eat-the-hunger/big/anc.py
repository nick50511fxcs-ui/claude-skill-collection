# python3 anc.py 목록파일 : "형태_동작 씨앗" 줄마다 뽑는다. 이미 있으면 건너뜀
import os,time,json,sys,re
from rs import *
from an import base
from mvd import A as MC
from ext import O,S as SL
import threading;LK=threading.Lock()
def run(q):
    n0,sd=q;k,a=n0.rsplit('_',1);n=f'{k}_{a}_{sd}'
    if os.path.exists(n+'_8.png'):return n,'있음'
    with LK:
        if not os.path.exists(f'F_{k}.png'):
            if os.path.exists(f'R_{k}_150_7.png'):base(k,f'R_{k}_150_7.png')
            else:
                q=Image.open(f'base/{k}.png').convert('RGBA');o=Image.new('RGBA',(96,96));o.paste(q,(44-q.width//2,84-q.height));o.save(f'F_{k}.png')
    m=Image.open(f'F_{k}.png')
    if (a[0]=='w' or k in O+SL and k!='seadragon') and m.width==96:m=m.crop((8,10,88,90))
    b={'first_frame':e(m),'action':MC[f'{k}_{a}'],'frame_count':8,'no_background':True,'seed':int(sd)}
    for _ in range(20):
        j=call('POST','/animate-with-text-v3',b);i=j.get('background_job_id')
        if i or not re.search('oncurrent|ate limit|429',json.dumps(j)):break
        time.sleep(6)
    if not i:return n,json.dumps(j)[:300]
    open(n+'.job','w').write(i);t=time.time()
    while time.time()-t<240:
        time.sleep(5);r=call('GET','/background-jobs/'+i)
        if r.get('status') in('completed','failed'):break
    L=(r.get('last_response') or {}).get('images') or []
    for z,g in enumerate(L):open(f'{n}_{z}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
    return n,r.get('status'),len(L),r.get('usage')
import re
if __name__=='__main__':
    Q=[l.split() for l in open(sys.argv[1]) if l.strip()]
    for r in ThreadPoolExecutor(6).map(run,Q):print(r,flush=True)
    print('끝')
