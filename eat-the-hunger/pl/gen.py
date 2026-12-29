# python3 gen.py 이름 첫그림 장수 "동작" [끝그림]
import sys,json,base64,time,subprocess
U='https://api.pixellab.ai/v2'
def call(m,p,b=None):
    r=subprocess.run(['curl','-sS','-m','60','-X',m,U+p,'-H','Content-Type: application/json']+(['-d','@-'] if b else []),input=json.dumps(b) if b else None,capture_output=True,text=True)
    try:return json.loads(r.stdout)
    except Exception:return{'raw':r.stdout[:300],'err':r.stderr[:300]}
im=lambda f:{'type':'base64','base64':base64.b64encode(open(f,'rb').read()).decode(),'format':'png'}
n,f,c,a=sys.argv[1:5];b={'first_frame':im(f),'action':a,'frame_count':int(c),'no_background':True,'seed':7}
if len(sys.argv)>5:b['last_frame']=im(sys.argv[5])
j=call('POST','/animate-with-text-v3',b);print(n,{k:v for k,v in j.items() if k!='images'});i=j.get('background_job_id')
if not i:sys.exit(1)
open(n+'.job','w').write(i);t=time.time()
while time.time()-t<100:
    time.sleep(4);r=call('GET','/background-jobs/'+i)
    if r.get('status') in('completed','failed'):break
json.dump(r,open(n+'.json','w'));print(n,r.get('status'),round(time.time()-t),'초',r.get('usage'))
L=(r.get('last_response') or {}).get('images') or []
if not L:print(json.dumps(r)[:500])
for k,g in enumerate(L):open(f'{n}_{k}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
print(n,len(L),'장')
