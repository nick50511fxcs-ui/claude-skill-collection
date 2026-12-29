from sty import call
import json,os,subprocess,zipfile,io
from concurrent.futures import ThreadPoolExecutor
o=json.load(open('IC10.oid'))['object_id']
if not os.path.exists('IC10.sel'):
    j=call('POST','/objects/'+o+'/select-frames',{'indices':list(range(64))});open('IC10.sel','w').write(json.dumps(j));print(str(j)[:200])
L=json.load(open('IC10.sel'))['created_object_ids']
def g(i):
    if os.path.exists(f'IC10_{i}.png'):return 1
    r=subprocess.run(['curl','-sS','-m','50','https://api.pixellab.ai/v2/objects/'+L[i]+'/spritesheet'],capture_output=True)
    try:
        z=zipfile.ZipFile(io.BytesIO(r.stdout));n=[a for a in z.namelist() if a.endswith('.png')][0];open(f'IC10_{i}.png','wb').write(z.read(n));return 1
    except Exception as e:return str(r.stdout[:80])
with ThreadPoolExecutor(6) as p:R=list(p.map(g,range(64)))
print(sum(r==1 for r in R),[r for r in R if r!=1][:3])
print(call('GET','/balance',None)['subscription']['generations'])
