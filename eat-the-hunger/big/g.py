import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,sys,os,base64,io
os.chdir(ROOT+'pl');sys.path.insert(0,'.')
from sty import *
from PIL import Image
D=ROOT+'big/';R=json.load(open(D+'all.json'))
def fr(n,q,W=232,H=176,X=100,Y=168):
    f=R[n]['f'][q];I=Image.new('RGBA',(W,H),(0,0,0,0))
    for i,c in enumerate(f['c']):
        if c:
            x,y=i%f['w']-f['ox']+X,i//f['w']-f['oy']+Y
            if 0<=x<W and 0<=y<H:I.putpixel((x,y),tuple(int(c[k:k+2],16) for k in(1,3,5))+(255,))
    return I
def bal():return call('GET','/balance',None)['subscription']['generations']
def pix(n,src,d,s=5):
    m=Image.open(D+src+'.png');W,H=m.size
    r=wait(D+n,call('POST','/edit-image-pixen',{'image':im(D+src+'.png'),'description':d,'width':W,'height':H,'seed':s,'no_background':True}))
    try:g=call('GET','/background-jobs/'+open(D+n+'.job').read())['last_response']['image']
    except Exception:print(n,str(r)[:300]);return None
    b=base64.b64decode(g['base64'].split(',')[-1])
    try:m=Image.open(io.BytesIO(b)).convert('RGBA')
    except Exception:m=Image.frombytes('RGBA',(g['width'],len(b)//4//g['width']),b)
    m.save(D+n+'.png');return m
def an(n,f,a,last=None,c=8,seed=23):
    r=anim(D+n,D+f+'.png',c,a,last and D+last+'.png',seed);print(str(r)[:160]);return r
def sheet2(o,L,cols,z=1):
    M=[]
    for q in L:
        try:M.append(Image.open(D+q+'.png').convert('RGBA'))
        except Exception:M.append(None)
    W=max(m.width for m in M if m);H=max(m.height for m in M if m);S=Image.new('RGB',(W*cols,H*((len(M)+cols-1)//cols)),(74,92,84))
    for i,m in enumerate(M):
        if m:S.paste(m,(i%cols*W,i//cols*H),m)
    if z!=1:S=S.resize((int(S.width*z),int(S.height*z)),0)
    S.save(D+o+'.png');print(o,S.size)
def par(fs,n=5):
    with ThreadPoolExecutor(n) as p:return list(p.map(lambda f:f(),fs))
