# 얼굴이 따로 없는 형태(슬라임, 성, 새떼 등)의 얼굴 아이콘을 몸 전체를 줄인 그림으로 바꾼다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
from enc import *
import json,re,subprocess,sys
exec(open('small.py').read())
B=ROOT+'proto79/'
PCH=re.search(r'PCH="([^"]*)"',open(B+'pic.js').read())
t=open(B+'np_all.js').read();N=json.loads(t[t.index('Object.assign(NPD,')+18:t.rindex(');')])
ch=PCH.group(1)
L='obsidian sunslime stormeye plaguemother livingnest crystalfort walkingtomb lavasea thundersea rotqueen slimecity bonefort bonestorm elementmother swarmhand mimicgod deepslime graveyard lastbier lifesea coverall volcano thunderhead rotbog thousand nightmare calamity mimicking'.split()
def dec(k):
    P=N[k][0];w,h,ox,oy,r=N[k][1]['i'];im=Image.new('RGBA',(w,h));q=[]
    for m in re.finditer(r'(\D)(\d*)',r):
        v=ch.find(m[1]);q+=[tuple(int(P[v*6-6+j:v*6-4+j],16) for j in(0,2,4))+(255,) if v>0 else (0,0,0,0)]*int(m[2] or 1)
    im.putdata(q[:w*h]);return im
F={};T=Image.new('RGB',(14*100,((len(L)+13)//14)*150),(43,58,64))
for i,k in enumerate(L):
    m=dec(k);b=m.getbbox();c=m.crop(b)
    if k in('nightmare','calamity'): # 머리 쪽 절반
        c=c.crop((c.width//3 if k=='nightmare' else 0,0,c.width,int(c.height*(.62 if k=='calamity' else .7))))
    a=small(c,24);s=small(c,16)
    def pk(z):
        f=flat(z);P,M=reduce([f],24);return[hx(P),rle(f,M)]
    F[k]=[pk(a),pk(s)]
    x,y=i%14*100,i//14*150;T.paste(a.resize((96,96),0),(x,y),a.resize((96,96),0));T.paste(s.resize((48,48),0),(x,y+98),s.resize((48,48),0))
T.save('../fcx.png')
s=open(B+'icons.js').read()
if 'var DRF=' in s:
    m=re.search(r'// 화산룡 얼굴.*?\nvar DRF=(.*?);\n',s,re.S);F['m_dragon']=json.loads(m[1]);s=s[:m.start()]+"// 따로 만든 얼굴: 화산룡, 그리고 얼굴이 없어 몸 전체를 줄여 쓰는 형태\nvar FCX="+json.dumps(F,separators=(',',':'))+";\n"+s[m.end():]
    a="(id==='m_dragon'?ICO['f'+id+W]=((q,n)=>toCv(unR(q[1],q[0]),n,n))(W>16?DRF[0]:DRF[1],W>16?24:16):0)"
    assert s.count(a)==1;s=s.replace(a,"(FCX[id]?ICO['f'+id+W]=((q,n)=>toCv(unR(q[1],q[0]),n,n))(FCX[id][W>16?0:1],W>16?24:16):0)")
else:
    m=re.search(r'var FCX=(.*?);\n',s);O=json.loads(m[1]);F['m_dragon']=O['m_dragon'];s=s[:m.start()]+"var FCX="+json.dumps(F,separators=(',',':'))+";\n"+s[m.end():]
open(B+'icons.js','w').write(s);print(len(json.dumps(F)))
