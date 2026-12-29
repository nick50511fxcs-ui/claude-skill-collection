import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/eyes.py').read().split("for n,box,z")[0])
S=Image.new('RGB',(5*250,2*220),(74,92,84))
for i,q in enumerate(['as2','as3','as4','as5','as7','ax2','ax3','ax4','ax5','ax8']):
    m,ox,oy=im('m_titan',q);x,y=i%5*250+150,i//5*220+205;S.paste(m,(x-ox,y-oy));d=ImageDraw.Draw(S);d.rectangle((x-28-2,y-141-2,x-28+2,y-141+2),outline='red')
S.save(B+'big/ax.png')
