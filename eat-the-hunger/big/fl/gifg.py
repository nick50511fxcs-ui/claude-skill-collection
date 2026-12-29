import io,base64
from lib import *
N=json.load(open(H+'big/ntier.json'));A,B=[json.load(open(H+f'big/cp/fg_{t}.json')) for t in('old','new')];dec=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').crop((0,0,300,288))
KS=list(A);fr=[];D_={k:([dec(u) for u in A[k][13:]],[dec(u) for u in B[k][13:]]) for k in KS}
for i in range(20):
    m=Image.new('RGB',(606*len(KS),310),(24,28,30));g=ImageDraw.Draw(m)
    for j,k in enumerate(KS):m.paste(D_[k][0][i],(j*606,22));m.paste(D_[k][1][i],(j*606+300,22));g.text((j*606+6,3),f'{N[k][1]}차 {N[k][0]}  이전',font=FN,fill=(255,225,120));g.text((j*606+306,3),'지금',font=FN,fill=(150,220,190))
    fr.append(m.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
o=H+'걷기고침_비교.gif';fr[0].save(o,save_all=True,append_images=fr[1:],duration=67,loop=0);print(os.path.getsize(o)/1e6);R=Image.new('RGB',(fr[0].width,620));R.paste(fr[3].convert('RGB'),(0,0));R.paste(fr[8].convert('RGB'),(0,310));R.save('_g.png')
