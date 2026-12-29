import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import re
r=lambda f:open(f).read()
nm=lambda s:re.sub(r"^if\(typeof module.*$","",s,flags=re.M)
lic=r('../pixelfx/LICENSE').strip().replace('*/','* /')
fx='/* pixelfx 이펙트\n'+lic+'\n*/\n'+r('fx.js').split('\n',1)[1]+'\n'+r('fx2.js')+r('fx3.js')+r('fx7.js')+r('fx8.js')+r('fx9.js')+r('fx10.js')+r('bfx.js')+r('bfx2.js')+r('bfx3.js')
import subprocess as _sp
def np(): # 그림 자료를 합치고 안 쓰는 옛 그림을 뺀다
    print(_sp.run(['node','npflat.js'],check=True,capture_output=True,text=True).stdout.strip())
    return 'const NPD={};\n'+r('np_all.js')+r('hro2.js')+r('bsm2.js')+r('two2.js')+r('slm2.js')+r('cs9d.js')+[l for l in r('fst.js').split('\n') if l.startswith('const ELPT')][0]+'\n'+[l for l in r('npal.js').split('\n') if l.startswith('const ALPT')][0]+'\n'
js=fx+'(()=>{'+nm(r('sprites.js'))+r('sli4.js')+r('slime.js')+r('ske4.js')+r('skel.js')+nm(r('hydra.js'))+nm(r('gob3.js'))+r('gob4.js')+';Object.assign(window,{slimeR,skelR,gobM,slimeM,skelM,hydHead,hydSeg,hydBody,hydStump,HYG,HYB,HYR,sheet,design,wolf,slimeS,bat,boar,lord,FR,LINE})})();\n'+nm(r('prey.js'))+nm(r('fun.js'))+nm(r('nite.js'))+nm(r('game.js'))+'\n'+np()+'\n'+r('view.js').replace('/*FX4*/',r('mark.js')+r('spirit.js')+r('fx4.js')+r('fx5.js')+r('bv.js').replace('/*HNECK*/',r('hneck.js'))+r('bsd.js')+r('bsz.js')+r('fx6.js')+r('alp.js')+r('fx7v.js')+r('fx8v.js')+r('fx9v.js')+r('fx10v.js').replace('/*BLY*/',r('bly10.js'))+r('preyv.js')+r('duov.js')+r('bsfx.js')+r('talk.js')+r('fles.js')+r('cut9.js')+r('brkv.js')+r('ult.js')+r('evt9.js')+r('fkv.js')+r('dex.js')+r('road.js')+r('moon.js')+r('tip.js')+r('guide.js')+r('tale.js')+r('nitev.js')+r('cloud.js')).replace('/*BG*/',r('bg.js')).replace('/*SFX*/',r('sfx.js')+r('bgm.js')).replace('/*ICONS*/',r('pic.js')+r('ttl.js')+r('icons.js')+r('prey_ic.js')+r('icfork.js')).replace('/*NPL*/',nm(r('npl.js'))+r('npx.js')+r('bsx.js')+r('bsy.js')+nm(r('aura.js'))+r('hl.js')).replace('/*UI*/',r('ui.js')).replace('/*FUNV*/',r('funv.js')+r('funu.js'))
assert '</script' not in js
import subprocess,base64
from fontTools.ttLib import TTFont
F='../font/package/dist/';chars=''.join(sorted(set(r('view.js')+r('fx4.js')+r('ui.js')+r('game.js'))|set(r('bly10.js')+r('fun.js')+r('nite.js')+r('nitev.js')+r('funv.js')+r('funu.js')+r('fx5.js')+r('fx6.js')+r('alp.js')+r('fx7v.js')+r('fx8v.js')+r('fx9v.js')+r('fx10v.js').replace('/*BLY*/',r('bly10.js'))+r('prey.js')+r('preyv.js')+r('duov.js')+r('bsfx.js')+r('ult.js')+r('evt9.js')+r('fkv.js')+r('dex.js')+r('road.js')+r('moon.js')+r('tip.js')+r('guide.js')+r('tale.js')+r('cloud.js')+r('talk.js')+r('fles.js')+r('cut9.js')+r('brkv.js'))|set(map(chr,range(32,127)))));chars=''.join(c for c in chars if c>=' ')
css='/* Galmuri: '+str(TTFont(F+'Galmuri11.ttf')['name'].getDebugName(0))+'. SIL Open Font License 1.1, https://openfontlicense.org (subset) */'
for n,f in(('G11','Galmuri11'),('G7','Galmuri7')):
    subprocess.run(['pyftsubset',F+f+'.ttf','--text='+chars,'--flavor=woff2','--output-file='+ROOT+'font/'+n+'.woff2'],check=True)
    css+="@font-face{font-family:"+n+";src:url(data:font/woff2;base64,"+base64.b64encode(open('../font/'+n+'.woff2','rb').read()).decode()+") format('woff2')}"
open('index.html','w').write(r('page.src.html').replace('/*FONT*/',css).replace('/*JS*/',js))
