from PIL import Image,ImageDraw
K=(12,10,20,255);W,H=192,168
cp=Image.open('LB140.png').convert('RGBA');q=cp.load()
# 망토만 남긴다: 어깨 공은 보라로 덮고 몸은 지운다
for y in range(H):
    for x in range(W):
        p=q[x,y]
        if not p[3]:continue
        if 64<x<104 and 20<y<58 and min(p[:3])>70 or 64<x<104 and 20<y<58 and p[0]>90:q[x,y]=(52,20,84,255) if (x+y)%7 else (38,14,64,255)
        if x>104 and y<60 and (p[0]>120 or min(p[:3])>90) or (x>118 and y<44):q[x,y]=(0,0,0,0)
        if x>104 and y>92:q[x,y]=(0,0,0,0)
        if x>84 and 60<=y and (min(p[:3])>50 or p[2]<=p[0]*1.3 and p[2]>40 or p[1]>34):q[x,y]=(0,0,0,0)
        if x>100 and y>=44:q[x,y]=(0,0,0,0)
m=Image.open('ML90.png').convert('RGBA').crop((6,7,160,155));s=m.load()
for y in range(36):
    for x in range(84,154):
        p=s[x,y]
        if p[3] and p[0]>150 and p[1]<90 and p[2]<90:s[x,y]=(255,226,110,255)
q=cp.load()
C=[(14,8,26),(30,14,50),(44,20,72)]
for y in range(H):
    for x in range(W):
        p=q[x,y]
        if p[3]:v=p[0]+p[1]+p[2];q[x,y]=(C[0] if v<90 else C[1] if v<190 else C[2])+(255,)
r=Image.new('RGBA',(W,H));r.alpha_composite(cp,(6,0));r.alpha_composite(m,(23,16))
d=ImageDraw.Draw(r);sx,sy=23+72,16+27
# 낱점 정리
a=r.load()
for y in range(1,H-1):
    for x in range(1,W-1):
        if a[x,y][3] and sum(1 for i,j in((1,0),(-1,0),(0,1),(0,-1)) if a[x+i,y+j][3])<1:a[x,y]=(0,0,0,0)
r.save('LORD.png')
S=Image.new('RGB',(W*2,H),(74,86,92));S.paste(m,(0,16),m);S.paste(r,(W,0),r);S.resize((W*8,H*4),0).save('b2.png')
