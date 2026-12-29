# 보스용 가벼운 이펙트(코드): 1:1로 굽는다 -> proto79/bfx3.js
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'.'))+'/'
import subprocess,json,base64,io,os
from PIL import Image
from multiprocessing.pool import ThreadPool
R=ROOT+'pixelfx/'
HOT=['#7a1e0a','#c83c14','#f47a1c','#ffc94e','#ffe99a','#fffbe6','#ffffff'];STL=['#1c2a5a','#2f5aa8','#5aa0e0','#9bdcff','#d8f4ff','#ffffff','#ffffff'];BON=['#5a4630','#8a7450','#c0a878','#e2d6b0','#fff0cc','#fffbe6','#ffffff'];VIO=['#2a1450','#5a2c9c','#8a5ae0','#b89aff','#e0d0ff','#ffffff','#ffffff'];ICE=['#1a3a6a','#3a78b0','#6ab8e0','#9beaff','#d8f8ff','#ffffff','#ffffff'];LAV=['#5a140a','#a82c10','#f05a14','#ff9a2c','#ffd860','#fff6c8','#ffffff'];VEN=['#1c3a1c','#3a7a30','#6ab43a','#a8e05a','#dcf8a0','#fbffe6','#ffffff'];GRV=['#142a4a','#2c5a8c','#4a9cd0','#8ad8ff','#c8f0ff','#ffffff','#ffffff']
CL=lambda w:[[1,w,0],[.8,w*.9,.012],[.6,w*.75,.024]]
def S(pal,stone,reach,dur=.72,n=16,seed=7):return('hg/bstomp',0,1.3,n,dur,dict(palette=pal,stone=stone,reach=reach,seed=seed))
def C(pal,dur=.42,n=13,**k):return('hg/bcut',1/60,.5,n,dur,dict(palette=pal,**k))
L={'l_rock':S(BON,'#6a5a48',50,seed=11),'l_rocks':S(BON,'#6a5a48',32,.6,12,seed=4),'l_ice':S(ICE,'#8ac4e4',58,seed=9),'l_ices':S(ICE,'#8ac4e4',27,.55,11,seed=5),
'l_lava':S(LAV,'#3a2a2c',60,seed=8),'l_lavas':S(LAV,'#3a2a2c',30,.6,12,seed=6),'l_ven':S(VEN,'#3a5a34',30,.6,12,seed=3),'l_grave':S(GRV,'#4a5468',26,.6,12,seed=2),
'l_star':S(VIO,'#5a4a78',58,seed=12),'l_void':S(VIO,'#3a2450',48,seed=13),
'l_claw':C(HOT,a0=-2.2,a1=.75,sy=1.05,rot=0,radius=72,cx=24,cy=-44,seed=3,rows=CL(6)),
'l_claw2':C(HOT,a0=2.4,a1=-.9,sy=.8,rot=-.1,radius=72,cx=24,cy=-40,seed=8,rows=CL(6)),
'l_clawv':C(VIO,a0=-2.2,a1=.75,sy=1.05,rot=0,radius=66,cx=0,cy=-30,seed=3,rows=CL(5)),
'l_bite':C(VEN,dur=.36,n=11,a0=-2,a1=.9,sy=1,rot=0,radius=40,cx=-6,cy=-14,seed=5,rows=CL(4)),
'l_tusk':C(BON,a0=1.5,a1=-1.7,sy=1.15,rot=0,radius=68,w=8,cx=10,cy=-56,seed=4),
'l_steel':C(STL,a0=-2.5,a1=.3,sy=.8,rot=0,radius=106,w=15,cx=4,cy=-46,seed=6),
'l_steel2':C(STL,a0=2.7,a1=-.7,sy=.66,rot=-.08,radius=106,w=15,cx=4,cy=-46,seed=2),
'l_sweep':C(VIO,dur=.5,a0=2.6,a1=-.55,sy=.42,rot=.04,radius=128,w=17,cx=0,cy=-34,seed=7),
'l_xs':C(ICE,dur=.36,n=11,a0=-2.3,a1=-.1,sy=1.3,rot=.5,radius=46,cx=-26,cy=16,w=7,seed=9),
'l_stomp':('hg/bstomp',0,1.3,18,.72,{}),
# 검 끝이 지나간 길을 그대로: 어깨(cx,cy)를 중심으로 반지름 108
'l_cut':('hg/bcut',1/60,.5,14,.42,dict(a0=-2.35,a1=.1,sy=.94,rot=0,radius=120,w=21,cx=11,cy=-68,seed=3)),
'l_cut2':('hg/bcut',1/60,.5,14,.42,dict(a0=2.75,a1=-1.0,sy=.74,rot=-.12,radius=120,w=21,cx=1,cy=-72,seed=8)),
'l_cut3':('hg/bcut',1/60,.5,14,.46,dict(a0=-2.15,a1=.66,sy=1,rot=0,radius=118,w=24,cx=6,cy=-62,seed=5))}
def one(k):
    id,a,b,n,dur,o=L[k];out='records_x/'+k
    subprocess.run(['node','tools/render.mjs',id,'--sheet','--no-actor','--fps','60','--out',out,'--opts',json.dumps(o)],cwd=R,check=True,capture_output=True)
    f=R+out+'/'+id+'/'+id.split('/')[1];m=json.load(open(f+'.json'))['meta']['pixelfx'];im=Image.open(f+'.png').convert('RGBA');w,h=m['frameSize'];C=m['columns'];N=m['frames'];i0=round(a*60);i1=min(N-1,round(b*60))
    fr=[im.crop((i%C*w,i//C*h,i%C*w+w,i//C*h+h)) for i in(round(i0+(i1-i0)*j/(n-1)) for j in range(n))];px,py=m['pivot']
    for g in fr:g.putdata([(c[0],c[1],c[2],255) if c[3]>(58 if 'stomp' in k else 105) else (0,0,0,0) for c in g.get_flattened_data()])
    B=[b for b in(g.getbbox() for g in fr) if b];x0,y0,x1,y1=min(b[0] for b in B),min(b[1] for b in B),max(b[2] for b in B),max(b[3] for b in B)
    W,H=x1-x0,y1-y0;c=4;S=Image.new('RGBA',(W*c,H*((n+c-1)//c)))
    for j,g in enumerate(fr):S.paste(g.crop((x0,y0,x1,y1)),(j%c*W,j//c*H))
    S=S.quantize(48,method=Image.Quantize.FASTOCTREE);b=io.BytesIO();S.save(b,'PNG',optimize=True);S.convert('RGBA').save(R+'records_x/'+k+'.png')
    return k,dict(w=W,h=H,ox=px-x0,oy=py-y0,n=n,fps=round(n/dur,2),c=c,src='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode())
o={}
for k,d in ThreadPool(3).imap(one,L):o[k]=d;print(k,d['w'],d['h'],d['ox'],d['oy'],len(d['src'])//1024,'KB')
open(ROOT+'proto79/bfx3.js','w').write('Object.assign(window.FXS,'+json.dumps(o)+');\n')
