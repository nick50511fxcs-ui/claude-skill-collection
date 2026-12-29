import io,base64
from lib import *
N=json.load(open(H+'big/ntier.json'));A,B=[json.load(open(H+f'big/cp/fc_{t}.json')) for t in('old','new')];dec=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').crop((0,0,600,288))
KS=list(A);fr=[];W,HH=600,288;D_={k:([dec(u) for u in A[k]],[dec(u) for u in B[k]]) for k in KS};n=33
for i in range(n):
    m=Image.new('RGB',(W*2+6,(HH+22)*3),(24,28,30));g=ImageDraw.Draw(m)
    for j,k in enumerate(['deathknight','demonking','voidself']):
        y=j*(HH+22);m.paste(D_[k][0][i],(0,y+22));m.paste(D_[k][1][i],(W+6,y+22));g.text((6,y+3),f'{N[k][1]}차 {N[k][0]}   이전',font=FN,fill=(255,225,120));g.text((W+12,y+3),'지금',font=FN,fill=(150,220,190))
    fr.append(m.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
o=H+'주인공빛_비교.gif';fr[0].save(o,save_all=True,append_images=fr[1:],duration=67,loop=0);print(os.path.getsize(o)/1e6,fr[0].size)
R=Image.new('RGB',(1206,930*2));R.paste(fr[8].convert('RGB'),(0,0));R.paste(fr[26].convert('RGB'),(0,930));R.save('_g.png')
