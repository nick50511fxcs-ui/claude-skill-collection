from lib import *
o=json.load(open('_hl.json'));t0,t1=int(sys.argv[2]),int(sys.argv[3]);o=[q for q in o if t0<=q[1]<=t1];Z=3;C=9;CW,CH=208,186;R=Image.new('RGB',(C*CW,-(-len(o)//C)*CH),(40,48,46));g=ImageDraw.Draw(R)
for j,(k,t,f,S,a) in enumerate(o):
    x,y=j%C*CW,j//C*CH;m=im(f);A=np.array(m);z=np.zeros(A.shape[:2],bool)
    for i,c in enumerate(f['c']):
        if c in S:z[i//f['w'],i%f['w']]=1
    B=A.copy();B[...,:3]=B[...,:3]//4;B[z,:3]=A[z,:3]
    s=2 if f['w']>44 or f['h']>54 else 2
    for q,M in enumerate((A,B)):n=Image.fromarray(M).resize((f['w']*s,f['h']*s),0);R.paste(n,(x+2+q*104+(100-n.width)//2,y+182-n.height),n)
    g.text((x+3,y+1),f'{t} {k} {a}',fill=(255,240,90));g.text((x+3,y+13),'%.1f%%'%(100*z.sum()/(A[...,3]>0).sum()),fill=(160,200,180))
R.save(sys.argv[1])
