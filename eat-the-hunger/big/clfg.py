# 형태_장면별로 지울 자리: (x0,y0,x1,y1,규칙)
A='all';W='wh';F=(0,0,96,96)
CUT={
'giant_U3':[(63,34,80,56,A)],'giant_U4':[(57,6,78,38,A),(46,6,78,31,A)],'giant_U5':[(57,6,78,38,A),(46,6,78,31,A)],'giant_U6':[(60,0,96,30,A)],
'rocktroll_A7':[(18,74,92,92,W)],'rocktroll_A8':[(18,74,34,92,W)],
'oni_A6':[(6,16,30,34,W)],'oni_A7':[(0,0,30,40,W)],'oni_A8':[(62,44,92,92,W),(20,0,96,34,W)],'oni_U8':[(57,66,96,92,W)],
'minotaur_A8':[(0,0,96,68,'mist'),(0,68,60,96,'mist'),(64,56,96,96,A)],'minotaur_U7':[(44,32,57,42,A),(48,24,66,47,'pl')],'minotaur_U8':[(0,0,96,41,A),(18,8,39,54,A),(66,28,76,49,W),(44,34,66,48,'pl')],
'cyclops_A6':[(6,26,20,44,W)],'cyclops_A7':[(16,6,48,46,W),(44,6,68,33,W)],'cyclops_A8':[(30,10,96,39,W),(67,38,96,92,A)],
'frostgiant_U5':[(60,40,96,92,W)],'frostgiant_U6':[(56,60,92,92,W)],'frostgiant_U7':[(54,76,64,92,W)],
'berg_A6':[(6,16,30,31,A),(6,30,12,48,A)],'berg_A7':[(6,6,96,33,A),(60,28,96,59,A),(67,28,96,96,A)],'berg_A8':[(30,10,96,33,A),(67,22,96,96,A),(60,22,96,60,A)],
'berg_U7':[(38,28,52,37,A),(68,50,96,96,A)],'berg_U8':[(65,46,96,96,A),(58,46,96,66,'cy')],
'titan_A6':[(6,14,30,33,W)],'titan_A7':[(0,0,60,36,W),(58,0,96,60,W),(65,40,96,96,A)],'titan_A8':[(0,0,96,42,W),(63,40,96,96,A)],
'titan_U5':[(66,40,96,96,A)],'titan_U6':[(66,40,96,96,A)],'titan_U7':[(66,30,96,96,A)],
'titan_w1':[(42,0,80,33,A)],'titan_w2':[(42,0,80,33,A)],'titan_w3':[(42,0,80,31,A)],
'eldertitan_A8':[(50,89,96,96,A),(56,86,96,96,A),(77,60,96,96,A)],'eldertitan_U5':[(54,38,96,52,'cy')],'eldertitan_U8':[(58,82,96,96,'cy'),(56,89,96,96,A)],
'worldgiant_A7':[(75,60,96,96,A)],'worldgiant_A8':[(75,60,96,96,A)],'worldgiant_U4':[(0,0,18,26,'bl'),(68,0,84,20,'bl')],
'elderdragon_A5':[(74,42,96,56,'yl')],'elderdragon_A6':[(70,42,96,62,'yl')],'elderdragon_A7':[(64,44,96,66,'yl')],
'chaosdragon_A7':[(50,6,74,25,A)],'ogremage_A6':[(42,38,58,50,'pu')],'mountain_A3':[(66,14,78,24,'yl')],
}
for i in range(1,9):CUT.setdefault(f'titan_A{i}',[]).append((*F,'bl'))
KEEP={**{f'titan_U{i}':8 for i in range(1,5)}}
KEEP['seadragon']=3;KEEP['abysseye']=3
for i in range(1,9):CUT[f'abysseye_w{i}']=[(0,0,80,26,A)]
TT={}
for q in 'AUw':
    for i in range(1,9):TT[f'elderdragon_{q}{i}']=0
# 다른 장면에서 가져와 붙이기: (장면, x0,y0,x1,y1, 붙일 x, y)
PASTE={
'cyclops_A8':[('i',57,64,70,82,67,67)],
'berg_A7':[('i',56,64,70,83,67,61)],'berg_A8':[('i',56,64,70,83,67,65)],'berg_U7':[('i',56,64,70,83,68,62)],'berg_U8':[('i',56,64,70,83,65,65)],
'minotaur_A8':[('i',55,58,69,79,64,63)],
'titan_A7':[('i',53,62,70,84,65,61)],'titan_A8':[('i',53,62,70,84,63,60)],
}
for i in range(1,9):CUT.setdefault(f'titan_w{i}',[]).append((*F,'bl'))
for i in range(1,9):CUT.setdefault(f'cyclops_w{i}',[]).append((20,0,64,20,A))
# 그 밖의 10종 (80×80 자리)
CUT.update({
'hob_A7':[(0,0,80,43,A),(52,0,80,80,W)],'hob_A8':[(52,0,80,80,W),(66,0,80,80,A)],
'collector_A7':[(30,0,56,38,A)],
'bugbear_A7':[(0,0,80,32,A),(57,0,80,80,'pl')],'bugbear_A8':[(62,0,80,59,A),(50,44,80,80,W)],
'bugbear_U3':[(40,0,80,50,W)],'bugbear_U4':[(0,0,80,30,W)],'bugbear_U5':[(0,0,80,30,W)],'bugbear_U6':[(0,0,80,30,W)],
'ghoul_U5':[(60,60,80,80,A)],'ghoul_U6':[(58,60,80,80,A)],
'beast_U2':[(46,30,52,44,W)],'beast_U3':[(38,0,60,36,W)],'beast_U4':[(30,0,60,29,W)],
})
# 흰 점을 살빛으로 바꾸기: (자리, 색)
REC={'ghoul_U7':[(26,20,40,40,(196,192,176))],'ghoul_U8':[(18,14,40,40,(196,192,176))]}
# 슬라임 (80×80 자리)
CUT.update({'iron_A6':[(0,0,80,32,A)],'iron_A7':[(0,0,80,40,A)],'iron_A8':[(0,0,80,43,A)],
'gem_w3':[(34,10,60,23,A)],'gem_w4':[(0,0,80,15,A),(33,0,60,18,A)],
'thunderhead_U3':[(28,56,52,80,A)],'thunderhead_U4':[(26,56,52,80,A)],'thunderhead_U5':[(0,57,80,80,A)],'thunderhead_U6':[(0,44,80,80,A)],
'mimic_A7':[(0,0,80,44,'wh')]})
for i in range(1,9):CUT[f'thunderhead_w{i}']=[(0,0,80,38,A)]
for i in range(2,9):REC[f'mimic_A{i}']=[(36,40,52,62,(48,34,28))]
KEEP.update({'swarm':14,'twin':30,'lava':8,'magma':8,'gem':8,**{f'gem_w{i}':0 for i in range(1,9)}})
for k in('lava','magma','bolt','thunderhead'):TT[k]=0
CUT.update({'mimic_A7':[(0,0,80,44,'wh'),(50,0,64,52,'wh')],'sunslime_w6':[(0,0,80,32,W)],'sunslime_w7':[(0,0,80,40,W)]})
REC['mimic_A7']=[(52,48,67,72,(48,34,28))];REC['mimic_A8']=[(49,54,64,72,(48,34,28))]
KEEP.update({'mimicking':10,'rotbog':3})
for k in('sunslime','rotbog'):TT[k]=0
CUT.update({'deepslime_U4':[(24,8,42,22,W)],'deepslime_U5':[(24,4,42,18,W)],'deepslime_U6':[(32,0,50,20,W)],
'crystalfort_w4':[(0,0,80,17,A)],'crystalfort_w6':[(20,30,28,49,A),(45,30,50,49,A)]})
PASTE.update({'deepslime_U4':[('i',53,55,63,65,27,13)],'deepslime_U5':[('i',53,55,63,65,28,8)],'deepslime_U6':[('i',53,55,63,65,39,11)]})
KEEP.update({f'crystalfort_U{i}':10 for i in range(1,9)});KEEP['deepslime']=0
TT['onceall']=0;TT['lifesea']=0
CUT.update({'deepslime_U4':[(34,8,50,22,W)],'deepslime_U5':[(34,4,50,18,W)],'deepslime_U6':[(32,0,50,20,W)],'gem_w3':[(42,10,60,23,A)],'gem_w4':[(0,0,80,15,A),(41,0,60,18,A)],
'sunslime_w6':[(0,0,80,38,W)],'sunslime_w7':[(0,0,80,44,W)],'thundersea_A6':[(30,61,42,70,A)]})
PASTE.update({'deepslime_U4':[('i',53,55,63,65,36,13)],'deepslime_U5':[('i',53,55,63,65,36,8)],'deepslime_U6':[('i',53,55,63,65,38,11)]})
REC['mimic_A6']=[(36,40,56,62,(48,34,28))]
CUT.update({'thousand_U2':[(0,68,80,80,A)],'thousand_U3':[(0,66,80,80,A)],'thousand_U4':[(0,64,80,80,A)],'thousand_U5':[(0,62,80,80,A)],'thousand_U6':[(0,60,80,80,A)],'thousand_U7':[(0,59,80,80,A)],'thousand_U8':[(0,58,80,80,A)],
'crystalfort_A3':[(0,0,80,29,A)],'gem_w3':[(40,10,60,23,A)],'gem_w4':[(0,0,80,15,A),(40,0,60,18,A)],'gem_w6':[(20,30,27,46,A)]})
for i in range(1,9):KEEP[f'diamond_A{i}']=30
CUT.update({'thundersea_w2':[(0,0,80,37,W)],'thundersea_w3':[(0,0,80,33,W)],'thundersea_w4':[(0,0,80,31,W)],'thundersea_w5':[(0,0,80,36,W)],'thundersea_w6':[(0,0,80,38,W)],'thundersea_w7':[(0,0,80,41,W),(20,38,26,50,W),(47,38,56,50,W)],'thundersea_w8':[(0,0,80,43,W)]})
# 골렘 가로 휘두르기: 거골병의 튀어나온 손가락, 바위 트롤 부스러기. EDGE는 자른 자리에 검은 테두리를 다시 두른다
CUT.update({'giant_P7':[(50,44,60,54,'all')],'giant_P8':[(66,43,76,53,'all')],'giant_Q1':[(65,44,76,53,'all')],'giant_Q2':[(62,44,76,53,'all')],'rocktroll_P8':[(66,34,80,43,'all')]})
EDGE={'giant_P7':(48,42,52,56),'giant_P8':(63,41,68,55),'giant_Q1':(62,42,67,55),'giant_Q2':(59,42,64,55)}
