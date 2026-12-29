# 양손 무기 시안 셋: 섞인 궤적 지우기, 무기 머리 되살리기 → c_이름_장면.png
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/t6.py').read().split('\nif __name__')[0])
import math
L=lambda n:Image.open(D+n+'.png').convert('RGBA')
Z0=(0,0,0,0)
def wipe(m,f):
    p=m.load()
    for y in range(m.height):
        for x in range(m.width):
            c=p[x,y]
            if c[3] and f(c,x,y):p[x,y]=Z0
def small(m,n=40):
    p=m.load()
    for c in comps(m)[1:]:
        if len(c)<n:
            for z in c:p[z]=Z0
def head(src,box):
    # 무기 머리 조각과 가운데
    s=L(src).crop(box);b=s.getbbox();return s.crop(b)
def stamp(m,s,cx,cy,ang=0):
    if ang:s=s.rotate(ang,0,True);s=s.crop(s.getbbox())
    m.alpha_composite(s,(round(cx-s.width/2),round(cy-s.height/2)))
O={}
# 사이클롭스
cy=lambda c:c[0]<60 and c[1]>225 and c[2]>225
def cyc(i):
    m=L(f'g_cyclops_S_{i}');p=m.load()
    t=Image.new('RGBA',m.size,Z0);q=t.load()
    for y in range(m.height):
        for x in range(m.width):
            if p[x,y][3] and cy(p[x,y]):q[x,y]=p[x,y]
    for c in comps(t):
        if len(c)>16:
            for z in c:p[z]=Z0
    small(m,60);return m
def bb(n):return L(n).getbbox()

def top1(m):
    p=m.load()
    for c in comps(m)[1:]:
        for z in c:p[z]=Z0
    return m
def gain(m,g):
    p=m.load()
    for y in range(m.height):
        for x in range(m.width):
            c=p[x,y]
            if c[3] and c[1]>60:p[x,y]=(min(255,int(c[0]*(g+.06))),int(c[1]*g),int(c[2]*(g-.04)),255)
    return m
pale=lambda c:c[0]>228 and c[1]>178 and not(c[0]<245 and c[2]>200)
if __name__=='__main__':
    for i in(0,2,5,6,7,8):
        m=cyc(i)
        if i==7:
            wipe(m,lambda c,x,y:x>=116);m.alpha_composite(L('g_cyclops_S_8').crop((116,0,168,140)),(116,0))
        if i==5:wipe(m,lambda c,x,y:cy(c) and x<34 and y>53)
        if i==6:wipe(m,lambda c,x,y:c[2]>90 and c[2]>c[0]+40 and (y<27 or x<75 and y<30))
        top1(m).save(D+f'c0_cyclops_{i}.png')
    for i in(0,2,4,5,6,8):
        m=L(f'g_titan_S_{i}');w=L('g_titan_S_8')
        if i in(5,6):
            wipe(m,lambda c,x,y:x>=113 or(y<100 and x>=96 and c[0]>150 and c[2]>90) or(y<58 and x<90) or(y<100 and x>94 and min(c[0],c[1])>235 and c[2]>150) or(i==6 and y<104 and x>88 and abs(c[0]-176)<14 and abs(c[1]-155)<14))
            m.alpha_composite(w.crop((113,0,176,140)),(113,0))
        if i in(2,4,5,6):
            g=gain(m.copy(),.82)
            if i in(5,6):g.alpha_composite(w.crop((113,0,176,140)),(113,0))
            m=g
            if i in(5,6):
                wipe(m,lambda c,x,y:94<=x<113 and 56<=y<96);m.alpha_composite(w.crop((94,56,113,96)),(94,56))
        top1(m).save(D+f'c0_titan_{i}.png')
    mh=L('g_ogrelord_S_8');wipe(mh,lambda c,x,y:math.hypot(x-104.5,y-75)>9.2 or (x<98 and abs(y-75)<4));mh=mh.crop(mh.getbbox());print(mh.size)
    MC={3:(42,36.5,45),4:(59.5,25.5,-80),5:(91.5,58,10),6:(77,80.5,-30),7:(87.5,79,-12)}
    for i in(0,2,3,4,5,6,7,8):
        m=L(f'g_ogrelord_S_{i}')
        if i in MC:
            cx,cy0,a=MC[i];R=12
            if i==5:wipe(m,lambda c,x,y:pale(c) and (x>=66 or y<42 and x>70))
            if i==6:wipe(m,lambda c,x,y:pale(c) and (x>=68 or y<30 or (x<50 and y>66)) or (c[0]>200 and c[1]>120 and c[2]<110 and(y<38 and x>58 or x>84 or x<48 and y>68)))
            wipe(m,lambda c,x,y:pale(c) and math.hypot(x-cx,y-cy0)<15 and math.hypot(x-cx,y-cy0)>4 or math.hypot(x-cx,y-cy0)<9)
            if i==6:wipe(m,lambda c,x,y:c[0]>190 and c[1]>140 and c[2]<130 and 44<x<66 and y>80)
            top1(m)
            stamp(m,mh,cx,cy0,0)
        else:top1(m)
        m.save(D+f'c0_ogrelord_{i}.png')
    sheet2('c1',[f'c0_cyclops_{i}' for i in(5,6,7,8)]+[f'c0_titan_{i}' for i in(0,4,5,6)],4,2.6)
    sheet2('c2',[f'c0_ogrelord_{i}' for i in(0,2,3,4,5,6,7,8)],4,3.4)
