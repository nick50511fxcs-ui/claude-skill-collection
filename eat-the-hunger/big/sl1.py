import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import sys;exec(open(ROOT+'cs9/s0.py').read())
D=ROOT+'big/'
X=' Ornate dark fantasy pixel art monster, bold thick black outline, rich 5-tone cel shading, very strong two-color contrast, sharp glossy highlights, dense detail, menacing silhouette, full body, transparent background, no ground, no shadow, no text.'
P={'rot':'Colossal swamp slime overlord that has devoured an army: a towering hunched mass of thick toxic lime green ooze leaning forward to the right like a breaking wave, its lower half deep violet sludge spreading into long root-like tentacles. A huge antlered beast skull is half swallowed as its crest, several smaller skulls, a broken spear, a rusty axe and a ribcage are embedded in the ooze, slime strings hang between the antlers. The slime itself has no eyes, no mouth, no face.',
'lava':'Colossal lava slime fortress: a towering mountain of black cracked obsidian armor plates jutting up like jagged spires, blazing orange and yellow molten magma pouring between the plates and flowing into thick lava tentacles at the base. Charred giant ribs, a half-melted greatsword and a horned dragon skull are embedded in the crust. Leaning forward to the right. The slime itself has no eyes, no mouth, no face.',
'elem':'Grand elemental spirit made only of living elements, no human body: a floating giant whose torso is a hollow spinning storm vortex of teal wind with a glowing core inside, one huge arm of roaring orange fire ending in a flame fist, the other massive arm of floating broken rocks forming a stone fist, lower body a twisting blue water tail tapering to a point, crackling light between the parts. No head, no face. Dynamic three-quarter view facing right.'}
def mk(k,s,W=144,H=144):
    r=call('POST','/create-image-pixen',{'description':P[k]+X,'image_size':{'width':W,'height':H},'no_background':True,'seed':s,'outline':'single color black outline','detail':'highly detailed'})
    i=r.get('image')
    if not i:
        q=wait(D+f'sl_{k}{s}',r);print(k,s,q);return
    b=base64.b64decode(i['base64'].split(',')[-1])
    try:m=Image.open(io.BytesIO(b)).convert('RGBA')
    except Exception:m=Image.frombytes('RGBA',(W,H),b)
    m.save(D+f'sl_{k}{s}_0.png')
if __name__=='__main__':
    b0=bal();par([lambda k=k,s=s:mk(k,s) for k in P for s in(5,12)],6);print(b0,'→',bal())
    S=Image.new('RGB',(4*300,3*300),(74,84,80))
    for j,(k,c) in enumerate((('rot','rotbog'),('lava','lavasea'),('elem','elemental'))):
        for i,f in enumerate((f'cur_{c}',f'sl_{k}5_0',f'sl_{k}12_0')):
            try:q=Image.open(D+f+'.png').convert('RGBA');q=q.resize((q.width*2,q.height*2),0);S.paste(q,(i*300+max(0,(300-q.width)//2),j*300+300-min(300,q.height)),q)
            except Exception as e:print(f,e)
    S.save(D+'sl1.png')
