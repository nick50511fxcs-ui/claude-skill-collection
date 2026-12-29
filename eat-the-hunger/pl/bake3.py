# 형태 그림을 게임 자료로: 형태마다 색표 하나, 장면마다 [폭,높이,발x,발y,자료]. python3 bake3.py
import sys,os,json
from enc import *
sys.argv=['x'];from an5 import ALL,B,P,clean
from collections import Counter
from cfg import CFG,FACE,EIGHT
from small import small
def warp(m,ang,sx,sy,ox,oy,a=0):
    z=4;M=m.resize((m.width*z,m.height*z),0);R=Image.new('RGBA',(200*z,140*z));px,py=100*z,100*z
    R.paste(M,(px-ox*z,py-oy*z));R=R.rotate(ang,0,center=(px,py-14*z))
    W,H=round(R.width*sx),round(R.height*sy);S=R.resize((W,H),0);T=Image.new('RGBA',R.size);T.paste(S,(round(px-px*sx+a*z),round(py-py*sy)));o=Image.new('RGBA',(200,140));s=T.load();d=o.load()
    for y in range(140):
        for x in range(200):
            c=Counter(s[x*z+i,y*z+j] for i in range(z) for j in range(z)).most_common(1)[0][0]
            if c[3]:d[x,y]=c
    b=o.getbbox();o2=Image.new('RGBA',(200,140));o2.paste(o.crop(b),(b[0],100-(b[3]-b[1])));return o2,100,100
def feet(m):
    b=m.getbbox();q=m.load();X=[x for y in range(b[3]-4,b[3]) for x in range(b[0],b[2]) if q[x,y][3]];return round((min(X)+max(X))/2) if len(X)<30 else (b[0]+b[2])//2
def load(k):
    A=os.path.exists(f'A_{k}_w_8.png') and k not in ('ogre',) and not os.path.exists(f'N_{k}_a_8.png');F={}
    for q in 'wabu':
        for i in range(9):
            f=f'{"A" if A else "N"}_{k}_{q}_{i}.png'
            if os.path.exists(f):F[q+str(i)]=clean(Image.open(f).convert('RGBA'))
    if A:base=clean(Image.open(f'B_{k}.png').convert('RGBA'));fx=feet(base);G={q:(m,fx,88) for q,m in F.items()};G['i']=(base,fx,88)
    else:
        G={}
        for w in 'wa':
            b=Image.open(B(k,w)).convert('RGBA');fx=feet(b)
            if w=='w':G['i']=(b,fx,58)
            for q,m in F.items():
                if (q[0]=='w')==(w=='w'):G[q]=(m,fx,58)
    return G
def SH(k,G):  # 그림자 의태체는 눈이 없다
    if k=='boneknight':
        for m,_,_ in G.values():
            p=m.load()
            for y in range(m.height):
                for x in range(m.width):
                    if p[x,y][3] and p[x,y][2]>p[x,y][0]+35:p[x,y]=(12,10,16,255)
    if k!='shade':return
    for q,(m,_,_) in G.items():
        if q[0]=='a':
            p=m.load()
            for y in range(27,43):
                for x in range(12,27):
                    if p[x,y][3] and (p[x,y][2]>120 or p[x,y][1]>90):p[x,y]=(10,8,14,255)
WC={'werewolf','beast','rocktroll','shade5'}|{'m_'+q for q in 'wolf red black swolf boar tusker lord bat dusk'.split()}
def big(m):
    q=m.load();seen=set();best=[]
    for y in range(m.height):
        for x in range(m.width):
            if (x,y) in seen or not q[x,y][3]:continue
            C=[(x,y)];seen.add((x,y))
            for a,b in C:
                for i in(-1,0,1):
                    for j in(-1,0,1):
                        u=(a+i,b+j)
                        if 0<=u[0]<m.width and 0<=u[1]<m.height and u not in seen and q[u][3]:seen.add(u);C.append(u)
            if len(C)>len(best):best=C
    r=Image.new('RGBA',m.size);o=r.load()
    for u in best:o[u]=q[u]
    return r
def WL(k,G):  # 걷는 동물 위에 떠오른 엉뚱한 연기와 칼을 지운다
    if k not in WC:return
    b=G['i'][0].getbbox();fire=k=='m_red'
    for q in list(G):
        if q[0]!='w':continue
        m,ox,oy=G[q];p=m.load()
        for y in range(m.height):
            for x in range(m.width):
                c=p[x,y]
                if c[3] and (y<b[1]-(4 if fire else 6 if 'bat' in k or 'dusk' in k else 1) or (y<b[1]+(6 if k in('rocktroll','shade5') else 15) and min(c[:3])>205 and k not in('beast',)) or (k=='m_lord' and y<b[1]+9 and min(c[:3])>120) or (k=='m_tusker' and y<b[1]+7 and c[0]>200 and c[1]>90)):p[x,y]=(0,0,0,0)
        G[q]=(big(m),ox,oy)
def BG(k,G):  # 6차: 몸에 붙지 않은 부스러기와, 걷는 동안 머리 위에 뜬 연기를 지운다
    if not CFG.get(k,{}).get('big'):return
    t=G['i'][0].getbbox()[1]
    for q in list(G):
        m,ox,oy=G[q]
        if q[0]=='w':
            p=m.load();puff=k in EIGHT or k in('nightmare','manticore','chimera','centipede','m_yeti','m_golem','m_spider','priest','lich','phantom','bonedragon','direwolf','basilisk','drake','m_lizard','m_ash','m_fhound','hundred','archlich','reaper','thousandhand','walkingtomb','seadragon','lighthouse','maestro','berg')
            for y in range(m.height):
                for x in range(m.width):
                    c=p[x,y]
                    if c[3] and puff and (y<t-1 and not(k in('mirrorlord','calamity') and y>t-3) or (k not in EIGHT and k!='m_yeti' and k!='m_golem' and k!='m_spider' and k not in('priest','bonedragon','seadragon','lighthouse','thousandhand','maestro','walkingtomb','archlich','reaper','berg','direwolf','basilisk','drake','m_lizard','m_ash','m_fhound','hundred') and y<t+10 and min(c[:3])>215 and k not in('phantom','lich'))):p[x,y]=(0,0,0,0)
        G[q]=(m if q[0] in CFG[k].get('kp','') else big(m),ox,oy)
def run(k):
    G=load(k)
    if k in('firstvamp','moonwolf','abyss','bonewarlord','titan','deadking'):
        for j in(1,2,3,4):
            if 'w8' in G:G['w%d'%j]=G['w%d'%(j+4)]
    b,ox,oy=G['i'];SH(k,G);WL(k,G);BG(k,G);sl=CFG.get(k,{}).get('s')
    use=set(CFG[k]['f']) if k in CFG and 'f' in CFG[k] else None
    if not sl:
        G['h']=warp(b,12,1,1,ox,oy,-3);G['d']=warp(b,82,1,1,ox,oy,8);G['b0']=G.get('b0') if 'b1' in G else warp(b,9,1.02,.94,ox,oy,-3);G['b1']=G['b1'] if 'b1' in G else warp(b,-16,1.05,.96,ox,oy,6)
        if CFG.get(k,{}).get('q'):
            f=b.transpose(Image.FLIP_TOP_BOTTOM);h=f.getbbox();g=Image.new('RGBA',b.size);c=f.crop(h);g.paste(c,(h[0],oy-c.height));G['d']=(g,ox,oy)
        G['e0']=warp(b,-20,1.05,.88,ox,oy,2);G['e1']=warp(b,-22,1.06,.8,ox,oy,2)
        if 'b2' in G and 'b8' in G:pass
    return G
def one(k):
    if 1:
        n=0
        try:G=run(k)
        except Exception as e:return k,None,0,'없음 %r'%e
        C=CFG[k];need={'i','h','d','b0','b1','e0','e1'}|{'w%d'%i for i in range(1,9)}
        for key in('1','2','3','u'):
            for t in C.get(key,'').replace('|',' ').split():need.add(t)
        if 'b' in C:
            for t in C['b'].split():need.add(t)
        need={t for t in need if t[0]!='l'}
        F={};fl={}
        for q in need:
            if q in G and G[q]:fl[q]=G[q]
        b=fl['i'][0];bb0=b.getbbox();b=b.crop(bb0);FC=[]
        for W in(24,16):
            if k in FACE:
                x,y=FACE[k] if len(FACE[k])==2 else (FACE[k][1]-bb0[0],FACE[k][2]-bb0[1]);f=b.crop((x-W//2,y-W//2,x-W//2+W,y-W//2+W))
            else:f=small(b,W)
            FC.append(f)
        Pp,M=reduce([flat(m) for m,_,_ in fl.values()]+[flat(f) for f in FC],C.get('n',40))
        for q,(m,ox,oy) in fl.items():
            b=m.getbbox();c=m.crop(b);F[q]=[c.width,c.height,ox-b[0],oy-b[1],rle(flat(c),M)];n+=1
        miss=[q for q in need if q not in F and not(q[0]=='w') and not(C.get('s') and q in('h','d','b0','b1','e0','e1'))]
        r=[hx(Pp),F,{a:C[a] for a in C if a in('1','2','3','u','s','b','z','fly','bob')},[rle(flat(f),M) for f in FC]]
        return k,r,n,miss
if __name__=='__main__':
    from multiprocessing import Pool
    out={};n=0
    with Pool(4) as P:
        for k,r,c,m in P.imap(one,list(CFG)):
            if m:print(k,'빠짐',m)
            if r:out[k]=r;n+=c
    js='// PixelLab으로 만든 형태. {형태:[색표,{장면:[폭,높이,발x,발y,자료]},동작 순서]}\nconst NPD='+json.dumps(out,separators=(',',':'))+';\n'
    open('../proto/npd.js','w').write(js);print(len(out),n,len(js))
