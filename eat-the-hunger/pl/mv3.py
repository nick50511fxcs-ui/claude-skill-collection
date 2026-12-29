# 목록에서 빠졌던 형태들의 글 (아직 한 번도 뽑지 않은 것)
from mv import *
from mv2 import NT
R='red six-armed armored war god with a flaming crown and flaming swords'
A3={
'doppel_a':SL('masked performer, half black and half white,','the thin dagger')+NT+T,
'doppel_u':SP('masked performer, half black and half white,','the thin dagger')+NT+T,
'ruingod_a':'Slash with all arms. First the '+R+' leans the whole body far back, knees bent, all six arms and all flaming swords raised far behind the head. Then takes a big step forward, the torso bends far forward and all six arms swing the flaming swords down in front to the right. He keeps all six arms, the red and black armor and the flaming crown. '+NT+T,
'ruingod_u':'Power pose with the whole body. First the '+R+' crouches very low on one knee, the head bowed, all arms folded in. Then stands up tall, chest out, all six arms with the flaming swords spread wide open to all sides like a fan. He keeps the red and black armor and the flaming crown. '+NT+T,
'chariot_u':'Charge call. First the skeleton rider crouches low in the bone chariot, the skeleton horse head lowered to the ground. Then the skeleton horse rears up high on its hind legs, the whole chariot tilts back, the rider stands up tall and lifts the lance straight up to the sky, the red flag waves. '+NT+TB,
'shade5_u':'Dash with the whole body. First the dark hooded shadow with two purple daggers sinks down very low and leans far back, both daggers behind the back. Then flies far forward with the body stretched long and almost horizontal, both daggers thrust out to the right, the cloak trailing behind. '+NT+TB,
'lycan_u':CL('black and red werewolf with a white mane','both big claws')+NT+T,
'minotaur_u':GO('brown minotaur with big horns holding an axe behind the back')+NT+T,
'centipede_a':'Bite with the whole body. First the giant bone centipede with a horned skull rears the front body up high and bends it far back like an S, the many ribs and legs lifted. Then the long body whips forward and down, the horned skull shoots far out to the right close to the ground. '+NT+TB+BN,
'centipede_u':'First the giant bone centipede with a horned skull curls the whole body tightly down into a low ball, the skull hidden. Then the whole body shoots up tall like a tower, the horned skull high in the air, all the rib legs spread wide open to both sides. '+NT+TB+BN,
'direwolf_u':HW('big dark blue wolf with a chain')+NT+TB,
'worldwolf_a':BT('giant dark blue starry wolf with a burning white mane')+NT+TB,
'worldwolf_u':HW('giant dark blue starry wolf with a burning white mane')+NT+TB,
'firstbeast_a':'Pounce with the whole body. First the white lion with a flaming mane and a flaming tail crouches low and pulls the whole body far back on the hind legs, the tail up. Then leaps forward through the air, the body stretched long, both front paws with claws reaching far out to the right, the jaws open. '+NT+TB,
'firstbeast_u':'Roar with the whole body. First the white lion with a flaming mane and a flaming tail crouches flat to the ground, the head low. Then rears up tall on the hind legs, both front paws in the air, the head thrown back roaring with wide open jaws. '+NT+TB,
'hundred_u':'Sky smash with the whole body. First the purple many-armed giant crouches very low, the back rounded, all fists on the ground. Then stands up very tall, the head looking up, and all his arms punch straight up to the sky above the head. '+NT+T,
'vampspawn_a':CL('young vampire in a black cape with a red collar')+NT+T,
'vampspawn_u':TW('young vampire in a black cape with a red collar','one hand')+NT+T,
'undyingsoul_u':CA('skeleton in a dark blue robe with a burning yellow flame on the skull','The flame on the head grows tall. ')+NT+T+RB+BN,
'gladiator_a':SL('green-skinned gladiator with a red crested helmet','the broad sword')+NT+T,
'wolfking_a':BT('skeleton wolf with a golden crown and a purple mane')+NT+TB+BN,
'stalker_a':SL('dark blue hooded ninja with a white skull mask and a scarf','both short blades')+NT+T,
'stalker_u':'Leap attack with the whole body. First the dark blue hooded ninja with a white skull mask crouches down extremely low, one hand on the ground, both blades behind the back. Then leaps up high and far forward, the knees pulled up, both blades swung down together to the right, the scarf flying behind. '+NT+T,
'wisp_u':UP('skeleton with a burning blue skull and a grey cape','the hand with the blue flame')+NT+T+BN,
'storm_u':'First the blue storm cloud squeezes together, sinks low and gets dark and round, the yellow lightning bolts pulled in. Then it swells up very big and wide, jumps up, and three long thick yellow lightning bolts strike straight down to the ground. '+NT+TB+NF,
'fourarm_u':SP('small skeleton with four arms and four swords','all four swords')+NT+T+BN,
'elemental_u':'Great spell with the whole body. First the genie with a burning head, brown stone arm and blue ice arm hunches down low, both arms crossed over the chest. Then rises up tall, chest out, the stone arm and the ice arm stretched wide up to both sides, the flame on the head grows tall. The lower body stays a white whirlwind. '+NT+TB,
}
for k,v in A3.items():assert len(v)<=1000,(k,len(v))
if __name__=='__main__':print(len(A3),max(map(len,A3.values())))
