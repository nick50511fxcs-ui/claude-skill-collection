# 슬라임 18종의 게임 화면(걷기, 공격, 고유 스킬)을 GIF로
import io,base64
from lib import *
N=json.load(open(H+'big/ntier.json'));PW,PH=250,170;NC=6;D_={}
for k in K:
    J=json.load(open(H+f'big/cp/s80_{k}.json'));q=lambda n:[f for f in J if f[0]==n];L=q('걷기')[:16]+q('기본 공격')[:28]+q('고유 스킬')[:18];D_[k]=[(f[0],Image.open(io.BytesIO(base64.b64decode(f[1].split(',')[1]))).convert('RGB').crop((45,46,45+PW,46+PH))) for f in L]
n=min(map(len,D_.values()));fr=[]
for i in range(n):
    im=Image.new('RGB',(PW*NC,(PH+20)*3),(24,28,30));g=ImageDraw.Draw(im)
    for c,k in enumerate(K):x,y=c%NC*PW,c//NC*(PH+20);l,p=D_[k][i];im.paste(p,(x,y+20));g.text((x+6,y+2),f'{N[k][1]}차 {N[k][0]}',font=FN,fill=(255,225,120));g.text((x+PW-74,y+2),l,font=FN,fill=(150,200,180))
    fr.append(im.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
o=H+'슬라임18종_게임화면.gif';fr[0].save(o,save_all=True,append_images=fr[1:],duration=[80]*(n-1)+[500],loop=0);print(os.path.getsize(o)/1e6,n,fr[0].size)
for t in(6,30,54):fr[t].convert('RGB').save(f'{D}_gh{t}.png')
