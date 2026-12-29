import sys,io,zipfile,subprocess
from sty import *
# 이름 장수 확대 열 : 후보를 각각의 물건으로 확정한 뒤 정식 내보내기(ZIP)로 받는다
n,c,z,cols=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);j=json.load(open(n+'.oid'))
if not os.path.exists(n+'.sel') if (os:=__import__('os')) else 0:
    r=call('POST',f"/objects/{j['object_id']}/select-frames",{'indices':list(range(c)),'common_tag':n})
    if 'created_object_ids' not in r:sys.exit(str(r)[:200])
    json.dump(r,open(n+'.sel','w'))
r=json.load(open(n+'.sel'));I=r.get('created_object_ids') or [o.get('id') or o.get('object_id') for o in r.get('objects',[])]
print(len(I))
def g(a):
    i,o=a;f=f'{n}_{i}.png'
    if os.path.exists(f):return
    for _ in range(4):
        d=subprocess.run(['curl','-sS','-m','60',U+f'/objects/{o}/spritesheet'],capture_output=True).stdout
        if d[:2]==b'PK':
            Z=zipfile.ZipFile(io.BytesIO(d));open(f,'wb').write(Z.read([q for q in Z.namelist() if q.endswith('.png')][0]));return
        time.sleep(3)
    print(i,d[:200])
list(ThreadPoolExecutor(8).map(g,enumerate(I)))
sheet(n+'.sheet.png',[f'{n}_{i}.png' for i in range(len(I)) if os.path.exists(f'{n}_{i}.png')],z,cols)
