import sys;sys.argv=['x']
from sty import *
import base64,time
from PIL import Image
m=Image.open('s7/hah.png').convert('RGBA');p=m.load()
for y in range(12):
    for x in range(96):
        if p[x,y][3] and (y<9 or not 28<x<68 and False):p[x,y]=(0,0,0,0)
m.save('s7/A_heart.png');print(m.getbbox())
def ed(k,d,s):
    r=call('POST','/edit-image-pixen',{'image':im('s7/A_heart.png'),'description':d,'no_background':True,'seed':s})
    q=None
    for _ in range(40):
        time.sleep(2);q=call('GET','/background-jobs/'+r['background_job_id'],None)
        if q.get('status') in('completed','failed'):break
    g=(q.get('last_response') or q)['image'];open(f's7/A_{k}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]));return k
S=', same pose, same size, same outline, everything else unchanged'
with ThreadPoolExecutor(2) as P:print(list(P.map(lambda a:ed(*a),[('heart1','the same monster heart with two or three thin cracks on the flesh glowing gold'+S,6),('heart2','the same monster heart badly wounded: many jagged cracks all over it with bright golden light leaking out'+S,4)])))
A='the monster heart beats strongly, contracts and swells, its fanged mouth opens and closes a little, stays in the same place, looping'
with ThreadPoolExecutor(3) as P:
    for r in P.map(lambda k:anim('s7/F_'+k,f's7/A_{k}.png',8,A),['heart','heart1','heart2']):print(r)
print(call('GET','/balance')['subscription']['generations'])
S=Image.new('RGB',(98*9,340),(70,80,76))
for j,k in enumerate(['heart','heart1','heart2']):
    for i in range(9):
        q=Image.open(f's7/F_{k}_{i}.png').convert('RGBA');S.paste(q,(i*98,j*113),q)
S.save('../zs/bC.png')
