import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import re
p=ROOT+'bs/cap.js';t=open(p).read()
t=t.replace("N=4,W=480,H=300","N=3,W=600,H=450").replace("g.drawImage(cv,0,0,cv.width,cv.height,X,Y,W,H)","{const s0=cv.width/384,cx=Math.max(0,Math.min(184,e.x-__t.cam-100)),cy=48;g.drawImage(cv,cx*s0,cy*s0,200*s0,150*s0,X,Y,W,H)}").replace("Y+70","Y+16")
open(ROOT+'bs/capz.js','w').write(t)
