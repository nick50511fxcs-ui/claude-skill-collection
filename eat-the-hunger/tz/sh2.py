import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import glob,sys
from PIL import Image
B=ROOT+'tz/';k=sys.argv[1];L=sorted(glob.glob(B+sys.argv[2]+f'_{k}/*.png'));n=[f[-6:-4] for f in L];i=next((j for j in range(1,len(L)-30) if n[j]=='a1' and n[j-1]!='a1'),0);print(k,i,' '.join(n[i:i+36]))
P=L[i:i+32];S=Image.new('RGB',(8*250,4*190))
for j,f in enumerate(P):
    m=Image.open(f).convert('RGB');W,H=m.size;m=m.crop((int(W*.12),int(H*.22),int(W*.66),int(H*.88)));S.paste(m.resize((248,188),0),(j%8*250,j//8*190))
S.save(B+f'j_{k}.png')
