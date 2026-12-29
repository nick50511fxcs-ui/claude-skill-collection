from PIL import Image,ImageDraw,ImageFont
import subprocess
f=subprocess.run("fc-list :lang=ko file | head -1",shell=True,capture_output=True,text=True).stdout.strip().rstrip(':')
fo=ImageFont.truetype(f,22) if f else None
T=['대기','걷기','공격'] if f else ['IDLE','WALK','ATTACK'];N=['지금 게임','PixelLab'] if f else ['NOW','PIXELLAB']
def old(n,i):
    m=Image.open(f'{n}_{i}.png').convert('RGBA').crop((6,8,54,56));return m.resize((288,288),0)
def new(n,i):return Image.open(f'{n}_{i}.png').convert('RGBA').resize((288,288),0)
fr=[]
for t in range(120):
    S=Image.new('RGB',(3*288+110,2*288+40),(74,92,84));d=ImageDraw.Draw(S)
    for c in range(3):d.text((110+c*288+120,8),T[c],font=fo,fill='#fff')
    for r in range(2):d.text((6,40+r*288+140),N[r],font=fo,fill='#ffe08a')
    a=t%40;o=[old('idle',t%40),old('walk',t%24),old('a1',min(13,a//1) if a<14 else 13) if a<18 else old('idle',0)]
    k=[1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8]
    n=[new('H_idle',(t//5)%8),new('H_walk',(t//3)%8),new('H_atk',k[a]) if a<16 else new('H_atk',0)]
    for c in range(3):S.paste(o[c],(110+c*288,40),o[c]);S.paste(n[c],(110+c*288,328),n[c])
    fr.append(S.quantize(128,dither=0))
fr[0].save('굶주린새끼_비교.gif',save_all=True,append_images=fr[1:],duration=50,loop=0);fr[6].convert('RGB').save('cmp.png')
