import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/t5.py').read().split('\nif __name__')[0])
FX={'ogrelord':dict(SW=33,SH=27,VW=30,VH=22),'cyclops':dict(SW=48,SH=10,VW=37,VH=29),'titan':dict(SW=58,SH=33,VW=41,VH=43)}
CV={'ogrelord':(128,96,44),'cyclops':(168,140,60),'titan':(176,140,66)}
def comps(m):
    p=m.load();W,H=m.size;seen=set();L=[]
    for y in range(H):
        for x in range(W):
            if p[x,y][3] and (x,y) not in seen:
                st=[(x,y)];seen.add((x,y));c=[]
                while st:
                    a,b=st.pop();c.append((a,b))
                    for u in(-1,0,1):
                        for v in(-1,0,1):
                            n=(a+u,b+v)
                            if 0<=n[0]<W and 0<=n[1]<H and n not in seen and p[n][3]:seen.add(n);st.append(n)
                L.append(c)
    return sorted(L,key=len,reverse=True)
def key(k,q):
    m=Image.open(D+SRC[k][q]+'.png').convert('RGBA');p=m.load()
    for c in comps(m)[1:]:
        for z in c:p[z]=(0,0,0,0)
    W,H,X=CV[k];b=m.getbbox();J=Image.new('RGBA',(W,H),(0,0,0,0));J.paste(m,(X-FX[k][q],H-4-b[3]),m);n=f'k_{k}_{q}';J.save(D+n+'.png');return n
S=' Animate only the character and the weapon: absolutely no slash trail, no swoosh, no glowing arc, no speed lines. The feet stay on the same ground line, the rear foot stays planted. Same character size in every frame. Plain body animation only, clean transparent background, no motion trail, no slash arc, no dust, nothing else in the picture.'
WP={'ogrelord':'golden star mace','cyclops':'giant hammer','titan':'giant golden double axe'}
AN={'S':('SW','SH','With the {w} pulled back behind the shoulder, the character first twists even further back, then explosively swings it in one huge full-body horizontal arc from behind to the front, stepping into a very deep lunge to the right with arms fully extended.'),
'R':('SH','VW','From the low lunge the character heaves the {w} up in a powerful rising uppercut swing from the front low position up through the air in a big arc until it is high overhead, body rising and arching backward.'),
'V':('VW','VH','Holding the {w} high overhead, the character leans back even further, then leaps forward and smashes it straight down in a huge vertical arc onto the ground far in front, ending in a very low deep lunge.')}
if __name__=='__main__':
    import sys
    for k in CV:
        for q in SRC[k]:key(k,q)
    J=sys.argv[1].split(',');b0=bal();par([(lambda k=k,a=a:an(f'g_{k}_{a}',f'k_{k}_{AN[a][0]}',AN[a][2].format(w=WP[k])+S,f'k_{k}_{AN[a][1]}')) for k,a in (j.split(':') for j in J)],5);print(b0,'→',bal())
