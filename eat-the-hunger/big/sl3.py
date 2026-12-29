import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
s=open(ROOT+'big/sl1.py').read().split("if __name__=='__main__'")[0];exec(s)
from PIL import ImageDraw
c=Image.open(D+'cur_lavasea.png').convert('RGBA');c=c.resize((int(c.width*1.8),int(c.height*1.72)),0)
sk=Image.open(D+'sl_lava12_0.png').convert('RGBA');W,H=144,136;g=Image.new('RGBA',(W,H),(0,0,0,0));g.alpha_composite(c,(16,H-6-c.height))
a=sk.crop((94,22,122,62));g.alpha_composite(a.resize((36,50),0),(98,20))# 삼킨 용의 두개골
w=sk.crop((0,30,38,84)).rotate(-20,expand=True,resample=0);g.alpha_composite(w,(0,14));g.save(D+'lavg.png')
b0=bal();pix('sl_lavaF','lavg','A huge curling tidal wave of molten lava as a monster, rearing up and crashing to the right: smooth blazing orange, yellow and dark red magma, its back and crest armored with big black cracked obsidian plates and jagged spikes. An old bone-white horned dragon skull, dead, with empty black eye sockets, is half swallowed and stuck at the curling crest. A half-melted greatsword and charred ribs stick out of the back. Thick lava tentacles spread at the base. The lava has no eyes, no mouth, no legs, no claws.'+X,14);print(b0,'→',bal())
def L(f):return Image.open(D+f+'.png').convert('RGBA')
def sc(m,k):
    if k==1:return m
    q=m.resize((round(m.width*k),round(m.height*k)),Image.LANCZOS);a=q.split()[3].point(lambda v:255 if v>120 else 0);r=q.convert('RGB').quantize(28,dither=0).convert('RGBA');r.putalpha(a);return r
from PIL import ImageFont
F=lambda n:ImageFont.truetype(ROOT+'font/package/dist/Galmuri11.ttf',n)
S=Image.new('RGB',(1500,1360),(52,60,58));d=ImageDraw.Draw(S)
R=[('부패의 늪 (6차)','cur_rotbog','sl_rot5_0',.8),('용암 바다 (8차)','cur_lavasea','sl_lavaF',.95),('대정령 (7차)','cur_elemental','sl_elem33_0',.92)]
for i,(t,a,b,k) in enumerate(R):
    y=430*i+50+420-20;d.rectangle((0,y-14,1500,y+6),fill=(38,44,42));d.text((24,430*i+24),t,font=F(33),fill=(255,226,120))
    for f,x,z,lb in((a,60,1,'지금'),(b,430,k,'새 디자인 (게임 크기)'),(b,960,1,'원본')):
        m=sc(L(f),z);m=m.crop(m.getbbox());m=m.resize((m.width*3,m.height*3),0);q=min(1,390/m.height);
        if q<1:m=m.resize((int(m.width*q),390),0)
        S.paste(m,(x,y-m.height),m);d.text((x,430*i+66),lb,font=F(22),fill=(200,210,205))
S.save(D+'../show/slime_elem_design.png')
