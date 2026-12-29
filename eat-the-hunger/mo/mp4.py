import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import subprocess,os
from PIL import Image,ImageDraw,ImageFont
B=ROOT+'mo/';F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',n);W,H,Y=600,340,60
o=B+'show/세형태_새동작.mp4';p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{2*(H+34)}','-r','60','-i','-','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',o],stdin=subprocess.PIPE);N=0
for k,n,b,u in(('titan','티탄',84,86),('swordsman','백골 검객',66,70),('demonking','마왕',78,82)):
    im=lambda v,m,j:Image.open(B+f'g_{v}_{k}_{m}_{j:03d}.png').convert('RGB').crop((0,Y,W,Y+H))
    for m,e,sp,t in(('b',b,1,'기본 공격  원래 빠르기'),('b',b,1,'기본 공격  원래 빠르기'),('b',b,4,'기본 공격  4배 느리게'),('u',u,1,'고유 스킬  원래 빠르기'),('u',u-12,3,'고유 스킬  3배 느리게')):
        for j in range(5,e):
            c=Image.new('RGB',(W,2*(H+34)),(20,18,24));g=ImageDraw.Draw(c);s=n+'  '+t
            for r,v in enumerate(('n0','n1')):
                y=r*(H+34);c.paste(im(v,m,j),(0,y+34));g.text((12,y+6),['지금','새 동작'][r],font=F(20),fill=(178,172,188) if r==0 else (255,216,74));g.text((W-12-F(17).getlength(s),y+8),s,font=F(17),fill=(214,208,220))
            for _ in range(sp):p.stdin.write(c.tobytes());N+=1
p.stdin.close();p.wait();print(o,os.path.getsize(o)//1024,'KB',round(N/60,1),'초')
