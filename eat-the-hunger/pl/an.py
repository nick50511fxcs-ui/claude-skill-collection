import sys,os;from PIL import Image,ImageDraw
ks=sys.argv[1].split(',');S=Image.new('RGB',(9*96*2,len(ks)*3*150),(74,92,84));d=ImageDraw.Draw(S)
for i,k in enumerate(ks):
    for j,q in enumerate('wau' if len(sys.argv)<3 else sys.argv[2]):
        for f in range(9):
            p=f'A_{k}_{q}_{f}.png'
            if os.path.exists(p):
                m=Image.open(p).convert('RGBA').crop((0,18,96,93)).resize((192,150),0);S.paste(m,(f*192,(i*3+j)*150),m)
                d.text((f*192+3,(i*3+j)*150+2),f'{k} {q}{f}',fill='#fff')
S.save(sys.argv[3] if len(sys.argv)>3 else 'an.png')
