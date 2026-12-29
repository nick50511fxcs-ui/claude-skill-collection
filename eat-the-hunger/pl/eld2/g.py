import sys,os;sys.path.insert(0,os.path.abspath('..'))
D=os.getcwd();os.chdir('..')
from boss1 import *
os.chdir(D)
T=', four muscular arms, four clenched fists, metal wrist bracers colored light blue, purple, red and gold, menacing final boss, massive broad shoulders, dark fantasy, high contrast rim light, full body, front three-quarter view facing right'
P={'A':'colossal ancient goblin overlord king, tall jagged bone crown, heavy black iron and bone plate armor with rib cage breastplate, huge spiked bone pauldrons, tattered dark crimson cape, big torn ears, one glowing yellow eye and one scarred shut eye, snarling fangs, green skin',
'B':'colossal goblin chimera abomination that devoured other bosses, upper left arm made of blue ice crystals, upper right arm of red lava dragon scales with glowing cracks, lower left arm of bare bones, lower right arm in silver knight armor, mismatched horns, big torn ears, glowing yellow eye, huge fangs, glowing green heart inside an exposed rib cage, dark green stitched skin',
'S':'colossal goblin king consumed by a star, midnight blue black skin like a night sky with glowing golden cracks, half of the face broken off revealing blinding golden star light, golden star core in the chest, golden crown shards, torn purple royal loincloth, big torn ears, snarling fangs'}
def run(J):
    for r in ThreadPoolExecutor(3).map(lambda a:px(*a),J):print(r)
    print(call('GET','/balance',None)['subscription']['generations'])
    S=Image.new('RGB',(180*len(J),164),(74,86,92))
    for i,j in enumerate(J):
        m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i*180+2,2),m)
    S.resize((S.width*2,S.height*2),0).save('g.png')
if __name__=='__main__':run([(f'{n}{s}',P[n]+T,176,160,f'I{n}.png',s,5) for n in 'ABS' for s in(170,300)])
