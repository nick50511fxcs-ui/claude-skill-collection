# 아홉 보스 큰 동작 → proto79/bsm2.js. 원래 색으로만, 튄 점과 섞인 궤적은 지운다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,re,sys
from PIL import Image
from functools import lru_cache
B=ROOT+'';D=B+'big/'
R=json.load(open(D+'all.json'));PC=re.search(r'const PCH="([^"]+)"',open(B+'proto79/pic.js').read()).group(1)
src=json.load(open(D+'pal.json'))
def comps(p,W,H,ok):
    seen=set();L=[]
    for y in range(H):
        for x in range(W):
            if (x,y) in seen or not ok(x,y):continue
            st=[(x,y)];seen.add((x,y));C=[]
            while st:
                a,b=st.pop();C.append((a,b))
                for u in(-1,0,1):
                    for v in(-1,0,1):
                        n=(a+u,b+v)
                        if 0<=n[0]<W and 0<=n[1]<H and n not in seen and ok(*n):seen.add(n);st.append(n)
            L.append(C)
    return sorted(L,key=len,reverse=True)
def each(p,W,H,f,box=None):
    x0,y0,x1,y1=box or(0,0,W,H)
    for y in range(max(0,y0),min(H,y1)):
        for x in range(max(0,x0),min(W,x1)):
            c=p[x,y]
            if c[3]:
                n=f(c,x,y)
                if n is not None:p[x,y]=n
NO=(0,0,0,0)
def mane(p,W,H):each(p,W,H,lambda c,x,y:((250,173,0,255) if c[2]>150 else (247,93,1,255)) if c[0]>235 and c[1]>195 else None,(0,0,W,H))
def cream(p,W,H):
    for C in comps(p,W,H,lambda x,y:p[x,y][3] and p[x,y][0]>225 and p[x,y][1]>225 and p[x,y][2]>185 and p[x,y][0]-p[x,y][2]>8):
        for q in C:p[q]=NO
def arm(p,W,H):each(p,W,H,lambda c,x,y:(42,22,60,255) if min(c[:3])>200 else None,(128,0,W,H))
def rock(p,W,H):each(p,W,H,lambda c,x,y:NO if c[0]>70 and c[0]>c[2]+22 and c[1]>40 and c[0]<175 else None,(0,212,96,H))
def fire(p,W,H):each(p,W,H,lambda c,x,y:NO,(0,0,24,H))
def cyan(p,W,H):each(p,W,H,lambda c,x,y:NO if c[2]>170 and c[2]>c[0]+20 else None,(0,0,W,78))
def ghost(ap,P):
    from PIL import ImageDraw
    def f(p,W,H):
        m=Image.new('L',(W,H));ImageDraw.Draw(m).polygon([(round(70+(x+ap-160)/3),round(150+y/3)) for x,y in P],fill=1);q=m.load()
        each(p,W,H,lambda c,x,y:NO if q[x,y] else None)
    return f
G1=[(146,60),(166,98),(169,130),(170,150),(163,197),(154,206),(60,266),(40,266),(46,190),(56,130),(86,76),(118,68)]
G4=[(148,98),(168,108),(168,190),(158,202),(60,266),(40,266),(46,185),(66,148),(110,122)]
G5=[(148,118),(168,112),(168,190),(158,204),(76,264),(68,200),(88,165),(118,134)]
ANC={'alpha':(95,168),'tusk':(95,168),'ogre2':(105,168),'knight':(95,168),'titan':(125,250),'dragon':(120,226),'hunger':(100,194),'elder':(130,202),'hhead':(62,62)}
# 이름:(파일, 정리, 맞춤묶음) / 맞춤묶음: None=그대로, (묶음, 앞으로 d) = 묶음 평균 무게중심을 기본 자세+d에
U={'alpha':dict(z1=('alpha_C',0,('c',0)),y1=('A_leap_4',0,0),y2=('A_leap_5',0,0),y3=('A_leap_7',0,0),y4=('A_leap_8',0,0),v0=('A_swipe2_1',0,('s',6)),v1=('A_swipe2_2',0,('s',6)),v2=('A_swipe2_4',0,('s',6)),v3=('A_swipe2_5',0,('s',6)),v4=('A_swipe2_6',0,('s',6)),v5=('A_swipe2_7',0,('s',6)),v6=('A_swipe2_8',0,('s',6)),**{f'g{i}':(f'A_run_{i}',mane,('g',4)) for i in range(1,9)}),
'tusk':dict({f'y{i}':(f'T_run_{i}',0,('g',6)) for i in range(1,9)},**{f'v{i}':(f'T_stomp_{i}',0,('s',0)) for i in range(1,9)}),
'ogre2':dict({f'y{i}':(f'O_run3_{i}',0,('g',4)) for i in range(1,9)},**{f'v{i}':(f'O_punch3_{i}',0,('p',14)) for i in range(1,9)},**{f'q{i}':(f'O_smash_{i}',cream if i in(3,4,5,6) else 0,('m',14)) for i in(1,2,3,4,6,7,8)},q0=('ogre2_B',0,('m',14))),
'knight':dict(z1=('K_slash_1',0,('s',6)),y1=('K_slash_4',cyan,('s',6)),y2=('K_slash_6',cyan,('s',6)),y3=('K_slash_7',0,('s',6)),y4=('K_slash_8',0,('s',6)),v0=('K_leap_1',0,('l',4)),v1=('K_leap_2',0,('l',4)),v2=('K_leap_5',0,('l',4)),v3=('K_leap_6',0,('l',4)),v4=('K_leap_7',0,('l',4))),
'titan':dict(**{f'as{i}':(f'I_sweep_{i}',ghost({2:55,3:102,4:140,5:153,7:160}[i],G1),{2:-9,3:-24,4:-39,5:-42,7:-44}[i]) for i in(2,3,4,5,7)},**{f'ax{i}':(f'I_drop_{i}',ghost(159,{4:G4,5:G5}.get(i,G1)),-44) for i in(2,3,4,5)},ar3=('I_roar_3',0,0),ar4=('I_roar_4',0,0),ar7=('I_roar_7',0,0),ar8=('I_roar_8',0,0)),
'dragon':dict(y1=('D_paw_4',0,0),y2=('D_paw_8',0,0),**{f'v{i}':(f'D_slam_{i}',rock,0) for i in range(1,9)},**{f'g{i}':(f'D_flap_{i}',0,0) for i in range(1,7)}),
'hunger':dict({f'y{i}':(f'H_run_{i}',0,('g',4)) for i in range(1,9)},z1=('H_arm_1',0,('a',18)),z2=('H_arm_2',0,('a',18)),z3=('H_arm_4',0,('a',18)),v1=('H_arm_5',arm,('a',18)),v2=('H_arm_6',arm,('a',18)),v3=('H_arm_7',arm,('a',18)),v4=('H_arm_8',0,('a',18)),b8=('hunger_B4',0,('b',0))),
'elder':dict({f'y{i}':(f'E_slam_{i}',0,('m',10)) for i in range(1,9)},**{f'v{i}':(f'E_slash_{i}',0,0) for i in range(2,9)}),
'hhead':dict(o1=('hhead_O',0,0),o2=('hhead_C',0,0))}
only=sys.argv[1:] or list(U);out={};tot=0
for n in U:
    P=[tuple(int(src['m_'+n][i+k:i+k+2],16) for k in(0,2,4)) for i in range(0,len(src['m_'+n]),6)]
    @lru_cache(None)
    def near(c):return min(range(len(P)),key=lambda i:(c[0]-P[i][0])**2*.3+(c[1]-P[i][1])**2*.59+(c[2]-P[i][2])**2*.25)
    ax,ay=ANC[n];bf=R['m_'+n]['f']['i'];px=[(i%bf['w']-bf['ox'],i//bf['w']-bf['oy']) for i,c in enumerate(bf['c']) if c];bcx=sum(a for a,b in px)/len(px);bbot=max(b for a,b in px)
    M={}
    for q,(f,fix,al) in U[n].items():
        m=Image.open(D+f+'.png').convert('RGBA');p=m.load();W,H=m.size
        each(p,W,H,lambda c,x,y:NO if c[3]<128 else None)
        for y in range(H):
            for x in range(W):
                if p[x,y][3]<128:p[x,y]=NO
        if fix:fix(p,W,H)
        for C in comps(p,W,H,lambda x,y:p[x,y][3]>0)[1:]:
            for g in C:p[g]=NO
        M[q]=m
    G={}
    for q,(f,fix,al) in U[n].items():
        if type(al)is tuple:G.setdefault(al[0],[]).append(q)
    F={}
    for q,m in M.items():
        al=U[n][q][2];dx=0;dy=0;b=m.getbbox()
        if type(al)is int and al:dx=al
        if type(al)is tuple:
            cs=[];bot=[]
            for g in G[al[0]]:
                a=M[g].getchannel('A').load();W,H=M[g].size;xs=[x for y in range(H) for x in range(W) if a[x,y]];cs.append(sum(xs)/len(xs));bot.append(M[g].getbbox()[3])
            dx=round(ax+bcx+al[1]-sum(cs)/len(cs));dy=round(ay+bbot+1-max(bot))
        elif n not in('hhead',):dy=round(ay+bbot+1-b[3]) if n in('dragon','titan') and abs(ay+bbot+1-b[3])<14 else 0
        c=m.crop(b);p=c.load();L=[0 if p[x,y][3]==0 else near(p[x,y][:3])+1 for y in range(c.height) for x in range(c.width)]
        o='';i=0
        while i<len(L):
            j=i
            while j<len(L) and L[j]==L[i]:j+=1
            o+=PC[L[i]]+(str(j-i) if j-i>1 else '');i=j
        F[q]=[c.width,c.height,ax-dx-b[0],ay-dy-b[1],o]
    out['m_'+n]=F;s=len(json.dumps(F));tot+=s;print(n,len(P),len(F),s//1024,'KB')
open(B+'proto79/bsm2.js','w').write('// 보스들의 크게 휘두르는 동작\n{const Q=%s;for(const n in Q)Object.assign(NPD[n][1],Q[n])}\n'%json.dumps(out,separators=(',',':')));print(tot//1024,'KB')
