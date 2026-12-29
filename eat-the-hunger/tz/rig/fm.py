# 형태의 서기 그림에 뼈대를 맞추고, 사람 동작을 그 몸 비율로 옮긴다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;sys.path.insert(0,ROOT+'tz/rig')
import man;from man import *
T=ROOT+''
RS,RE,RA,LS,LE,LA='RIGHT SHOULDER','RIGHT ELBOW','RIGHT ARM','LEFT SHOULDER','LEFT ELBOW','LEFT ARM'
IDLE={'general':{'NECK':(111,146),'NOSE':(115,142),'RIGHT EYE':(111,140),'LEFT EYE':(116,140),'RIGHT EAR':(104,140),'LEFT EAR':(118,139),RS:(102,147),RE:(100,154),RA:(98,160),LS:(119,147),LE:(121,154),LA:(126,156),
 'RIGHT HIP':(107,161),'RIGHT KNEE':(105,167),'RIGHT LEG':(104,174),'LEFT HIP':(115,161),'LEFT KNEE':(116,167),'LEFT LEG':(117,174),
 'weapon grip':(126,156),'weapon butt':(126,174),'weapon head':(126,136),'weapon tip':(126,124),'axe blade':(133,136),'banner pole':(102,128),'banner':(92,137),'cape tip':(88,172)}}
PR={'general':dict(leg=36,torso=14.5,sh=9.5,hw=4.5,th=8.5,shk=8.5,ua=10.5,fa=10.5,head=16,grip=13,guard=20,wl=32,st=46,ax=58,ay=44)}
DS={'general':('skeleton general with a bare skull face, golden horned steel helmet, golden and silver plate armor, dark red cape and a small dark red banner with a golden skull on his back, holding one long black-shafted poleaxe with a golden and white axe head','two-handed halberd swing, BOTH hands always gripping the shaft')}
PAR=[('NECK',None,'mid'),('NOSE','NECK','mid'),('RIGHT EYE','NOSE','near'),('LEFT EYE','NOSE','far'),('RIGHT EAR','RIGHT EYE','near'),('LEFT EAR','LEFT EYE','far'),(RS,'NECK','near'),(RE,RS,'near'),(RA,RE,'near'),(LS,'NECK','far'),(LE,LS,'far'),(LA,LE,'far'),('RIGHT HIP','NECK','near'),('RIGHT KNEE','RIGHT HIP','near'),('RIGHT LEG','RIGHT KNEE','near'),('LEFT HIP','NECK','far'),('LEFT KNEE','LEFT HIP','far'),('LEFT LEG','LEFT KNEE','far'),
('weapon grip',LA,'mid'),('weapon butt','weapon grip','mid'),('weapon head','weapon grip','mid'),('weapon tip','weapon head','mid'),('axe blade','weapon head','mid'),('banner pole','NECK','mid'),('banner','banner pole','mid'),('cape tip','NECK','mid')]
HUM={n for n,_,_ in PAR if n.isupper()}
def rig():return[{'name':n,'parent':p,'side':s,'estimate':n if n in HUM else None} for n,p,s in PAR]
W,H,CX,GY=176,112,84,106
def scale(k,i):
    q=list(K[i]);P=PR[k];q[1]=(q[1][0]*P['st'],q[1][1]);J=pose(q,P);return J
# pose()는 키 1 단위라 발 들림·발 높이를 화소로 바꿔 준다
def fpose(k,i,lag=None):
    P=dict(PR[k]);nm,(px,py),hy,cy,ln,bf,ff,hd,w=K[i];u=P['leg'];r_=np.radians
    J={};hip=np.array([px*P['st'],py*u,0]);side=lambda a:np.array([-np.sin(r_(a)),0,np.cos(r_(a))]);up=np.array([np.sin(r_(ln)),np.cos(r_(ln)),0]);neck=hip+up*P['torso'];J['NECK']=neck
    sh=side(cy)*P['sh'];J[RS]=neck+sh-up*1;J[LS]=neck-sh-up*1;hs=side(hy)*P['hw'];J['RIGHT HIP']=hip+hs;J['LEFT HIP']=hip-hs
    for n,(fx,fu),z in(('RIGHT',bf,3),('LEFT',ff,-2)):
        a=np.array([fx*P['st'],2+fu*u,z]);kn,an,_=ik(J[n+' HIP'],a,P['th'],P['shk'],np.array([1.,.1,.15 if n=='RIGHT' else -.1]));J[n+' KNEE']=kn;J[n+' LEG']=an
    w=yawv(*w);h=np.array([hd[0]*P['ax'],hip[1]+(hd[1]-py)*P['ay'],hd[2]*P['ax']]);hint=lambda n:np.array([-.35,-1,.35 if n=='RIGHT' else -.35])
    for _ in range(6):
        for n,q in(('RIGHT',0),('LEFT',-P['grip'])):
            t=h+w*q;v=t-J[n+' SHOULDER'];e=np.linalg.norm(v)-(P['ua']+P['fa'])*.98
            if e>0:h=h-v/np.linalg.norm(v)*e
    for n,q in(('RIGHT',0),('LEFT',-P['grip'])):J[n+' ELBOW'],_,_=ik(J[n+' SHOULDER'],h+w*q,P['ua'],P['fa'],hint(n));J[n+' ARM']=h+w*q
    c=neck+up*P['head']*.45;f=np.array([.97,0,.25]);sd=np.array([-.25,0,.97])
    J['NOSE']=c+f*4-np.array([0,2,0]);J['RIGHT EYE']=c+f*3+sd*2.5;J['LEFT EYE']=c+f*3-sd*2.5;J['RIGHT EAR']=c-f*3+sd*6;J['LEFT EAR']=c-f*2-sd*6
    g=h-w*P['grip'];J['weapon grip']=g;J['weapon butt']=g-w*9;J['weapon head']=h+w*(P['wl']-10);J['weapon tip']=h+w*P['wl']
    n=np.cross(w,[0,0,1.]);n=n if np.linalg.norm(n)>.3 else np.array([0,-1.,0]);n/=np.linalg.norm(n);J['axe blade']=J['weapon head']+n*(7 if n[1]<0 or abs(w[1])>.9 else -7)
    bk=-side(cy-90)*1;b=np.array([-1,0,0])*4;J['banner pole']=neck+b+up*17-np.array([5,0,0]);J['banner']=neck+up*9-np.array([18,0,0]);J['cape tip']=np.array([hip[0]-21-(lag or 0),8,0]);return J
def px(k,J):
    o=[]
    for n,_,s in PAR:
        v=J[n];x=CX+v[0]+v[2]*.12;y=GY-v[1]+v[2]*.22;o.append({'label':n,'x':round(float(np.clip(x/W,.004,.996)),4),'y':round(float(np.clip(y/H,.004,.996)),4),'depth':round(float(np.clip(128+v[2]*2.2,4,250)),1),'z_index':{'near':2,'mid':1,'far':0}[s]})
    return o
def first(k):
    I=Image.open(T+f'tz/n/{k}_i.png').convert('RGBA');J=Image.new('RGBA',(W,H),(0,0,0,0));b=I.getbbox();J.paste(I.crop(b),(b[0]-110+CX,b[1]-175+GY));zz={'near':20,'mid':0,'far':-20}
    return J,[{'label':n,'x':round((IDLE[k][n][0]+.5-110+CX)/W,4),'y':round((IDLE[k][n][1]+.5-175+GY)/H,4),'depth':128+zz[s],'z_index':{'near':2,'mid':1,'far':0}[s]} for n,_,s in PAR]
def view(kp,bg=None,z=3):
    I=Image.new('RGB',(W*z,H*z),(74,92,84))
    if bg:b=bg.resize((W*z,H*z),0);I.paste(b,(0,0),b)
    D=ImageDraw.Draw(I);q={p['label']:(p['x']*W*z,p['y']*H*z) for p in kp};D.line([(0,GY*z),(W*z,GY*z)],fill=(120,140,130))
    for n,p,s in sorted(PAR,key=lambda t:{'far':0,'mid':1,'near':2}[t[2]]):
        if p:D.line([q[p],q[n]],fill=(255,240,90) if n[0] in'wa' else (200,60,60) if n[0] in'bc' else {'near':(255,150,110),'mid':(235,235,235),'far':(110,160,250)}[s],width=4)
    return I
if __name__=='__main__':
    k=sys.argv[1];f,kp=first(k);S=Image.new('RGB',(W*2*4,H*2*4))
    for i,v in enumerate([view(kp,f,2)]+[view(px(k,fpose(k,i)),None,2) for i in range(15)]):S.paste(v,(i%4*W*2,i//4*H*2))
    S.save(T+f'tz/rig/r_{k}.png')
