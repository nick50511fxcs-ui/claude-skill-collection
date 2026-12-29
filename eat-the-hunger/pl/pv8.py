import json,re,sys
from PIL import Image,ImageDraw
from enc import CH
s=open('../proto/npd8.js').read();D=json.loads(s[s.index('NPD,')+4:s.rindex(')')])
def dec(P,r):
    w,h,ox,oy,t=r;m=Image.new('RGBA',(w,h));q=m.load();i=0
    for a,b in re.findall(r'(\D)(\d*)',t):
        c=CH.index(a);n=int(b or 1)
        for _ in range(n):
            if c:q[i%w,i//w]=tuple(int(P[c*6-6+j*2:c*6-4+j*2],16) for j in range(3))+(255,)
            i+=1
    return m
Q=['i']+['w%d'%i for i in range(1,9)]+['h','d','b0','b1','e0']
K=list(D);
for part in range(2):
    KK=K[part*16:part*16+16];W=Image.new('RGB',(16*66,len(KK)*62),(86,96,100));d=ImageDraw.Draw(W)
    for r,k in enumerate(KK):
        P,F,A,FC=D[k]
        for c,q in enumerate(Q):
            if q in F:
                m=dec(P,F[q]);W.paste(m,(c*66+33-F[q][2],r*62+58-F[q][3]),m)
        for j,W2 in enumerate((24,16)):
            m=dec(P,[W2,W2,0,0,FC[j]]);W.paste(m,(14*66+4+j*30,r*62+20),m)
        d.text((1,r*62),k,fill=(255,255,120))
    W.save(f'pv8_{part}.png');print(W.size)
