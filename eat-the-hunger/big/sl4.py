import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
from PIL import Image,ImageDraw,ImageFont
import numpy as np
D=ROOT+'big/'
F=lambda n:ImageFont.truetype(D+'../font/package/dist/Galmuri11.ttf',n)
L=lambda f:Image.open(D+f+'.png').convert('RGBA')
def sc(m,k):
    # 원본에 있는 색만 쓰면서 줄인다: 칸마다 가장 많은 색, 어두운 테는 우선
    if k==1:return m
    a=np.array(m);W,H=round(m.width*k),round(m.height*k);o=np.zeros((H,W,4),np.uint8);s=1/k
    q=np.array(m.convert('RGB').quantize(40,dither=0).convert('RGB'))
    for y in range(H):
        for x in range(W):
            y0,x0=y*s,x*s;ys=slice(int(y0),max(int(y0)+1,int(np.ceil(y0+s-.3))));xs=slice(int(x0),max(int(x0)+1,int(np.ceil(x0+s-.3))))
            A=a[ys,xs,3].ravel();C=q[ys,xs].reshape(-1,3)[A>120]
            if len(C)*2<len(A) or not len(C):continue
            u,n=np.unique(C,axis=0,return_counts=True);w=n+(u.sum(1)<110)*.6+(u.sum(1)>600)*.5;o[y,x]=(*u[w.argmax()],255)
    return Image.fromarray(o)
def rot():
    m=np.array(L('sl_rot5_0'));H=m.shape[0]
    # 왼쪽 끝: 잘린 면을 물결 모양으로 깎고 테를 두른다
    for y in range(H):
        c=int(3+2.5*np.sin(y*.33)+max(0,(118-y))*.05)
        r=np.where(m[y,:14,3]>0)[0]
        if len(r) and r[0]<=1:
            m[y,:c]=0;m[y,c:c+2]=(16,8,24,255)
    return Image.fromarray(m)
R=[('부패의 늪 (6차)','cur_rotbog',rot(),.8),('용암 바다 (8차)','cur_lavasea',L('sl_lava12_0'),.92),('대정령 (7차)','cur_elemental',L('sl_elem33_0'),.86)]
S=Image.new('RGB',(1500,1556),(58,66,64));d=ImageDraw.Draw(S)
for i,(t,a,n,k) in enumerate(R):
    y=516*i+506;d.rectangle((0,y-14,1500,y+8),fill=(40,46,44));d.text((24,516*i+12),t,font=F(33),fill=(255,226,120))
    for m,x,z,lb in((L(a),60,1,'지금'),(n,400,k,'새 디자인, 게임에 넣을 크기'),(n,960,1,'새 디자인, 원본')):
        m=sc(m,z);m=m.crop(m.getbbox());e=3 if z!=1 or x==60 else 3;m=m.resize((m.width*e,m.height*e),0)
        S.paste(m,(x,y-m.height),m);d.text((x,516*i+54),lb,font=F(22),fill=(200,210,205))
S.save(D+'../show/slime_elem_design.png')
