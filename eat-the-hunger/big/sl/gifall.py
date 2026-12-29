from lib import *
N=json.load(open(H+'big/ntier.json'));A=json.load(open(D+'_seq79.json'));B=json.load(open(D+'_seq80.json'));Z=2;CW,CH=306,176;NC=5
def ims(o):
    L=[]
    for w,h,ox,oy,c in o[0]:
        a=np.zeros((h*w,4),np.uint8)
        for i,v in enumerate(c):
            if v:a[i]=[int(v[j:j+2],16) for j in(1,3,5)]+[255]
        L.append((Image.fromarray(a.reshape(h,w,4)).resize((w*Z,h*Z),0),ox*Z,oy*Z))
    return L
T=len(B['mirror'][1]);S={k:(ims(A[k]),A[k][1],ims(B[k]),B[k][1]) for k in K};fr=[];nr=-(-len(K)//NC)
for t in range(T):
    im=Image.new('RGB',(NC*CW,nr*CH),(46,58,50));g=ImageDraw.Draw(im)
    for j,k in enumerate(K):
        x,y=j%NC*CW,j//NC*CH;a,sa,b,sb=S[k];c=Image.new('RGB',(CW,CH),(46,58,50) if (j%NC+j//NC)%2 else (52,66,57))
        for L,s,cx in((a,sa,66),(b,sb,206)):
            m,ox,oy=L[s[t]];c.paste(m,(cx-ox,CH-10-oy),m)
        d=ImageDraw.Draw(c);d.rectangle((0,0,CW,19),fill=(24,28,30));d.text((6,2),f'{N[k][1]}차 {N[k][0]}',font=FN,fill=(255,225,120));d.text((CW-92,2),'이전 → 지금',font=FN,fill=(150,200,180));im.paste(c,(x,y))
    j=len(K);x,y=j%NC*CW,j//NC*CH;g.text((x+20,y+60),'걷기' if t<36 else '공격 한 번' if t<46 else '공격 두 번' if t<56 else '공격 세 번(마무리)' if t<70 else '서 있기',font=ImageFont.truetype(FN.path,32),fill=(255,240,190));fr.append(im.quantize(255,method=Image.Quantize.FASTOCTREE,dither=0))
o=H+'슬라임18종_이전과지금.gif';fr[0].save(o,save_all=True,append_images=fr[1:],duration=[66]*(T-1)+[500],loop=0);print(os.path.getsize(o)/1e6,T,fr[0].size)
for t in(8,41,60):fr[t].convert('RGB').save(f'{D}_gg{t}.png')
