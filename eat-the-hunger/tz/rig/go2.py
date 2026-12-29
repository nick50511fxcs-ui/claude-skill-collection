import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;_A=sys.argv[1:];sys.argv=['x']
exec(open(ROOT+'big/g.py').read())
sys.path.insert(0,ROOT+'tz/rig');import f2
D=ROOT+'tz/n/'
def sk(k,o,ix=range(15),seed=7,t=280):
    f,kp=f2.first2(k);f=f.resize((256,224),0);f.save(D+o+'_f.png');d,a=f2.DS2[k]
    r=wait(D+o,call('POST','/animate-with-skeleton-v3',{'description':d,'action':a,'direction':'east','view':'side','first_frame':im(D+o+'_f.png'),'first_frame_keypoints':kp,'keypoints':[f2.p2(k,f2.fp(k,i)) for i in ix],'rig':f2.rig2(k),'template_id':'mannequin','seed':seed,'no_background':True}),T=t);print(str(r)[-200:])
def show(o,n=15):
    L=[Image.open(D+o+'_f.png')]+[Image.open(D+f'{o}_{i}.png') for i in range(n)];S=Image.new('RGB',(256*8,224*2),(74,92,84))
    for i,m in enumerate(L):m=m.convert('RGBA');S.paste(m,(i%8*256,i//8*224),m)
    S.save(D+'../rig/'+o+'.png')
if _A:
    ks=_A[0].split(',');tag=_A[1];sd=int(_A[2]) if len(_A)>2 else 7;b=bal();print('남은',b);assert b-4*len(ks)>=557,'한도'
    par([lambda k=k:(sk(k,k+'_'+tag,seed=sd),show(k+'_'+tag)) for k in ks],3);print('남은',bal())
