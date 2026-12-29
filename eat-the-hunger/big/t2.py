import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/t1.py').read().split('if __name__')[0])
KE=' Keep exactly the same character at exactly the same body size, same head size, same thick bulky body proportions, same face, same outfit, same colors, same very chunky low-resolution pixel art style with thick dark outline. Side view facing right. Transparent background. No motion lines, no magic effects, no glow, no dust, no ground, no shadow.'
C['cyclops']=('cyclops_i','The hulking one-eyed blue cyclops with huge round blue-and-gold shoulder pads, single horn and big toothy jaw','his huge dark iron block-headed warhammer with a long shaft')
Q['SW']='{a} winding up a massive swing: feet planted wide apart, torso twisted back, knees bent, {w} pulled back over the shoulder with both hands so that the heavy weapon head hangs far behind his back on the left side, elbow raised, glaring to the right.'
# 자세별 그림판: 키에 대한 폭, 높이, 발 자리
Z={'SW':(1.9,1.4,.6),'SH':(2.15,1.12,.4),'VW':(1.45,1.8,.48),'VH':(2.1,1.08,.38)};HH={'ogrelord':47,'cyclops':69,'titan':74};AX,AY=92,150
def base(k,q):
    w,h,a=Z[q];h0=HH[k];W=max(64,round(w*h0/4)*4);H=max(64,round(h*h0/4)*4);I=Image.open(D+C[k][0]+'.png').convert('RGBA');ax=round(W*a);ay=H-3
    J=Image.new('RGBA',(W,H),(0,0,0,0));J.paste(I,(ax-AX,ay-AY));n=f'b_{k}_{q}';J.save(D+n+'.png');return n
if __name__=='__main__':
    b0=bal();par([(lambda k=k,q=q:pix(f'n_{k}_{q}',base(k,q),Q[q].format(a=C[k][1],w=C[k][2])+KE)) for k in C for q in Q],6);print(b0,'→',bal())
    S=Image.new('RGB',(5*180,3*140),(74,92,84))
    for r,k in enumerate(C):
        for i,n in enumerate([C[k][0]]+[f'n_{k}_{q}' for q in Q]):
            m=Image.open(D+n+'.png').convert('RGBA');m=m.crop(m.getbbox());S.paste(m,(i*180+90-m.width//2,r*140+136-m.height),m)
    S.resize((1800,840),0).save(D+'t2.png')
