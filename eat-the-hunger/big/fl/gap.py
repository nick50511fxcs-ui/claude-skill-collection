# 걷는 동안 사라지거나 잘리던 것 고치기(PixelLab 0회). python3 gap.py 로 proto79/npb.js 끝에 붙인다(fl/pack.py 다음에)
from gaplib import *
import subprocess
def paste(a,b,x0,x1,y0,y1,dx=0,dy=0,under=False,f=None):
    for y in range(y0,y1):
        for x in range(x0,x1):
            p=b[CY+y,CX+x]
            if p[3] and (f is None or f(p,x,y)) and not(under and a[CY+y+dy,CX+x+dx,3]):a[CY+y+dy,CX+x+dx]=p
def px(a,x,y,c):a[CY+y,CX+x]=[int(c[i:i+2],16) for i in(0,2,4)]+[255]
def cut(a,x0,x1,y0,y1,f=lambda p,x,y:1):
    for y in range(y0,y1):
        for x in range(x0,x1):
            if a[CY+y,CX+x,3] and f(a[CY+y,CX+x],x,y):a[CY+y,CX+x]=0
E={}
# 키클롭스: 망치 머리를 되붙이고 자루를 잇는다
h=cv('cyclops',2)
for n,dx,dy in((3,-1,-1),(4,-2,-2),(5,-1,0)):
    a=cv('cyclops',n);paste(a,h,16,30,-24,-5,dx,dy)
    for x in range(12,18):
        if x+dx>=17+dx:break
        for y,c in((-16,'0c0c12'),(-15,'2f3844'),(-14,'2f3844'),(-13,'0c0c12')):
            if not a[CY+y+dy,CX+x,3] or x>13:px(a,x,y+dy,c)
    E['cyclops',n]=a
# 뼈 지휘자: 바이올린과 그것을 켜는 팔
v=cv('conductor',1)
for n in range(2,8):
    a=cv('conductor',n);dy={2:0,3:0,4:1,5:0,6:0,7:0}[n];paste(a,v,3,18,-28,-16,0,dy)
    E['conductor',n]=a
# 유령: 낫 둘레에 남은 하늘색 바탕
q=cv('phantom',4)
for n,dy in((1,0),(2,0),(3,0)):
    a=cv('phantom',n);cut(a,9,22,-36,-20,lambda p,x,y:not(x<=9));cut(a,8,22,-36,-22);paste(a,q,8,22,-36,-22,0,dy);E['phantom',n]=a
# 밤의 사신: 머리 뒤 초승달 고리
m=cv('nightreaper',1)
for n in range(2,8):
    a=cv('nightreaper',n);cut(a,-12,5,-41,-35);cut(a,-11,-8,-35,-27,lambda p,x,y:int(p[0])>150 and int(p[1])>120)
    top=min(y for y in range(-41,-20) for x in range(-3,6) if a[CY+y,CX+x,3] and a[CY+y,CX+x,:3].max()<70);paste(a,m,-10,6,-41,-28,0,top+35,True,lambda p,x,y:int(p[0])>150 and int(p[1])>120 and int(p[2])<120 and not(x>-3 and y>-33));E['nightreaper',n]=a
# 재앙의 마도사: 위에서 잘린 푸른 구슬
o=cv('calamity',7)
for n,dy in((1,-3),(2,-5),(3,-6),(4,-5),(5,-3),(6,-1)):
    a=cv('calamity',n);cut(a,2,11,-43,-33,lambda p,x,y:int(p[2])>150 and x>=3 and (x>2));b=cv('calamity',7);paste(a,b,3,10,-40,-32,0,dy);E['calamity',n]=a
# 이프리트: 위가 납작하게 잘린 불길 끝
for n in range(1,7):
    a=cv('ifrit',n);ys=[y for y in range(-56,-20) if a[CY+y,:,3].any()];t=ys[0]
    for r,keep in enumerate((.34,.5,.66,.82)):
        xs=[x for x in range(-20,30) if a[CY+t+r,CX+x,3]]
        if len(xs)<4:continue
        w=len(xs);L=int(w*(1-keep)*.35);R_=w-int(w*(1-keep)*.65)
        for i,x in enumerate(xs):
            if i<L or i>=R_:a[CY+t+r,CX+x]=0
            elif r==0 or i in(L,R_-1):px(a,x,t+r,'ff2f0f')
    E['ifrit',n]=a
# 포격대: 몸통은 그대로 두고 바퀴만 굴린다(포신이 하늘로 서고 흰 조각이 튀던 것)
u=cv('siege',0)
for n in range(1,8):
    a=cv('siege',n);cut(a,-40,40,-60,-12);dy=[0,-1,-1,0,0,-1,-1,0][n]
    b=np.zeros_like(a);paste(b,u,-40,40,-60,-12,0,dy);z=b[...,3]>0;a[z]=b[z]
    if dy:paste(a,u,-40,40,-13,-12,0,0,True)
    E['siege',n]=a
# 마지막 상여: 지붕 꼭대기의 흰 덩어리
for n in(3,4,5):
    a=cv('lastbier',n);cut(a,-6,7,-60,-40,lambda p,x,y:min(p[:3])>215);E['lastbier',n]=a
# 데몬: 손불에서 길게 솟던 가는 줄
for n in(1,2,3,4,5,6):
    a=cv('demon',n);fl=lambda p:p[3] and int(p[0])>190 and int(p[1])>60 and int(p[2])<110
    c=[(x,y) for y in range(-54,-6) for x in range(11,22) if fl(a[CY+y,CX+x])];ty=max(y for x,y in c);z=[(x,y) for x,y in c if y<ty-9]
    for x,y in z:a[CY+y,CX+x]=0
    top=min(y for y in range(-54,-20) if a[CY+y,:,3].any());s=cv('demon',7 if top==-40 else 0)
    for x,y in z:
        for dx in(-1,0,1):
            p=s[CY+y,CX+x+dx]
            if p[3] and not fl(p) and not a[CY+y,CX+x+dx,3]:a[CY+y,CX+x+dx]=p
    for y in range(top+1,-20):
        for x in range(11,20):
            p=s[CY+y,CX+x];q=a[CY+y,CX+x]
            if p[3] and not fl(p) and (not q[3] or int(q[0])>150 and int(q[1])<90):a[CY+y,CX+x]=p
    # 떨어져 남은 점 지우기
    for y in range(-54,-20):
        for x in range(9,24):
            if a[CY+y,CX+x,3] and (a[CY+y-1:CY+y+2,CX+x-1:CX+x+2,3]>0).sum()<3:a[CY+y,CX+x]=0
    E['demon',n]=a
if __name__=='__main__':
    P79=H+'proto79/';MK='\n// 걷는 동안 사라지던 것(v81)';js=open(P79+'npb.js').read().split(MK)[0];PCH="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~";ks=sorted({k for k,_ in E})
    OLD=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm'),c=vm.createContext({});vm.runInContext(['npd','npd8','npd9','npd10','npm','npb'].map(f=>fs.readFileSync('%s'+f+'.js','utf8').split(%s)[0]).join('\\n')+';this.N=NPD',c);const o={};for(const k of %s)o[k]=c.N[k][0];console.log(JSON.stringify(o))"%(P79,json.dumps(MK),json.dumps(ks))]))
    D2=lambda a,b:(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11;out={}
    for (k,n),a in E.items():
        P=[tuple(int(OLD[k][i+j:i+j+2],16) for j in(0,2,4)) for i in range(0,len(OLD[k]),6)];ys,xs=np.nonzero(a[...,3]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;C={}
        def ix(p):
            t=tuple(int(v) for v in p[:3])
            if t not in C:C[t]=min(range(len(P)),key=lambda i:D2(t,P[i]))
            return C[t]
        L=[0 if not p[3] else 1+ix(p) for p in a[y0:y1,x0:x1].reshape(-1,4)];s='';i=0
        while i<len(L):
            j=i
            while j<len(L) and L[j]==L[i]:j+=1
            s+=PCH[L[i]]+(str(j-i) if j-i>1 else '');i=j
        out.setdefault(k,{})['w%d'%n]=[int(x1-x0),int(y1-y0),int(CX-x0),int(CY-y0),s]
        e=max(D2(t,P[c]) for t,c in C.items() if t!=(12,12,18) and t!=(16,16,20))
        if e>60:print(k,n,'색 차이',round(e))
    t=MK+'\nfor(const[k,F]of Object.entries('+json.dumps(out,separators=(',',':'))+'))Object.assign(NPD[k][1],F);\n';open(P79+'npb.js','w').write(js+t);print(len(t),{k:len(v) for k,v in out.items()})
