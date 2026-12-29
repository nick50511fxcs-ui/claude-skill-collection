import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import glob,os,sys
from PIL import Image,ImageDraw,ImageFont
B=ROOT+'';F=ImageFont.truetype(B+'hr99/G11.ttf',22)
def seq(d):return sorted(glob.glob(B+f'tz/{d}/*.png'))[8:50]
def mk(name,rows):
    out=[]
    R=[(n,seq('I_'+k),seq('L_'+k)) for k,n in rows]
    for i in range(42):
        T=[]
        for n,a,b in R:
            S=Image.new('RGB',(1000,340),(20,24,28));d=ImageDraw.Draw(S)
            for c,f in enumerate((a[i],b[i])):
                m=Image.open(f).convert('RGB');W,H=m.size;m=m.crop((int(W*.12),int(H*.1),int(W*.82),int(H*.87)));m=m.resize((494,m.height*494//m.width),0).crop((0,0,494,302));S.paste(m,(c*506,36));d.text((c*506+8,7),n+('  (한 손, 지난번)' if c==0 else '  (두 손, 이번)'),font=F,fill=(200,206,214) if c==0 else (255,226,122))
            T.append(S)
        M=Image.new('RGB',(1000,340*len(T)))
        for j,S in enumerate(T):M.paste(S,(0,340*j))
        out.append(M)
    P=Image.new('RGB',(1000,out[0].height*5))
    for i in range(5):P.paste(out[i*8+3],(0,out[0].height*i))
    P=P.quantize(254);q=[o.quantize(palette=P,dither=0) for o in out];f=B+f'show/{name}.gif';q[0].save(f,save_all=True,append_images=q[1:],duration=40,loop=0);out[18].save(B+f'tz/{name}.png');print(f,os.path.getsize(f)//1024)
G={'1':('hands_a',[('firegiant','6차 화염 거인'),('general','6차 백골 장수')]),'2':('hands_b',[('reaper','7차 리퍼')])}
mk(*G[sys.argv[1]])
