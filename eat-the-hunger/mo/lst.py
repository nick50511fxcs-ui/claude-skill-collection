import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,sys,os,io,contextlib
os.chdir(ROOT+'mo')
with contextlib.redirect_stdout(io.StringIO()):
    from cnt import tot,R,M
sys.argv=['x'];os.chdir('../pl');sys.path.insert(0,os.getcwd())
import importlib;MS=[importlib.import_module(m) for m in ['an10', 'an11', 'an5', 'an7', 'an8', 'an9']]
from an5 import B,ALL
from PIL import Image
D={}
for m in MS:
    for n in dir(m):
        v=getattr(m,n)
        if isinstance(v,dict):
            for k,x in v.items():
                if k in R and isinstance(x,tuple) and len(x)==3 and all(isinstance(q,str) for q in x):D.setdefault(k,x)
Lk={}
for a in('1','u'):
    for k in tot[a][0]+tot[a][1]:Lk.setdefault(k,[]).append('a' if a=='1' else 'u')
for k in('titan','swordsman','demonking'):Lk.pop(k,None)
if __name__=='__main__':
    n=0
    for k in sorted(Lk,key=lambda k:(R[k]['tier'] or 99,k)):
        try:b=B(k,'a');im=Image.open(b).convert('RGBA');bb=im.getbbox();sz=(im.size[0],bb[2]-bb[0],bb[3]-bb[1])
        except Exception as e:b=str(e)[:40];sz=None
        n+=len(Lk[k]);print(k,R[k]['tier'],R[k]['name'],''.join(Lk[k]),sz,'|',*(D.get(k) or ('?','?'))[:2],sep=' ; ')
    print(len(Lk),n)
