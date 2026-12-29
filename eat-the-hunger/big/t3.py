import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/t2.py').read().split('\nif __name__')[0])
import sys
def put(n,q,h0,o,W=None):
    m=Image.open(D+n+'.png').convert('RGBA');w,h,a=Z[q];w0=round(w*h0/4)*4;H0=max(64,round(h*h0/4)*4)
    b=m.getbbox();J=Image.new('RGBA',(w0,H0),(0,0,0,0));J.paste(m.crop(b),(2,H0-3-(b[3]-b[1])));J.save(D+o+'.png');return o
def foot(n):
    # 두 발 가운데: 맨 아래 6줄에서 가로 가운데
    m=Image.open(D+n+'.png').convert('RGBA');b=m.getbbox();p=m.load();X=[x for y in range(b[3]-7,b[3]) for x in range(m.width) if p[x,y][3]];return X,b
MODE=sys.argv[1] if len(sys.argv)>1 else ''
if __name__=='__main__' and MODE=='pose':
    b0=bal();L=[]
    for k,q,s in(('cyclops','SH','n_cyclops_SW'),('cyclops','VH','n_cyclops_SW'),('titan','SH','n_titan_VH')):
        o=put(s,q,HH[k],f'b3_{k}_{q}') if s.endswith('SW') else (Image.open(D+s+'.png').save(D+f'b3_{k}_{q}.png'),f'b3_{k}_{q}')[1]
        t=Q[q] if k=='cyclops' else '{a} at the end of a huge two-handed horizontal swing: deep long lunge to the right, torso upright and twisted, both arms fully extended straight forward, {w} (only ONE single axe) held out horizontally at chest height far to the right in front of him, back leg stretched far behind, cape flying, mouth roaring.'
        L.append(lambda k=k,q=q,o=o,t=t:pix(f'n_{k}_{q}2',o,t.format(a=C[k][1],w=C[k][2])+KE))
    par(L,3);print(b0,'→',bal());sheet2('t3',['n_cyclops_SH2','n_cyclops_VH2','n_titan_SH2'],3,3)
