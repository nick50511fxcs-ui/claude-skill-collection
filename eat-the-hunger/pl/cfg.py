# 형태마다 장면 순서. 1,2,3: 공격, u: 고유 스킬, b: 물기. | 앞은 준비, 뒤는 때린 다음. l0~l4는 코드로 만드는 덮치기
LG='l0 l1|l2 l2 l3 l4 i'
S=dict(s=1)
def LL(**k):return dict(S,**{'1':LG,'2':'l1 l0|l2 l3 l3 l4 i','3':'l0 l0 l1 l1|l2 l2 l3 l3 l4 i'},**k)
W=lambda _1,_2,_3,_u,**k:dict({'1':_1,'2':_2,'3':_3,'u':_u},**k)
CFG={
'hob':W('a4 a5 a6|a7 a7 a8 a8 i','a2 a2 a3|a1 a1 a2 i','a3 a4 a5 a6|a7 a7 a8 a8 i','u1 u2 u4 u4|u6 u6 u8 u8',b='b1 b2 b3 b4 b5 b6 b8'),
'scout':W('i a1|a3 a3 a4 a5 a7','a8 a6|a2 a3 a4 a5 a6','i u6 u6|u1 u2 u3 u4 u5','u1 u2 u3|u4 u7 u8',b='b1 b2 b3 b4 b5 b6 b7'),
'sham':W('a1 a3|u5 u5 u6 u7 u8','u1 u2|u5 u6 u7 u8','u1 u2 u3 u4|u5 u5 u6 u7 u8','u1 u2 u3 u4|u3 u4 u5 u6',b='b1 b2 b3 b4 b5 b8'),
'orc':W('a1 a2|a3 a3 a4 a5 a7 a8','a8 a1|u3 u3 u4 u5 u6','a1 a2 u2|a3 a3 a4 a4 a5 a6','u5 u6|u5 u6',b='b1 b2 b3 b4 b5 b6 b8'),
'fighter':W('a4 a5|a1 a1 a2 a3 a4','a5 a6|a7 a7 a8 a3 a4','a4 a5 a6|a7 a7 a8 a8 a3 a4','u2 u3 u4|a7 u7 u8 u8',b='b1 b2 b3 b4 b5 b6 b8'),
'bugbear':W('a1 a2|a7 a7 a8 a1','a1 a4|a7 a8 a8 a1','a1 a2 a4 a4|a7 a7 a8 a8 a1 i','u2 u3 u6|u7 u7 u8 i',b='b1 b2 b3 b4 b5 b6 b8'),
'assassin':W('i a1|a5 a6 a6 a7 a8','a8 a7|a6 a5 a4 a4','i a1 a1|a5 a6 a6 a7 a7 a8','u2 u3|u4 u5 u6',b='b1 b2 b3 b4 b5 b6 b8'),
'shaman':W('a1 a2|a7 a7 a8 a8','a3 a4|a7 a8 a8','a1 a2 u3 u3|a7 a7 a8 a8 i','u1 u2 u3 u4|u5 u6 u7 u8',b='b1 b2 b3 b4 b5 b6 b8'),
'ghoul':W('a2 a3|a4 a5 a7 a8','a8 a2|a5 a4 a6 a8','a2 a3 u5 u5|a4 a4 a5 a6 a7 a8','u5 u6 u6|u3 u2 u1 u1',b='b1 b2 b3 b4 b5 b6 b8'),
'slm':LL(u='l0 l1|l2 l2 l3 l4'),'acid':LL(u='u1 u2 u3|u4 u6 u7 u8'),'mirror':LL(u='i|i'),'diamond':LL(u='u1 u2|u3 u4 u5 u6'),
'twin':W('a1 a2|a3 a3 a4 a5 a7','a7 a1|a3 a4 a5 a6','a1 a1 a2|a3 a3 a4 a4 a5 a7','u1 u2|u3 u4 u5 u6 u8 i',s=1),
'mimic':W('a1 a2|a3 a3 a4 a5 a7','a8 a2|a3 a4 a5 a7','a1 a1 a2|a3 a3 a4 a4 a5 a7','u1 u2|u3 u4 u5 u6 u8',s=1),
'venom':W('a1 a3 a4|a6 a6 a7 a5 a3','a2 a4|a6 a7 a5 a3','a1 a2 a3 a4|a6 a6 a7 a8 a5 i','u1 u2 u3|u4 u5 u6 u7',s=1),
'iron':W('a1 a2|a3 a3 a4 a5 a8','a8 a2|a3 a4 a5 a7','a1 a1 a2|a3 a3 a4 a5 a6 a8','u2 u3 u4|u5 u6 u7 u8',s=1),
'swarm':W('a1 a2|a3 a3 a4 a5 u7 i','u1 u2|u3 a4 u5 u7 i','a1 a1 a2|a3 a3 a4 a5 u6 u7','u1 u2|u3 u4 u5 u6 u7 u8',s=1),
'lava':W('a1 a2|a4 a4 a5 a6 a7','a2 a3|a4 a5 a6 a7','a1 a2 a3|a4 a4 a5 a5 a6 a7','u1 u2 u3|u4 u4 u7 u8',s=1),
'bolt':W('a1 a2|a3 a3 a4 u7 i','u1 u2|u3 u3 u4 u6 u7','u1 u1 u2|u3 u3 u4 u5 u6 u7','u1 u2|u3 u3 u4 u5 u6 u7',s=1),
'colony':W('a1 a2|a3 a3 a4 a5 a7','a7 a1|a3 a4 a5 a6','a1 a1 a2|a3 a3 a4 a4 a5 a7','u1 u2|u3 u3 u4 u5 u6 u7',s=1),
'shade':W('i a1|a3 a3 a4 a5 a7','a7 a6|a3 a4 a5 a7','a1 a1 a2|a3 a3 a4 a4 a5 a7','u1 u2 u3|u4 u5 u6 u7 u8',s=1),
'gem':W('a1 a2|a5 a5 a6 a7 a3','a3 a4|a5 a6 a7 a3','a1 a2 a3 a4|a5 a5 a6 a6 a7 a3','u1 u2|u3 u4 u5 u6',s=1),
'magma':W('a1 a2|a3 a4 a4 a5 a7 a8','a2 a1|a4 a5 a6 a8','a1 a1 a2|a3 a4 a4 a5 a6 a7','u1 u2|u3 u3 u4 u5 u6',s=1),
'storm':W('a1 a2|a3 a4 a5 a6 a7','a1 a2|a4 a5 a6 a7','a1 a1 a2|a3 a4 a5 a5 a6 a7','u1 u2|u3 u4 u5 u6 i',s=1),
'plague':W('a1 a2|a4 a4 a5 a3 i','a3 a2|a4 a5 a5 a3','a1 a2 a2|a4 a4 a5 a5 a3 i','u1 u2|u3 u4 u5 u6 i',s=1),
'queen':W('a1 a2|a4 a4 a5 a6 a7','a2 a1|a5 a4 a6 a7','a1 a1 a2|a4 a5 a5 a6 a7 a8','u1 u2|u3 u3 u4 u1 i',s=1),
'maskeater':W('i a1|a2 a2 a3 a4 a5','a5 a1|a2 a3 a4 a6','i a1 a1|a2 a2 a3 a3 a4 a5','i u1|u2 u2 u3 u4 u5 u7',s=1),
}
for k in 'skl soldier collector wisp spear archer fourarm bluefire warden bonearcher giant beast soulmage swordsman sniper siege wolfking lantern musician'.split():CFG[k]={}
CFG['skl']=W('a1 a2|a3 a3 a4 i','a2 a1|a3 a4 a4 i','a1 a1 a2|a3 a3 a4 a4 i i','u1 u2|u3 u3 u2 u1')
CFG['soldier']['1']='a1 a2|a3 a3 a4 a7 a8';CFG['soldier']['u']='u1 u1|u5 u5 u6 u7'
CFG['collector']['u']='u1 u2 u3|u4 u4 u5 u6 u7'
CFG['wisp']['u']='u1 u2|u3 u4 u5 u6 u7'
CFG['spear'].update({'2':'a2 a7|a5 a4 a5 a6 a7','u':'u4 u5 u6 u7|u5 u4 u6'})
CFG['archer'].update(W('a1 a2|a3 a3 a4 i','a1 a2|a3 a3 a4 i','a1 a1 a2|a3 a3 a4 i i','a1 a2|a3 a4 i a2 a3 i'))
CFG['fourarm']['u']='u3 u4 u8 a3|u3 u4 u8 a3'
CFG['warden']['u']='u1 u2 u3 u4|u5 u5 u6 u7'
CFG['bonearcher'].update(W('a1 a2|a3 a4 a5 a6 a7','a1 a2|a4 a5 a6 a7','a1 a1 a2 a3|a4 a4 a5 a6 a7','a1 a1 a2 a2|u1 u2 u3 a4 a6'))
CFG['giant'].update(W('i a1|a2 a3 a4 a5 a7 a8','a8 a1|a3 a4 a4 a6 a8','u2 u3 u4 u5|a3 a3 a4 a5 a6 a8','u2 u3 u4|u7 u8 u8'))
CFG['beast'].update(W('a1 a2|a3 a4 a5 a6 a8','a8 a2|a4 a5 a6 a7 a8','a1 a1 a2|a3 a4 a4 a5 a6 a8','a2 a3 a4|a5 a6 a7',b='a1 a2 a3 a4 a4 a5 a6 a8'))
CFG['soulmage']['u']='u1 u2 u3 u4|u5 u5 u6 u7'
CFG['sniper'].update(W('a1 a2|a3 a4 a5 a6','a1 a2|a4 a3 a5 a6','a1 a1 a2 a3|a4 a4 a5 a6 a7','u1 u2 u3 u4|u5 u6 u7 u8'))
CFG['siege'].update(W('i i|a1 a2 a3 a4 a5 a6','i i|a2 a3 a4 a5','i i i|a1 a2 a3 a4 a5 a6','i u7 u8|u1 u2 u3 u4 u5 u6'))
CFG['wolfking'].update(W('a1 a1|a4 a4 a5 a6 a7','a7 a1|a4 a5 a6 a7','a1 a1 u1|u2 a4 a4 a5 a6 a7','u1 u1|u2 u3 u4 u5 u5 u6',b='a1 a4 a4 a5 a5 a6 a7'))
CFG['lantern']['u']='u1 u2 u3|u4 u5 u6 u7'
CFG['musician'].update(W('i a5|a1 a2 a3 a4 a5','a6 a5|a2 a3 a4 a5','i a5 a5|a1 a1 a2 a3 a4 a5','i u5|u1 u2 u3 u4 u5 u6'))
DEF={'1':'a1 a2|a3 a3 a4 a5 a6 a7','2':'a6 a2|a3 a4 a5 a7 a8','3':'a1 a1 a2|a3 a3 a4 a5 a6 a7 a8','u':'u1 u2|u3 u4 u5 u6 u7 u8'}
def fin():
    for k in CFG:
        for q in DEF:CFG[k].setdefault(q,DEF[q])
fin()
FACE={}
for t in 'hob(16,8) scout(16,10) sham(19,12) orc(26,13) fighter(20,9) bugbear(27,10) assassin(24,8) shaman(16,14) ghoul(28,9) troll(23,11) ogre(23,9) gladiator(19,12) ogremage(16,10) imp(18,10) wight(19,10) redcap(13,16) doppel(12,9) werewolf(31,11) gnoll(25,12) skl(9,9) soldier(16,10) collector(19,11) wisp(15,14) spear(12,14) archer(16,9) fourarm(20,14) bluefire(12,14) warden(20,11) bonearcher(20,11) giant(23,8) beast(35,14) soulmage(17,11) swordsman(13,10) sniper(15,9) siege(24,16) wolfking(35,13) lantern(14,14) musician(14,11) ogrelord(20,10) rocktroll(26,9) oni(18,12) blackknight(16,9) highshaman(13,14) demon(21,11) vampspawn(16,9) boneknight(17,8) shade5(20,9) stalker(21,9) lycan(28,13) minotaur(21,10)'.split():
    k,v=t[:-1].split('(');FACE[k]=tuple(map(int,v.split(',')))
CFG.update({
'ogrelord':dict(u='u1 u2 u3 u4|a3 a3 a4 a5 a6'),'rocktroll':dict(u='u1 u2|u5 u6 u6 u7'),
'oni':W('a2 a3 a4|a5 a5 a6 a7 a8','a8 u2|a5 a6 a7 a8','a1 a2 a3 a4|a5 a5 a6 a6 a7 a8','u1 u2 u3|a5 u2 a5 a6 a7'),
'blackknight':W('a4 a5|a7 a7 a8 a8 i','a3 a6|a7 a8 a3 i','a3 a4 a5 a6|a7 a7 u7 u7 a8 a8','u3 u4 u5 u6|u7 u7 u8 u8'),
'highshaman':{},'demon':dict(u='u1 u2|u3 u4 u5 u6 u7'),'vampspawn':dict(u='u1 u2|u3 u4 u2 u1'),
'boneknight':W('a1 a2|a4 a5 a6 a7 a8','a2 a3|a5 a6 a7 a8','a1 a2 a3|a4 a5 a6 a6 a7 a8','a2 a3|a5 a6 a7 a6 a8'),
'shade5':W('i a1|a2 a3 a4 a5 a6','a8 a7|a2 a3 a4 a6','i a1 a1|a2 a2 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6 u7 u8',fly=1),
'stalker':W('i a8|a2 a3 a4 a5 a6','a8 a7|u3 u4 u6 u8','i a8 a8|a2 a3 a3 a4 a5 a6','u1 u2|u3 a2 a3 u4 u6 u8'),
'lycan':W('i a1|a2 a3 a4 a5 a6','a7 a6|u3 u4 u5 u6','i a1 a1|a2 a2 a3 a4 a5 a6','u1 u2|u3 a2 u3 u4 a3 u5 u6'),
'minotaur':dict(u='u1 u1|u2 u3 u4 u5 u6')})
for k in 'troll ogre gladiator ogremage imp wight redcap doppel werewolf gnoll'.split():CFG[k]={}
fin()
CFG['rocktroll'].update(W('a1 a2|a5 a5 a6 a7 a8','a4 a4|a5 a6 a7 a8','a1 a2 a3 a4|a5 a5 a6 a6 a7 a8','a1 a2|a3 a4 a5 a6 a7'))
CFG['skl'].update(W('i a2|a3 a3 a4 a5 a7','a7 a6|a3 a4 a5 a7','i a2 a2|a3 a3 a4 a4 a5 a7','u1 u2|u3 u3 u2 u1'))
CFG['gnoll'].update(W('a2 a3|a5 a5 a6 a7 a8','u1 u2|u3 u4 u5 a7','a1 a2 a3 a4|a5 a5 a6 a6 a7 a8','u8 u8|u2 u3 u3 u4 u5 u6'))
CFG['ogre'].update(W('a3 a4 a6|a7 a7 a8 a8 i','u2 u4|u7 u7 u8 i','a3 a4 a5 a6|a7 u7 u7 u8 u8 a8','u2 u3 u4 u5 u6|u7 u7 u8 u8'))
CFG['troll']['u']='u1 u2 u3 u4 u5 u6|u7 u7 u8 u8'
CFG['gladiator']['u']='u2 u3 u4|u6 u7 u7 u8'
CFG['ogremage']['u']='u1 u2 u3 u4|u5 u5 u6 u7'
CFG['doppel'].update(W('i a1|a2 a3 a4 a5','a5 a1|a2 a3 a4 a5','i a1 a1|a2 a3 a3 a4 a5 i','u1 u2|u3 u4 u5 u6 u7'))
CFG['werewolf'].update(W('i a1|a2 a3 a4 a5 a6','a7 a6|a2 a3 a4 a5','i a1 a1|a2 a2 a3 a4 a5 a6','u1 u2|u3 u4 u5 u5 u6 u7'))
CFG['redcap'].update(u='u2 u3 u4|u5 u7 a4 a5');CFG['imp']['fly']=1
for k in 'm_wolf m_red m_black m_swolf m_boar m_tusker m_lord'.split():CFG[k]={'q':1,'u':'a1 a2|a3 a4 a5 a6 a7','n':32}
for k in('m_bat','m_dusk'):CFG[k]={'q':1,'fly':1,'u':'a1 a2|a3 a4 a5 a6 a7','n':28}
CFG['m_first']={};CFG['m_nameless']=W('a2 a3 a4|a5 a5 a6 a7 a8','a8 a3|a5 a6 a7 a8','a1 a2 a3 a4|a5 a5 a6 a6 a7 a8','u1 u2 u3|u4 u5 u6 u7 u8')
for k in('beast','wolfking'):CFG[k]['q']=1
CFG['siege']['bob']=1
fin()

# 6차
SIX='cyclops frostgiant firegiant asura dullahan lich ifrit deathknight vampire phantom nightmare manticore chimera wyvern general bonerain chariot centipede priest conductor obsidian faceless volcano thunderhead rotbog thousand m_yeti m_golem m_spider m_harpy'.split()
CFG.update({
'cyclops':W('a2 a3|a5 a5 a6 a7 a8','a4 a3|a5 a6 a7 a8','a1 a2 a3 a4|a5 a5 a6 a7 a8','u1 u2 u3 u4|u5 u5 u6 u7'),
'frostgiant':W('a1 a3|a5 a5 a6 a7 a8','a4 a3|a5 a6 a7 a8','a1 a3 a4|u2 u3 a5 a6 a7','a1 a4|u2 u3 u4 u6 u7'),
'firegiant':W('a2 a4|u5 a7 a8 a8','a5 a6|u5 u6 u7 u8','a2 a3 a4 a5|u5 u5 u6 u7 u8','u1 u2 u3 u4|u5 u5 u6 u7'),
'asura':W('a1 a2|a3 a4 a5 a7 a8','a7 a2|a4 a5 a6 a8','u3 u4|u5 u5 u6 u7 u8','u1 u2 u3|a3 a4 a5 a6 u5 u6'),
'dullahan':W('i a1|a3 a3 a4 a5 a7','u4 u5|a3 a4 a5 a6','a1 u3 u4|a3 a3 a4 a5 a6 a7','u1 u2 u3 u4|u5 u6 u7 u8'),
'lich':W('a2 a3|a5 a6 a7 a8','a3 a4|a6 a7 a8','a1 a2 a3 a4|a5 a5 a6 a7 a8','a1 a2 a3|a4 a4 a3 a2'),
'ifrit':W('i a1|a3 a3 a4 a5 a7','a2 a1|a3 a4 a5 a6','u3 u4|a3 a3 a4 a5 a6 a8','u1 u2 u3|u4 u5 u6 u7 u8',bob=1),
'deathknight':W('a2 a3|a7 a7 a8 i','a5 a6|a7 a8 i','a3 a4 a5 a6|u3 u4 u5 a7 a8','a3 a4 a5|u3 u3 u4 u5 u6 u7'),
'vampire':W('i u4|a3 a4 a5 a6 a7','a8 u5|a3 a5 a6 a7','u3 u4 u5|a3 a3 a4 a5 a7 a8','u2 u3 u4|u5 u6 u7 u8'),
'phantom':W('a1 a2|a3 a3 a4 a5 a7','u3 u4|a3 a4 a5 a6','u1 u2 u3 u4|u5 u5 u6 u7 u8','u1 u2 u3|u4 u5 u6 u5 u4',fly=1,bob=1),
'nightmare':W('i a2|a4 a5 a6 a7 a8','a7 a3|a5 a4 a6 a8','a1 a2 a3|a4 a4 a5 a6 a7 a8','u2 u3 u4|u5 u6 u7 u8',q=1,b='a1 a2 a3 a4 a5 a6 a7'),
'manticore':W('i a1|a3 a4 a5 a6 a8','a7 a1|a4 a5 a6 a7','u1 u2|u4 u5 u6 u7 u8','u1 u2|u3 u4 u5 u6 u7',q=1,b='a1 a3 a4 a4 a5 a6 a7'),
'chimera':W('i a5|a1 a2 a3 a4 a6','a8 a6|a2 a3 a4 a5','i a5 a5|a1 a2 a3 a4 a5 a6','u1 u2|u3 u3 u4 u5 u6',q=1,b='a5 a1 a2 a3 a4 a5 a6'),
'wyvern':W('u1 u4|a1 a2 a3 a4 a5','u5 u6|a2 a3 a4 a6','u4 u5 u6|a1 a2 a3 a4 a5 a7','u4 u5 u6 u7|u8 u4 u5 u6 u8',q=1,fly=1,b='a5 a1 a2 a3 a4 a5 a6'),
'general':W('a1 a2|a3 a3 a4 a5 a7','u2 u4|a3 a4 a6 a8','u1 u2 a1 a2|a3 a3 a4 a5 a6 a8','u1 u2 u3|u4 u5 u6 u7 u8'),
'bonerain':W('a1 a2|a3 a4 a6 a7','a1 a2|a3 a5 a6 a7','a1 a1 a2 u2|a3 a4 a5 a6 a7','u1 u2|u3 u4 u3 u4 u6'),
'chariot':W('i a1|a2 a3 a4 a5 a7','a7 a1|a3 a4 a5 a6','u1 u3|u4 u5 u6 u7 u8','u1 u2 u3|u4 u5 u6 u7 u8'),
'centipede':W('u1 a5|a3 a4 a5 a6 a7','a8 a4|a3 a5 a6 a7','u3 u4|u5 u6 a3 a4 a5 a6','u2 u3 u4|u5 u6 u7 u8',q=1,b='u3 u4 a3 a4 a5 a6 a7'),
'priest':W('i u2|a1 a2 a3 a4 a5','a7 u3|a2 a3 a4 a5','u2 u3 u4|a1 a1 a2 a3 a4 a6','u1 u2 u3 u4|u5 u6 u7 u8'),
'conductor':W('i u1|a1 a2 a3 a4 a5','a6 u1|a2 a3 a4 a5','i u1 u1|a1 a1 a2 a3 a4 a6','u1 u2|a7 u1 a6 u2'),
'obsidian':W('a1 a2|a4 a5 a6 a7','a2 u1|a3 a4 a6 a8','u1 u2 u3|u5 u5 u6 u7 u8','u1 u2 u3|u4 u5 u5 u6 u7'),
'faceless':W('i w5|a3 a4 a5 a6','w6 w5|a4 a5 a6','i w5 w5|a3 a3 a4 a5 a6','w5 w6|u3 u4 u5 u6 u8'),
'volcano':LL(u='i u1|u1 u2 u2 u1 l3'),'thunderhead':W('l0 l1|l2 l2 l3 l4 i','l1 l0|l2 l3 l4 i','u1 u2|u3 u3 u4 u5 u6 i','u1 u2|u3 u4 u5 u6 i',s=1),
'rotbog':LL(u='u1 u2|u3 u4 u5 u6 i'),'thousand':LL(u='a1 a2|a3 a4 a4 a5')})
LP=LG
for k in 'm_yeti m_golem m_spider m_harpy'.split():CFG[k]={'u':'a1 a2|a3 a4 a5 a6 a7','q':1,'n':34}
CFG['m_harpy']['fly']=1
for k in SIX:CFG[k]['big']=1
fin()
for t in 'cyclops(24,10) frostgiant(23,9) firegiant(23,9) asura(23,12) dullahan(16,9) lich(14,10) ifrit(20,8) deathknight(20,9) vampire(14,8) phantom(15,8) nightmare(32,11) manticore(34,16) chimera(30,11) wyvern(33,11) faceless(16,11) obsidian(22,11) general(19,12) bonerain(18,10) chariot(16,13) centipede(29,14) priest(12,11) conductor(11,11) m_yeti(24,12) m_golem(23,10) m_harpy(24,12)'.split():
    k,v=t[:-1].split('(');FACE[k]=tuple(map(int,v.split(',')))
# 7차
SEVEN={
'hundred':W('i a1|a2 a3 a4 a5','a5 a1|a2 a3 a4 a6','i i a1|a2 a2 a3 a4 a5 a6','u1 u2 u3|u4 u5 u6 u7'),
'berg':W('a1 a2|a3 a4 a5 a6','a6 a1|a3 a4 a5 a7','a1 a1 a2 a2|a3 a3 a4 a5 a6','u1 u2 u3 u4|u5 u6 u7 u8'),
'rakshasa':W('a1 a2|a3 a4 a5 a6','a7 a8|u3 u4 u5 u6','a1 a1 a2|a3 a3 a4 a5 a6 a7','u1 u2|u3 u4 u5 u6 u7'),
'yaksha':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','u1 u2|a3 a3 a4 a5 a6','u1 u2 u3|u4 u5 u6 u7 u8'),
'archlich':W('a1 a2|a3 a4 a5','a6 a2|a3 a4 a6','u1 u2 u3|a3 a3 a4 a5 a6','u2 u3 u4|u5 u6 u7 u8'),
'archdemon':W('a1 a2|a3 a4 a5 a6','a7 a2|a3 a4 a5','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6 u7'),
'elemental':W('a1 a2|a3 a4 a5 a6','a7 a2|u3 u4 u5 u6','a1 a1 a2|a4 a4 a5 a5 a6 a7','u1 u2|u3 u3 u4 u5 u6'),
'vamplord':W('a1 a2|a3 a4 a5 a6','a7 a2|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6 a7','u2 u3 u4|u7 u7 u8 u7'),
'bonedragon':W('a7 a8|a2 a3 a4 a5','a5 a6|a2 a3 a4','a7 a8 a1|a2 a2 a3 a4 a5','u1 u2|u3 u4 u5 u6 u7',b='a1 a1 a2 a2 a3 a3 a4 a5'),
'reaper':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a2 a2|a3 a3 a4 a5 a6','u1 u2 u3|u4 u5 u6 u7'),
'shadowlord':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6'),
'direwolf':W('a1 a2|a3 a4 a5 a6','a7 a8|a3 a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6',b='a1 a2 a3 a3 a4 a4 a5 a6'),
'basilisk':W('a1 a2|a3 a4 a5 a6','a7 a8|a3 a4 a5','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6 u7',b='a1 a2 a3 a3 a4 a4 a5 a6'),
'drake':W('a6 a1|a2 a3 a4 a5','a7 a8|a3 a4 a5','a6 a1 a1|a2 a3 a3 a4 a5','u2 u3|u4 u5 u6 u7 u8',b='a1 a1 a2 a2 a3 a3 a4 a5'),
'sunslime':W('a1 a2|a3 a4 a5 a6','a7 a1|a3 a4 a5','a1 a1 a2|a3 a4 a4 a5 a6 a7','u1 u2 u3|u4 u5 u6 u7',s=1),
'stormeye':W('a1 a2|a3 a4 a5 a6','a7 a1|a3 a4 a5','a1 a1 a2|a3 a4 a4 a5 a6 a7','u1 u2|u3 u4 u5 u6',s=1),
'plaguemother':LL(u='u1 u2|u3 u4 u5 u6'),'livingnest':LL(u='u1 u2|u3 u4 u5 u6'),
'mimicking':W('a1 a2|a3 a4 a5 a6','a7 a2|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6 a7','u1 u2|u3 u4 u5 u6',s=1),
'crystalfort':W('a1 a2|a3 a4 a4 i','a4 a2|a3 a4 i','a1 a1 a2|a3 a3 a4 a4 i i','u1 u1|u2 u3 u3 u1',s=1),
'marshal':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2 u3|u4 u5 u6 u7'),
'thousandhand':W('i a1|a2 a3 a4 i','u1 u2|u3 u4 u5','u1 u1 u2|u3 u3 u4 u5 u6','u1 u2|u3 u4 u3 u4'),
'walkingtomb':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u3 u4 u5|u6 u7 u8'),
'seadragon':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6',b='a1 a2 a3 a3 a4 a4 a5 a6'),
'lighthouse':W('a1 a1|a2 a3 a4 a5','a7 a8|a3 a4 a5','a1 a1 a1|a2 a2 a3 a4 a5','u1 u2|u3 u4 u5 u6'),
'maestro':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6')}
for k in SEVEN:SEVEN[k]['big']=1
CFG.update(SEVEN)
for k in 'm_lizard m_ash m_fhound m_obs'.split():CFG[k]={'u':'a1 a2|a3 a4 a5 a6 a7','q':1,'n':34,'big':1}
for k in 'n_witch n_smith n_fox n_knight'.split():CFG[k]={'1':'i|i','2':'i|i','3':'i|i','u':'i|i','n':34}
fin()
for k in SEVEN:CFG[k]['big']=1
for t in 'hundred(20,9) berg(18,9) rakshasa(21,9) yaksha(16,9) archlich(18,11) archdemon(21,12) elemental(16,9) vamplord(20,8) bonedragon(30,10) reaper(19,12) shadowlord(15,10) direwolf(33,12) basilisk(31,10) drake(30,10) mimicking(17,11) marshal(17,11) thousandhand(19,9) walkingtomb(17,12) seadragon(27,12) lighthouse(15,13) maestro(20,9) m_lizard(32,8) m_ash(19,12) m_fhound(31,9) m_obs(17,9) n_witch(12,12) n_smith(18,8) n_fox(16,10) n_knight(17,9)'.split():
    k,v=t[:-1].split('(');FACE[k]=tuple(map(int,v.split(',')))
EIGHT={
'titan':W('a1 a2|a5 a6 a7 a8','a3 a4|a6 a7 a8','a1 a2 a3|a5 a5 a6 a7 a8','u1 u2 u3 u4|u5 u6 u7 u8',kp='ui'),
'mountain':W('a1 a2|a4 a5 a6 i','a3 a2|a5 a6 a7','a1 a2 a2|a3 a4 a5 a6 a7','u1 u2|u3 u4 u5 u6 u7'),
'wargod':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2 u3 u4|u5 u6 u7 u8'),
'asuraking':W('a1 a2|a3 a4 a5 a6','u1 u2|u3 u4 u5 u6','a1 a1 a2|u3 u3 u4 u5 u6','u1 u2|u3 u4 u5 u6 u7'),
'demonlord':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2 u3 u4|u5 u6 u7 u8'),
'calamity':W('a1 a2|a3 a4 a5','a6 a1|a3 a4 a5','u1 u2 u3|a3 a3 a4 a5 a6','u1 u2 u3|u4 u5 u6 u7',kp='wauihbed'),
'firstvamp':W('a1 a2|a3 a4 a5 a6','u1 u2|u3 u4 u5','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6 u7'),
'deadking':W('a1 a2|a3 a4 a5 a6','a7 a2|a3 a4 a5','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2 u3|u4 u5 u6 u7',bob=1,fly=1,kp='wauihbed'),
'abyss':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6 u7',kp='ui'),
'nightreaper':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2 u3|u4 u5 u6 u7',kp='wauihbed'),
'moonwolf':W('a1 a2|a3 a4 a5 a6','a7 a8|a3 a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6',b='a1 a2 a3 a3 a4 a4 a5 a6'),
'elderdragon':W('a8 a1|a2 a3 a4 a5','a7 a8|a2 a3 a4','a8 a1 a1|a2 a3 a3 a4 a5','u1 u2|u3 u4 u5 u6 u4 u5 u6',b='a8 a1 a1 a2 a2 a3 a4 a5'),
'lavasea':W('a1 a2|a3 a4 a5 i','a6 a1|a3 a4 i','a1 a1 a2|a3 a4 a4 a5 a6 i','u1 u2 u3|u4 u5 u6 u7',s=1),
'thundersea':W('a1 a2|a3 a4 a5 i','a6 a1|a3 a4 i','a1 a1 a2|a3 a4 a4 a5 a6 i','u1 u2|u3 u4 u5 u6',s=1),
'rotqueen':W('a1 a2|a3 a4 a5 i','a7 a2|a3 a4 i','a1 a1 a2|a3 a3 a4 a5 a6 i','u1 u2|u3 u4 u5 u6',s=1),
'slimecity':LL(u='u1 u2|u3 u4 u5 u6'),
'mirrorlord':W('a1 a2|a3 a4 a5 a6','a7 a2|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6 a7','u1 u2|u3 u4 u5 u6',s=1,kp='wauihbed'),
'bonewarlord':W('a1 a2|a3 a4 a5 a6','a7 a8|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6'),
'bonefort':W('i a1|a2 a3 a4 a5','a6 a1|a2 a3 a4','a1 a1|a2 a2 a3 a4 a5','u1 u2|u3 u4 u5 u6',b='a1 a1 a1 a2 a2 a3 a4 a5'),
'bonestorm':W('a1 a2|a3 a4 a5 a6','a2 a1|a4 a5 a6','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6 u7',fly=1,kp='waihbed'),
'soulguide':W('a1 a1|a2 a3 a4 a5','a7 a8|a3 a4 a5','a1 a1 a1|a2 a2 a3 a4 a5','u1 u2|u3 u4 u5 u6 u7',kp='wauihbed'),
'requiemchoir':W('a1 a2|a3 a4 a5 a6','a7 a2|a3 a4 a5','a1 a1 a2|a3 a3 a4 a5 a6','u1 u2|u3 u4 u5 u6 u7',bob=1),
'm_silver':{'u':'a1 a2|a3 a4 a5 a6 a7','n':34},'m_xbow':{'u':'a1 a2|a3 a4 a5 a6','n':34},'m_hound':{'u':'a1 a2|a3 a4 a5 a6 a7','q':1,'n':34},'m_doll':{'u':'a1 a2|a3 a4 a5 a6 a7','n':34},
'm_garg':{'u':'a1 a2|a4 a5 a6 a7','fly':1,'q':1,'n':34},'m_griffin':{'u':'a1 a2|a3 a4 a5 a6 a7','q':1,'n':34},
'h_shield':{'u':'a1 a2|a3 a4 a5 a6 a7','n':34},'h_archer':{'u':'a1 a2|a3 a4 a5','n':34},'h_priest':{'u':'a1 a2|a3 a4 a5 a6','n':34}}
for k in EIGHT:EIGHT[k]['big']=1
CFG.update(EIGHT)
BX8=1
for t in 'titan(32,30) mountain(34,30) wargod(33,31) asuraking(32,32) demonlord(34,30) calamity(29,31) firstvamp(33,31) deadking(34,32) abyss(32,29) nightreaper(35,31) moonwolf(42,37) elderdragon(43,31) thundersea(31,28) rotqueen(32,30) mirrorlord(32,27) bonewarlord(31,27) bonefort(43,42) bonestorm(34,35) soulguide(31,31) requiemchoir(32,30) m_silver(31,31) m_xbow(31,32) m_hound(41,35) m_doll(33,29) m_garg(36,34) m_griffin(43,33) h_shield(30,29) h_archer(31,32) h_priest(30,32)'.split():
    k,v=t[:-1].split('(');FACE[k]=('raw',)+tuple(map(int,v.split(',')))
