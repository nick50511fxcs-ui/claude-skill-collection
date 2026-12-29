import json,numpy as np
from PIL import Image,ImageDraw
D=json.load(open('_src14.json'));I=json.load(open('_info.json'));Z=2;W,H=92,72
rows=[x['k'] for x in I];C=7;R=Image.new('RGB',(W*Z*C*2+10,H*Z*9),(74,92,84));g=ImageDraw.Draw(R)
def im(f):
    a=np.zeros((f['h']*f['w'],4),np.uint8)
    for i,c in enumerate(f['c']):
        if c:a[i]=[int(c[j:j+2],16) for j in(1,3,5)]+[255]
    return Image.fromarray(a.reshape(f['h'],f['w'],4))
for r,x in enumerate(I):
    o=x['opt'];p,q=o['1'].split('|');u=o['u'].split('|');L=['i',p.split()[-1],q.split()[1],u[0].split()[-1],u[1].split()[3],'h','d']
    X0=(r//9)*(W*Z*C+10);Y0=(r%9)*H*Z
    for c,n in enumerate(L):
        f=D[x['k']].get(n)
        if not f:continue
        m=im(f).resize((f['w']*Z,f['h']*Z),0);R.paste(m,(X0+c*W*Z+(40-f['ox'])*Z,Y0+(H-3-f['oy'])*Z),m)
    g.text((X0+2,Y0+2),x['k']+' '+x['atk'][0],fill=(255,240,90))
R.save('_s14.png');print(R.size)
