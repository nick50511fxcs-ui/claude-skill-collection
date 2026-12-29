import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import re,subprocess
s=open('index.html',encoding='utf8').read()
L=re.findall(r'<script[^>]*>(.*?)</script>',s,re.S)
open(ROOT+'chk.js','w').write(max(L,key=len))
r=subprocess.run(['node','--check',ROOT+'chk.js'],capture_output=True,text=True)
e=r.stderr.split('\n');print('문법 정상' if r.returncode==0 else '\n'.join(x[:200] for x in e[-9:]))
