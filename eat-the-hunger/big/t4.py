import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/t3.py').read().split('\nif __name__')[0])
if __name__=='__main__':
    b0=bal();L=[]
    for k,s in(('cyclops','n_cyclops_VH2'),('titan','n_titan_VH')):
        m=Image.open(D+s+'.png').convert('RGBA');b=m.getbbox();m=m.crop(b);H=HH[k];J=Image.new('RGBA',(round(H*2.15/4)*4,round(H*1.15/4)*4),(0,0,0,0));J.paste(m,(4,J.height-2-m.height));o=f'b4_{k}_SH';J.save(D+o+'.png')
        t='{a} frozen at full extension of a huge horizontal two-handed swing: the torso is more upright, front knee bent, back leg stretched far behind, both arms straight and raised to shoulder height, {w} held perfectly horizontal at shoulder height pointing far to the right, weapon head high in the air next to his chin level, not touching the ground, mouth roaring wide.'
        L.append(lambda k=k,o=o,t=t:pix(f'n_{k}_SH3',o,t.format(a=C[k][1],w=C[k][2])+KE))
    par(L,3);print(b0,'→',bal());sheet2('t4',['n_cyclops_SH3','n_titan_SH3'],2,4)
