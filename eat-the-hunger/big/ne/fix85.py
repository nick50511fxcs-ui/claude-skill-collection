for q in 'slimecity_a bonefort_a hundred_a archlich_a sunslime_a sunslime_u thunderhead_u bonerain_a chariot_a centipede_u swarmhand_a livingnest_u'.split():SD[q]=3
SD['thousand_a']=4
ON=lambda a:np.ones(a.shape[:2],bool)
wht=lambda a:a[...,:3].min(-1)>200
cyan=lambda a:(a[...,0]<110)&(a[...,1]>170)&(a[...,2]>190)
yel=lambda a:(a[...,0]>225)&(a[...,1]>205)&(a[...,2]<215)
grn=lambda a:(a[...,1]>200)&(a[...,0]<130)&(a[...,2]<130)
AL=(-999,-999,999,999)
UU='U1 U2 U3 U4 U5 U6 U7 U8';AA='A1 A2 A3 A4 A5 A6 A7 A8';EE='E1 E2 E3 E4 E5 E6 E7 E8'
for k in 'ruingod firstbeast undyingsoul swarmhand walkingtomb rotbog conductor firegiant asura manticore chaosdragon slimecity lavasea hundred chariot thousandhand elemental titan deepslime seadragon'.split():KEEP[k]=400
PEEL={'chaosdragon','slimecity','hundred'}
CUT.update({
'coverall':[(AA,(26,-60,90,0),yel)],
'mimicking':[('A6 A7 A8',(6,-99,99,0),lambda a:(a[...,0]>235)&(a[...,1]>225)&(a[...,2]<230))],
'chimera':[('A6 A7 A8',(4,-99,34,-46),ON)],
'elemental':[('A6 A7 A8',(-99,-99,-22,-12),ON)],
'graveyard':[('A4 A5 A6 A7 A8',(-60,-130,60,-73),ON)],
'thousandhand':[('A7 A8',(29,-99,99,0),cyan),(EE,(-15,-36,15,20),cyan)],
'bonerain':[('A8',(28,-99,99,0),cyan)],
'mimicgod':[('A7',(30,-60,99,0),yel)],
'manticore':[('U5 U6 U7 U8',(8,-70,60,0),grn)],
'eternalflame':[('A7 A8',(24,-99,99,0),lambda a:(a[...,0]>120)&(a[...,1]>220))],
'thundersea':[('U5',(24,-99,60,0),yel)],
'chariot':[(AA,(-60,-99,-20,0),wht)],
})
f=lambda w,h:w+'|'+h
R8='A8 A8 A8 A8'
OV.update({
'underking':{'1':'A3 A4 A5|A6 A8 A8 A8','2':'A2 A4 A5|A6 A8 A8 A8','3':'A1 A2 A2 A3 A4 A5 A5|A6 A6 A8 A8 A8 A8','b':'A1 A5 A6 A8 A8 A8'},
'eternalflame':{'1':'A2 A3 A4|A7 A7 A8 A8','2':'A1 A3 A4|A7 A8 A8 A8','3':'A1 A1 A2 A2 A3 A4 A4|A7 A7 A8 A8 A8 A8','b':'A1 A4 A7 A7 A8 A8'},
'mirrorlord':{'1':'A2 A3 A4|'+R8,'2':'A1 A3 A4|'+R8,'3':'A1 A1 A2 A2 A3 A4 A4|'+R8+' A8 A8','b':'A1 A4 A8 A8 A8 A8'},
'maestro':{'1':'A2 A3 A4|A7 A8 A8 A8','2':'A1 A3 A4|A7 A8 A8 A8','3':'A1 A2 A2 A3 A3 A4 A4|A7 A7 A8 A8 A8 A8','b':'A1 A4 A7 A8 A8 A8'},
'mimicking':{'1':'A3 A4 A5|'+R8,'2':'A2 A4 A5|'+R8,'3':'A1 A2 A2 A3 A4 A4 A5|'+R8+' A8 A8','b':'A1 A5 A8 A8 A8 A8','u':'U1 U2 U3|U4 U5 U6 U7 U8 U7 U8 U7 U8'},
'conductor':{'1':'A4 A5 A6|'+R8,'2':'A3 A5 A6|'+R8,'3':'A1 A2 A3 A4 A5 A6 A6|'+R8+' A8 A8','b':'A1 A6 A8 A8 A8 A8'},
'archfiend':{'u':'U1 U2 U3|U4 U6 U7 U8 U7 U8 U7 U8'},
'livingnest':{'u':'U1 U2 U3|U4 U5 U7 U8 U7 U8 U7 U8'},
'lavasea':{'u':'U1 U2 U3|U6 U7 U8 U7 U8 U7 U8'},
'deepslime':{'u':'U1 U2 U3|U4 U3 U2 U3 U2 U7 U8'},
'rakshasa':{'u':'U1 U2 U3|U4 U4 U7 U7 U8 U8'},
'cyclops':{'u':'U1 U2 U3|U4 U5 U6 U5 U6 U5 U6'},
'obsidian':{'u':'U1 U2 U3|U4 U8 U8 U8 U8 U8 U8'},
'undyingsoul':{'u':'U1 U2 U3|U4 U5 U6 U5 U6 U7 U8'},
'slimecity':{'u':'A1 A2 U3|U4 U5 U6 U7 U8 U7 U8'},
'thousand':{'u':'U1 U2 U3|U4 U5 U6 U7 U8 U5 U6 U7 U8'},
'worldgiant':{'u':'U1 U2 U3|U4 U5 U6 U7 U8 U7 U8 U7 U8'},
'graveyard':{'u':'U1 U2 U3 U4|U5 U6 U7 U8 U7 U8'},'mountain':{'u':'U1 U2 U3 U4|U5 U6 U7 U8 U7 U8'},'demonlord':{'u':'U1 U2 U3 U4|U5 U6 U7 U8 U7 U8'},
'shadowlord':{'u':'U1 U2 U3 U4|U5 U6 U7 U8 U7 U8'},'berg':{'u':'U1 U2 U3 U4|U5 U6 U7 U8 U7 U8'},'firegiant':{'u':'U1 U2 U3 U4|U5 U6 U7 U8 U7 U8'},'wargod':{'u':'U1 U2 U3 U4|U5 U6 U7 U8 U7 U8'},'general':{'u':'U1 U2 U3 U4|U5 U6 U7 U8 U7 U8'},'yaksha':{'u':'U1 U2 U3 U4|U5 U6 U7 U8 U7 U8'},
})
def peel(a,n=5):
    # 바깥에 맞닿은 흰 선과 흰 자취를 벗긴다
    for _ in range(n):
        out=nd.binary_dilation(a[...,3]==0,np.array([[0,1,0],[1,1,1],[0,1,0]]));m=(a[...,3]>0)&(a[...,:3].min(-1)>228)&out
        if not m.any():break
        a[m]=0
    return a
def post(k,o):
    if k in PEEL:
        for q in o:
            if k!='slimecity' or q[0] in 'A':peel(o[q][0]);comps(o[q][0],400);
    if k=='thousand':
        for q,z in zip('U1 U2 U3 U4 U5 U6 U7 U8'.split(),'E2 E3 E4 E3 w4 E3 w5 E2'.split()):o[q]=(o[z][0].copy(),)+o[z][1:]
    return o
# 거인: 1타는 왼쪽에서 오른쪽, 2타는 오른쪽에서 왼쪽으로 궤적을 따라간다
for _k,_1,_2 in(('obsidian','A4 A5 A6|A6 A7 A8 A8 A8 A8','A7 A8 A8|A8 A7 A7 A6 A6 A6 A6'),('mountain','A4 A5 A6|A6 A7 A7 A8 A8 A8','A8 A7 A7|A7 A7 A6 A6 A6 A6 A6'),('worldgiant','A3 A4 A5|A5 A7 A8 A8 A8 A8','A7 A8 A8|A8 A7 A6 A5 A5 A5 A5'),('cyclops','A4 A5 A6|A6 A7 A8 A8 A8 A8','A7 A8 A8|A8 A7 A6 A5 A5 A5 A5'),('berg','A3 A4 A5|A5 A7 A8 A8 A8 A8','A7 A8 A8|A8 A7 A6 A5 A5 A5 A5'),('titan','A4 A5 A6|A6 A7 A8 A8 A8 A8','A7 A8 A8|A8 A7 A6 A5 A5 A5 A5')):OV.setdefault(_k,{}).update({'1':_1,'2':_2})
