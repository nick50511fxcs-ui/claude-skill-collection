# 9차 첫 그림: 후보 64개씩 두 판(40회)
import os
from forms import *
NF='no eyes, no mouth, no face, '
G9={'eldertitan':'ancient titan, colossal mossy stone-skinned giant with a glowing cyan beard, broken golden halo crown of light, carrying a huge broken white marble temple pillar on the shoulder, red loincloth, golden boots',
'suragod':'god of battle, calm red-crowned deity sitting cross-legged and floating, both hands pressed together in prayer, six giant weapons (golden axes, steel swords, red spears) fanned out behind the back, golden halo, red and gold robe',
'demonking':'demon king of magic, tall dark purple robed sorcerer king with two huge ivory horns holding a black sun with a golden corona between the horns, no wings, red tabard with a golden eye, glowing violet hands',
'underking':'king of the underworld, tall skeleton judge king in long dark blue robe with blue flame crown, empty black eye sockets, black trident with blue flames in one hand, golden scales in the other hand',
'abysseye':'dark rift in space shaped like a tall pointed almond with a purple glowing rim, many black clawed hands prying the rift open from both sides, one single giant orange eye with a slit pupil looking out from the inside',
'worldwolf':'colossal cosmic wolf, deep blue starry night fur with white flame mane, four legs, wide open jaws biting a small green and blue planet',
'chaosdragon':'ouroboros dragon, one long serpent dragon curled in a big ring biting its own tail, body segments in red, yellow, green, blue and purple, horned red dragon head, spikes along the back',
'gobemperor':'goblin emperor, green goblin with big ears in golden armor, tall spiked golden crown, long crimson cape with white fur trim, golden royal scepter with a big jewel'}
S9={'elementmother':'tall pale silver jelly mound mother with four raised jelly arms, each arm tip holding a different element, fire, lightning, ice and water, four colored glowing orbs inside a dark round belly',
'swarmhand':'one gigantic hand with five fingers rising from the ground, made of hundreds of small mint green and pink slime drops',
'mimicgod':'silver shapeless jelly giant mimicking many bosses, one giant ice fist arm, one red dragon wing, one arm holding a golden holy sword, two big ivory tusk horns, red wolf tail',
'deepslime':'whale shaped translucent teal jelly blob with a whale tail, a wooden sailing shipwreck floating inside the transparent body, pink coral and barnacles on its back'}
K9={'lastvanguard':B+'giant undying knight standing firm, battered silver armor with golden trim, many arrows and spears stuck in the body, red plume helmet, torn blue war banner on the back, huge silver lance',
'graveyard':'walking graveyard, a big round chunk of grassy earth with tombstones and a dead tree on top, walking on many bone legs, blue ghost flames',
'eternalflame':B+'floating ghost king made of bright blue fire, big skull with golden crown, burning blue robe of flames, four skeletal hands each holding a small blue flame',
'lastbier':'korean funeral bier palanquin with a red and blue pagoda roof, golden trim and paper flowers, carried on the shoulders by a row of small skeletons in white hemp clothes, white banners'}
N9={'starbug':'glowing star beetle, round dark blue bug with a bright cyan star on its shell, long antennae, six legs','fallenangel':'fallen angel who lost the light, pale grey stone skin, two tattered black feather wings, broken halo, dark grey robe, long black spear','guardian':'temple guardian statue, bulky white marble lion-headed stone soldier with golden cracks, square body, heavy stone mace','starkeeper':'star keeper astrologer, small hooded figure in deep blue starry robe, face hidden in darkness, golden ring staff with a floating star'}
if __name__=='__main__':
    P=json.load(open('pk.json'))
    for i,k in enumerate(('titan','demonlord','moonwolf','deadking','thundersea','mirrorlord','bonewarlord','bonefort')):ref(f'v9{i}.png',P[k])
    J={'GD':[(k,d) for _ in range(6) for k,d in G9.items()]+[(k,d) for _ in range(4) for k,d in N9.items()],
       'SD':[(k,'slime monster, '+NF+d) for _ in range(8) for k,d in S9.items()]+[(k,d) for _ in range(8) for k,d in K9.items()]}
    F=json.load(open('forms.json'));F.update({k:[a for a,_ in v] for k,v in J.items()});json.dump(F,open('forms.json','w'))
    for n,L in J.items():
        assert len(L)==64,(n,len(L))
        if os.path.exists(n+'.oid'):continue
        j=call('POST','/create-1-direction-object',{'description':ST+', fantasy monster, full body, standing on the ground, one single character','view':'sidescroller','style_images':[im(f'v9{i}.png') for i in((4,5,6,7) if n=='SD' else (0,1,2,3))],'item_descriptions':[d+', side view facing right' for _,d in L]})
        open(n+'.oid','w').write(json.dumps(j));print(n,str(j)[:300])
