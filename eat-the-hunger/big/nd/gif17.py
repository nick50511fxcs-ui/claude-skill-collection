# 새 몸 17종을 필드 몬스터 옆에서: python3 gif17.py 출력 제목 형태:이름,..
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import json,base64,io,sys,os
from PIL import Image,ImageDraw,ImageFont
S=ROOT+'';f1=ImageFont.truetype(S+'font/package/dist/Galmuri11.ttf',12)
im=lambda s:Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')
o,K=sys.argv[1],[q.split(':') for q in sys.argv[2].split(',')];X0,Y0,W,H=8,27,164,111;Z=2;T=22;C=3;R=-(-len(K)//C)
D=[];
for k,n in K:
    d=json.load(open(f'cp/n_{k}.json'));B={}
    for i,(t,s) in enumerate(d):B.setdefault(t.split()[0],[]).append(s)
    u=B['u'];u=[u[int(i*len(u)/26)] for i in range(26)]
    D.append([('서 있기',s) for s in B['i'][:4]]+[('걷기',s) for s in B['w']]+[('평타',s) for s in B['a'][:36]]+[('고유 스킬',s) for s in u]+[('포식',s) for s in B['e'][:16]])
fr=[];du=[]
for i in [v for v in range(min(map(len,D))) if 20<=v<56 or v%2==0]:
    I=Image.new('RGB',(C*(W*Z+4),R*(H*Z+T+4)),(22,24,30));g=ImageDraw.Draw(I)
    for j,((k,n),d) in enumerate(zip(K,D)):
        x,y=j%C*(W*Z+4),j//C*(H*Z+T+4);t,s=d[i];m=im(s);I.paste(m.crop((X0*2,Y0*2,(X0+W)*2,(Y0+H)*2)),(x,y+T));g.text((x+6,y+5),n,font=f1,fill=(255,224,130));g.text((x+W*Z-62,y+5),t,font=f1,fill=(150,220,190))
    fr.append(I);du.append(60 if D[0][i][0]=='평타' else 110)
# 색판: 주인공 몸 둘레에서 150색, 화면 전체에서 100색
hs=[];big=[]
for i in range(0,len(fr),4):
    big.append(fr[i].resize((fr[i].width//2,fr[i].height//2),0))
    for j in range(len(K)):
        x,y=j%C*(W*Z+4),j//C*(H*Z+T+4)+T;hs.append(fr[i].crop((x+96,y+60,x+224,y+196)).resize((64,68),0))
def pl(L,n):
    w,h=L[0].size;P=Image.new('RGB',(w,h*len(L)))
    for i,m in enumerate(L):P.paste(m,(0,i*h))
    return P.quantize(n,method=Image.Quantize.MAXCOVERAGE).getpalette()[:n*3] if n>100 else P.quantize(n,method=Image.Quantize.MEDIANCUT).getpalette()[:n*3]
pal=Image.new('P',(1,1));v=pl(hs,155)+pl(big,100);pal.putpalette(v+[0]*(768-len(v)))
q=[f.quantize(palette=pal,dither=0) for f in fr]
q[0].save(o,save_all=True,append_images=q[1:],duration=du,loop=0,optimize=False);fr[34].save(o+'.png');print(os.path.getsize(o)//1024,'KB',len(q),fr[0].size)
