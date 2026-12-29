# PixelLab 그림을 게임용 자료로 바꾼다: 색 번호와 반복 길이. 무기와 옷은 별마다 색을 바꿀 수 있게 따로 표시
from PIL import Image
import json
O=(44,88)
def L(n):
    m=Image.open(n+'.png').convert('RGBA');q=m.load()
    for y in range(96):
        for x in range(96):
            if q[x,y][3]<128:q[x,y]=(0,0,0,0)
    return m
def shift(m,a,b):
    r=Image.new('RGBA',(128,128));r.paste(m,(16+a,16+b));return r
def feet(m):
    b=m.getbbox();q=m.load();X=[x for y in range(b[3]-5,b[3]) for x in range(m.width) if q[x,y][3]];return sum(X)/len(X),b[3]
F={}
for k in range(5):
    m=L(f'H_idle_{k}');f=feet(m)
    if k==0:f0=f
    F[f'i{k}']=shift(m,round(f0[0]-f[0]),round(f0[1]-f[1]))
for k in range(8):m=L(f'H_walk_{k}');F[f'w{k}']=shift(m,0,round(89-m.getbbox()[3]))
for k in range(9):m=L(f'H_atk_{k}');F[f'a{k}']=shift(m,0,0)
m6=L('H_idle_6');f=feet(m6);m6=shift(m6,round(f0[0]-f[0]),round(f0[1]-f[1]))
def warp(m,ang=0,sx=1,sy=1,a=0,b=0):  # 발을 축으로 돌리고 누른다. 크게 늘렸다가 줄여 점이 덜 깨지게
    z=4;M=m.resize((128*z,128*z),0);px,py=(O[0]+16)*z,(O[1]+17)*z
    M=M.rotate(ang,0,center=(px,py));W,H=round(M.width*sx),round(M.height*sy);M=M.resize((W,H),0)
    R=Image.new('RGBA',(128*z,128*z));R.paste(M,(round(px-px*sx+a*z),round(py-py*sy+b*z)));o=Image.new('RGBA',(128,128));s=R.load();d=o.load()
    from collections import Counter
    for y in range(128):
        for x in range(128):
            c=Counter(s[x*z+i,y*z+j] for i in range(z) for j in range(z));d[x,y]=c.most_common(1)[0][0]
    return o
F['hurt']=warp(m6,14,1,1,-4);F['bite0']=warp(F['i3'],8,1.04,.92,-4);F['bite1']=warp(m6,-20,1.06,.96,8);F['bite2']=warp(F['i0'],-14,1.04,.95,7)
F['eat0']=warp(m6,-24,1.05,.86,2);F['eat1']=warp(F['i0'],-24,1.06,.8,2);F['roll']=warp(F['w5'],-10,.98,.72);F['dead']=warp(m6,82,1,1,10,-2);
d=F['dead'];g=Image.new('RGBA',(128,128));g.paste(d,(0,O[1]+17-d.getbbox()[3]));F['dead']=g
for n in('roll','eat0','eat1','bite0','bite1','bite2','hurt'):
    d=F[n];g=Image.new('RGBA',(128,128));g.paste(d,(0,O[1]+17-d.getbbox()[3]));F[n]=g
F['spit0']=warp(F['i3'],12,.98,1.03,-3);F['spit1']=warp(m6,-12,1.03,1,5)
CL={'67503b','8e7359','554035'};pal=[];out={}
def idx(t):
    if t not in pal:pal.append(t)
    return pal.index(t)+1
for n,m in F.items():
    q=m.load();b=m.getbbox();seen={};
    grey=lambda p:p[3] and max(p[:3])-min(p[:3])<=22 and 84<=max(p[:3])
    W=set()
    for y in range(128):
        for x in range(128):
            if (x,y) in seen or not grey(q[x,y]):continue
            C=[(x,y)];seen[x,y]=1
            for a,c in C:
                for i in(-1,0,1):
                    for j in(-1,0,1):
                        u=(a+i,c+j)
                        if 0<=u[0]<128 and 0<=u[1]<128 and u not in seen and grey(q[u]):seen[u]=1;C.append(u)
            if len(C)>=14:W|={u for u in C if max(q[u][:3])<226}
    s=[]
    for y in range(b[1],b[3]):
        for x in range(b[0],b[2]):
            p=q[x,y]
            if not p[3]:s.append(0);continue
            h='%02x%02x%02x'%p[:3];low=y>16+(62 if n not in('dead',) else 0) and h in CL
            s.append(idx(('w' if (x,y) in W else 'c' if low else '')+h))
    r=[];i=0
    while i<len(s):
        j=i
        while j<len(s) and s[j]==s[i]:j+=1
        r.append(chr(s[i]+35 if s[i]+35<92 else s[i]+36)+(str(j-i) if j-i>1 else ''));i=j
    # 숫자와 겹치지 않게 색 글자는 두 글자 고정
    r=[];i=0;A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    while i<len(s):
        j=i
        while j<len(s) and s[j]==s[i]:j+=1
        r.append(A[s[i]//52]+A[s[i]%52]+(str(j-i) if j-i>1 else ''));i=j
    out[n]=[b[2]-b[0],b[3]-b[1],16+O[0]-b[0],16+O[1]-b[1],''.join(r)]
js='// PixelLab으로 만든 굶주린 새끼. [폭, 높이, 발 x, 발 y, 색 번호와 반복 길이]\nconst PLP='+json.dumps(pal,separators=(',',':'))+',PLF='+json.dumps(out,separators=(',',':'))+';\n'
open('../proto/pl.js','w').write(js);print(len(js),len(pal),len(F))
Z=list(F);S=Image.new('RGB',(9*110,((len(Z)+8)//9)*100),(74,92,84))
for i,n in enumerate(Z):S.paste(F[n].crop((9,14,119,114)),(i%9*110,i//9*100),F[n].crop((9,14,119,114)))
S.resize((S.width*2,S.height*2),0).save('bk.png')
