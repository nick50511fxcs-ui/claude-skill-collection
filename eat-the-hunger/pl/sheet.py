import sys
from PIL import Image
o=sys.argv[1];L=sys.argv[2:];S=None
for r,n in enumerate(L):
    for k in range(17):
        try:m=Image.open(f'{n}_{k}.png').convert('RGBA')
        except FileNotFoundError:break
        if S is None:S=Image.new('RGB',(m.width*9,m.height*len(L)),(74,92,84))
        if k<9:S.paste(m,(k*m.width,r*m.height),m)
        if k in(0,4):print(n,k,m.size,m.getbbox(),'색',len(m.getcolors(9999)))
z=3 if S.width<=600 else 2
S.resize((S.width*z,S.height*z),0).save(o)
