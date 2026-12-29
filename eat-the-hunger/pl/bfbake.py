# 보스 셋 이펙트 → ../proto79/bfx.js (PixelLab 그림. FXS와 같은 꼴의 시트)
import io,base64,json,random,math
from PIL import Image,ImageOps
random.seed(3);OUT={}
def L(n):
    m=Image.open('bf/'+n+'.png').convert('RGBA');p=m.load()
    for y in range(m.height):
        for x in range(m.width):
            c=p[x,y];p[x,y]=c[:3]+(255,) if c[3]>127 else (0,0,0,0)
    return m
def each(m,f):
    p=m.load()
    for y in range(m.height):
        for x in range(m.width):
            if p[x,y][3]:
                r=f(x,y,p[x,y])
                if r is None:p[x,y]=(0,0,0,0)
                elif r is not True:p[x,y]=tuple(r)+(255,)
    return m
lum=lambda c:c[0]*.299+c[1]*.587+c[2]*.114
def dark(m,v):return each(m,lambda x,y,c:True if lum(c)>v else None)   # 사라질 때 남는 검은 찌꺼기 지우기
def specks(m,k=3):                                                      # 낱점 지우기
    p=m.load();S={(x,y) for y in range(m.height) for x in range(m.width) if p[x,y][3]}
    while S:
        C=[S.pop()]
        for a,b in C:
            for i in(-1,0,1):
                for j in(-1,0,1):
                    if (a+i,b+j) in S:S.discard((a+i,b+j));C.append((a+i,b+j))
        if len(C)<k:
            for u in C:p[u]=(0,0,0,0)
    return m
NS=[[random.random() for _ in range(80)] for _ in range(80)]
def melt(m,k):                                                          # 2x2 덩어리로 녹아 사라지기
    return each(m.copy(),lambda x,y,c:True if NS[y//2%80][x//2%80]>k else None)
def sheet(name,F,ox,oy,fps,cols=48,mir=False):
    if mir:F=[ImageOps.mirror(m) for m in F];ox=F[0].width-ox
    bb=[m.getbbox() for m in F if m.getbbox()];b=(min(a[0] for a in bb),min(a[1] for a in bb),max(a[2] for a in bb),max(a[3] for a in bb));F=[m.crop(b) for m in F]
    w,h=F[0].size;c=min(len(F),max(1,1200//w));S=Image.new('RGBA',(w*c,h*math.ceil(len(F)/c)))
    for i,m in enumerate(F):S.paste(m,(i%c*w,i//c*h))
    # 투명 한 칸 + 팔레트
    px=[q for q in S.getdata()];rgb=Image.new('RGB',S.size);rgb.putdata([q[:3] if q[3] else (0,0,0) for q in px]);op=[q[:3] for q in px if q[3]]
    o=Image.new('RGB',(len(op),1));o.putdata(op);P=o.quantize(cols-1,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE);q=rgb.quantize(palette=P,dither=Image.Dither.NONE)
    d=[a+1 if p[3] else 0 for a,p in zip(q.getdata(),px)];z=Image.new('P',S.size);z.putpalette([0,0,0]+P.getpalette()[:(cols-1)*3]);z.putdata(d)
    B=io.BytesIO();z.save(B,'PNG',transparency=0,optimize=True)
    OUT[name]=dict(w=w,h=h,ox=ox-b[0],oy=oy-b[1],n=len(F),fps=fps,c=c,src='data:image/png;base64,'+base64.b64encode(B.getvalue()).decode());print(name,w,h,len(F),len(B.getvalue()))
R=lambda k,I:[L(f'F_{k}_{i}') for i in I]
fin=lambda F,v,a:[specks(dark(m,v)) if i>=a else m for i,m in enumerate(F)]
sheet('b_cut',fin(R('hslash',range(8)),46,3),64,76,22,mir=True)
sheet('b_ecut',fin(R('eslash',range(8)),30,4),64,72,20,mir=True)
sheet('b_claw',fin(R('claw',range(6)),50,2),56,70,18)
sheet('b_wave',R('hwave',(0,1,2,1)),30,40,12,mir=True)
B=fin(R('hburst',range(6)),46,2);sheet('b_beam',B+[melt(B[5],.45),melt(B[5],.75)],64,98,18)
H=[each(m,lambda x,y,c:True if y<66 else None) for m in R('hslam',range(9))];sheet('b_slam',H+[melt(H[8],.5)],64,64,18)
sheet('b_eslam',R('eslam',range(9)),72,74,18)
K=R('pillar',range(9));up=lambda m,k:(lambda n:(n.paste(m,(0,int(128*(1-k)))),n)[1])(Image.new('RGBA',m.size))
sheet('b_pil',[up(K[0],.35),up(K[1],.75)]+K[2:7]+[melt(K[7],.35),melt(K[8],.7)],40,122,20)
J=L('u_jaw_b');mid=[];p=J.load()
# 입 안의 검은 부분을 비우고 위턱과 아래턱으로 나눈다
U,D=Image.new('RGBA',J.size),Image.new('RGBA',J.size);u,d=U.load(),D.load()
blk=lambda c:max(c[:3])<16
for x in range(128):
    run=best=0;e=0
    for y in range(20,96):
        if p[x,y][3] and blk(p[x,y]):
            run+=1
            if run>best:best,e=run,y
        else:run=0
    a,b=(e-best+1,e) if best>5 else (58,57)
    for y in range(112):
        if p[x,y][3]:
            if y<a:u[x,y]=p[x,y]
            elif y>b and(y>60 or abs(x-64)>44):d[x,y]=p[x,y]
sheet('b_jawU',[specks(U,20)],64,56,1);sheet('b_jawD',[specks(D,20)],64,56,1)
V=[each(m,lambda x,y,c:None if max(c[:3])-min(c[:3])<14 else tuple(min(255,int(v*1.25+8)) for v in c[:3])) for m in R('vomit',range(8))];sheet('b_vomit',V+[melt(V[7],.5)],2,34,18)
hb=range(8)
sheet('b_hrt0',[specks(m,9) for m in R('heart',hb)],50,106,10);sheet('b_hrt1',[specks(m,9) for m in R('heart1',hb)],50,106,10);sheet('b_hrt2',[specks(m,9) for m in R('heart2',hb)],50,106,10,64)
sheet('b_hglass',R('gem',(0,1,2,3,4,5,6)),24,58,8)
Sp=R('splash',range(7));sheet('b_splash',Sp+[melt(Sp[6],.45),melt(Sp[6],.75)],36,40,18)
sheet('b_vort',R('vortex',(0,1,2,3,7)),64,64,14)
sheet('b_break',fin(R('break',range(8)),26,5),72,56,18)
A=R('bash',(0,1,2));sheet('b_bash',A+[melt(A[2],.4),melt(A[2],.75)],52,60,18,mir=True)
sheet('b_hsword',[each(L('h_sword'),lambda x,y,c:None if y>=101 and 50<c[2]<100 and c[0]>50 and c[2]-c[1]<26 and abs(x-24)>1 and lum(c)<85 else True)],24,109,1)
ring=L('e_ring');each(ring,lambda x,y,c:None if math.hypot(x-63.5,y-63.5)<39 and max(c[:3])-min(c[:3])<24 and lum(c)>90 else True)
sheet('b_ring',[specks(ring,40)],64,64,1);sheet('b_star',[L('e_star')],28,28,1);sheet('b_acid',[L('u_acid')],16,30,1)
def nosh(m):   # 바닥 그림자 지우기
    return each(m,lambda x,y,c:None if y>=102 and(not 20<x<29 or y>105) else True)
sheet('b_wg',[L('e_sword')],24,96,1);sheet('b_wr',[L('e_bone')],24,82,1);sheet('b_wv',[specks(nosh(L('e_staff')),12)],24,56,1);sheet('b_wb',[L('e_ball')],28,28,1)
a=each(L('u_arm'),lambda x,y,c:c[:3] if min(c[:3])>150 else(int(c[0]*.62+4),int(c[1]*.55),int(c[2]*.74+6)));sheet('b_arm',[a],0,32,1);sheet('b_teeth',[L('u_teeth_b')],0,0,1)
# 배 속: 위는 갈비 벽, 아래는 넓은 살 바닥
W=L('u_belly_b');N=Image.new('RGBA',(384,240));N.paste(W.crop((0,12,384,155)),(0,0));q=W.crop((0,155,384,186));y=174;f=False;N.paste(q,(0,143));q=W.crop((0,164,384,186))
while y<240:N.paste(ImageOps.flip(q) if f else q,(0,y));y+=22;f=not f
each(N,lambda x,y,c:tuple(int(v*(1 if y<176 else max(.55,1-(y-176)/120))) for v in c[:3]) if y>143 else c[:3])
sheet('b_belly',[N],0,0,1,40)
open('../proto79/bfx.js','w').write('Object.assign(window.FXS,'+json.dumps(OUT)+');\n');print(sum(len(v['src']) for v in OUT.values())//1024,'KB')
