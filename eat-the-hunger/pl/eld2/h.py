import sys,os;sys.path.insert(0,os.path.abspath('..'))
D=os.getcwd();os.chdir('..')
from boss1 import *
os.chdir(D)
S=' Chunky low-resolution pixel art boss sprite, big readable pixels, thick near-black outline, hard 3-4 tone shading, no smooth gradients, no anti-aliasing. Exactly four arms with four empty clenched fists, each fist fully visible and apart from the body. Keep the four wrist bracers in the same colors: light blue on the upper left, purple on the upper right, red on the lower left, gold on the lower right. Whole body inside the frame, facing right, transparent background, no weapons, no text.'
R='Redraw this stiff doll as a truly terrifying near-final boss: hunched forward predatory stance, huge muscular back and shoulders, small head thrust forward low between the shoulders, long heavy arms, bent legs with clawed feet, realistic menacing monster face instead of a cartoon grin, '
P={'A':R+'an ancient goblin overlord king with a tall jagged bone crown, one burning yellow eye and one scarred shut eye, heavy black iron and bone plate armor, rib cage breastplate, giant spiked skull pauldrons, long tattered dark crimson cape, green skin with old scars.',
'B':R+'a goblin abomination that devoured other bosses: upper left arm of jagged blue ice crystals, upper right arm of black dragon scales with glowing lava cracks, lower left arm of bare bones, lower right arm in dented silver knight armor, mismatched broken horns, stitched dark green skin, glowing green heart inside an exposed rib cage.',
'S':R+'a goblin king being consumed by a star: midnight blue-black skin like a night sky, glowing golden cracks all over the body, half of the face shattered open with blinding golden light inside, burning star core in the chest, broken golden crown, torn royal purple loincloth and cape.'}
def ed(k,f=None,s=21,o=None):
    o=o or 'E'+k;return wait(o,call('POST','/edit-image-pro-flash',{'image':im(f or k+'170.png'),'method':'text','description':P[k]+S,'no_background':True,'seed':s}),100)
if __name__=='__main__':
    print(ed(sys.argv[1],s=int(sys.argv[2]) if len(sys.argv)>2 else 21));print(call('GET','/balance',None)['subscription']['generations'])
