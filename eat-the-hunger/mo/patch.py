import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import shutil,subprocess
B=ROOT+'';S=B+'proto/';D=B+'proto_m/'
def sub(f,L):
    s=open(S+f).read()
    for a,b in L:assert s.count(a)==1,(f,s.count(a),a[:60]);s=s.replace(a,b)
    open(D+f,'w').write(s)
open(D+'npd10.js','w').write(open(S+'npd10.js').read()+'\n'+open(B+'mo/npm.js').read())
sub('npl.js',[("if(k==='titan'&&/^a[123]$/.test(m)&&i<(m==='a3'?7:3))return titUp(m==='a3'?i/6:i/2);","")])
sub('game.js',[("const HVY={ogre:1,titan:2,worldgiant:3}","const HVY={ogre:1,titan:2,worldgiant:3,swordsman:1,demonking:1}")])
# 몸이 스스로 젖히고 내딛으니 통째로 기울이는 것은 크게 줄인다
sub('view.js',[("const HVC=(k,pl)=>{","const HVC=(k,pl)=>{if(k==='demonking')return['#f0d8ff','#c07cff','#7a34d8'];"),("const q=snap?1:1-Math.exp(","if(/^(titan|swordsman|demonking)$/.test(p.kind)){L*=.22;sx=1+(sx-1)*.4;sy=1+(sy-1)*.4}const q=snap?1:1-Math.exp("),("f:q.f,L:-.12,t0","f:q.f,L:/^(titan|swordsman|demonking)$/.test(p.kind)?0:-.12,t0"),("L:.1+.05*w,t0","L:/^(titan|swordsman|demonking)$/.test(p.kind)?0:.1+.05*w,t0")])
print(subprocess.run('cd '+D+' && python3 -W ignore build.py && python3 chk.py',shell=True,capture_output=True,text=True).stdout[-300:])
