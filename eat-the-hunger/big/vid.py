import subprocess
from PIL import Image,ImageDraw,ImageFont
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',n);N=['해골','늑대','오거','점액','은갑 병사 (쇠)','얼음 골렘 (돌)'];L=[]
for i,n in enumerate(N):
    for v,t,c in((0,'지금',(200,194,208)),(1,'새 소리',(255,216,74))):
        im=Image.new('RGB',(720,240),(24,30,34));g=ImageDraw.Draw(im);g.text((40,50),n,font=F(48),fill=(255,255,255));g.text((40,130),t,font=F(44),fill=c);g.text((300,146),'약 약 중   약 중 강(셋 처치)',font=F(24),fill=(150,164,170));im.save(f'v{v}_{i}.png')
        o=f'v{v}_{i}.mp4';subprocess.run(['ffmpeg','-y','-loglevel','error','-loop','1','-i',f'v{v}_{i}.png','-i',f's{v}_{i}.wav','-t','2.9','-r','10','-c:v','libx264','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-ar','44100',o],check=True);L.append(o)
open('l.txt','w').write(''.join(f"file '{o}'\n" for o in L));subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-i','l.txt','-c','copy','-movflags','+faststart','hit_sound.mp4'],check=True)
