from sty import *
K='Keep the exact spelling: top line "EAT THE", bottom line "HUNGER". Keep every letter in the same place and easy to read. '
S='Chunky low-resolution pixel art game title logo, big readable pixels, thick near-black outline, hard 3-4 tone shading, no smooth gradients, no anti-aliasing. '
E=lambda d,s:('/edit-image-pro-flash',{'image':im('TL_base.png'),'method':'text','description':d,'no_background':True,'seed':s})
J={'TL_a':E(K+S+'Turn the letters into cracked old bone, ivory with moss-green shadows at the bottom. A huge bite with clear tooth marks is torn out of the top right corner of the last letter R, with a few crumbs falling. The U is an open monster mouth with white fangs inside and a dark purple throat.',11),
'TL_b':E(K+S+'Turn the big word HUNGER into one hungry monster: olive green goblin skin letters, rows of sharp ivory fangs hanging from the top edges and rising from the bottom edges of the letters, two long pointed goblin ears growing out left and right of the word, one glowing yellow eye inside the letter U. The small words EAT THE are carved ivory bone.',12),
'TL_c':('/create-image-pro-flash',{'description':'Game title logo that reads exactly "EAT THE" on a small top line and "HUNGER" on a big bottom line, correct spelling. '+S+'Rough hand-carved ivory and moss green letters, the word HUNGER sits between the upper and lower jaws of a dark beast, big ivory fangs above and below, purple dark throat behind the letters, dark fantasy forest mood, wide centered composition, transparent background','image_size':{'width':192,'height':80},'no_background':True,'seed':13})}
def go(k):p,b=J[k];return wait(k,call('POST',p,b),110)
if __name__=='__main__':
    print(call('GET','/balance',None)['subscription']['generations'])
    with ThreadPoolExecutor(3) as p:
        for r in p.map(go,J):print(r)
    print(call('GET','/balance',None)['subscription']['generations'])
