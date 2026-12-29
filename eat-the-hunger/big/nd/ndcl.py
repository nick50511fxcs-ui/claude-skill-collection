# 뽑은 디자인 다듬기: 색 줄이기, 튀는 분홍을 보라로, 외톨이 점 지우기
from nd import *
from collections import Counter
import colorsys
def clean(f,k,cut=None):
    a=np.array(Image.open(f).convert('RGBA'));a[a[...,3]<128]=0;a[...,3][a[...,3]>0]=255
    if cut:cut(a)
    if k=='bonedragon':
        for y,x in zip(*np.nonzero(a[...,3])):
            r,g,b=[int(v)/255 for v in a[y,x,:3]];h,s,v=colorsys.rgb_to_hsv(r,g,b)
            if .74<h<.95 and s>.35 and v>.3:
                h=.775-(v-.6)*.02;s=min(s,.72) if v>.8 else min(s,.85)*.95;r,g,b=colorsys.hsv_to_rgb(h,s,v);a[y,x,:3]=[int(r*255),int(g*255),int(b*255)]
    # 외톨이 점
    h,w=a.shape[:2];seen=np.zeros((h,w),bool)
    for y in range(h):
        for x in range(w):
            if a[y,x,3] and not seen[y,x]:
                st=[(y,x)];seen[y,x]=1;c=[]
                while st:
                    q=st.pop();c.append(q)
                    for dy in(-1,0,1):
                        for dx in(-1,0,1):
                            Y,X=q[0]+dy,q[1]+dx
                            if 0<=Y<h and 0<=X<w and a[Y,X,3] and not seen[Y,X]:seen[Y,X]=1;st.append((Y,X))
                if len(c)<9:
                    for q in c:a[q]=0
    return a
def show(o,L,Z=7):
    M=[Image.fromarray(a) if isinstance(a,np.ndarray) else a for a in L];M=[m.crop(m.getbbox()) for m in M];H=max(m.height for m in M)+4;R=Image.new('RGB',((sum(m.width+6 for m in M))*Z,H*Z),(74,92,84));x=0
    for m in M:n=m.resize((m.width*Z,m.height*Z),0);R.paste(n,(x,(H-2)*Z-n.height),n);x+=(m.width+6)*Z
    R.save(o)
def fill(a,mx=8):
    # 몸 안쪽의 작은 구멍 메우기
    h,w=a.shape[:2];o=np.zeros((h+2,w+2),bool);t=np.pad(a[...,3]==0,1,constant_values=True);st=[(0,0)];o[0,0]=1
    while st:
        y,x=st.pop()
        for Y,X in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
            if 0<=Y<h+2 and 0<=X<w+2 and t[Y,X] and not o[Y,X]:o[Y,X]=1;st.append((Y,X))
    H=(a[...,3]==0)&~o[1:-1,1:-1]
    for _ in range(3):
        for y,x in zip(*np.nonzero(H&(a[...,3]==0))):
            c=Counter(tuple(int(v) for v in a[Y,X]) for Y in(y-1,y,y+1) for X in(x-1,x,x+1) if 0<=Y<h and 0<=X<w and a[Y,X,3] and sum(int(v) for v in a[Y,X,:3])>60)
            if c:a[y,x]=c.most_common(1)[0][0]
    return a
if __name__=='__main__':
    for k,f in(('deathknight','D_deathknight_11_0.png'),('bonedragon','D_bonedragon_12_0.png'),('demonking','D_demonking_11_0.png')):
        a=clean(f,k)
        if k=='bonedragon':
            fill(a)
            for y,x in zip(*np.nonzero(a[...,3])):
                r,g,b=[int(v) for v in a[y,x,:3]]
                if x>71 or (x>66 and b>r and b>110) or (x>64 and y>46 and b>r+20):a[y,x]=0
                elif r>190 and 90<g<150 and 70<b<150:a[y,x]=[209,195,166,255]
        if k=='demonking':
            for y,x in zip(*np.nonzero(a[...,3])):
                r,g,b=[int(v) for v in a[y,x,:3]]
                if abs(r-g)<25 and b<60 and r>70:a[y,x]=[236,150,24,255]
        Image.fromarray(a).save(k+'_new.png');print(k,Image.fromarray(a).getbbox(),len(Counter(map(tuple,a[a[...,3]>0]))))
    show('_d.png',[Image.open(k+'_new.png') for k in('deathknight','bonedragon','demonking')],9)
