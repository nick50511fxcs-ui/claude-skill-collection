# 시안을 시험판에 넣는다: proto79/index.html -> proto_nd/index.html (필드 몬스터는 옛 그림을 그대로 쓴다)
import sys;sys.argv=['x']
from fx import *
import shutil
PCH="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~"
def rle(a,C):
    ys,xs=np.nonzero(a[...,3]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;L=[0 if not p[3] else 1+C[tuple(int(v) for v in p[:3])] for p in a[y0:y1,x0:x1].reshape(-1,4)];o='';i=0
    while i<len(L):
        j=i
        while j<len(L) and L[j]==L[i]:j+=1
        o+=PCH[L[i]]+(str(j-i) if j-i>1 else '');i=j
    return [int(x1-x0),int(y1-y0),int(FX-x0),int(FY-y0),o]
out={}
for k in('deathknight','bonedragon','demonking'):
    fr=F(k);cs=[c for c,_ in Counter(tuple(int(v) for v in p[:3]) for f in fr.values() for p in f[f[...,3]>0]).most_common()];assert len(cs)<=75,len(cs)
    C={c:i for i,c in enumerate(cs)};out[k]=[''.join('%02x%02x%02x'%c for c in cs),{n:rle(f,C) for n,f in fr.items()},{**SEQ[k],'nw':1}];print(k,len(cs),out[k][1]['i'][:4],max(v[0] for v in out[k][1].values()))
P=R+'proto_nd/';os.makedirs(P,exist_ok=True)
for f in os.listdir(R+'proto79'):
    if f in('lib.js',):shutil.copy(R+'proto79/'+f,P+f)
h=open(R+'proto79/index.html').read()
a='const NPC=new Map,hasN=';assert h.count(a)==1;h=h.replace(a,'{const ND='+json.dumps(out,separators=(',',':'))+';for(const k in ND){const o=NPD[k];NPD["x_"+k]=o;NPD[k]=[...ND[k],o[3]]}}\n'+a)
a="NID={slime:'slm',skeleton:'skl'}";assert h.count(a)==1;h=h.replace(a,"NID={slime:'slm',skeleton:'skl',deathknight:'x_deathknight',bonedragon:'x_bonedragon',demonking:'x_demonking'}")
open(P+'index.html','w').write(h);print(len(h))
