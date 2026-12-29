# 기본 공격마다: 마지막 당기는 장면, 첫 휘두르는 장면, 다음 장면
import sys
from mk6 import *
from spec import SP
from multiprocessing import Pool
def one(n):
    k,q=n.rsplit('_',1);tg,p,s=SP[n];P=PAL(k);return n,[(i,clean(k,q,tg,i,P)) for i in (p[-1],s[0],s[1] if len(s)>1 else s[0])]
if __name__=='__main__':
    q=sys.argv[1];L=[n for n in SP if n.endswith('_'+q)]
    with Pool(3) as pool:R=pool.map(one,L,chunksize=4)
    N=9;cw=94;per=int(sys.argv[2])
    for z in range(0,len(R),per):
        G=R[z:z+per];S=Image.new('RGB',(N*3*cw//2*1+0,((len(G)+N-1)//N)*100),(84,100,94));g=ImageDraw.Draw(S)
        for j,(n,F) in enumerate(G):
            x0=j%N*(3*cw//2);y0=j//N*100
            for c,(i,a) in enumerate(F):
                m=Image.fromarray(a,'RGBA');S.paste(m,(x0+c*46-14,y0+12),m);g.text((x0+c*46+6,y0+88),str(i),fill=(255,220,120))
            g.text((x0+2,y0+1),n[:-2],fill=(255,255,140));g.line((x0,y0,x0,y0+100),fill=(60,74,70))
        S=S.resize((int(S.width*1.5),int(S.height*1.5)),0);S.save(f'first_{q}{z//per}.png');print(S.size,len(G))
