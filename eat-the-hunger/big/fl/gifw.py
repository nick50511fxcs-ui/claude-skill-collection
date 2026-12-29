import io,base64
from lib import *
N=json.load(open(H+'big/ntier.json'));A,B=[json.load(open(H+f'big/cp/fw_{t}.json')) for t in('old','new')];dec=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').crop((30,0,250,288))
fr=[];W,HH=220,288;D_={k:([dec(u) for u in A[k][13:]],[dec(u) for u in B[k][13:]]) for k in K};n=len(D_['voidself'][0])
for i in range(n):
    im_=Image.new('RGB',((W*2+6)*3,(HH+22)*3),(24,28,30));g=ImageDraw.Draw(im_)
    for j,k in enumerate(K):x,y=j%3*(W*2+6),j//3*(HH+22);im_.paste(D_[k][0][i],(x,y+22));im_.paste(D_[k][1][i],(x+W,y+22));g.text((x+6,y+3),f'{N[k][1]}차 {N[k][0]}',font=FN,fill=(255,225,120));g.text((x+W*2-100,y+3),'이전 → 지금',font=FN,fill=(150,200,180))
    fr.append(im_.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
o=H+'떠다니는9종_걷기.gif';fr[0].save(o,save_all=True,append_images=fr[1:],duration=67,loop=0);print(os.path.getsize(o)/1e6,n,fr[0].size);fr[6].convert('RGB').save('_g.png')
