# python3 t5.py 이름_동작,.. [씨앗] [꼬리표] [칸] : 몸이 움직이는 공격 뽑기
import sys,os,time
_A=sys.argv[:];sys.argv=['x']
from an5 import *
import an7,an8,an9,an10,an11
sys.argv=_A
from mv import A as MV
from mv2 import A2
from PIL import Image
def first(k,S):
    a=Image.open(B(k,'a')).convert('RGBA');b=a.getbbox();c=a.crop(b);m=Image.new('RGBA',(S,S));ax,ay={80:(37,74),96:(44,84)}[S];m.paste(c,(ax-c.width//2,ay-c.height));f=f't5/F{S}_{k}.png';m.save(f);return f
if __name__=='__main__':
    O=_A[1].split(',');sd=int(_A[2]) if len(_A)>2 else 11;tg=_A[3] if len(_A)>3 else 'x';S=int(_A[4]) if len(_A)>4 else 80
    O=[o for o in O if not os.path.exists(f't5/{o}_{tg}_8.png')];F={o:first(o.rsplit('_',1)[0],S) for o in O};print(len(O),flush=True)
    def run(o):
        for _ in range(20):
            r=anim(f't5/{o}_{tg}',F[o],8,(A2 if tg!='x' and o in A2 else MV)[o],None,sd)
            if len(r)>2 or 'oncurrent' not in str(r):return r
            time.sleep(6)
        return r
    for r in ThreadPoolExecutor(10).map(run,O):print(r,flush=True)
