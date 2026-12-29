import json
D='''worldgiant 0 5
ruingod 0 14
archfiend 3 8
deathself 0 8
voidself -1 5
firstbeast 6 6
lifesea 0 4
coverall 0 3
onceall 0 3
endlesswar 1 8
bonemount 8 16
undyingsoul 1 7
suragod 0 5
underking 1 6
chaosdragon 7 5
gobemperor 1 7
elementmother 0 5
swarmhand 0 12
mimicgod 4 5
deepslime -4 11
graveyard 0 10
eternalflame 0 5
lastbier 0 6
titan -9 9
mountain 2 6
wargod 0 6
asuraking 0 10
demonlord 0 5
calamity 0 12
firstvamp 0 9
deadking 1 4
lavasea 0 6
thundersea 0 5
rotqueen 0 8
slimecity 0 2
mirrorlord 0 6
bonewarlord -6 4
bonefort 12 22
bonestorm 0 10
soulguide -1 6
requiemchoir 0 14
hundred 0 4
berg 10 5
rakshasa 0 4
yaksha 0 4
archlich 0 3
archdemon -6 6
elemental 0 2
vamplord 0 2
reaper 2 7
shadowlord 0 5
direwolf 3 2
basilisk 2 2
sunslime 0 10
stormeye 0 4
plaguemother 0 8
livingnest 0 4
mimicking 0 4
crystalfort 0 8
marshal 0 3
thousandhand 0 3
walkingtomb 0 8
seadragon 3 6
lighthouse 0 6
maestro 0 2
cyclops 2 4
firegiant 3 3
asura 0 4
dullahan 2 4
vampire 1 0
nightmare 4 4
manticore 4 6
chimera 4 2
volcano 0 8
thunderhead 0 4
rotbog 0 3
thousand 0 4
faceless 1 3
obsidian -4 4
general 2 4
bonerain -1 3
chariot 4 3
centipede 6 6
priest 0 5
conductor 0 3'''
import re
L=open('pkq.log').read();o={}
for l in D.split('\n'):
    k,a,b=l.split();m=re.search(r'^'+k+r' \(.*?, \[(-?\d+), (-?\d+)\], ',L,re.M);x,y=int(m[1])+int(a),int(m[2])+int(b);o[k]=[x,y]
json.dump(o,open('face85.json','w'))
import sys;sys.argv=['x','n']
from pk85 import *
T=Image.new('RGB',(17*100+4,5*116),(60,70,76));gr=ImageDraw.Draw(T)
for i,k in enumerate(KS):
    a,X,Y=base(k);cx,cy=X+o[k][0],Y+o[k][1];t=Image.new('RGBA',(24,24));t.paste(Image.fromarray(a),(12-cx,12-cy));t=t.resize((96,96),0);x,y=i%17*100+4,i//17*116+4;T.paste(t,(x,y),t);gr.text((x,y+97),k,fill=(255,255,160))
T.save('_ic85.png')
