# python3 vs.py 나온이름 접두(N/A) 형태들 동작 : 줄마다 9장
import sys,os
from PIL import Image,ImageDraw
o,p,ks,ms=sys.argv[1:5];R=[(k,m) for k in ks.split(',') for m in ms if os.path.exists(f'{p}_{k}_{m}_0.png')]
W=Image.open(f'{p}_{R[0][0]}_{R[0][1]}_0.png').width;C=min(W,72);z=2;half=(len(R)+1)//2
S=Image.new('RGB',((C*9+8)*2*z,(C+2)*half*z),(74,92,84));d=ImageDraw.Draw(S)
for r,(k,m) in enumerate(R):
    X=(r//half)*(C*9+8)*z;Y=(r%half)*(C+2)*z
    for i in range(9):
        f=f'{p}_{k}_{m}_{i}.png'
        if not os.path.exists(f):continue
        t=Image.open(f).convert('RGBA');a=(W-C)//2;t=t.crop((a,W-C,a+C,W)).resize((C*z,C*z),0);S.paste(t,(X+i*C*z,Y),t)
    d.text((X+2,Y+2),f'{k} {m}',fill=(255,255,0))
S.save(o);print(S.size,len(R))
