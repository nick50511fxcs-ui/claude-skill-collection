import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,re
B0=ROOT+'';B=B0+'proto80/'
import shutil
for f in('view.js','npl.js','build.py'):shutil.copy(B+f+'.bak101',B+f)
def ed(f,L):
    s=open(B+f).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:90]);s=s.replace(a,b)
    open(B+f,'w').write(s)
D9=[];exec(open(B0+'hr99/put9.py').read().split("ed('build.py'")[0].split('def ed')[0]) if 0 else None
src=open(B0+'hr99/put9.py').read();ns={};calls=[]
exec(src.replace(src[:src.index("ed('build.py'")],''),{'ed':lambda f,L:calls.append((f,L))})
s10=open(B0+'hr99/put10.py').read();exec(s10[s10.index("ed('view.js'"):],{'ed':lambda f,L:calls.append((f,L))})
T=json.load(open(B0+'tz/twa.json'));T0={'ogrelord':[4,42,60,70],'cyclops':[4,62,82,86],'titan':[4,74,92,88]};T0.update(T)
V=[]
for f,L in calls:
    if f=='view.js':V+=L
# view: 궤적은 속성 검격(slashC)으로
out=[]
for a,b in V:
    if a.startswith('(gf?')or a.startswith('[As,Ae')or a.startswith('th=(n===3')or a.startswith('if(n===3?front')or a.startswith('c=hvArcC(q.pl,R'):continue
    if 'const TWA=' in b:
        b=re.sub(r'const TWA=\{.*?\};','const TWA='+json.dumps(T0,separators=(',',':')).replace('"','')+';',b)
        i=b.index('function twArc(');b=b[:i]+"function twSh(k,n){const A=TWA[k];return n===3?[slN(k),Math.round(A[2]*1.05),3,A[1]+2,A[0],A[1]]:[slN(k),Math.round(A[2]*1.14),n===2&&TW2[k]||n+3,Math.round(A[1]*.52)+2,8,Math.round(A[1]*.52)]}\nconst TW2={},slN=k=>SLK[k]||ATK[k][1];function twArc(q,u,front){const p=G.p,[el,R,n,gy,dx,dy]=twSh(p.kind,q.n),c=slashC(el,R,n,Math.min(18,Math.floor(u*12)),gy,twP(),front);x.save();x.translate(Math.round(p.x+q.f*dx),Math.round(p.y-dy-(p.z||0)));x.scale(q.f,1);x.drawImage(c,-(c.width>>1),-(c.height>>1));x.restore()}\n// 처음 휘두를 때 끊기지 않게 쉬는 동안 검격 장면을 한 장씩 미리 그려 둔다\nlet twK='',twI=0;function twWarm(k){if(!TWA[k])return;if(twK!==k+twP()){twK=k+twP();twI=0}if(twI>113)return;const i=twI++,[el,R,n,gy]=twSh(k,1+(i/38|0));slashC(el,R,n,(i%38)>>1,gy,twP(),i&1)}"
    if a=='const g=golI(p);return g?':a='const g=golI(p);if(n&&hasN';b=b.replace('const g=golI(p);return g?','const g=golI(p);if(n&&hasN')
    b=b.replace("if(q.n===2){for(let i=0;i<6+w*4;i++){const a=Math.random();bits.push({x:p.x+q.f*(A[3]*(.95-a*.5)),y:Y+Math.random()*6-3,z:6+a*30,vx:-q.f*(10+Math.random()*30),vy:0,vz:90+w*16+Math.random()*60,","if(q.n<3){const D=q.n===1?1:-1;for(let i=0;i<6+w*4;i++){const a=Math.random();bits.push({x:p.x+q.f*(A[3]*(.95-a*.5)),y:Y+Math.random()*6-3,z:10+a*A[1]*.6,vx:D*q.f*(40+w*10+Math.random()*60),vy:(Math.random()-.5)*20,vz:20+Math.random()*50,")
    out.append((a,b))
ed('view.js',out)
ed('view.js',[("function atkDraw(){const p=G.p;","function atkDraw(){const p=G.p;if(!atq.length)twWarm(p.kind);"),("if(q.st==='S'||q.st==='C'){if(u<1)hvArc(q,u,1);continue}","if(q.st==='S'||q.st==='C'){if(u<(TWA[p.kind]?1.58:1))hvArc(q,u,1);continue}"),
("u>=0&&u<1&&(q.st==='S'||q.st==='C'))hvArc(q,u,0)","u>=0&&u<(TWA[p.kind]?1.58:1)&&(q.st==='S'||q.st==='C'))hvArc(q,u,0)")])
s=open(B+'view.js').read();k=open(B0+'draft79/slash.js').read();assert s.count('const HVN=12;')==1;s=s.replace('const HVN=12;','/*SL<*/'+k+'/*SL>*/\nconst HVN=12;');open(B+'view.js','w').write(s)
gm=open(B+'game.js').read();o7='swordsman:1}'
if 'swordsman:1,reaper:1' not in gm:assert gm.count(o7)==1;open(B+'game.js','w').write(gm.replace(o7,'swordsman:1,reaper:1,shadowlord:1,marshal:1,nightreaper:1,bonewarlord:1,ruingod:1,deathself:1}'))
ed('npl.js',[("if(m==='a1')return at('1',3,10);","if(m==='a1')return at('1',3,10);if(m==='a1c')return at(NPD[k][2]['1c']?'1c':'1',3,10);")])
b=open(B+'build.py').read();n=b.count("+r('bsm2.js')+");print('bsm2',n);assert n==1;open(B+'build.py','w').write(b.replace("+r('bsm2.js')+","+r('bsm2.js')+r('two2.js')+"))
Q=json.load(open(B0+'tz/out.json'));old=open(B0+'draft79/two2.js').read();m=re.search(r'const Q=(\{.*\});for',old,re.S);O=json.loads(m.group(1))
for k in O:Q[k]=O[k]+['']
OL=json.load(open(B0+'tz/old.json'))
for k in Q:
    S=Q[k][1]
    if S.pop('sd',0):continue
    S.pop('1',0);S.pop('1c',0);S.pop('2',0);o=OL[k]['seq']
    if S.get('3','').startswith('Yb Ya'):S['3']='Ya '+S['3'][3:]
    if o['2'].split()[-1]==o['1'].split()[-1]:
        l,r=[v.split() for v in o['1'].split('|')];S['2']=f"{r[-1]} {r[-1]} {r[0]}|{l[-1]} {l[-2]} {l[-3]} {l[-3]} {l[-3]}"
open(B+'two2.js','w').write('// 양손 무기 주인공의 온몸으로 휘두르는 동작: 1타는 뒤에서 넘겨 내려치고, 2타는 아래에서 올려 치고, 마무리는 머리 위에서 내려찍는다\n{const Q=%s;for(const n in Q){const D=NPD[n];if(Q[n][2]){D[0]+=Q[n][2];}Object.assign(D[1],Q[n][0]);Object.assign(D[2],Q[n][1])}}\n'%json.dumps(Q,separators=(',',':'),ensure_ascii=False))
