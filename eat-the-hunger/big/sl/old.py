# 이미 게임에 있던 공격, 고유 스킬 장면 고치기: 눈처럼 보이는 것 지우기, 배 속 구슬 되살리기. fixed() → {형태:{장면:배열}}
import subprocess
from fix import *
L={'rotqueen':'A3 A4 A5 A6 A7 A8 U1 U2 U3 U4 U5','livingnest':'U3 U4 U5 U6 U7','elementmother':'U1 U2 U6 U7 U8','lavasea':'u2','stormeye':'U8','sunslime':'U4 U5','gem':'A5 A6 A7 A8','acid':'A6 A7 A8'}
XK=['sunslime','gem','acid']  # 지난번 24종 가운데 눈처럼 보이는 점이 남은 것
PCH="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~";MK='\n// 슬라임 18종(v80)'
def load():
    Q={k:v.split() for k,v in L.items()};p=H+'proto79/'
    o=json.loads(subprocess.run(['node','-e',"const fs=require('fs'),vm=require('vm'),c=vm.createContext({});vm.runInContext(['npd','npd8','npd9','npd10','npm','npb'].map(f=>fs.readFileSync(f+'.js','utf8').split(%s)[0]).join('\\n')+';this.N=NPD',c);c.P=%s;const o={};for(const[k,L]of Object.entries(%s)){o[k]={};for(const s of L){const r=c.N[k][1][s],P=c.N[k][0],q=[];for(const t of r[4].matchAll(/(\\D)(\\d*)/g)){const v=c.P.indexOf(t[1]);for(let i=0;i<(+t[2]||1);i++)q.push(v?'#'+P.substr(v*6-6,6):null)}o[k][s]={w:r[0],h:r[1],ox:r[2],oy:r[3],c:q}}}console.log(JSON.stringify(o))"%(json.dumps(MK),json.dumps(PCH),json.dumps(Q))],cwd=p,capture_output=True,check=True).stdout)
    R={}
    for k,F in o.items():
        R[k]={}
        for s,f in F.items():
            a=Image.new('RGBA',(80,80));a.paste(im(f),(36-f['ox'],74-f['oy']));R[k][s]=np.array(a)
    return R
def eye(a):
    r,g,b,al=ch(a);G=(al>0)&(g>r+45)&(g>b+45);y,x=[int(round(v.mean())) for v in np.nonzero(G)];o=nd.binary_erosion(np.pad(al>0,1),K8,iterations=2)[1:-1,1:-1]
    M=box(x-8,y-12,x+9,y-4)&(al>0)&~nd.binary_dilation(G,K8)&(((r>g+12)&(b>g-5))|(r+g+b<300))&o;return fill(a,M)
def nest(a,s):
    r,g,b,al=ch(a);on=al>0;wt=on&(a[...,:3].min(-1)>150)&(g>200);ys=np.nonzero(on)[0];my=np.median(ys)
    if s=='U4':e=wt&box(0,int(ys.min())+10,80,int(ys.min())+20);a[e,:3]=(236,72,184);wt&=~e
    core=nd.binary_opening(np.pad(on,8),np.hypot(*np.mgrid[-7:8,-7:8])<7.4)[8:-8,8:-8];L_,c=nd.label(on&~core,K8)
    for j in range(1,c+1):
        if np.nonzero(L_==j)[0].mean()<my-4:a[L_==j]=0
    fill(a,wt&core&box(0,0,80,int(ys.min())+22)&~((r>200)&(b>g+20)));a=big(a);e=outline(a);a[e,:3]=INK;return a
def belly(a):
    F=ld('elementmother_0');al=F[...,3]>0;dk=al&(F[...,:3].max(-1)<75)&box(27,54,46,70);q=np.zeros((80,80),bool)
    for y in np.nonzero(dk.any(1))[0]:x=np.nonzero(dk[y])[0];q[y,x.min():x.max()+1]=1
    p=F.copy();p[~q]=0;c0=np.nonzero(F[bot(F)-1,:,3])[0].mean();c1=np.nonzero(a[bot(a)-1,:,3])[0].mean();p=mv(p,int(round(c1-c0)),bot(a)-bot(F));put(a,p);return a
def fixed():
    R=load()
    for s,a in R['rotqueen'].items():R['rotqueen'][s]=eye(a)
    for s,a in R['livingnest'].items():R['livingnest'][s]=nest(a,s)
    for s,a in R['elementmother'].items():R['elementmother'][s]=belly(a)
    a=R['lavasea']['u2'];r,g,b,al=ch(a);Bx=box(46,54,56,68);a[Bx&(al>0)&((g<75)|(r<120))]=0
    a=R['stormeye']['U8'];r,g,b,al=ch(a);M=(al>0)&(a[...,:3].min(-1)>190)&box(24,26,52,50);M=nd.binary_dilation(M,K8)&(al>0)&box(24,26,52,50)&((a[...,:3].min(-1)>90));fill(a,M);r,g,b,al=ch(a);fill(a,(al>0)&box(26,28,48,46)&(b<r+28)&(a[...,:3].max(-1)>60)&(r<190))
    for s,a in R['sunslime'].items():
        r,g,b,al=ch(a);M=(al>0)&(a[...,:3].min(-1)>150);cy,cx=[int(round(v.mean())) for v in np.nonzero(al>0)];fill(a,M);Y,X=np.mgrid[:80,:80]
        for rr,c in((7,(255,224,77)),(5,(255,255,255))):a[abs(X-cx)*1.25+abs(Y-cy)<=rr,:3]=c
    for s,a in R['gem'].items():
        r,g,b,al=ch(a);on=al>0;o=nd.binary_erosion(np.pad(on,1),K8)[1:-1,1:-1];y1=bot(a);M=on&(r<70)&(g<110)&box(0,y1-14,80,y1-4)&o;Lb,c=nd.label(M,K8);X0=np.nonzero(on[y1-6])[0]
        for j in range(1,c+1):
            q=Lb==j;x=np.nonzero(q)[1]
            if x.min()>X0.min()+2 and x.max()<X0.max()-1 or q.sum()>5:fill(a,q&box(X0.min()+2,0,X0.max()-1,80))
    for s,a in R['acid'].items():
        r,g,b,al=ch(a);on=al>0;y,x=np.nonzero(on);o=nd.binary_erosion(np.pad(on,1),K8,iterations=2)[1:-1,1:-1];M=on&o&(g<140)&(r<90)&box(0,y.min()+10,x[y<y.min()+16].max()-1,y.max()-3);fill(a,nd.binary_dilation(M)&on&o&(r<110))
    return R
if __name__=='__main__':
    R=fixed();q=[(k,s,a) for k,F in R.items() for s,a in F.items()];Z=4;C=8;S=Image.new('RGB',(C*240,-(-len(q)//C)*320),(70,84,78));g=ImageDraw.Draw(S)
    for j,(k,s,a) in enumerate(q):
        m=Image.fromarray(a).crop((6,0,66,80)).resize((240,320),0);x,y=j%C*240,j//C*320;S.paste(m,(x,y),m);g.text((x+3,y+2),k+' '+s,font=FN,fill=(255,255,0))
    S.save('_z1.png')
