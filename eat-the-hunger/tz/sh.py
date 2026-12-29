import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import sys,glob
from PIL import Image
from multiprocessing import Pool
B=ROOT+'tz/'
def one(k):
    L=sorted(glob.glob(B+f'{sys.argv[2]}_{k}/*.png'));n=[f[-6:-4] for f in L];i=next(j for j in range(1,len(L)) if n[j]=='a1' and n[j-1]!='a1') if 'a1' in n[1:] and any(n[j]=='a1' and n[j-1]!='a1' for j in range(1,len(L)-26)) else 0
    P=L[i:i+30:2][:15];S=None
    for j,f in enumerate(P):
        m=Image.open(f).convert('RGB');W,H=m.size;m=m.crop((int(W*.1),int(H*.08),int(W*.86),int(H*.9)));m=m.resize((400,m.height*400//m.width),0)
        if S is None:S=Image.new('RGB',(400*5,m.height*3))
        S.paste(m,(j%5*400,j//5*m.height))
    S.save(B+f'k_{k}.png')
if __name__=='__main__':
    with Pool(4) as p:p.map(one,sys.argv[1].split(','))
