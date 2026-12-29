import json
from PIL import Image,ImageColor
d=json.load(open('au.json'));S=Image.new('RGBA',(8*62,4*64),(62,78,58,255))
def I(s):
    m=Image.new('RGBA',(s['w'],s['h']))
    for q,c in enumerate(s['c']):
        if c:m.putpixel((q%s['w'],q//s['w']),ImageColor.getrgb(c)+(200,))
    return m
P=Image.open('idle_0.png').convert('RGBA');O=Image.open('OG8.png').convert('RGBA');bo=O.getbbox()
for r,row in enumerate(d):
    for f,(a,b) in enumerate(row):
        for t,(s,C,foot) in enumerate(((a,P,(29,52)),(b,O,((bo[0]+bo[2])//2,bo[3]-1)))):
            cx,cy=(f*2+t)*62+31,r*64+55
            for m,x,y in((I(s),cx-s['ox'],cy-s['oy']),(C,cx-foot[0],cy-foot[1])):
                L=Image.new('RGBA',S.size);L.paste(m,(x,y));S.alpha_composite(L)
S.convert('RGB').resize((S.width*3,S.height*3),0).save('au.png')
