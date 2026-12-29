import sys,json,re
from PIL import Image,ImageDraw
from enc import CH
N=json.loads(open('../proto/npd.js').read().split('const NPD=',1)[1].rstrip().rstrip(';'))
def fr(k,q):
    P,F=N[k][0],N[k][1];w,h,ox,oy,d=F.get(q) or F['i'];im=Image.new('RGBA',(w,h));L=[]
    for a,n in re.findall(r'(\D)(\d*)',d):
        v=CH.index(a);L+=[(0,0,0,0) if not v else (int(P[v*6-6:v*6-4],16),int(P[v*6-4:v*6-2],16),int(P[v*6-2:v*6],16),255)]*int(n or 1)
    im.putdata(L);return im,ox,oy
K=sys.argv[2].split(',');S=Image.new('RGB',(64*26,64*len(K)),(80,90,100));d=ImageDraw.Draw(S)
for r,k in enumerate(K):
    A=['i','w1','w3','w5','w7','h','d','e0']+[t for a in('1','3','u') for t in N[k][2].get(a,'').replace('|',' ').split() if t[0]!='l'][:18]
    for c,q in enumerate(A):
        im,ox,oy=fr(k,q);S.paste(im,(c*64+30-ox,r*64+60-oy),im)
    d.text((2,r*64),k,fill='white')
S.save(sys.argv[1])
