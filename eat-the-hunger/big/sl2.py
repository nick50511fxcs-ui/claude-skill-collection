import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import re
s=open(ROOT+'big/sl1.py').read().split("if __name__=='__main__'")[0];exec(s)
Z=' The whole creature fits inside the frame with empty margin on every side.'
P['rot']='Colossal swamp slime overlord: a towering hunched mass of thick toxic lime green ooze curling forward to the right like a breaking wave, dripping, lower half deep violet sludge spreading into root-like tentacles. One huge horned beast skull half swallowed at the front as its crest, a few small skulls, a rusty axe, a broken sword and a spear embedded in its back. The ooze itself has no eyes and no face.'+Z
P['lava']='Colossal living lava wave monster: a huge curling tidal wave of blazing orange and yellow molten magma rearing up and crashing forward to the right, its whole back and crest armored with black cracked obsidian plates and jagged spikes like a dragon spine, glowing cracks. A giant charred horned dragon skull is swallowed at the curling front of the wave, blackened ribs and a half-melted greatsword stick out of its back, thick lava tentacles grip the ground. The lava itself has no eyes and no face.'+Z
P['elem']='Grand elemental spirit giant made only of living elements, no body, no head, no face: broad hollow storm vortex torso of dark teal wind with a blazing white core inside, one enormous arm of roaring orange fire with a clenched flame fist swung forward to the right, the other enormous arm of cracked brown boulders with a stone fist, below the torso a narrow spiralling blue waterspout tornado tapering to a sharp point, white foam spirals, no fish tail, no fins. Heavy powerful top-heavy silhouette, hovering, three-quarter view facing right.'+Z
b0=bal();J=[('rot',21,120,108),('lava',21,136,124),('lava',33,136,124),('elem',21,128,128),('elem',33,128,128)]
par([lambda j=j:mk(*j) for j in J],5);print(b0,'→',bal())
S=Image.new('RGB',(5*290,280),(74,84,80))
for i,(k,s,w,h) in enumerate(J):
    try:q=Image.open(D+f'sl_{k}{s}_0.png').convert('RGBA');print(k,s,q.size,q.getbbox());q=q.resize((q.width*2,q.height*2),0);S.paste(q,(i*290+5,270-q.height),q)
    except Exception as e:print(k,s,e)
S.save(D+'sl2.png')
