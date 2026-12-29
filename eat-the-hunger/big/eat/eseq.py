# 포식 장면 순서. (묶음, 순서): 묶음 H 집어 먹기, A 물어뜯기, S 덮어 녹이기, B 혼 빨아들이기. '2.3' = 씨앗 2의 3번 장면
SEQ={
'hob':('H','2.1 2.2 2.2 2.3 2.4 2.5 2.6 2.5 2.6 2.6 2.7 2.8'),
'ogrelord':('H','1.1 1.2 1.2 1.3 1.6 1.7 1.6 1.7 1.7 1.6 1.8 1.8'),
'direwolf':('A','2.2 2.3 2.4 2.5 2.3 2.6 2.4 1.3 1.4 1.5 1.7 1.8'),
'drake':('A','1.1 1.2 1.3 1.2 1.3 1.4 1.3 1.4 1.5 1.6 1.7 1.8'),
'slm':('S','1.1 1.2 1.3 1.4 1.4 1.5 1.6 1.7 1.8'),
'queen':('S','1.1 1.2 1.3 1.4 1.3 1.4 1.5 1.6 1.7 1.8'),
'skl':('B','2.1 2.2 2.3 2.4 2.5 2.6 2.5 2.6 2.7 2.8'),
'lich':('B','1.1 1.2 1.3 1.4 1.3 1.4 1.5 1.5 1.6 1.6 1.7 1.8'),
}
def Q(t):
    for l in t.strip().split('\n'):
        k,sd,o=l.split(None,2);SEQ[k]=(__import__('eform').F[k][0],' '.join(x if '.' in x else sd+'.'+x for x in o.split()))
Q("""
ghoul 1 1 2 2 3 4 5 4 5 6 6 0 0
troll 1 1 2 2 3 4 5 4 5 6 6 0 0
minotaur 1 1 1 3 4 5 6 7 5 6 6 0 0
frostgiant 1 1 1 2 3 4 5 4 5 6 6 7 8
mountain 1 1 1 2 3 4 5 6 5 6 7 7 0
obsidian 1 1 2 2 3 4 5 4 5 5 0 0 0
gobemperor 2 1 2 2 3 4 5 6 5 6 7 7 8
berg 1 1 1 2 3 4 5 6 5 6 7 7 8
imp 2 1 2 3 4 5 6 4 5 6 7 7 8
asura 2 1 2 3 4 5 6 5 6 7 7 8 8
beast 1 1 2 3 4 5 4 6 5 4 6 7 8
manticore 1 1 2 3 4 5 4 6 5 6 4 7 8
wyvern 1 1 2 3 5 3 5 6 5 6 2 8 8
elderdragon 1 1 2 3 4 5 4 5 6 5 6 7 8
seadragon 1 1 2 3 4 5 4 5 6 5 6 7 0
basilisk 1 1 2 3 4 5 4 5 6 5 6 7 8
acid 1 1 2 3 4 5 5 6 7 8
mirror 1 1 2 3 4 5 4 5 6 7 8
swarm 1 1 2 3 4 5 4 5 6 7 8
bolt 1 1 2 3 4 4 5 6 7 8
shade 1 1 2 3 4 5 6 5 6 7 8
crystalfort 1 1 2 3 4 4 5 6 7 8
soldier 1 1 2 3 3 4 5 6 5 6 7 8
giant 1 1 2 3 3 4 4 7 4 7 8 8 0
blackknight 1 1 2 3 4 5 6 5 6 7 8
vampire 1 1 2 3 4 5 6 5 6 7 8
siege 1 1 2 3 4 5 6 5 6 7 8
""")
Q("""
scout 1 1 1 2 3 4 5 4 5 6 6 7 8
fighter 1 1 1 2 3 4 5 4 5 6 7 7 8
bugbear 1 1 1 3 4 5 4 5 6 6 7 7 0
assassin 1 1 1 3 4 5 6 4 5 6 5 0 0
shaman 1 1 1 2 3 4 5 4 5 6 7 7 8
twin 1 1 2 3 4 5 4 5 6 7 8
mimic 1 1 2 3 4 5 4 5 6 7 8
venom 1 1 2 3 4 5 4 5 6 7 0
iron 1 1 2 3 4 5 4 5 6 7 8
lava 1 1 2 3 4 3 4 3 2 1 0
colony 1 1 2 3 4 5 4 5 6 7 8
gem 1 1 2 3 4 5 4 5 6 7 8
collector 1 1 2 3 4 5 6 5 6 7 8 0
wisp 1 1 2 3 4 5 6 5 6 7 8 0
spear 1 1 2 3 4 5 6 5 6 7 8 0
archer 1 1 2 3 4 5 6 5 6 7 8 0
fourarm 1 1 2 3 4 5 6 5 6 7 8 0
bluefire 1 1 2 3 4 5 6 5 6 7 8 0
wight 1 1 2 2 5 6 7 6 5 6 7 8 0
gnoll 1 1 1 2 3 4 5 4 5 6 7 7 8
warden 1 1 2 3 4 5 6 5 6 7 8 0
bonearcher 1 1 2 3 4 5 6 5 6 7 8 0
gladiator 1 1 1 2 3 4 5 4 5 6 6 0 0
ogremage 1 1 1 2 3 4 5 4 5 6 7 7 8
redcap 1 1 1 2 3 4 5 4 5 6 7 7 8
doppel 1 1 2 3 4 5 6 5 6 7 8 0
""")
Q("""
ogre 1 1 1 2 3 4 5 3 4 5 6 7 8
soulmage 1 1 2 3 4 5 6 5 6 7 8 0
rocktroll 1 1 1 2 3 4 5 6 5 6 7 7 0
oni 1 1 1 2 3 4 5 6 5 6 7 7 8
vampspawn 1 1 2 3 4 5 6 5 6 7 4 0
boneknight 1 1 2 3 4 5 6 5 6 7 8 0
shade5 1 1 2 3 4 5 6 5 6 7 8 0
stalker 1 1 1 2 3 4 5 6 5 6 7 7 0
lycan 1 1 1 2 3 4 5 6 4 5 6 7 8
undyingsoul 1 1 2 3 4 5 6 5 6 7 8 0
bonemount 1 1 2 3 4 5 4 6 5 4 6 7 8
endlesswar 1 1 2 4 5 6 5 6 7 8 0
coverall 1 1 2 3 4 5 6 5 6 7 8
lifesea 1 1 2 3 4 5 4 5 6 7 8
firstbeast 1 1 2 3 4 5 4 6 5 6 7 8
voidself 1 1 2 3 3 4 5 6 5 6 7 8 0
deathself 1 1 2 3 4 4 7 7 8 8 0
""")
Q("""
magma 1 1 2 3 4 5 4 5 3 2 1 0
plague 1 1 2 3 4 5 6 5 6 7 8 0
maskeater 1 1 2 3 4 5 4 5 6 7 8
swordsman 1 1 2 3 4 5 6 5 6 7 8 0
sniper 1 1 2 2 5 6 7 6 7 8 0
wolfking 1 1 2 3 4 5 6 4 5 6 7 8
lantern 1 1 2 3 4 5 6 5 6 7 8 0
musician 1 1 2 2 4 5 6 5 6 7 8 0
cyclops 1 1 1 2 3 4 5 4 5 6 7 8 0
firegiant 1 1 1 2 3 4 5 4 5 6 6 7 8
dullahan 1 1 2 2 6 6 7 6 7 8 0
ifrit 1 1 1 2 3 4 5 6 4 5 6 7 0
deathknight 1 1 2 3 4 5 6 5 6 7 8 0
nightmare 1 1 2 3 4 5 6 4 5 6 7 8
chimera 1 1 2 3 4 5 6 4 5 6 7 8
demonking 1 1 2 3 5 6 7 6 7 8 0
abysseye 1 1 2 3 4 5 4 5 6 7 8 0
chaosdragon 1 1 2 3 4 5 3 4 5 6 7 0
elementmother 1 1 2 3 4 5 6 5 6 7 8
swarmhand 1 1 2 3 4 5 4 5 6 7 8
mimicgod 1 1 1 2 5 6 5 6 5 0
deepslime 1 1 2 3 4 5 6 5 4 3 1 0
lastvanguard 1 1 2 3 4 5 6 5 6 7 8 0
graveyard 1 1 2 3 4 5 4 5 6 7 8
eternalflame 1 1 2 3 4 5 6 5 6 7 8 0
lastbier 1 1 2 3 4 5 4 5 6 7 8
""")
Q("""
volcano 1 1 2 3 4 5 6 5 6 7 8
rotbog 1 1 2 3 4 5 6 5 6 7 0
thousand 1 1 2 3 4 5 4 5 6 7 8
bonerain 1 1 2 3 4 5 6 5 6 7 8 0
soulguide 1 1 2 2 6 7 6 7 6 8 0
requiemchoir 1 1 2 3 4 5 6 5 6 7 8 0
eldertitan 1 1 1 2 3 4 5 4 5 6 7 7 8
suragod 1 1 1 2 3 4 5 6 5 6 7 7 0
""")
Q("""
faceless 1 1 2 3 4 5 4 5 6 7 8
chariot 1 1 2 3 4 5 6 5 6 7 8 0
centipede 1 1 2 3 4 5 6 4 5 6 7 8
priest 1 1 2 3 4 5 6 5 6 7 8 0
conductor 1 1 2 3 4 5 6 5 6 7 8 0
hundred 1 1 1 2 3 4 5 6 4 5 6 7 0
rakshasa 1 1 2 2 3 4 5 6 4 5 6 7 8
yaksha 1 1 2 2 3 4 5 4 5 6 6 7 8
rotqueen 1 1 2 3 4 5 6 5 6 7 8
slimecity 1 1 2 3 4 5 4 5 6 7 8
mirrorlord 1 1 2 3 4 5 6 5 6 7 8
bonewarlord 1 1 2 3 4 5 6 5 6 7 8 0
underking 1 1 2 3 4 5 6 5 6 7 8 0
worldgiant 1 1 1 2 3 4 5 6 5 6 7 7 0
archfiend 1 1 2 3 7 6 7 6 7 8 0
""")
# 지울 네모: '형태_씨앗.장면': [(x0,y0,x1,y1,규칙)]  규칙 all, far(원래 색에서 먼 것)
CUT={**{f'venom_1.{i}':[(56 if i>1 else 57,20,80,80,'all')] for i in(1,2,3,4)},'shade5_1.4':[(46,18,58,37,'far')],'shade5_1.3':[(40,62,50,74,'far')],'undyingsoul_1.4':[(47,18,56,33,'all')],'voidself_1.6':[(0,0,80,27,'all')],'soulmage_1.4':[(30,0,48,34,'all')],'deathself_1.7':[(0,0,80,25,'all')],'deathself_1.8':[(0,0,80,25,'all')],'centipede_1.4':[(40,40,80,80,'red')],'centipede_1.8':[(40,30,80,80,'red')],'conductor_1.1':[(41,65,45,76,'all')],'conductor_1.2':[(40,66,44,76,'all')],'conductor_1.3':[(40,60,43,76,'all')],'conductor_1.5':[(39,20,46,36,'all')],'hundred_1.1':[(52,60,80,76,'white')],'underking_1.4':[(47,18,58,44,'white')],'archfiend_1.6':[(0,0,80,21,'all')],'archfiend_1.7':[(0,0,80,14,'all')],**{f'mirrorlord_1.{i}':[(x,20,80,80,'all')] for i,x in((1,56),(2,56),(3,50))},'elemental_1.6':[(0,0,80,24,'all')],'elemental_1.7':[(0,0,80,22,'all')],'titan_1.1':[(48,0,62,27,'all')],'titan_1.2':[(44,0,62,20,'all')],'titan_1.3':[(40,0,62,16,'all')],'firstvamp_1.4':[(43,20,56,42,'white')],'firstvamp_1.5':[(41,0,56,41,'white')],'firstvamp_1.6':[(41,0,56,30,'all')],'firstvamp_1.7':[(41,0,56,30,'all')],'firstvamp_1.8':[(41,0,56,30,'all')],'maestro_1.1':[(48,30,60,52,'all')],'maestro_1.2':[(48,20,60,52,'all')],'maestro_1.3':[(48,20,60,38,'all')],'maestro_1.5':[(46,0,60,37,'all')],'maestro_1.6':[(40,0,60,28,'all')],'maestro_1.7':[(40,0,60,30,'all')],'maestro_1.8':[(40,0,60,30,'all')],'reaper_1.7':[(10,0,36,40,'all')],'reaper_1.8':[(10,0,36,34,'all')],'marshal_1.5':[(40,0,60,33,'all'),(35,36,46,43,'white')],'marshal_1.4':[(37,38,60,47,'white')],'marshal_1.6':[(30,0,60,20,'all')],'marshal_1.7':[(30,0,60,20,'all')],'marshal_1.8':[(30,0,60,20,'all')],'calamity_1.4':[(33,0,60,33,'all')],'calamity_1.5':[(33,0,60,33,'all')],'calamity_1.6':[(33,0,60,33,'all')],'phantom_2.2':[(35,64,45,75,'cy')],'phantom_2.3':[(42,28,52,68,'cy')],'phantom_2.4':[(39,10,49,36,'all')],'phantom_2.5':[(38,0,52,23,'all')],'phantom_2.6':[(38,0,52,12,'all')],'phantom_2.7':[(38,0,52,6,'all')],'archlich_2.3':[(43,28,49,46,'cy')],'archlich_2.4':[(40,8,48,36,'all')],'archlich_2.5':[(40,0,48,30,'all')],'archlich_2.6':[(40,0,48,10,'all')],'archlich_2.7':[(40,0,48,8,'all')],'onceall_2.4':[(52,48,66,76,'white')],'onceall_2.5':[(55,50,74,76,'all')],'onceall_2.6':[(57,50,76,76,'all')],'bonefort_2.2':[(45,60,60,76,'fire')],'bonefort_2.3':[(45,50,62,76,'fire')],'bonefort_2.4':[(46,42,64,76,'fire')],'archer_1.2':[(38,64,46,76,'cy')],'archer_1.3':[(38,64,46,76,'cy')],'archer_1.5':[(40,28,46,40,'cy')],'archer_1.6':[(40,14,46,40,'cy')],'sniper_1.2':[(0,0,80,80,'cy')],'sniper_1.5':[(0,0,80,80,'cy')],'sniper_1.6':[(0,0,80,80,'cy')],'ifrit_1.1':[(55,58,80,72,'all')],'ifrit_1.2':[(58,58,80,74,'all')],'ifrit_1.3':[(60,40,80,80,'all')],'eternalflame_1.3':[(49,45,62,60,'all')],'eternalflame_1.4':[(48,18,60,40,'all')],'eternalflame_1.5':[(44,0,80,27,'all')],'eternalflame_1.6':[(40,0,80,22,'all')],'eternalflame_1.7':[(38,0,80,24,'all')],'eternalflame_1.8':[(40,0,80,27,'all')],'graveyard_1.1':[(54,55,80,80,'red')],'soulguide_1.6':[(30,0,70,24,'all')],'soulguide_1.7':[(30,0,70,20,'all')],'voidself_1.7':[(0,0,80,20,'all')],'voidself_1.8':[(0,0,80,20,'all')],'hob_2.3':[(38,58,46,72,'red')],'hob_2.4':[(38,58,46,72,'red')],'hob_2.5':[(38,59,60,72,'red')],'hob_2.7':[(40,44,56,56,'red'),(48,44,56,54,'all')],'hob_2.8':[(44,50,60,66,'red'),(50,50,60,58,'all'),(52,50,60,66,'all')]}
# 망토나 몸이 고기와 같은 붉은색인 형태: 이 x보다 오른쪽의 붉은 점만 고기로 본다
MX={'ogrelord':44,'mountain':57,'mountain_1.3':54,'mountain_1.4':50,'mountain_1.5':42,'mountain_1.6':40,'mountain_1.7':40,'gobemperor':40}
# 붉은 고기로 뽑은 형태(첫 묶음)
REDM=set('hob ogrelord ghoul minotaur frostgiant obsidian berg fighter bugbear assassin shaman'.split())
# 장면을 옮길 값: 떠오른 장면을 제자리로 (dx,dy)
Q("""
elemental 1 1 2 3 4 5 4 5 6 7 8
vamplord 1 1 2 3 4 5 6 5 6 7 8 0
bonedragon 1 1 2 3 4 5 6 5 6 7 8
reaper 1 1 2 3 5 6 5 6 7 8 0
shadowlord 1 1 2 3 4 5 6 5 6 7 8 0
plaguemother 1 1 2 3 4 5 4 5 6 7 8
livingnest 1 1 2 3 4 5 4 5 6 7 8
mimicking 1 1 2 3 4 5 4 5 7 8
maestro 1 1 2 3 4 5 6 5 6 7 8 0
titan 1 1 1 2 3 4 3 4 5 6 7 8 0
wargod 1 1 2 2 4 5 6 5 6 7 0
asuraking 1 1 2 3 4 5 6 4 5 6 7 0
demonlord 1 1 2 3 4 5 6 4 5 6 7 8
calamity 1 1 2 3 4 5 6 5 6 7 8 0
firstvamp 1 1 2 3 4 5 6 5 6 7 8 0
deadking 1 1 2 3 4 5 6 5 6 7 8 0
abyss 1 1 2 3 4 5 6 5 6 7 7 0
nightreaper 1 1 2 3 4 5 6 5 6 7 8 0
moonwolf 1 1 2 3 4 5 6 4 5 6 7 8 0
thundersea 1 1 2 3 4 5 6 5 4 3 2 1 0
""")
Q("""
marshal 1 1 2 3 4 5 6 5 6 7 8 0
thousandhand 1 1 2 3 4 5 6 5 6 7 8 0
walkingtomb 1 1 2 3 4 5 6 5 6 7 8 0
lighthouse 1 1 2 3 4 5 6 4 5 6 7 8
""")
Q("""
orc 2 1 1 2 3 4 5 6 5 6 7 8 0
werewolf 2 1 1 2 3 4 5 6 5 6 7 8 0
phantom 2 1 1 2 3 4 5 6 5 6 7 8 0
archlich 2 1 1 2 3 4 5 6 5 6 7 8 0
sham 2 1 1 2 3 4 5 4 5 6 7 8 0
highshaman 2 1 1 2 3 4 5 6 5 6 7 8 0
demon 2 1 1 2 4 5 4 5 6 7 8 0
onceall 2 1 1 2 3 6 2 3 6 3 6 2 1 0
archdemon 3 1 1 2 3 4 5 6 5 6 7 8 1.0
lavasea 3 1 1 2 3 4 5 6 5 4 6 7 8 1.0
storm 2 1 1 2 3 4 5 6 5 6 7 8 0
thunderhead 2 1 1 2 3 4 5 6 5 6 7 8 0
worldwolf 2 1 1 2 3 4 5 4 3 4 5 6 7 8 0
ruingod 2 1 1 2 3 4 5 6 5 6 7 8 0
sunslime 2 1 1 2 3 5 2 5 6 7 8 0
general 2 1 1 2 3 4 5 6 5 6 7 8 0
bonestorm 2 1 1 2 4 5 4 5 4 5 6 7 0
bonefort 2 1 1 2 3 4 3 4 3 4 2 1 0
diamond 2 1 1 2 3 4 3 4 3 4 7 8 0
stormeye 1 2 2 3 4 5 4 3 5 4 8 0
""")
SEQ['stormeye']=(SEQ['stormeye'][0],'2.1 2.1 1.2 1.3 1.4 1.5 1.4 1.3 1.5 1.4 1.8 1.0')
# 바닥 맞추기: 형태마다 {장면: 더 내릴 칸}, 번개 덧그리기: {장면: (dx,dy)}
AL={'storm':{},'stormeye':{},'thunderhead':{'2.2':2,'2.3':4,'2.4':6,'2.5':8,'2.6':8,'2.7':5,'2.8':2}}
OV={'thunderhead':{'2.2':(1,0),'2.3':(0,0),'2.4':(-1,0),'2.5':(1,0),'2.7':(-1,0)},'stormeye':{'1.2':(1,0),'1.4':(-1,0),'1.8':(1,0)}}
# 어두운 점을 몸 색으로 메울 네모 (슬라임 얼굴에 생긴 눈코입)
PT={**{f'mirrorlord_1.{i}':[(36,41,43,49,(200,208,220))] for i in(1,2,3,4,5,6,7,8)},**{f'rotqueen_1.{i}':[(30,y,42,y+6,(142,142,46))] for i,y in((1,49),(2,51),(7,53),(8,46))}}
# 떨어진 조각을 남길 크기 (머리 불꽃이 떠 있는 형태)
DT={'dullahan':25}
MV={**{'thundersea_1.%d'%i:(0,d) for i,d in((2,4),(3,11),(4,19),(5,24),(6,26),(7,25),(8,21))},**{'abysseye_1.%d'%i:(0,d) for i,d in((2,9),(3,15),(4,23),(5,28),(6,27),(7,20),(8,13))}}

