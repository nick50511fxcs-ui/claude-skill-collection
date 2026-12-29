# python3 shc.py 꼬리표 형태.. → _cp.png : 형태마다 걷기 6, 공격 12, 스킬 9
import sys,json,base64,io
from PIL import Image,ImageDraw
T,KS=sys.argv[1],sys.argv[2:];w,h=170,120;im=lambda s:Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB').resize((w,h),0)
S=Image.new('RGB',(10*w,len(KS)*3*h));g=ImageDraw.Draw(S)
for r,k in enumerate(KS):
    L=json.load(open(f'cp/{T}_{k}.json'));W=[s for t,s in L if t=='걷기'];A=[s for t,s in L if t=='기본 공격'];U=[s for t,s in L if t=='고유 스킬']
    for q,(X,n,st) in enumerate(((W,10,2),(A,10,4),(U,10,max(1,len(U)//10)))):
        for i in range(n):
            if i*st<len(X):S.paste(im(X[i*st]),(i*w,(r*3+q)*h))
    g.text((4,r*3*h+4),k,fill=(255,255,0))
S.save('_cp.png');print(S.size)
