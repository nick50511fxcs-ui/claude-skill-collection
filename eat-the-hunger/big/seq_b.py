# 형태별 장면 순서. a: 당김|때림, 2: 두 번째 공격(없으면 a에서), 3: 마무리, u: 고유 스킬(12칸), x: 맞음(h) 물기(b0 b1) 먹기(e0 e1), b: 무는 장면 줄
S={
'troll':dict(a='A2 A3 A4|A6 A7 A7 A8',two='A8 A5 A6|A7 A7 A8 A8',thr='A1 A2 A3 A4 A4 A4 A5|A6 A7 A7 A7 A8 A8',u='U1 U2 U2 U3 U4 U5 U6|U7 U7 U7 U8 U8',x='A2 U1 A8 U8 U1'),
'ogre':dict(a='A3 A4 A5|A8 A8 A8 A8',two='A2 A3 A7|U7 U7 U8 U8',thr='A2 A3 A4 A4 A5 A5 A7|A8 A8 A8 A8 A8 A1',u='U2 U3 U4 U5 U6|U7 U7 U7 U7 U8 U8 U8',x='A1 A1 U7 U8 A1'),
'ogremage':dict(a='A2 A3 A4|A5 A6 A7 A8',two='A3 A4 A4|A6 A7 A8 A8',thr='A1 A2 A3 A3 A4 A4 A4|A5 A6 A7 A8 A8 A8',u='U1 U1 U2 U3 U4|U5 U6 U7 U8 U5 U6 U8',x='U1 U2 A6 U1 U2'),
'giant':dict(a='A2 A3 A5|A7 A7 A8 A8',two='U2 U3 U6|U7 U7 U8 U8',thr='A2 A3 A3 A4 A4 A5 A6|A7 A7 A8 A8 A8 A8',u='U2 U3 U4 U5 U6|U7 U7 U7 U7 U8 U8 U8',x='U2 A2 A7 A8 U8'),
'rocktroll':dict(a='A2 A3 A5|A7 A7 A8 A8',two='A4 A5 A6|A7 A8 A8 A8',thr='A1 A2 A3 A4 A4 A5 A6|A7 A7 A8 A8 A8 A8',u='U1 U2 U3 U5|U6 U7 U8 U7 U8 U7 U8 U6',x='U1 U2 A8 A8 U3'),
'oni':dict(a='A4 A5 A6|A7 A8 A8 A8',two='U3 U4 A5|A7 A8 A8 A8',thr='A3 A4 A4 A5 A5 A6 A6|A7 A8 A8 A8 A8 A8',u='A4 A5 A6 A6|A7 A8 A8 A8 A8 U8 U8 U8',x='A2 U3 A8 A8 A2'),
'minotaur':dict(a='A3 A4 A5|A8 A8 A8 A8',two='A2 A5 A7|A8 A8 A8 A8',thr='A2 A3 A4 A4 A5 A6 A7|A8 A8 A8 A8 A8 A8',u='U1 U2 U2 U3 U3|U4 U5 U6 U7 U8 U8 U8',x='U1 A2 U5 A8 A1'),
'cyclops':dict(a='A3 A4 A5|A8 A8 A8 A8',two='A2 A3 A6|A8 A8 A8 A8',thr='A2 A3 A3 A4 A4 A5 A6|A8 A8 A8 A8 A8 A1',u='U1 U1 U1 U2 U2 U3|U6 U7 U5 U7 U8 U1',x='U1 A2 U6 U3 U4'),
'frostgiant':dict(a='A3 A4 A5|A7 A8 A8 A8',two='A2 A5 A6|A7 A8 A8 A8',thr='U1 U2 U2 U3 U3 U4 U4|U6 U6 U7 U7 U8 U8',u='U1 U2 U3 U4|U6 U6 U7 U7 U7 U8 U8 U8',x='A2 A2 A8 U7 U8'),
'firegiant':dict(a='A5 A6 A7|A8 A8 A8 A8',two='U2 U3 U4|U5 U6 U7 U7',thr='A4 A5 A5 A6 A6 A7 A7|A8 A8 A8 A8 A8 A8',u='U1 U2 U3 U4|U5 U5 U6 U6 U7 U7 U8 U8',x='A2 A3 U5 U7 U8'),
'berg':dict(a='A3 A4 A5|A7 A8 A8 A8',two='A2 A3 A5|A7 A8 A8 A8',thr='A1 A2 A3 A4 A4 A5 A5|A7 A8 A8 A8 A8 A8',u='U2 U3 U5 U6 U6|U7 U7 U8 U8 U8 U8 U8',x='A2 A2 A8 A8 U2'),
'titan':dict(a='A3 A4 A5|A7 A8 A8 A8',two='A2 A4 A6|A7 A8 A8 A8',thr='A1 A2 A3 A4 A4 A5 A6|A7 A8 A8 A8 A8 A8',u='U1 U2 U3 U4|U8 U8 U8 U8 U8 U8 U8 U8',x='A2 A1 A8 U8 A1'),
'mountain':dict(a='A3 A4 A5|A7 A7 A8 A8',two='U3 U4 U5|U6 U7 U8 U8',thr='A1 A2 A3 A4 A4 A5 A6|A7 A7 A8 A8 A8 A8',u='U2 U3 U4 U5|U6 U7 U8 U7 U8 U7 U8 U8',x='A1 A2 U6 A8 A7'),
'eldertitan':dict(a='A3 A4 A5|A8 A8 A8 A8',two='A2 U1 U2|U5 U5 U8 U8',thr='A1 A2 A2 A3 A4 A5 A5|A8 A8 A8 A8 A8 A8',u='U1 U2 U3 U4|U5 U5 U5 U8 U8 U8 U8 U8',x='A2 A1 A8 U8 U5'),
'worldgiant':dict(a='A3 A4 A5|A7 A7 A8 A8',two='A2 A3 A6|A7 A8 A8 A8',thr='A1 A2 A3 A4 A4 A5 A6|A7 A7 A8 A8 A8 A8',u='U1 U2 U2 U3|U4 U5 U6 U5 U7 A7 A8 A8',x='U1 A1 A7 A8 U2'),
'wyvern':dict(a='A2 A3 A4|A5 A6 A7 A8',two='A3 A4 A4|A6 A7 A8 A8',thr='U1 U2 U2 U3 U4 U5 U5|U6 U7 U7 U8 U8 U8',u='U1 U2 U3 U4 U5 U5 U6|U7 U7 U8 U8 U1',x='A1 A1 A7 U8 U7',b='A1 A3 A5 A6 A7 A8'),
'drake':dict(a='A2 A3 A4|A5 A6 A7 A8',two='A3 A4 A4|A6 A7 A8 A8',thr='A1 A2 A2 A3 A3 A4 A4|A5 A6 A7 A8 A8 A8',u='U2 U3|U4 U5 U6 U7 U8 U1 U2 U3 U4 U5 U6 U7 U8',x='A2 A3 A7 U2 U1',b='A2 A3 A5 A6 A7 A8'),
'bonedragon':dict(a='A2 A3 A4|A5 A6 A7 A8',two='A3 A4 A4|A6 A7 A8 A8',thr='A1 A2 A2 A3 A3 A4 A4|A5 A6 A7 A8 A8 A8',u='U1 U1|U2 U3 U4 U5 U6 U7 U8 U5 U4 U3',x='A1 A2 A7 A1 A2',b='A2 A3 A5 A6 A7 A8'),
'elderdragon':dict(a='A2 A3 A4|A5 A6 A7 A8',two='A3 A4 A4|A6 A7 A8 A8',thr='A1 A2 A2 A3 A3 A4 A4|A5 A6 A7 A8 A8 A8',u='U1 U2|U3 U4 U5 U6 U7 U8 U5 U6 U7 U8 U5 U4 U2 U1',x='A1 A2 A7 U1 A1',b='A2 A3 A5 A6 A7 A8'),
'chaosdragon':dict(a='A1 A2 A3|A6 A7 A7 A8',two='A3 A4 A5|A6 A7 A7 A8',thr='A1 A2 A2 A3 A3 A4 A5|A6 A7 A7 A7 A8 A8',u='U1 U2 i U1 U2|U3 U4 U5 U6 U7 U8 U8',x='A1 A2 A7 A2 A3',b='A2 A5 A6 A7 A7 A8'),
}
# 뽑은 씨앗이 11이 아닌 것
SD={'rocktroll_w':12,'cyclops_u':12,'mountain_a':12,'worldgiant_a':12}
# 그 밖의 10종. w: 걷기 장면 줄(여덟 칸), n: 서 있을 때의 장면 줄
S2={
'hob':dict(a='A3 A4 A5|A7 A8 A8 A8',two='A2 A4 A6|A7 A8 A8 A8',thr='U1 U1 U2 A3 A4 A5 A6|U7 U7 U8 U8 U8 U8',u='U1 U2 U3 A5 A6|U7 U7 U8 U8 U8',x='U1 A2 A7 A8 U1'),
'sham':dict(a='A2 A3 A4|A5 A6 A7 A8',two='A1 A2 A4|A5 A7 A8 A8',thr='U1 U2 A2 A3 A3 A4 A4|A5 A6 A7 A8 A8 A8',u='U1 U2 U3|U4 U5 U6 U7 U8 U5 U6 U7',x='U1 A1 A5 U1 U2'),
'collector':dict(a='A3 A4 A6|A7 A8 A8 A8',two='A2 A5 A6|A7 A8 A8 A8',thr='A1 A2 A3 A4 A4 A5 A6|A7 A8 A8 A8 A8 A8',u='U3 U4 U5 U6 U6|U7 U7 U8 U8 U8',x='A3 A2 A8 A8 U1'),
'bugbear':dict(a='A3 A4 A6|A7 A8 A8 A8',two='A2 A3 A5|A7 A8 A8 A8',thr='U1 A2 A3 A4 A4 A5 A6|A7 A8 A8 A8 A8 A8',u='U1 U3 U4 U5 U6 U6|U7 U8 U8 U8',x='U1 U2 A7 A8 U1'),
'ghoul':dict(a='A3 A4 A5|A6 A7 A8 A8',two='U1 A2 A5|A7 A7 A8 A8',thr='A1 A2 U2 U2 U3 U3 A5|A6 A7 A7 A8 A8 A8',u='U1 U2 U3 U4|U5 U6 U5 U6 U7 U8 U8',x='A1 A2 A8 U5 U6',b='A2 A5 A6 A7 A8 A8'),
'beast':dict(a='A1 A2 A3|A5 A6 A7 A8',two='U1 A1 A4|A5 A6 A7 A8',thr='U1 U1 U1 A1 A2 A3 A4|A5 A5 A6 A7 A7 A8',u='U1 U2 U3 U4 U5 U6|U7 U7 U8 U8',x='U1 A3 A7 U1 A8',b='A3 A5 A6 A6 A7 A8'),
'nightmare':dict(a='A1 A2 A3|A5 A6 A7 A8',two='A2 A3 A4|A5 A6 A7 A8',thr='A1 A1 A2 A2 A3 A3 A4|A5 A6 A6 A7 A7 A8',u='U1 U2 U3|U4 U5 U6 U7 U8 U1 U2 U3 U4 U5 U6 U7 U8',x='U1 A2 A6 A1 A2',b='A1 A3 A5 A6 A7 A8'),
'seadragon':dict(a='A1 A2 A6|A7 A7 A8 A8',two='A3 A4 A6|A7 A8 A8 A8',thr='A1 A1 A2 A2 A3 A5 A6|A7 A7 A8 A8 A8 A8',u='U1 U1 U2|U3 U4 U5 U6 U5 U4 U7 U8',x='U1 A2 A7 A8 U1',b='A2 A5 A7 A7 A8 A8',w='w1 w2 w3 w4 w5 w6 w7 w8'),
'moonwolf':dict(a='A1 A2 A3|A5 A6 A7 A8',two='A2 A3 A4|A5 A7 A7 A8',thr='A1 A1 A2 A2 A3 A4 A4|A5 A6 A7 A7 A8 A8',u='U1 U2 U3 U4 U5|U6 U6 U7 U7 U8 U8',x='A1 A3 A7 A8 A1',b='A2 A3 A5 A6 A7 A8'),
'abysseye':dict(a='A2 A3 A4|A6 A7 A8 A8',two='A1 A2 A5|A6 A8 A7 A8',thr='A1 A2 A2 A3 A3 A4 A5|A6 A7 A8 A7 A8 A8',u='i A1 U1|U2 U3 U4 U5 U6 U5 U6 U5 U4 U2',x='A2 A1 U4 U2 U3',b='A2 A3 U2 U4 U4 U2',w='i w1 w4 w4 w6 w7 w1 i'),
}
S.update(S2)
# 슬라임 24종 (눈코입 없음)
S3={
'slm':dict(a='A1 A3 A4|A5 A6 A7 A8',two='A2 A4 A4|A6 A5 A7 A8',thr='A1 A1 A2 A2 A3 A3 A4|A5 A5 A6 A6 A7 A8',u='U1 U2 U3 U5|U6 U7 U7 U8 U6',x='w8 A2 A6 w8 w7',b='A3 A4 A5 A6 A7 A8',w='w8 w1 w2 w2 w5 w6 w7 w8',n='i i w7 w8 w8 w7'),
'twin':dict(a='A1 A2 C1|C2 C3 C4 C5',two='A2 C1 C2|C3 C4 C4 A8',thr='A1 A1 A2 A2 C1 C1 C2|C3 C3 C4 C4 C5 A8',u='U1 U2 U3 U4|U5 U6 U7 U8 U8 U8',x='w1 A1 A8 w1 w8',b='A2 C1 C2 C3 C4 C5',w='w1 w8 w2 w3 C6 w3 w8 w1',n='i i w8 w1 w1 w8'),
'mimic':dict(a='A1 A3 A6|A7 A7 A8 A8',two='A2 A4 A5|A7 A8 A8 A8',thr='U1 U2 U2 U3 U3 U4 U4|A7 A7 A8 A8 A8 A8',u='U1 U2 U3 U4|U5 U6 U7 U8 U5 U6 U7',x='w1 A2 A7 A1 A4',b='A2 A4 A7 A7 A8 A8',n='i i i w8 w8 w8'),
'venom':dict(a='A1 A2 A4|A5 A6 A7 A8',two='A3 A4 A4|A6 A6 A7 A8',thr='A1 A1 A2 A2 A3 A3 A4|A5 A6 A6 A7 A7 A8',u='U1 U2 U3 U4|U5 U6 U7 U8 U7 U6',x='w6 A2 A6 w6 w7',b='A2 A4 A5 A6 A7 A8',n='i i w7 w7 w8 w8'),
'iron':dict(a='A1 A3 A4|A6 A7 A8 A8',two='A2 A4 A5|A7 A8 A8 A8',thr='A1 A1 A2 A2 A3 A4 A5|A6 A7 A7 A8 A8 A8',u='U1 U2 U3 U4 U5|U6 U7 U8 U6 U7 U8 U6 U7 U8',x='w8 A1 A7 w8 w7',b='A2 A4 A6 A7 A8 A8',n='i i i w8 w8 w8'),
'swarm':dict(a='w1 A1 A1|A2 A3 A5 A8',two='U1 U1 w1|A3 A4 A7 A8',thr='w1 w1 U1 U1 U1 A1 A1|A2 A3 A4 A5 A7 A8',u='U1 U1 U2|U3 U4 U5 U6 U7 U8 w8',x='U1 w1 A2 U1 w1',b='w1 A1 A2 A2 A3 A1',n='i i w1 w1 w8 w8'),
'lava':dict(a='A1 A2 A4|A6 A7 A8 A8',two='A2 A3 A5|A6 A7 A7 A8',thr='A1 A1 A2 A2 A3 A4 A5|A6 A7 A7 A8 A8 A8',u='U1 U2 U3 U4|U5 U6 U6 U7 U7 U8',x='w6 A1 A7 w6 w7',b='A1 A5 A6 A7 A7 A8',n='i i w8 w8 w7 w8'),
'bolt':dict(a='A1 A2 A3|A5 A6 A7 A8',two='A2 A3 A4|A6 A7 A7 A8',thr='A1 A1 A2 A2 A3 A3 A4|A5 A6 A6 A7 A7 A8',u='U1 U2 U3 U4|U5 U6 U7 U8 U7 U6 U7',x='w1 A1 A7 w1 w7',b='A1 A3 A6 A7 A7 A8',n='i i w7 w7 w8 w8'),
'gem':dict(a='A1 A2 A4|A5 A6 A7 A8',two='A2 A3 A4|A7 A6 A7 A8',thr='A1 A1 A2 A2 A3 A3 A4|A5 A6 A6 A7 A7 A8',u='U1 U1 U2 U3|U4 U5 U6 U7 U8 U6 U4 U2',x='w8 A1 A6 w8 w7',b='A2 A4 A5 A6 A7 A8',n='i i i w8 w8 w8'),
'magma':dict(a='A1 A2 A4|A5 A6 A7 A8',two='A1 A3 A4|A6 A6 A7 A8',thr='A1 A1 A2 A2 A3 A3 A4|A5 A6 A6 A7 A7 A8',u='U1 U2 U3 U4|U6 U6 U7 U7 U8 U4',x='A1 A2 A6 w1 w2',b='A1 A3 A5 A6 A7 A8',n='i i w1 w1 w2 w1'),
'thunderhead':dict(a='A2 A3 A4|A5 A6 A7 A8',two='A1 A3 A4|A7 A5 A6 A8',thr='A1 A1 A2 A2 A3 A3 A4|A5 A6 A7 A6 A7 A8',u='U1 U2 U3|U4 U5 U6 U7 U8 U7 U8',x='A2 A1 A5 w1 w2',b='A2 A4 A5 A6 A7 A8',n='i w1 w2 w3 w2 w1'),
}
S.update(S3)
S4={
'rotbog':dict(a='A2 A3 A5|A6 A7 A8 A8',two='A1 A2 A4|A7 A7 A8 A8',thr='A1 A1 A2 A2 A3 A4 A5|A6 A7 A7 A8 A8 A8',u='U1 U2 U3 U4|U5 U6 U7 U8 U7 U6 U8',x='w1 A2 A7 w1 w2',b='A2 A5 A6 A7 A8 A8',n='i i w1 w1 w8 w8'),
'obsidian':dict(a='A2 A3 A5|A7 A7 A8 A8',two='A1 A2 A4|A7 A8 A8 A8',thr='U1 U3 A2 A3 A4 A5 A6|A7 A7 A8 A8 A8 A8',u='U1 U2 U3 U4 U5|U7 U7 U8 U8 U8 U8',x='U4 U2 A7 U3 U1'),
'sunslime':dict(a='A1 A3 A5|A6 A7 A7 A8',two='A2 A4 A5|A7 A6 A7 A8',thr='A1 A1 A2 A3 A3 A4 A5|A6 A6 A7 A7 A8 A8',u='U1 U2 U3 U4 U5|U6 U7 U8 U7 U8 U7',x='w2 A2 A7 w8 w7',b='A1 A4 A6 A7 A7 A8',w='i w1 w2 w8 w7 w6 w7 w8',n='i i U1 U1 U2 U1'),
'mimicking':dict(a='A2 A4 A5|A6 A7 A8 A8',two='A1 A3 A5|A7 A8 A8 A8',thr='A1 A1 A2 A3 A4 A4 A5|A6 A7 A7 A8 A8 A8',u='U1 U2 U3 U3|U4 U5 U6 U7 U8 U7 U8',x='A2 A3 A7 A1 U1',b='A2 A4 A6 A7 A8 A8',n='i i w1 w2 w2 w1'),
}
S.update(S4);S['magma']['u']='U1 U2 U3 U4|U6 U6 U7 U7 U6 U4'
S5={
'crystalfort':dict(a='A1 A2 A4|A5 A6 A7 A8',two='A2 A3 A4|A6 A7 A7 A8',thr='A1 A1 A2 A2 A3 A3 A4|A5 A6 A6 A7 A7 A8',u='U1 U2 U3 U4|U5 U6 U7 U8 U6 U5 U3',x='w1 A2 A6 w1 U1',b='A2 A4 A5 A6 A7 A8',n='i i w1 w1 U1 U1'),
'thundersea':dict(a='A1 A3 A4|A6 A7 A8 A8',two='A2 A3 A4|A7 A8 A8 A8',thr='A1 A1 A2 A2 A3 A4 A4|A6 A7 A7 A8 A8 A8',u='U1 U1 U2|U3 U4 U5 U6 U7 U8 U7 U6',x='U1 A4 A6 w1 w4',b='A2 A4 A6 A7 A8 A8',n='i w1 w8 w7 w8 w1'),
'swarmhand':dict(a='A1 A2 A4|A5 A6 A7 A8',two='A2 A3 A4|A6 A7 A8 A8',thr='U1 U1 U2 U2 A2 A3 A4|A5 A6 A7 A8 A8 A8',u='U1 U2 U2 U1|U3 U4 U5 U6 U7 U8 U7 U8',x='U5 U4 A6 U4 U6',b='U1 U2 U4 U5 U6 U7',n='i w1 w2 w3 w2 w1'),
'deepslime':dict(a='A1 A6 A6|A3 A4 A5 A7',two='w1 A6 A1|A4 A4 A5 A8',thr='A1 A1 A6 A6 A6 A1 A2|A3 A4 A4 A5 A7 A8',u='U1 U1 U2|U3 U4 U5 U5 U6 U7 U8 A5',x='A6 A1 A4 A6 A7',b='A1 A6 A3 A4 A5 A7',n='i w1 w2 w3 w2 w1'),
'lifesea':dict(a='A1 A2 A3|A5 A6 A7 A8',two='A2 A3 A4|A6 A7 A8 A8',thr='A1 A1 A2 A2 A3 A3 A4|A5 A6 A7 A7 A8 A8',u='U1 U1 U2 U3|U4 U5 U6 U7 U8 U7 U6',x='w8 A2 A6 w8 A1',b='A2 A4 A6 A7 A7 A8',w='w1 A1 A2 A3 A3 A2 A1 w8',n='i w1 A1 A2 A1 w1'),
'onceall':dict(a='A1 A3 A4|A6 A7 A8 A8',two='A2 A3 A4|A7 A6 A7 A8',thr='U1 U1 A1 A2 A3 A4 A4|A6 A6 A7 A7 A8 A8',u='U1 U1 U2|U3 U4 U5 U6 U7 U8 U7 U8',x='U1 A3 A7 U1 A1',b='A2 A4 A6 A7 A8 A8',n='i i U1 U1 w1 w1'),
'acid':dict(a='A1 A2 A4|A6 A7 A8 A8',two='A2 A3 A4|A7 A6 A7 A8',thr='U1 U1 U2 U2 U3 U4 U5|U6 U7 U7 U8 U8 U8',u='U1 U2 U3 U4 U5|U6 U7 U8 U8 U8',x='U1 A2 A6 U1 w8',b='A2 A4 A6 A6 A7 A8',w='w8 w1 w2 w3 w4 w3 w1 w8',n='i i w1 w1 w8 w8'),
'diamond':dict(a='A1 A2 A4|A6 A7 A7 A8',two='A2 A3 A4|A7 A6 A7 A8',thr='A1 A1 A2 A2 A3 A4 A4|A6 A6 A7 A7 A8 A8',u='U1 U1 U2 U3|U4 U5 U6 U7 U8 U6 U7 U8',x='w8 A2 A6 w8 w1',b='A2 A4 A6 A7 A7 A8',w='w8 w1 w2 w3 w4 w5 w7 w8',n='i i w8 w8 w1 w1'),
'thousand':dict(a='A1 A2 A3|A4 A5 A6 A8',two='A2 A3 A3|A5 A6 A6 A8',thr='A1 A1 A2 A2 A3 A3 A3|A4 A5 A5 A6 A6 A8',u='U1 U2 U3 U4|U5 U6 U7 U8 U7 U8 U7',x='w7 A2 A5 w7 w8',b='A3 A4 A5 A6 A6 A8',w='w8 w7 A1 A2 A3 A3 A2 w8',n='i i w8 w8 w7 w8'),
}
S.update(S5)
SD.update({'nightmare_a':12,'acid_a':12,'diamond_a':12,'thousand_u':12,'obsidian_a':12,'crystalfort_a':12})
SD['thousand_a']=13
