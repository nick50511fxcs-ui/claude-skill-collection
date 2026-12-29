# python3 gwf.py 씨앗 형태,형태.. : eform.py의 글로 포식 8장을 뽑는다. 뽑은 횟수가 한도(215)를 넘지 않게 멈춘다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import os,sys,time,json,re,base64,glob,threading
R=ROOT+'';sys.path[:0]=[R+'big/eat',R+'big',R+'pl']
from rs import *
os.chdir(R+'big/eat')
from see0 import im
from eform import F
LIM=215;lk=threading.Lock();RES=[0]
def first(k):
    p=f'{k}_e0.png'
    if not os.path.exists(p):
        f=json.load(open('_b.json'))[k+'_i'];on=[i%f['w'] for i,c in enumerate(f['c']) if c];lo=min(on)-f['ox'];hi=max(on)-f['ox'];fx=max(2-lo,min(34,75-hi));im(f,fx=fx,fy=74).save(p);json.dump(fx,open(f'{k}_e0.json','w'))
    return Image.open(p).convert('RGBA')
def run(a):
    k,sd=a;n=f'{k}_e_{sd}'
    if os.path.exists(n+'.job'):return fetch(n) if not os.path.exists(n+'_8.png') else (n,'있음')
    with lk:
        if len(glob.glob('*.job'))+RES[0]>=LIM:return n,'한도'
        RES[0]+=1
    b0=first(k);b={'first_frame':e(Image.open(f'{k}_e0_{sd}.png').convert('RGBA') if os.path.exists(f'{k}_e0_{sd}.png') else b0),'action':F[k][1],'frame_count':8,'no_background':True,'seed':int(sd)}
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
    for r in ThreadPoolExecutor(5).map(run,[(k,sys.argv[1]) for k in sys.argv[2].split(',')]):print(r,flush=True)
    print('끝',len(glob.glob('*.job')),flush=True)
