# 10차 첫 그림: 열두 형태 다섯 장씩 + 굶주림의 새끼 넉 장, 한 판(20회)
import os
from forms import *
NF='no eyes, no mouth, no face, '
G10={'worldgiant':'primordial world giant whose body is a living continent, shoulders are snowy mountain peaks, long beard of green forest, waterfalls running down the chest, small white clouds around the waist, huge stone fists, golden cracks',
'ruingod':'god of ruin, tall cracked black obsidian body with glowing red lava veins, four muscular arms holding broken burning swords and axes, floating ring of shattered golden weapons behind the back, golden horned crown',
'archfiend':'supreme demon emperor, gigantic spread black and crimson bat wings, two huge ivory horns with a black sun burning between them, dark violet royal robe with gold trim, purple flames in both hands',
'deathself':'death itself, towering hooded figure in a long black cloak made of night sky, completely dark empty hood without face, pale white bony hands, gigantic silver scythe with a pale blue glowing blade, blue souls swirling at the hem',
'voidself':'living void, tall humanoid silhouette of pure black with tiny white stars and purple galaxy inside the body, broken white glowing outline, floating black shards around, no face',
'firstbeast':'first predator of the world, massive white and gold furred four legged beast, wolf and dragon mix, huge open jaws with giant ivory fangs, bone armor plates on shoulders, burning orange mane, long spiked tail'}
S10={'lifesea':'slime monster, '+NF+'giant translucent turquoise jelly wave curling up, tiny glowing fish, coral and a small green tree floating inside the clear body, white foam crest',
'coverall':'slime monster, '+NF+'towering mint green and pink jelly tide swallowing castle towers, bells and swords stuck inside, golden crown on top of the blob, dripping edges',
'onceall':'slime monster, '+NF+'shapeless prismatic rainbow liquid creature, half formed dragon wing, knight arm with sword and antlers rising out of the iridescent jelly body'}
K10={'endlesswar':B+'giant skeleton warlord with empty black eye sockets, battered golden and crimson armor, dozens of swords, spears and torn red war banners growing out of the back like wings, one giant greatsword',
'bonemount':'walking mountain made of thousands of white bones and skulls, one gigantic horned skull with empty black eye sockets at the front, bone spikes like peaks, four thick bone legs',
'undyingsoul':B+'colossal skeleton spirit with a huge ribcage that is a lantern holding a blazing bright blue flame, skull with empty black eye sockets, golden halo of small flames, long tattered dark blue shroud'}
N10={'hungling':'small starving shadow imp, skinny black body, big goblin ears, oversized round mouth full of white teeth on the belly, long thin arms, two small white dot eyes'}
if __name__=='__main__':
    P=json.load(open('pk.json'))
    for i,k in enumerate(('eldertitan','demonking','worldwolf','lastvanguard')):ref(f'v10{i}.png',P[k])
    J={'TD':[(k,d) for _ in range(5) for k,d in {**G10,**S10,**K10}.items()]+[(k,d) for _ in range(4) for k,d in N10.items()]}
    F=json.load(open('forms.json'));F.update({k:[a for a,_ in v] for k,v in J.items()});json.dump(F,open('forms.json','w'))
    for n,L in J.items():
        assert len(L)==64,(n,len(L))
        if os.path.exists(n+'.oid'):continue
        j=call('POST','/create-1-direction-object',{'description':ST+', fantasy monster, full body, standing on the ground, one single character, epic final form, highly detailed silhouette','view':'sidescroller','style_images':[im(f'v10{i}.png') for i in range(4)],'item_descriptions':[d+', side view facing right' for _,d in L]})
        open(n+'.oid','w').write(json.dumps(j));print(n,str(j)[:300])
    print(call('GET','/balance',None)['subscription']['generations'])
