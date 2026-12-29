import sys;from sty import sheet;from PIL import Image,ImageDraw;import os
ks=[k for k in sys.argv[1].split(',') if os.path.exists(f'K_{k}_0.png')];S=Image.new('RGB',(1000*2,(len(ks)+1)//2*420));d=ImageDraw.Draw(S)
for i,k in enumerate(ks):
    sheet('_t.png',[f'K_{k}_{q}.png' for q in range(25)],2,10);m=Image.open('_t.png');S.paste(m,(i%2*1000,i//2*420+20));d.text((i%2*1000+4,i//2*420+4),k)
S.crop((0,0,2000,(len(ks)+1)//2*420)).save('ks.png')
