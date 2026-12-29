from sty import *
from PIL import Image
m=Image.open('KB1.png').convert('RGBA');c=m.crop(m.getbbox())
for n,x in(('a',14),('w',36)):
    r=Image.new('RGBA',(128,128));r.paste(c,(x,124-c.height));r.save(f'KN_{n}.png')
L=', side view facing right, feet stay in place, no magic effects, no particles, no slash trail'
J=[('w','w','walking in place slowly, heavy armored steps, sword held low and steady, side view facing right'),('s','a','raising the huge greatsword overhead with both hands then slashing it down hard to the right'+L),('g','a','raising the greatsword vertically in front of the chest with both hands and holding a guard stance'+L),('t','a','pulling the greatsword back then thrusting it straight forward to the right, long lunge'+L),('k','a','staggering, then falling down on one knee, head flame dims, leaning on the greatsword planted in the ground'+L)]
def run(j):
    q,b,t=j
    for _ in range(9):
        r=anim('KN'+q,f'KN_{b}.png',8,t,f'KN_{b}.png' if q=='w' else None)
        if len(r)>2 or 'oncurrent' not in str(r):return r
        time.sleep(6)
    return r
for r in ThreadPoolExecutor(5).map(run,J):print(r)
S=Image.new('RGBA',(9*192,5*192),(70,90,80,255))
for y,(q,_,_) in enumerate(J):
    for i in range(9):
        try:m=Image.open(f'KN{q}_{i}.png').convert('RGBA')
        except Exception:continue
        m=m.resize((192,192),0);S.paste(m,(i*192,y*192),m)
S.save('kn.png')
