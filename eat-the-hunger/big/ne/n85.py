# 나머지 85종 새 디자인과 동작. 쓴 횟수를 장부(led.json)와 실제 잔량 두 가지로 세어 656회를 넘기 전에 멈춘다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import os,sys
sys.path.insert(0,ROOT+'big/nd')
import nd
from nd import *
os.chdir(R+'big/ne');sys.path.insert(0,R+'big/ne')
import fcntl,math
B0=2737;CAP=656
def bal():
    for _ in range(4):
        j=call('GET','/balance');m=re.search(r'"generations": ?([0-9.]+)',json.dumps(j))
        if m:return float(m.group(1))
        time.sleep(2)
    raise SystemExit('잔량을 못 읽음')
def led(f):
    with open('led.lock','w') as l:
        fcntl.flock(l,fcntl.LOCK_EX);d=json.load(open('led.json')) if os.path.exists('led.json') else {};r=f(d);json.dump(d,open('led.json','w'));return r
def run(n,path,b,est):
    if not os.path.exists(n+'.job'):
        used=B0-bal()
        def res(d):
            s=max(sum(d.values()),used+sum(v for k,v in d.items() if not os.path.exists(k+'.done')))
            if s+est>CAP:return False
            d[n]=est;return True
        if not led(res):return n,'한도에 닿아 멈춤'
        i=None
        for _ in range(40):
            j=call('POST',path,b);i=j.get('background_job_id')
            if i or not re.search('oncurrent|ate limit|429|too many',json.dumps(j)):break
            time.sleep(5)
        if not i:led(lambda d:d.pop(n,0));return n,json.dumps(j)[:400]
        open(n+'.job','w').write(i)
    i=open(n+'.job').read();t=time.time();r={}
    while time.time()-t<100:
        r=call('GET','/background-jobs/'+i)
        if r.get('status') in('completed','failed'):break
        time.sleep(4)
    if r.get('status') not in('completed','failed'):return n,'아직'
    u=(r.get('usage') or {}).get('generations',est);open(n+'.done','w').write(str(u));led(lambda d:d.__setitem__(n,u))
    l=r.get('last_response') or {};L=l.get('images') or ([l['image']] if l.get('image') else [])
    for z,g in enumerate(L):open(f'{n}_{z}.png','wb').write(base64.b64decode((g['base64'] if isinstance(g,dict) else g).split(',')[-1]))
    return n,r.get('status'),len(L),u,'' if L else json.dumps(r)[:300]
S85=json.load(open('../nd/_src85.json'))
from t85 import T as G
HD='Redesign this character as a far more powerful, ornate and terrifying legendary version, '
def src14(k):
    f=S85[k]['i'];m=max(f['w'],f['h'])+6;m+=-m%4;a=np.zeros((f['h']*f['w'],4),np.uint8)
    for i,c in enumerate(f['c']):
        if c:a[i]=[int(c[j:j+2],16) for j in(1,3,5)]+[255]
    A=Image.new('RGBA',(m,m));A.paste(Image.fromarray(a.reshape(f['h'],f['w'],4)),((m-f['w'])//2,m-f['h']-2));A.save(k+'_src.png');return A
def design(k,sd=21,t=None,size=None,s=None):
    z=(size or G[k][0]);z+=-z%4;return run(f'D_{k}_{sd}','/edit-image-pixen',{'image':e(s or src14(k)),'description':t or HD+G[k][2]+KEEP,'width':z,'height':z,'seed':sd,'no_background':True},1)
def show14(o,L,C=7,Z=4,W=84,H=84):
    R_=Image.new('RGB',(C*W*Z,-(-len(L)//C)*H*Z),(74,92,84));g=ImageDraw.Draw(R_)
    for i,f in enumerate(L):
        m=Image.open(f).convert('RGBA') if isinstance(f,str) else f;b=m.getbbox();c=m.crop(b).resize(((b[2]-b[0])*Z,(b[3]-b[1])*Z),0);x,y=i%C*W*Z,i//C*H*Z;R_.paste(c,(x+(W*Z-c.width)//2,y+(H-2)*Z-c.height),c);g.text((x+4,y+3),(f.split('_')[1] if isinstance(f,str) else str(i))+f' {b[2]-b[0]}x{b[3]-b[1]}',fill=(255,240,90))
    R_.save(o)
from PIL import ImageDraw
if __name__=='__main__':
    sd=int(sys.argv[1]);K=sys.argv[2:] or list(G)
    for r in ThreadPoolExecutor(6).map(lambda k:design(k,sd),K):print(r,flush=True)
    b=bal();print('남은',b,'쓴',B0-b)
