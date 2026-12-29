# 양손 무기 큰 동작 → proto79/two2.js (장면과 순서). 색은 그 형태가 쓰는 색으로만
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/t7.py').read().split("\nif __name__=='__main__':")[0])
import re
B=ROOT+'';PC=re.search(r'const PCH="([^"]+)"',open(B+'proto79/pic.js').read()).group(1)
PAL=json.load(open(D+'pal3.json'))
AO={'ogrelord':10,'cyclops':16,'titan':20}
def W(s):
    o=[]
    for t in s.split():
        q,_,n=t.partition('*');o+=[q]*int(n or 1)
    return ' '.join(o)
def two(back,top,hit,low,lift):
    # back: 뒤로 당긴 자세들, top: 머리 위를 지나는 장면, hit: 닿는 순간, low: 내려친 뒤, lift: 올려 칠 때 지나는 장면
    return {'1':W(f'{back[0]}*2 {back[1]}*8 {top[0]}*2')+'|'+W(f'{top[-1]} {hit} {low}*5'),
    '1c':W(f'{low}*4 {back[0]}*1 {back[1]}*5 {top[0]}*2')+'|'+W(f'{top[-1]} {hit} {low}*5'),
    '2':W(f'{hit}*2 {low}*8 {hit}*2')+'|'+W(f'{lift} YV*6'),
    '3':W(f'{top[0]}*1 YV*10 {top[0]}*1')+'|'+W(f'{top[-1]} {hit}*2 {low}*4')}
SEQ={'ogrelord':two(('Y0','Y2'),('Y4','Y4'),'Y6','Y8','Y4'),'cyclops':two(('Y0','Y2'),('Y5','Y6'),'Y7','Y8','Y6'),'titan':two(('Y0','Y2'),('Y4','Y6'),'Y8','Y8','Y6')}
def shaft(m,a,b):
    p=m.load();n=24
    for w,c in((1.6,(24,14,12,255)),(.7,(112,62,34,255))):
        for i in range(n+1):
            x,y=a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n
            for X in range(int(x-3),int(x+4)):
                for Y in range(int(y-3),int(y+4)):
                    if math.hypot(X-x,Y-y)<=w and (p[X,Y][3]==0 or w<1):p[X,Y]=c
if __name__=='__main__':
    out={}
    for k in SEQ:
        P=[tuple(int(PAL[k][i+j:i+j+2],16) for j in(0,2,4)) for i in range(0,len(PAL[k]),6)];F={};W,H,X=CV[k];ax=X+AO[k];ay=H-4;C={}
        def near(c):
            if c not in C:C[c]=min(range(len(P)),key=lambda i:sum(w*(a-b)**2 for w,a,b in zip((3,4,2),P[i],c)))
            return C[c]
        qs=sorted({'Y5','Y7'}&{'Y5','Y7'} if 0 else {q for s in SEQ[k].values() for q in s.replace('|',' ').split()});er=0;nn=0
        for q in qs:
            m=L(f'k_{k}_VW') if q=='YV' else L(f'c0_{k}_{q[1]}')
            if k=='ogrelord' and q=='Y3':shaft(m,(51,44),(45,39))
            if k=='ogrelord' and q=='Y4':
                h=m.copy();shaft(m,(61.5,35),(60,30))
            if k=='ogrelord' and q=='Y5':shaft(m,(83,60),(87,59))
            if k=='ogrelord' and q=='Y7':shaft(m,(78,79),(82,79))
            b=m.getbbox();c=m.crop(b);p=c.load();N=[0 if p[x,y][3]<128 else near(p[x,y][:3])+1 for y in range(c.height) for x in range(c.width)]
            for y in range(c.height):
                for x in range(c.width):
                    if p[x,y][3]>127:er+=math.dist(p[x,y][:3],P[near(p[x,y][:3])]);nn+=1
            o='';i=0
            while i<len(N):
                j=i
                while j<len(N) and N[j]==N[i]:j+=1
                o+=PC[N[i]]+(str(j-i) if j-i>1 else '');i=j
            F[q]=[c.width,c.height,ax-b[0],ay-b[1],o]
        out[k]=[F,SEQ[k]];print(k,len(P),'색 차이',round(er/nn,1),{q:F[q][:4] for q in F})
    open(B+'proto79/two2.js','w').write('// 양손 무기 주인공의 온몸으로 휘두르는 동작: 1타는 뒤에서 넘겨 내려치고, 2타는 아래에서 올려 치고, 마무리는 머리 위에서 내려찍는다\n{const Q=%s;for(const n in Q){Object.assign(NPD[n][1],Q[n][0]);Object.assign(NPD[n][2],Q[n][1])}}\n'%json.dumps(out,separators=(',',':')))
