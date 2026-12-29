# python3 sm.py 출력 확대 동작.. : 뽑은 동작을 한 줄씩
import sys,json,os;from PIL import Image,ImageDraw
Z=int(sys.argv[2]);L=sys.argv[3:];C=[json.load(open(f'M_{n}_f.json')) for n in L];w=max(c[2] for c in C);R=Image.new('RGB',(w*Z*9,sum(c[3] for c in C)*Z),(74,92,84));g=ImageDraw.Draw(R);y=0
for n,c in zip(L,C):
    for i in range(9):
        f=f'M_{n}_{i}.png'
        if os.path.exists(f):m=Image.open(f).convert('RGBA');m=m.resize((m.width*Z,m.height*Z),0);R.paste(m,(i*w*Z,y),m);g.text((i*w*Z+3,y+2),f'{n} {i}',fill=(255,240,90))
    y+=c[3]*Z
R.save(sys.argv[1])
