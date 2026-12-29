# python3 gen.py 씨앗 장면,장면.. (예: mirror_w). 한 번에 8장, 1회씩. 한도 35회를 넘지 않게 멈춘다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import os,sys,time,json,re,base64,glob,threading
R=ROOT+'';sys.path[:0]=[R+'big/sl',R+'big',R+'pl']
from rs import *
os.chdir(R+'big/sl')
from lib import im
from form import P
LIM=35;lk=threading.Lock();RES=[0];FX,FY=36,74
def first(k):
    f=json.load(open('_now.json'))[k]['f']['i'];a=Image.new('RGBA',(80,80));a.paste(im(f),(FX-f['ox'],FY-f['oy']));a.save(f'{k}_0.png');return a
def run(a):
    q,sd=a;n=f'{q}_{sd}';k=q[:-2]
    if os.path.exists(n+'.job'):return fetch(n) if not os.path.exists(n+'_8.png') else (n,'있음')
    with lk:
        if len(glob.glob('*.job'))+RES[0]>=LIM:return n,'한도'
        RES[0]+=1
    b={'first_frame':e(first(k)),'action':P[q],'frame_count':8,'no_background':True,'seed':int(sd)}
    for _ in range(40):
        j=call('POST','/animate-with-text-v3',b);i=j.get('background_job_id')
        if i or not re.search('oncurrent|ate limit|429',json.dumps(j)):break
        time.sleep(6)
    with lk:
        RES[0]-=1
        if i:open(n+'.job','w').write(i)
    if not i:return n,json.dumps(j)[:300]
    return fetch(n)
def fetch(n):
    i=open(n+'.job').read();t=time.time();r={}
    while time.time()-t<500:
        time.sleep(4);r=call('GET','/background-jobs/'+i)
        if r.get('status') in('completed','failed'):break
    L=(r.get('last_response') or {}).get('images') or []
    for z,g in enumerate(L):open(f'{n}_{z}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
    return n,r.get('status'),len(L)
if __name__=='__main__':
    for r in ThreadPoolExecutor(6).map(run,[(k,sys.argv[1]) for k in sys.argv[2].split(',')]):print(r,flush=True)
    print('끝',len(glob.glob('*.job')),flush=True)
