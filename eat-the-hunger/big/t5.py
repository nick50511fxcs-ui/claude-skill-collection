import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/t3.py').read().split('\nif __name__')[0])
SRC={'ogrelord':dict(SW='n_ogrelord_SW',SH='n_ogrelord_SH',VW='n_ogrelord_VW',VH='n_ogrelord_VH'),
'cyclops':dict(SW='n_cyclops_SW',SH='n_cyclops_SH3',VW='n_cyclops_VW',VH='n_cyclops_VH2'),
'titan':dict(SW='n_titan_SW',SH='n_titan_SH3',VW='n_titan_VW',VH='n_titan_VH')}
def feet(m):
    b=m.getbbox();p=m.load();X=sorted({x for y in range(b[3]-3,b[3]) for x in range(m.width) if p[x,y][3]});R=[];s=X[0];e=s
    for x in X[1:]:
        if x>e+2:R.append((s,e));s=x
        e=x
    return R+[(s,e)]
if __name__=='__main__':
    for k in SRC:
        for q,n in SRC[k].items():
            m=Image.open(D+n+'.png').convert('RGBA');print(k,q,m.size,m.getbbox(),feet(m))
