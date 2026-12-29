import sys,json,base64,time
from concurrent.futures import ThreadPoolExecutor
A=sys.argv;sys.argv=['x','x','idle_0.png','8','x'];exec(open('gen.py').read().split("n,f,c,a=")[0]);sys.argv=A
ST="chunky low-resolution pixel art game sprite, big readable pixels, thick near-black outline, flat 3-4 tone shading, very few colors, big head and short body, side view facing right"
def wait(n,j,T=100):
    i=j.get('background_job_id')
    if not i:return n,str(j)[:300]
    open(n+'.job','w').write(i);t=time.time()
    while time.time()-t<T:
        time.sleep(4);j=call('GET','/background-jobs/'+i)
        if j.get('status') in('completed','failed'):break
    L=(j.get('last_response') or {}).get('images') or []
    for k,g in enumerate(L):open(f'{n}_{k}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
    return n,j.get('status'),round(time.time()-t),j.get('usage'),len(L),'' if L else str(j)[:300]
def style(n,d,refs,sz,seed=5):
    return wait(n,call('POST','/generate-with-style-v2',{'style_images':[{'image':im(r),'width':sz,'height':sz} for r in refs],'description':d+', '+'full body, standing idle, side view facing right','style_description':ST,'seed':seed,'no_background':True}))
def anim(n,f,c,a,last=None,seed=7):
    b={'first_frame':im(f),'action':a,'frame_count':c,'no_background':True,'seed':seed}
    if last:b['last_frame']=im(last)
    return wait(n,call('POST','/animate-with-text-v3',b))
def sheet(o,L,z=3,cols=8):
    from PIL import Image
    M=[Image.open(f).convert('RGBA') for f in L];w=max(m.width for m in M);h=max(m.height for m in M);S=Image.new('RGB',(w*cols,h*((len(M)+cols-1)//cols)),(74,92,84))
    for i,m in enumerate(M):S.paste(m,(i%cols*w,i//cols*h),m)
    S.resize((S.width*z,S.height*z),0).save(o)
