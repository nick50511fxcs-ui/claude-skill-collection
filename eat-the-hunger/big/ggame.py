import json,base64,io,os
from PIL import Image,ImageDraw,ImageFont
KS='gob orc werewolf worldgiant wyvern chaosdragon lavasea mimicking gem musician bonestorm reaper'.split();N=json.load(open('ntier.json'))
F=ImageFont.truetype('/usr/share/fonts/opentype/unifont/unifont_jp.otf',16);PW,PH=300,214;D={}
for k in KS:D[k]=[Image.open(io.BytesIO(base64.b64decode(f[2].split(',')[1]))).convert('RGB').crop((40,26,340,240)) for f in json.load(open(f'cp/ea_{k}.json'))]
fr=[]
for i in range(2,80,3):
    im=Image.new('RGB',(PW*4,(PH+22)*3),(24,28,30));g=ImageDraw.Draw(im)
    for c,k in enumerate(KS):
        x,y=c%4*PW,c//4*(PH+22);im.paste(D[k][i],(x,y+22));g.text((x+8,y+3),f'{N[k][1]}차 {N[k][0]}',font=F,fill=(255,225,120))
    fr.append(im.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
o='../포식동작_게임화면.gif';fr[0].save(o,save_all=True,append_images=fr[1:],duration=[80]*(len(fr)-1)+[500],loop=0);print(os.path.getsize(o)/1e6,len(fr));fr[10].convert('RGB').save('_gg.png')
