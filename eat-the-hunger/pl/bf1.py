# 보스 셋 이펙트의 첫 장면 (pixen, 한 장 1회)
import sys,json,base64,os
ARG=sys.argv[1:];sys.argv=['x']
from sty import *
S='. Chunky low-resolution 16-bit pixel art game sprite, big readable pixels, crisp hard edges, flat 4-tone shading, strong contrast, no gradients, no text, isolated on empty background'
J={
'h_slash':('one wide crescent sword slash arc of blazing white and gold holy light, thick in the middle and tapering to sharp points, curving to the left, torn flame edges, sparks',128,96),
'h_wave':('one tall vertical crescent blade of holy light flying to the left, white hot core, gold flame edges trailing to the right, feather shaped sparks',64,80),
'h_sword':('one huge ornate holy greatsword pointing straight down, glowing white blade, golden winged crossguard, blue gem, vertical, centered, thick dark outline',48,112),
'h_burst':('explosion of holy light on the ground, tall white and gold light pillars and shards bursting upward from a cracked point, wide low shockwave at the bottom, side view',128,112),
'h_slam':('heavy ground impact seen from the side, golden shockwave spreading left and right along the ground, broken grey stone chunks and dust thrown up in the middle',128,72),
'e_ring':('giant round antique clock face frame seen from the front, only the thin outer ring with twelve golden roman hour marks, dark purple metal with violet runes, completely empty hollow center, perfect circle',128,128),
'e_sword':('one huge jagged broken royal greatsword standing vertical with the tip up, dark steel blade with glowing violet cracks, golden clockwork crossguard, thick dark outline',48,112),
'e_bone':('one long curved bone scythe blade made of a giant rib, ivory with purple glowing runes, wrapped leather grip, vertical, thick dark outline',56,96),
'e_staff':('one tall sorcerer staff, twisted black wood, top holds a floating violet crystal inside a golden clock ring, vertical, thick dark outline',48,112),
'e_ball':('one heavy spiked iron flail ball, dark steel with golden spikes and a glowing violet core in the cracks, round, thick dark outline',56,56),
'e_slam':('dark purple and gold energy shockwave from a sword strike on the ground, side view, violet flames and broken stone slabs erupting upward in the middle, low wide shape',144,96),
'e_slash':('one wide crescent slash arc of violet and white energy, thick middle and sharp tapering points, curving to the left, small golden clock gears flying off the edge',128,96),
'e_pillar':('tall column of violet arcane magic rising from a glowing clock-shaped rune circle on the ground, white hot core, purple lightning, side view',80,128),
'e_gem':('magic hourglass, golden frame, glowing blue sand and crystal glass, cracked, floating, thick dark outline',48,64),
'u_arm':('one very long monstrous dark purple arm stretched straight horizontally, shoulder at the left edge, huge clawed hand with four white claws at the right end, muscular, lumpy skin, small eyes on the arm, thick dark outline',256,64),
'u_jaw':('giant monster mouth erupting out of the ground, wide open, seen from the front, two rows of huge ivory fangs, dark purple gums, black throat with violet glow, thick dark outline',128,112),
'u_vomit':('burst of thick dark purple slime and black smoke with ghostly faces spraying to the left, violet highlights, splatter drops',128,80),
'u_heart':('huge living monster heart, front view, glossy crimson and magenta flesh, thick purple veins and arteries on top, glowing pink cracks, thick dark outline',96,112),
'u_teeth':('row of giant ivory monster fangs pointing down from dark red purple gums, seamless horizontal strip filling the whole width, thick dark outline',256,64),
'u_belly':('inside of a giant monster stomach, side view game background, ribbed arched dark purple flesh walls, hanging drops of flesh, glowing magenta veins, wet folded flesh floor at the bottom third, dark center, no characters',384,240)}
J.update({
'h_slash':('video game slash effect only, one giant crescent moon shaped arc of pure white light with golden fire along its outer edge, open side facing right, sharp tapering tips, no weapon, no handle',128,96),
'h_slam':('video game impact effect only, wide low half dome explosion of golden light and grey dust clouds with flying grey rock shards, flat bottom, no ground, no grass, no floor',128,72),
'e_slam':('video game impact effect only, wide low half dome explosion of violet and white flames with purple crystal shards and golden sparks, flat bottom, no sword, no ground, no floor',144,80),
'e_pillar':('video game magic effect only, tall beam of violet and white fire rising straight up like a geyser, ragged flame edges, wide splash of purple energy at the bottom, no column, no stone, no building',80,128),
'u_jaw':('monster jaws effect only, two giant curved rows of long ivory fangs growing from thick dark purple gums, upper jaw at the top and lower jaw at the bottom, wide open, black void between them, no frame, no ground, no body',128,112),
'u_vomit':('video game effect only, wide splash of dark purple slime with violet highlights shooting sideways to the left, long stretched blobs and drops, black smoke puffs, no character, no face',128,80),
'u_heart':('huge monster heart boss, front view, swollen glossy magenta and dark pink flesh, thick dark purple tentacle arteries on top going up, glowing pink light between the folds, small ivory teeth around a closed eye slit in the middle, thick dark outline',96,112)})
J['u_belly']=('side view 2D game stage inside a giant monster stomach. The whole lower half is a wide flat walkable floor of wet folded dark purple flesh filling the full width edge to edge. The upper half is a back wall of ribbed arched flesh with hanging drops and magenta veins. Full frame, no black hole, no characters',384,240)
J.update({
'e_claw':('video game slash effect only, three long parallel curved claw marks of white and violet energy, sharp tapering tips, diagonal, no hand',112,96),
'e_star':('one fallen star, glowing golden five pointed star made of cracked crystal with a white hot core, small floating shards, thick dark outline',56,56),
'u_acid':('one big falling drop of glowing yellow green stomach acid, teardrop shape, bright highlight, dark green outline',32,32),
'u_splash':('video game effect only, small splash crown of glowing yellow green acid on the ground, side view, drops flying up, flat bottom, no ground',72,48),
'u_vortex':('video game effect only, round spiral vortex of dark purple wind and violet light streaks spinning into a black center, seen from the front',128,128),
'u_break':('video game effect only, violent burst of white and magenta light tearing out from the center with torn dark purple flesh pieces and drops flying in all directions',144,112),
'h_bash':('video game impact effect only, big star shaped flash of white and blue holy light with a curved shield shaped shockwave facing left, golden sparks',96,96)})
J['u_teeth']=('row of giant ivory monster fangs of different lengths hanging down from thick wet dark purple gums, the gums fill the whole top edge, only one row, nothing below the fangs, seamless horizontal strip filling the whole width, thick dark outline',256,64)
J.update({'u_floor':('wide flat floor of a monster stomach seen from slightly above, wet folded dark purple and magenta flesh ridges running horizontally, small puddles, fills the entire frame edge to edge, seamless texture, no walls, no objects',384,96),
'e_hand':('one ornate golden clock hand, long thin spade shaped pointer, vertical with the tip up, small round hub at the bottom, violet gem in the hub, thick dark outline',32,80)})
def g(k):
    d,w,h=J[k];b={'description':d+('' if k=='u_belly' else S) if k!='u_belly' else d+'. Chunky 16-bit pixel art, big readable pixels, limited dark palette, no text','image_size':{'width':w,'height':h},'no_background':k not in('u_belly','u_floor'),'detail':'highly detailed','seed':int(os.environ.get('SD','11'))}
    if k!='u_belly':b['outline']='selective outline' if k[2:] in('slash','wave','burst','slam','pillar','vomit') else 'single color black outline'
    r=call('POST','/create-image-pixen',b);i=r.get('image')
    if not i and r.get('background_job_id'):return k,wait('bf/'+k,r)
    if not i:return k,str(r)[:300]
    open(f'bf/{k}{os.environ.get("SX","")}.png','wb').write(base64.b64decode(i['base64'].split(',')[-1]));return k,r.get('usage')
if __name__=='__main__':
    print(call('GET','/balance',None)['subscription']['generations'])
    with ThreadPoolExecutor(5) as p:
        for r in p.map(g,ARG or J):print(r)
    print(call('GET','/balance',None)['subscription']['generations'])
