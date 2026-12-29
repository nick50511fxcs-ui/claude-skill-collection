from sty import *
import os,sys
S=[('sk:spear','long white bone spear flying, sharp tip, motion trail'),('v:spear0','three white bone spears fanning out'),('v:spear1','white bone spear curving back in a loop arrow'),
('sk:grasp','pale green undead hand bursting out of dark ground'),('v:grasp0','three pale green undead hands reaching out of the ground in a row'),('v:grasp1','undead hand gripping a red heart'),
('sk:miasma','swirling green poison gas cloud with skull face'),('v:miasma0','huge thick purple green poison cloud'),('v:miasma1','green poison gas cloud bursting with an explosion'),
('sk:rend','three crossed red claw slashes'),('v:rend0','five parallel fast red blade slashes'),('v:rend1','red claw slash dripping blood drops'),
('sk:fireb','round fireball with burning tail'),('v:fireb0','three small fireballs flying apart'),('v:fireb1','one giant blazing fireball with white hot core'),
('sk:magma','glowing lava footprint on black cracked rock'),('v:magma0','boiling lava bubbles bursting from black rock'),('v:magma1','burning foot running with flames behind'),
('sk:rock','big grey boulder falling with speed lines'),('v:rock0','round grey boulder rolling and crushing the ground'),('v:rock1','grey boulder splitting into four pieces'),
('sk:frost','icy blue breath blowing with snowflakes'),('v:frost0','wide fan of icy blue frost wind'),('v:frost1','blue ice crystal shattering into shards'),
('sk:guard','steel round shield with golden spark'),('v:guard0','steel shield with big golden shockwave arc'),('v:guard1','steel shield bouncing back an arrow'),
('sk:roar','roaring beast head with red sound waves'),('v:roar0','roaring red beast face with boiling blood aura'),('v:roar1','scary dark roaring mouth with purple waves'),
('sk:shell','brown rocky turtle shell armor'),('v:shell0','rocky shell covered with long spikes'),('v:shell1','rocky shell exploding outward'),
('sk:link','two glowing purple chain links with soul fire'),('v:link0','long purple glowing chain in a zigzag'),('v:link1','broken purple chain with sparks'),
('sk:breath','red dragon head breathing fire'),('v:breath0','long stream of orange dragon fire'),('v:breath1','blue dragon head breathing blue fire'),
('sk:gale','green white tornado whirlwind'),('v:gale0','two small tornadoes side by side'),('v:gale1','one huge growing tornado with debris'),
('sk:starf','yellow shooting star with a long tail'),('v:starf0','many small falling stars, meteor shower'),('v:starf1','one huge falling blue star meteor'),
('sk:maw','black round monster mouth with purple teeth'),('v:maw0','black jaws biting twice, two rows of fangs'),('v:maw1','black hungry stomach mouth with purple swirl'),
('t:pull','red iron hook pulling'),('t:wound','red open wound slash'),('t:heavy','big heavy red fist'),('t:echo','two overlapping red slash waves'),('t:pulse','red heart with pulse line'),('t:slay','red axe cutting a skull'),('t:giant','big red ogre head'),
('t:after','green running shoe with wind'),('t:thorn','green thorny vine ring'),('t:callus','green stone skin arm'),('t:leech','green leech sucking a red drop'),('t:grit','green clenched teeth'),('t:spite','green angry eye with flame'),('t:slip','green ghost silhouette dodging'),
('t:meat','golden roasted meat leg'),('t:lone','golden lone wolf head')]
U=[('t:feast','golden plate full of meat'),('t:pick','golden fork stabbing a morsel'),('t:cud','golden cow jaw chewing'),('t:gorge','golden fat belly'),('t:swallow','golden throat swallowing a skull'),
('roll','two white chevron arrows pointing right with wind lines'),('keys','small grey keyboard key with a letter'),
('star','bright golden five pointed star'),('play','golden play triangle pointing right'),('redo','white circular arrow'),('skip','two golden triangles pointing right'),('seed','glowing purple red seed with a small green sprout'),('disk','blue floppy disk'),('learn','open brown book with question mark'),('snd1','golden loudspeaker with sound waves'),('snd0','grey loudspeaker with red cross'),('mus1','golden music note'),('mus0','grey music note with red cross'),('sword','short steel sword with golden hilt'),
('warn','red warning triangle with exclamation mark'),('n:mat','small pile of loot, bone, leather and purple crystal'),('trk','two orange beast paw prints'),('named','wanted poster with a monster skull'),('evo','cracked glowing egg with light rays'),('goal','red flag on top of a mountain'),
('nt','purple crescent moon with an open evil eye'),('past','dark purple shadow twin of a horned monster with white eyes'),('seal','purple wax seal with moon symbol'),
('nr:echo','grey ghost rising from a corpse'),('nr:starve','empty bony stomach with ribs'),('nr:glass','cracked clear glass heart'),('nr:heir','small monster eating a red orb and growing big'),('nr:dark','black darkness with two small lit candles'),('nr:bowl','monster knocked back hitting other monsters like bowling pins'),('nr:burst','skull exploding in orange blast'),('nr:quake','purple floor tiles falling apart'),('nr:hunt','giant black shadow claw chasing from behind'),('nr:haste','golden hourglass with wings, fast'),
('st:whelp','tiny hungry green goblin baby with big eyes'),('st:maw','giant black mouth in the sky eating a forest'),('st:nest','broken straw nest with empty egg shells'),('st:fang','small broken milk tooth on a string necklace')]
U+=[(k+'#',d) for k,d in [('sk:spear','bone lance with jagged tip, diagonal'),('sk:grasp','skeletal green hand grabbing upward'),('sk:miasma','bubbling green toxic fog'),('sk:rend','beast claw leaving red slash marks'),('sk:fireb','blazing orange fire orb, sparks'),('sk:magma','bare foot print filled with lava'),('sk:rock','huge brown boulder held above, cracks'),('sk:frost','blue ice breath cone with crystals'),('sk:guard','iron tower shield glowing gold edge'),('sk:roar','orange lion mouth roaring, shock rings'),('sk:shell','spiked stone armor dome'),('sk:link','glowing blue soul chain connecting two skulls'),('sk:breath','green dragon head spitting orange flames, side view'),('sk:gale','feathered wings with a whirlwind'),('sk:starf','three falling golden comets'),('sk:maw','floating dark purple jaws with white fangs open wide'),('roll','running boot with white speed lines'),('t:slay','red guillotine blade'),('t:giant','small sword against a huge red foot'),('v:roar0','red flaming fist with angry face'),('v:shell1','stone fragments flying out of a dome'),('v:frost1','frozen monster cracking')]]
for n,L in(('IC12',S),('IC13',U)):
    assert len(L)==64,(n,len(L));assert all(len(d)<100 for _,d in L)
    json.dump([k for k,_ in L],open(n+'.json','w'))
    if len(sys.argv)>1 and not os.path.exists(n+'.oid'):
        j=call('POST','/create-1-direction-object',{'description':'fantasy RPG game skill and item icon, chunky low-resolution pixel art, bold simple shape filling the frame, thick near-black outline, 3-4 tone shading, bright readable colors','size':24,'view':'sidescroller','item_descriptions':[d for _,d in L]})
        print(n,str(j)[:300]);open(n+'.oid','w').write(json.dumps(j))
print(call('GET','/balance',None)['subscription']['generations'])
