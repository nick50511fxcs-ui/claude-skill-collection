import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;_A=sys.argv[1:];sys.argv=['x']
exec(open(ROOT+'big/g.py').read())
sys.path.insert(0,ROOT+'tz/rig');import fm
D=ROOT+'tz/n/'
def sk(k,ix,o,floor,cost,seed=7):
    b=bal();print('남은',b);assert b-cost>=floor,'한도'
    f,kp=fm.first(k);f.save(D+o+'_f.png');d,a=fm.DS[k]
    B={'description':d,'action':a,'direction':'east','view':'side','first_frame':im(D+o+'_f.png'),'first_frame_keypoints':kp,'keypoints':[fm.px(k,fm.fpose(k,i)) for i in ix],'rig':fm.rig(),'template_id':'mannequin','seed':seed,'no_background':True}
    r=wait(D+o,call('POST','/animate-with-skeleton-v3',B),T=280);print(str(r)[-500:]);print('남은',bal())
def show(o,n,z=3,cols=4,out=None):
    L=[Image.open(D+o+'_f.png')]+[Image.open(D+f'{o}_{i}.png').convert('RGBA') for i in range(n)];w,h=L[0].size;S=Image.new('RGB',(w*cols,h*((len(L)+cols-1)//cols)),(74,92,84))
    for i,m in enumerate(L):S.paste(m,(i%cols*w,i//cols*h),m)
    S.resize((S.width*z,S.height*z),0).save(D+'../rig/'+(out or o)+'.png')
if _A and _A[0]=='t':sk('general',[0,3,12],'general_K',577,2);show('general_K',3)
