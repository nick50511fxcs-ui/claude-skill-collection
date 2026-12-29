# 85종을 게임 자료로 묶는다: python3 pkq.py -> npo.js , 아이콘 보기 _ic85.png
import sys;_a=sys.argv[:];sys.argv=['x','n']
from pk85 import *
from multiprocessing import Pool
sys.path.insert(0,R+'big/nd')
import importlib.util as iu
src=open(R+'big/nd/pkp.py').read()
ns={}
def grab(a,b):
    i=src.index(a);return src[i:src.index(b,i)]
W=np.array([.3,.59,.11])
from collections import Counter
exec(grab('PCH=','INF='));exec(grab('def reduce','def one'))
EO={'H':'E1 E2 E2 E3 E4 E5 E4 E5 E4 E6 E7 E8','A':'E1 E2 E3 E4 E5 E4 E5 E4 E5 E6 E7 E8','B':'E1 E2 E2 E3 E4 E5 E4 E5 E6 E6 E7 E8','S':'E1 E2 E3 E4 E5 E4 E5 E4 E5 E6 E7 E8'}
FP=json.load(open('face85.json')) if os.path.exists('face85.json') else {}
def face(k,o):
    a,X,Y=o['i'];y,x=np.nonzero(a[...,3]);t=y.min();g=INF[k]['opt'].get('g')
    if g=='A':
        cx=np.percentile(x,82)-2;s=(x>cx-8)&(x<cx+8);cy=y[s].min()+10
    elif g=='S':cx=x.mean();cy=t+13
    else:
        s=y<t+22;cx=np.median(x[s]);cy=t+12
    return int(cx-X),int(cy-Y)
def one(k):
    o=S(k);q=picks(k,o);op=INF[k]['opt'];g=op['g'] if op.get('g') else 'H';e=EO[g]
    opt={'1':q['1'],'2':q['2'],'3':q['3'],'u':q['u'],'b':q['b'],'nw':1}
    for t in('bob','fly'):
        if op.get(t):opt[t]=op[t]
    if 'big' in op:opt['big']=op['big']
    use=['i']+['w%d'%i for i in range(1,9)]
    for t in('1','2','3','u','b'):use+=opt[t].replace('|',' ').split()
    use=list(dict.fromkeys(use));miss=[u for u in use+e.split() if u not in o];assert not miss,(k,miss)
    F={u:o[u] for u in use};F['h']=o[q['h']]
    a,X,Y=o['i'];ys,xs=np.nonzero(a[...,3]);c=np.rot90(a[ys.min():ys.max()+1,xs.min():xs.max()+1],1).copy();F['d']=(c,c.shape[1]//2,c.shape[0])
    ic=[];fc=FP.get(k) or face(k,o)
    for w in(24,16):
        z=fc if w>20 or len(fc)<4 else fc[2:];cx,cy=X+z[0],Y+z[1];t=np.zeros((w,w,4),np.uint8)
        for y in range(w):
            for x in range(w):
                v,u=cy-w//2+y,cx-w//2+x
                if 0<=v<a.shape[0] and 0<=u<a.shape[1]:t[y,x]=a[v,u]
        ic.append(t)
    P,M=reduce([f[0] for f in F.values()],74);E={u:o[u] for u in dict.fromkeys(e.split())};Pe,Me=reduce([f[0] for f in E.values()],74)
    hx=lambda P:''.join('%02x%02x%02x'%c for c in P);D={u:rle(*((f[0],M)+tuple(f[1:]))) for u,f in F.items()};D.update({u:rle(f[0],Me,f[1],f[2]) for u,f in E.items()});opt.update(e=e,g=g,ep=hx(Pe))
    return k,[hx(P),D,opt,[enc(t,M) for t in ic]],(len(P),len(Pe),D['i'][:4],max(v[0] for v in D.values()),max(v[1] for v in D.values()),list(fc),opt['1']),ic
if __name__=='__main__':
    old=json.loads(open('npo.js').read().split('const ND=',1)[1].rsplit(';for(const k in ND)',1)[0]) if _a[1:] else {};out=old;KS=_a[1:] or KS;N=17;T=Image.new('RGB',(N*26*4+4,5*46*4),(60,70,76));gr=ImageDraw.Draw(T)
    with Pool(4) as p:
        for i,(k,r,m,ic) in enumerate(p.imap(one,KS)):
            out[k]=r;print(k,m)
            x=i%N*104+4;y=i//N*184+4
            z=Image.fromarray(ic[0]);z=z.resize((96,96),0);T.paste(z,(x,y),z);z=Image.fromarray(ic[1]);z=z.resize((64,64),0);T.paste(z,(x,y+100),z);gr.text((x,y+166),k,fill=(255,255,160))
    T.save('_ic85.png')
    js='// 6차부터의 새 디자인(PixelLab) 나머지 85종. 필드 몬스터는 옛 그림("x_" 이름)을 그대로 쓴다\n{const ND='+json.dumps(out,separators=(',',':'))+';for(const k in ND){NPD["x_"+k]=NPD[k];NPD[k]=ND[k]}}\n'
    open('npo.js','w').write(js);open(R+'proto79/npo.js','w').write(js);print(len(js))
