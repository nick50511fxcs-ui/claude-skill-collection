from enc import *
import re
exec(open('small.py').read())
A,B=json.load(open('icons.json'));I={}
for n,L in(('IA',A),('IB',B)):
    for i,k in enumerate(L):
        if k=='food' and n=='IB':continue
        if k in('keys','sound','menu','map','aura','boss','ice2','lock','roll'):continue
        I[k]=Image.open(f'{n}_{i}.png').convert('RGBA')
L6=json.load(open('icons6.json'))
for i,k in enumerate(L6):
    j=i%32
    if (i>=32)==(j in(1,3,8,14,15,20)):I[k]=Image.open(f'IC6_{i}.png').convert('RGBA')
for i,k in enumerate(json.load(open('icons7.json'))):I['orb' if k=='core' else k]=Image.open(f'IC7_{i}.png').convert('RGBA')
for i,k in enumerate(json.load(open('icons8.json'))):I['u:'+'elderdragon' if k=='u:elderdragon' else k]=Image.open(f'IC8_{i}.png').convert('RGBA')
for i,k in enumerate(json.load(open('icons9.json'))):I['u:'+'elderdragon' if k=='u:elderdragon' else k]=Image.open(f'IC9_{i}.png').convert('RGBA')
for i,k in enumerate(json.load(open('icons10.json'))):I[k]=Image.open(f'IC10_{i}.png').convert('RGBA')
FIX={'herd':[(9,8,12,10),(14,12,20,16),(5,15,11,18)],'u:twin':[(5,6,10,11),(14,15,19,19)],'u:swarm':[(9,11,14,15),(3,18,4,18)],'u:queen':[(6,12,14,16)]}
for k,R in FIX.items():
    q=I[k].load()
    for x0,y0,x1,y1 in R:
        for y in range(y0,y1+1):
            last=None
            for x in range(x0,x1+1):
                p=q[x,y]
                if not p[3]:continue
                d=p[0]*.3+p[1]*.59+p[2]*.11<78 or (max(p[:3])-min(p[:3])<30 and max(p[:3])<130)
                if d:q[x,y]=q[x,y-1] if last is None else last
                else:last=p
def claw(m):  # 드레이크: 어두운 돌 바탕을 지우고 발자국만 남긴 뒤 검은 테두리를 두른다
    q=m.load();W,H=m.size;hot=lambda p:p[3]>127 and (max(p[:3])-min(p[:3])>=46)
    core=lambda p:p[3]>127 and max(p[:3])<26
    keep=set((x,y) for x in range(W) for y in range(H) if hot(q[x,y]))
    seen=set();best=set()
    for s0 in keep:
        if s0 in seen:continue
        st=[s0];seen.add(s0);c={s0}
        while st:
            x,y=st.pop()
            for dx in(-1,0,1):
                for dy in(-1,0,1):
                    n=(x+dx,y+dy)
                    if n in keep and n not in seen:seen.add(n);c.add(n);st.append(n)
        if len(c)>len(best):best=c
    ink=set((x,y) for x in range(4,W-4) for y in range(3,H-4) if core(q[x,y]) and sum((x+a,y+b) in best for a in(-1,0,1) for b in(-1,0,1))>=2)
    best={(x,y) for x,y in best|ink if sum((x+a,y+b) in best|ink for a in(-1,0,1) for b in(-1,0,1))>=4 and 2<x<W-2 and 1<y<H-2}
    r=Image.new('RGBA',m.size);o=r.load()
    for x,y in best:o[x,y]=q[x,y]
    for x in range(W):
        for y in range(H):
            if (x,y) not in best and any((x+a,y+b) in best for a,b in((1,0),(-1,0),(0,1),(0,-1))):o[x,y]=(20,12,14,255)
    return r
I['u:drake']=claw(I['u:drake'])
SM16='gnaw ftooth silv lumi plume hero8 flag raid bsword food char obsid dragon heart7 orb egg note ice rune scale titan shard rot claw ven pelt bone horn wing tusk gel moss hide fang soul rust mane core stone frost ember crest'.split()
W22={};W16={}
for k,m in I.items():
    b=m.getbbox();c=m.crop(b);r=Image.new('RGBA',(22,22));r.paste(c,((22-c.width)//2,(22-c.height)//2));W22[k]=r
    if k in SM16+['heart']:W16[k]=small(m)
F={k:flat(m) for k,m in W22.items()};S={k:flat(m) for k,m in W16.items()}
out=[]
def pack(D):
    o={}
    for k,f in D.items():
        P,M=reduce([f],24);o[k]=[hx(P),rle(f,M)]
    return o
js='// PixelLab으로 만든 아이콘(22x22와 16x16). [색표, 색 글자와 반복 수]\nconst PCH='+json.dumps(''.join(CH))+',IC22='+json.dumps(pack(F),separators=(',',':'))+',IC16='+json.dumps(pack(S),separators=(',',':'))+';\n'
open('../proto/pic.js','w').write(js);print(len(js),len(F),len(S))
Z=list(W22);T=Image.new('RGB',(24*16,24*((len(Z)+15)//16)),(86,92,94))
for i,k in enumerate(Z):T.paste(W22[k],(i%16*24+1,i//16*24+1),W22[k])
T.resize((T.width*3,T.height*3),0).save('ic.png')
