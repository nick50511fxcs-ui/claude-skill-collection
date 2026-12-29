from sty import *
from PIL import Image
import sys
def fit(f,o,sz=48,g=3):
    m=Image.open(f).convert('RGBA');c=m.crop(m.getbbox());r=Image.new('RGBA',(sz,sz));r.paste(c,((sz-c.width)//2,sz-g-c.height));r.save(o)
fit('idle_0.png','r1.png');fit('walk_6.png','r2.png');fit('S_hob_14.png','r3.png');fit('S_orc_1.png','r4.png')
R=['r1.png','r2.png','r3.png','r4.png']
D={
'scout':'small thin goblin scout, teal-green skin, dark purple hood with huge ears sticking out, holding one crude iron dagger, height about 28 pixels',
'sham':'small hunched goblin witch doctor, blue-grey skin, tattered purple robe, long nose, crooked wooden staff topped with a small animal skull, height about 32 pixels',
'fighter':'goblin swordsman, green skin, red headband with fluttering tails, blue cloth, leather chest armor, two curved iron sabers one in each hand, height about 36 pixels',
'bugbear':'bugbear, big hunched brown furry beast goblin with bear-like snout, shaggy fur, long arms, iron spiked mace, height about 42 pixels',
'assassin':'goblin assassin in black ninja wraps, only yellow eyes visible, long ears, flowing dark red scarf, two dark blades, low crouching stance, height about 32 pixels',
'shaman':'goblin elementalist shaman, blue skin, purple robe with gold trim, tall feather headdress, tall wooden staff with a glowing cyan crystal, height about 42 pixels',
'ghoul':'ghoul, pale grey rotten skin, hunched on long arms with big claws, exposed ribs, torn trousers, wide bloody mouth, height about 34 pixels',
'troll':'swamp troll, big hunched teal-green body with warts and long arms with big claws, long nose, tusks, flaming orange mohawk hair, fur loincloth, no weapon, fills the frame, height about 45 pixels',
'gladiator':'orc gladiator champion, dark green muscular orc, bronze crested helmet with red plume, big round bronze shield in one hand and a broad steel sword in the other, height about 45 pixels',
'ogremage':'ogre mage, big blue-skinned ogre with two golden horns, purple and gold robe, holding a golden staff with a glowing violet orb, height about 46 pixels',
'imp':'fire imp demon, red skin, small curled horns, bat wings spread, pointed tail, burning trident, height about 38 pixels',
'wight':'wight king, undead with pale blue-grey withered face, rusty golden crown, glowing cyan eyes, tattered dark royal cape and old armor, long ghostly blue sword, height about 44 pixels',
'redcap':'redcap, evil little old goblin with long white beard, tall blood-red pointed cap, heavy iron boots, big bloody halberd axe, height about 40 pixels',
'doppel':'doppelganger, slim shadowy humanoid, body split half black shadow and half pale white, blank white mask face without features, thin silver blade, height about 40 pixels',
'werewolf':'werewolf, big hunched blue-grey wolf man standing on two legs, long snout with fangs, glowing yellow eyes, huge claws, torn blue trousers, bushy tail, height about 45 pixels',
'gnoll':'gnoll warrior, hyena-headed spotted tan fur humanoid with dark mane, leather armor with bone spikes, long barbed glaive polearm, height about 45 pixels'}
K=sys.argv[1].split(',') if len(sys.argv)>1 else list(D)
def run(k):
    for _ in range(8):
        r=style('K_'+k,D[k],R,48,int(sys.argv[2]) if len(sys.argv)>2 else 5)
        if len(r)>2 or 'oncurrent' not in str(r):return r
        time.sleep(15)
    return r
if __name__=='__main__':
    for r in ThreadPoolExecutor(6).map(run,K):print(r,flush=True)
    print(call('GET','/balance').get('subscription'))
