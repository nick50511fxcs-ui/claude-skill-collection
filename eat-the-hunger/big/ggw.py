import json,base64,io,glob
from PIL import Image,ImageDraw,ImageFont
KS=[('ogre','오거'),('ogrelord','오거 로드'),('oni','오니'),('minotaur','미노타우로스'),('cyclops','사이클롭스'),('berg','빙산 거인'),('titan','티탄'),('eldertitan','고대 티탄')]
ft=[f for f in glob.glob('/usr/share/fonts/**/*',recursive=True) if any(q in f for q in('Nanum','NotoSansCJK','NotoSansKR','Pretendard')) and f.endswith(('ttf','ttc','otf'))]
import subprocess
if not ft:ft=[l.split(':')[0] for l in subprocess.run(['fc-list',':lang=ko'],capture_output=True,text=True).stdout.splitlines()]
print(ft[:2]);F=ImageFont.truetype(ft[0],17);PW,PH=255,165
D={}
for tag in 'on':
    for k,_ in KS:
        L=json.load(open(f'cp/w{tag}_{k}.json'));s=[i for i,f in enumerate(L) if f[0]=='a1'][0];L=L[max(0,s-2):];e=[i for i,f in enumerate(L) if f[0]=='a3' and f[1]>.5];D[tag,k]=[Image.open(io.BytesIO(base64.b64decode(f[2].split(',')[1]))).convert('RGB').crop((0,14,340,234)).resize((PW,PH),0) for f in L[:66]]
fr=[]
for i in range(0,64,1):
    im=Image.new('RGB',(PW*4,(PH*2+52)*2),(24,28,30));g=ImageDraw.Draw(im)
    for r,tag in enumerate('on'):
        for c,(k,n) in enumerate(KS):
            L=D[tag,k];im.paste(L[min(i,len(L)-1)],(c%4*PW,26+(r+c//4*2)*(PH+26)));g.text((c%4*PW+8,3+(r+c//4*2)*(PH+26)),f'{n} · '+('전' if tag=='o' else '후'),font=F,fill=(200,200,200) if tag=='o' else (255,225,120))
    fr.append(im.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
fr[0].save('무기거인8종_전후.gif',save_all=True,append_images=fr[1:],duration=70,loop=0,optimize=False)
import os;print(os.path.getsize('무기거인8종_전후.gif')/1e6,len(fr))
im=Image.new('RGB',(PW*4,(PH*2+52)*4))
for j,i in enumerate((14,30)):im.paste(fr[i].convert('RGB'),(0,j*(PH*2+52)*2))
im.save('_gg.png')
