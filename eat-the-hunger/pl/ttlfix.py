from PIL import Image
import json,sys
C="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnop"
def rd(k):return Image.open(f'TL_{k}_0.png').convert('RGBA')
def openU(i):
    p=i.load();K=(20,24,28,255);P=p[48,50]
    for y in range(30,41):
        for x in range(42,55):p[x,y]=(0,0,0,0)
    for y in range(31,41):p[42,y]=K;p[54,y]=K
    # 양옆 큰 송곳니가 안쪽으로 솟는다
    for x in range(43,54):p[x,41]=K
    # R: 밑그림의 모양을 되살리고 오른쪽 위 모서리만 작게 베어 먹힌 자국을 남긴다
    b=Image.open('TL_base.png').convert('RGBA').load();X0=158
    src={(x,y):p[x,y] for x in range(130,158) for y in range(28,72)}
    bite=lambda x,y:((x-190)**2+(y-34)**2)<64 or ((x-183)**2+(y-30)**2)<20
    for y in range(30,71):
        for x in range(X0,192):
            v=b[x,y]
            if v[3]==0:p[x,y]=(0,0,0,0);continue
            if v[:3]==(20,24,28):p[x,y]=K;continue
            g=src[130+(x-X0)%6,min(67,y)]
            o=p[x,y]
            if o[3]==0 or max(o[:3])<70:p[x,y]=(143,164,67,255) if y>=58+(x*7%5)//2 else (246,238,214,255)
    for y in range(30,71):
        for x in range(X0,192):
            if bite(x,y):p[x,y]=(0,0,0,0)
    for y in range(31,70):
        for x in range(X0,191):
            if p[x,y][3] and p[x,y]!=K and any(p[x+a,y+c][3]==0 for a,c in((1,0),(-1,0),(0,1),(0,-1))):p[x,y]=(20,24,28,255)
    for cx,cy,w in((186,33,3),(189,39,2),(184,28,2)):
        for y in range(cy-1,cy+w+1):
            for x in range(cx-1,min(192,cx+w+1)):p[x,y]=(246,238,214,255) if cx<=x<cx+w and cy<=y<cy+w else K
    for y in range(27,79):
        for x in range(156,192):p[x,y]=p[x,y+1] if y<70 else (0,0,0,0)
    return i
def merge(i,a,n):
    from collections import Counter
    g=i.convert('RGB');c=Counter(v for v,m in zip(g.getdata(),a.getdata()) if m);D=lambda u,v:sum((x-y)**2 for x,y in zip(u,v))
    T=60;kp=[]
    while 1:
        kp=[]
        for v,_ in c.most_common():
            if all(D(v,k)>T for k in kp):kp.append(v)
        if len(kp)<=n:break
        T*=1.2
    m={v:min(kp,key=lambda k:D(v,k)) for v in c};g.putdata([m.get(v,(0,0,0)) for v in g.getdata()]);return g
def pack(k,n):
    i=rd(k)
    if k=='a':i=openU(i)
    a=i.getchannel('A').point(lambda v:255 if v>127 else 0);q=merge(i,a,n);q.putalpha(a);q=q.crop(q.getbbox())
    pal=[];s='';px=[('' if v[3]==0 else '%02x%02x%02x'%v[:3]) for v in q.getdata()];r=[]
    for v in px:
        if v and v not in pal:pal.append(v)
        c=0 if not v else pal.index(v)+1
        if r and r[-1][0]==c:r[-1][1]+=1
        else:r.append([c,1])
    q.save(f'TL_{k}_q.png');return [q.width,q.height,''.join(pal),''.join(C[c]+(str(m) if m>1 else '') for c,m in r)]
out={k:pack(k,28) for k in 'abc'}
json.dump(out,open('TL.json','w'));print({k:(v[0],v[1],len(v[2])//6,len(v[3])) for k,v in out.items()})
S=Image.new('RGB',(960,400),(50,70,64));i=Image.open('TL_a_q.png').resize((186*5,71*5),0);S.paste(i,(10,10),i);S.save('_tl.png')
