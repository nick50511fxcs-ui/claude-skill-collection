import json,base64,io,sys
from PIL import Image,ImageDraw,ImageFont
KS=[('hob','홉고블린'),('ogrelord','오거 로드'),('direwolf','거대 마랑'),('drake','드레이크'),('slm','푸른 슬라임'),('queen','군체 여왕'),('skl','스켈레톤'),('lich','리치')]
F=ImageFont.truetype('/usr/share/fonts/opentype/unifont/unifont_jp.otf',16);PW,PH=256,176
D={}
for t in 'on':
    for k,_ in KS:
        L=json.load(open(f'cp/e{t}_{k}.json'));D[t,k]=[Image.open(io.BytesIO(base64.b64decode(f[2].split(',')[1]))).convert('RGB').crop((66,64,322,240)) for f in L]
fr=[]
for i in range(2,80,2):
    im=Image.new('RGB',(PW*4,(PH+22)*4),(24,28,30));g=ImageDraw.Draw(im)
    for c,(k,n) in enumerate(KS):
        for r,t in enumerate('on'):
            x,y=c%4*PW,(c//4*2+r)*(PH+22);im.paste(D[t,k][i],(x,y+22));g.text((x+8,y+3),f'{n} · '+('전' if t=='o' else '후'),font=F,fill=(190,190,190) if t=='o' else (255,225,120))
    fr.append(im.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
fr[0].save('../포식8종_전후.gif',save_all=True,append_images=fr[1:],duration=[60]*(len(fr)-1)+[500],loop=0,optimize=False)
import os;print(os.path.getsize('../포식8종_전후.gif')/1e6,len(fr));fr[14].convert('RGB').save('_gg.png')
