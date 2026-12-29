# python3 an.py 형태:바탕파일 동작=씨앗,.. : 커진 바탕으로 동작 뽑기 (1회씩). 글은 mvb.py
import sys,time,json
from rs import *
from mvb import A as MV
def base(k,f):
    m=Image.open(f).convert('RGBA');q=np.array(m);q[q[...,3]<128]=0;q[...,3][q[...,3]>0]=255
    from scipy import ndimage as nd
    L,n=nd.label(q[...,3]>0,np.ones((3,3)));s=[(L==i+1).sum() for i in range(n)]
    for i,v in enumerate(s):
        if v<max(s)*.02:q[L==i+1]=0
    m=Image.fromarray(q,'RGBA').crop(Image.fromarray(q,'RGBA').getbbox());S=96;o=Image.new('RGBA',(S,S));o.paste(m,((44 if S==96 else 50)-m.width//2,((84 if m.height<52 else 90) if S==96 else 100)-m.height));o.save(f'F_{k}.png');return o
def run(q):
    k,a,sd=q;n=f'{k}_{a}_{sd}';m=Image.open(f'F_{k}.png')
    if a[0]=='w' and m.width==96:m=m.crop((8,10,88,90))
    b={'first_frame':e(m),'action':MV[f'{k}_{a}'],'frame_count':8,'no_background':True,'seed':int(sd)}
    for _ in range(12):
        j=call('POST','/animate-with-text-v3',b);i=j.get('background_job_id')
        if i or 'oncurrent' not in json.dumps(j):break
        time.sleep(5)
    if not i:return n,json.dumps(j)[:300]
    open(n+'.job','w').write(i);t=time.time()
    while time.time()-t<95:
        time.sleep(4);r=call('GET','/background-jobs/'+i)
        if r.get('status') in('completed','failed'):break
    L=(r.get('last_response') or {}).get('images') or []
    for z,g in enumerate(L):open(f'{n}_{z}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
    return n,r.get('status'),len(L),r.get('usage')
if __name__=='__main__':
    k,f=sys.argv[1].split(':');base(k,f)
    for r in ThreadPoolExecutor(6).map(run,[(k,*q.split('=')) for q in sys.argv[2].split(',')]):print(r,flush=True)
