from sty import *
import os,sys
A=[('nr:hunt',['black shadow monster with two glowing purple eyes','dark ghost reaching with long black claws, purple eyes','black smoke creature with a wide grin','hooded black shadow figure with purple eyes','pair of glowing purple eyes above a black claw hand']),
('nr:dark',['small yellow candle glowing in a black circle','old iron lantern with yellow light','two glowing yellow eyes in a black cloud','half covered purple moon behind black clouds']),
('nr:heir',['orange flame passing between two hands','red monster fist with a rising orange arrow','golden flame crown above a skull','two orange flames, small one feeding a big one']),
('nr:bowl',['two monster skulls crashing together with yellow impact star','round grey boulder knocking down bones','two red fists colliding with yellow spark','green slime bumping a blue slime with yellow star']),
('past',['black mirror with a purple horned reflection','purple ghost twin behind a green goblin head','purple tinted goblin king skull with white eyes']),
('nr:quake',['cracked brown ground with a big fissure','stone slab breaking in half with dust','red cracked earth with falling rocks']),
('st:whelp',['green goblin kid head with big pointy ears','small green goblin child sitting, long ears','smiling green goblin baby face']),
('st:maw',['giant purple mouth full of white fangs','round purple monster mouth with white teeth, open wide','dark red sky vortex with white fangs']),
('mus0',['golden music note with red cross','grey music note crossed out by a red line','golden double music note with a red X','grey music note, muted']),
('t:gorge',['big golden round belly monster','golden sack stuffed with food','golden open mouth swallowing meat']),
('u:gob',['green goblin head with pointy ears and yellow eyes','goblin holding a wooden club']),('u:slm',['blue round slime blob shiny','blue slime drop bouncing']),('u:skl',['white skull with empty black eye sockets','skeleton head and a crossed bone']),
('ax:quick',['purple winged boot','purple lightning bolt']),('ax:split',['purple slime splitting into two','purple orb cut in two halves']),('ax:bomb',['purple round bomb with lit fuse','purple bomb with a skull']),('ax:ward',['purple round magic shield','purple glowing hexagon barrier']),('ax:mend',['purple heart with a white plus','purple potion bottle with white cross']),('ax:pull',['purple horseshoe magnet','purple iron hook on a chain']),
('menu',['three horizontal white bars, menu button','stack of three golden planks','grey stone gear wheel']),('up',['thick white arrow pointing up','thick golden arrow pointing up']),('right',['thick golden arrow pointing right','thick white arrow pointing right']),('arrows',['four white arrows pointing up down left right','white cross shaped direction pad','four golden triangles pointing outward'])]
L=[(k,d) for k,D in A for d in D];assert len(L)==64,len(L);assert all(len(d)<100 for _,d in L)
json.dump([k for k,_ in L],open('IC14.json','w'))
if len(sys.argv)>1 and not os.path.exists('IC14.oid'):
    j=call('POST','/create-1-direction-object',{'description':'fantasy RPG game skill and item icon, chunky low-resolution pixel art, bold simple shape filling the frame, thick near-black outline, 3-4 tone shading, bright readable colors','size':24,'view':'sidescroller','item_descriptions':[d for _,d in L]})
    print(str(j)[:300]);open('IC14.oid','w').write(json.dumps(j))
print(call('GET','/balance',None)['subscription']['generations'])
