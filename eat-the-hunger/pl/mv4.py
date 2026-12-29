from mv import *
from mv2 import NT
A3={
'redcap_u':'Leaping chop with the whole body. First the red-capped bearded gnome crouches down very low, twists back and pulls the big axe far behind the back with both hands. Then jumps up high, the axe raised over the head, and lands in a wide low stance, the torso bent deeply forward, the axe head on the ground to the right. '+NT+T,
'sniper_u':'Crossbow shot with the whole body. First the armored skeleton sniper goes down on one knee and leans low forward, aiming the crossbow to the right with both hands. Then the strong recoil throws the whole body far back, one leg lifted off the ground, the crossbow kicked up to the upper right. The crossbow keeps its shape. '+NT+T+BN,
'lantern_u':UP('skeleton in a black hooded robe with a staff and a green soul lantern','the staff with the green lantern')+NT+T+RB+BN,
'bonewarlord_u':'Victory call. First the skeleton horse lowers its head to the ground and the horned skeleton rider bows low, the long polearm held down. Then the skeleton horse rears up high on its hind legs, the front legs in the air, the rider leans back and lifts the long polearm straight up to the sky, the red cape waves. '+NT+TB,
'bonemount_a':GO('giant horned beast made of piled bones')+NT+TB+BN,
'lastbier_u':'Jump of the bier. First the four small skeleton bearers bend their knees very deeply, the red and blue shrine on their shoulders sinks close to the ground. Then all four skeletons jump up together, arms stretched, and throw the shrine high up above their heads, the shrine tilts to the right. '+NT+TB,
'slimecity_u':'First the pyramid of colorful slime cubes squashes down flat and very wide, the cubes pressed together. Then all cubes jump up into the air, spreading far apart from each other in all directions, high above the ground, still the same colorful cubes. '+NT+TB+NF,
'plague_u':'First the green slime with skulls inside squashes down flat and wide like a puddle. Then it bursts up tall like a big wave, bends far over to the right, the skulls pushed out of the surface, thick green drops hanging down. '+NT+TB,
'asura_u':'Slash with all arms. First the red six-armed demon with a golden crown leans the whole body far back, knees bent, all six arms with the golden blades raised high above the head. Then takes a big step forward, the torso bends far forward and all six arms swing the golden blades down in front to the right. He keeps all six arms. '+NT+T,
'shadowlord_u':SB('black armored dark lord with a spiked helmet','the long black and purple sword')+NT+T,
'minotaur_u':UP('brown minotaur with big horns','the big steel axe')+NT+T,
'mirror_u':'The round golden hand mirror attacks. First the round mirror leans far back to the left and squashes low. Then it jumps up into the air and spins sideways like a coin, thin from the side, and lands leaning far to the right. It stays a round mirror with a golden frame. '+NT+TB+NF,
}
for k,v in A3.items():assert len(v)<=1000,(k,len(v))
