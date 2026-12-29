# 몸만 그리는 뼈대 (무기는 따로 얹는다)
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import sys;sys.path.insert(0,ROOT+'tz/rig')
import fm;from fm import *
D=T+'tz/n/'
fm.W,fm.H,fm.CX,fm.GY=W,H,CX,GY=128,112,58,106
fm.IDLE['general'][LA]=(122,157)
fm.IDLE['reaper']={'NECK':(110,143),'NOSE':(115,137),'RIGHT EYE':(111,133),'LEFT EYE':(115,133),'RIGHT EAR':(105,134),'LEFT EAR':(117,134),RS:(102,144),RE:(100,151),RA:(101,157),LS:(117,145),LE:(121,151),LA:(125,151),'RIGHT HIP':(106,157),'RIGHT KNEE':(105,165),'RIGHT LEG':(104,174),'LEFT HIP':(114,157),'LEFT KNEE':(116,165),'LEFT LEG':(118,174),'cape tip':(90,173)}
fm.IDLE['firegiant']={'NECK':(113,139),'NOSE':(118,128),'RIGHT EYE':(113,125),'LEFT EYE':(118,125),'RIGHT EAR':(106,126),'LEFT EAR':(121,126),RS:(97,137),RE:(90,150),RA:(90,160),LS:(124,139),LE:(128,150),LA:(129,160),'RIGHT HIP':(104,159),'RIGHT KNEE':(102,166),'RIGHT LEG':(99,174),'LEFT HIP':(118,159),'LEFT KNEE':(120,166),'LEFT LEG':(121,174),'cape tip':(82,172)}
fm.PR['general'].update(ua=11.5,fa=11.5)
fm.PR['reaper']=dict(leg=39,torso=14.5,sh=8.5,hw=4.5,th=9.3,shk=9.3,ua=11.5,fa=11.5,head=17,grip=12,guard=20,wl=40,st=46,ax=58,ay=44)
fm.PR['firegiant']=dict(leg=37,torso=20.5,sh=14,hw=8,th=8.8,shk=8.8,ua=13.5,fa=13.5,head=20,grip=7,guard=6,wl=44,st=54,ax=66,ay=50)
DS2={'general':('skeleton general with a bare skull face, golden horned steel helmet, golden and silver plate armor, dark red cape and a small dark red banner with a golden skull on his back, EMPTY hands closed into fists, no weapon','two-handed swing pantomime, both fists held together in front'),
'reaper':('grim reaper with a white skull face in a long black hooded robe with pale grey trim, bone shoulder pads, glowing blue lantern on the chest, tattered black cloth, EMPTY bone hands closed into fists, no weapon','two-handed swing pantomime, both fists held together in front'),
'firegiant':('burly fire giant with flaming orange hair and beard, black iron crown, black armor with golden trim and glowing red cracks, red loincloth, dark red cape, EMPTY big black gauntlet fists, no weapon','two-handed swing pantomime, both fists held together in front')}
def par2(k):return [q for q in PAR if not q[0].startswith(('weapon','axe')) and (k=='general' or not q[0].startswith('banner'))]
def rig2(k):return[{'name':n,'parent':p,'side':s,'estimate':n if n in HUM else None} for n,p,s in par2(k)]
UP={11:14,12:14}                       # 머리 위 장면: 손을 더 높이
LAG=[0,2,8,10,3,-3,-4,0,8,8,0,-2,0,6,10]  # 망토가 늦게 따라온다
def fp(k,i):
    o=K[i]
    if i in UP:K[i]=(*o[:7],(o[7][0],o[7][1]+UP[i]/fm.PR[k]['ay'],o[7][2]),o[8])
    J=fpose(k,i,LAG[i]);K[i]=o;return J
def p2(k,J):
    q={p['label']:p for p in fm.px(k,J)};return[q[n] for n,_,_ in par2(k)]
def first2(k):
    I=Image.open(D+k+'_n.png').convert('RGBA');b=I.getbbox();J=Image.new('RGBA',(W,H),(0,0,0,0));J.paste(I.crop(b),(b[0]-110+CX,b[1]-175+GY));zz={'near':20,'mid':0,'far':-20}
    return J,[{'label':n,'x':round((IDLE[k][n][0]+.5-110+CX)/W,4),'y':round((IDLE[k][n][1]+.5-175+GY)/H,4),'depth':128+zz[s],'z_index':{'near':2,'mid':1,'far':0}[s]} for n,_,s in par2(k)]
