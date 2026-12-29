# 고른 첫 그림을 손질해 동작용 바탕(B_)으로 저장. 해골은 눈빛을 지운다
from forms import *
F=json.load(open('forms.json'));pk={}
for s in F:
    for i,k in enumerate(F[s]):pk.setdefault(k,f'{s}_{i}')
pk['swordsman']='FK_51'
ES={'beast','soulmage','wolfking','warden','spear','sniper','musician','bonearcher','siege','swordsman','lantern','soldier','collector','archer','fourarm','giant','skl'}
def lum(p):return p[0]*.3+p[1]*.59+p[2]*.11
def clean(m):
    q=m.load()
    for y in range(m.height):
        for x in range(m.width):
            q[x,y]=(*q[x,y][:3],255) if q[x,y][3]>127 else (0,0,0,0)
    # 떨어진 부스러기는 지운다(3칸 미만)
    seen=set()
    for y in range(m.height):
        for x in range(m.width):
            if (x,y) in seen or not q[x,y][3]:continue
            C=[(x,y)];seen.add((x,y))
            for a,b in C:
                for i in(-1,0,1):
                    for j in(-1,0,1):
                        u=(a+i,b+j)
                        if 0<=u[0]<m.width and 0<=u[1]<m.height and u not in seen and q[u][3]:seen.add(u);C.append(u)
            if len(C)<3:
                for u in C:q[u]=(0,0,0,0)
    return m
if __name__=='__main__':
    for k,f in pk.items():
        m=clean(Image.open(f+'.png').convert('RGBA'));c=m.crop(m.getbbox())
        for W in(64,96):
            r=Image.new('RGBA',(W,W));r.paste(c,((W-c.width)//2,W-(6 if W==64 else 8)-c.height));r.save(f'B{W}_{k}.png')
    json.dump(pk,open('pk.json','w'))
    z=[k for k in K];S=Image.new('RGB',(64*6*4,64*6*5),(74,92,84))
    for i,k in enumerate(z):
        m=Image.open(f'B64_{k}.png').resize((384,384),0);S.paste(m,(i%4*384,i//4*384),m)
    S.save('skb.png')
