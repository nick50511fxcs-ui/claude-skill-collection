import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,numpy as np
from PIL import Image,ImageDraw,ImageFont
from cnt import tot,R,M
from cs import uniq,arr
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',n)
A,U=tot['1'][0],tot['u'][0];K=sorted(set(A)|set(U),key=lambda k:R[k]['tier']);Z=[k for k in dict.fromkeys(tot['1'][1]+tot['u'][1])]
CW=66;W=4;colw=490;rows=(len(K)+W-1)//W;im=Image.new('RGB',(W*colw+10,rows*76+92),(24,20,30));g=ImageDraw.Draw(im)
g.text((14,10),f'몸이 거의 움직이지 않는 형태 {len(K)}종 (기본 공격 {len(A)}, 고유 스킬 {len(U)})',font=F(26),fill=(255,216,74));g.text((14,50),'각 줄: 가만히 / 기본 공격 당길 때, 때릴 때 / 고유 스킬 당길 때, 때릴 때.  빨간 바탕이 고칠 동작입니다.',font=F(17),fill=(210,204,218))
def pic(k,f,x,y,bg):
    g.rectangle([x,y,x+CW-3,y+71],fill=bg)
    if f not in R[k]['fr']:return
    a,ox,oy=arr(R[k]['fr'][f]);h,w=a.shape[:2];p=np.zeros((h,w,4),np.uint8);p[...,:3]=a[...,:3];p[...,3]=a[...,3]*255;c=Image.new('RGBA',(CW-3,72));c.paste(Image.fromarray(p,'RGBA'),(28-ox,68-oy));im.paste(c,(x,y),c)
for j,k in enumerate(K):
    X=10+(j//rows)*colw;Y=88+(j%rows)*76;d=R[k];g.text((X,Y+8),f"{d['tier']}차",font=F(14),fill=(170,160,184))
    n=d['name'];g.text((X,Y+26),n[:7],font=F(17),fill=(245,240,232));g.text((X,Y+46),n[7:],font=F(17),fill=(245,240,232))
    x=X+130;pic(k,'i',x,Y,(58,54,68))
    for a,L in(('1',A),('u',U)):
        q=d['q'].get(a) or [[],[]];w=[f for f in uniq(q[0]) if f!='i'];s=[f for f in uniq(q[1]) if f!='i'];bg=(116,52,50) if k in L else (48,58,74)
        for f in((w or s or ['i'])[-1],(s or w or ['i'])[0]):x+=CW;pic(k,f,x,Y,bg)
im.save(ROOT+'hv/still_list.png');print(im.size,len(K),Z)
