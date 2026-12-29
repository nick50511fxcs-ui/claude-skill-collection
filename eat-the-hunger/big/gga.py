import json,base64,io,glob
from PIL import Image,ImageDraw,ImageFont
KS=[('giant','거골병'),('rocktroll','바위 트롤'),('obsidian','흑요 거체'),('mountain','산맥 거인'),('worldgiant','세계 거인')]
ft=[f for f in glob.glob('/usr/share/fonts/**/*',recursive=True) if any(q in f for q in('Nanum','NotoSansCJK','NotoSansKR','Pretendard')) and f.endswith(('ttf','ttc','otf'))]
import subprocess
if not ft:ft=[l.split(':')[0] for l in subprocess.run(['fc-list',':lang=ko'],capture_output=True,text=True).stdout.splitlines()]
print(ft[:2]);F=ImageFont.truetype(ft[0],17);PW,PH=255,165
D={}
for tag in 'og':
    for k,_ in KS:
        L=json.load(open(f'cp/{tag}_{k}.json'));s=[i for i,f in enumerate(L) if f[0]=='a1'][0];L=L[max(0,s-2):];e=[i for i,f in enumerate(L) if f[0]=='a3' and f[1]>.5];D[tag,k]=[Image.open(io.BytesIO(base64.b64decode(f[2].split(',')[1]))).convert('RGB').crop((0,14,340,234)).resize((PW,PH),0) for f in L[:66]]
fr=[]
for i in range(0,64,1):
    im=Image.new('RGB',(PW*5,PH*2+52),(24,28,30));g=ImageDraw.Draw(im)
    for r,tag in enumerate('og'):
        for c,(k,n) in enumerate(KS):
            L=D[tag,k];im.paste(L[min(i,len(L)-1)],(c*PW,26+r*(PH+26)));g.text((c*PW+8,3+r*(PH+26)),f'{n} · '+('전' if tag=='o' else '후'),font=F,fill=(200,200,200) if tag=='o' else (255,225,120))
    fr.append(im.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
fr[0].save('골렘5종_전후.gif',save_all=True,append_images=fr[1:],duration=70,loop=0,optimize=False)
import os;print(os.path.getsize('골렘5종_전후.gif')/1e6,len(fr))
im=Image.new('RGB',(PW*5,(PH*2+52)*4))
for j,i in enumerate((8,12,16,28)):im.paste(fr[i].convert('RGB'),(0,j*(PH*2+52)))
im.save('_gg.png')
