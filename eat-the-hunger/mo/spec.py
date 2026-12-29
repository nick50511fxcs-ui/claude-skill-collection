# 형태_동작: '당기는 장면|때리는 장면' (꼬리표). 붙일 것: y=다시 뽑은 것
SP={}
def add(s,tag='x'):
    for l in s.strip().split('\n'):
        for e in l.split(';'):
            e=e.strip()
            if not e:continue
            k,p,q=[t.strip() for t in e.replace(':','|',1).split('|')];SP[k]=(tag,[int(c) for c in p.split()],[int(c) for c in q.split()])
add('''scout_a:4 5 6|7 8;soldier_a:3 4 6|7 8;soldier_u:1 2 3|4 5 6 7 8;wisp_a:2 3 4|5 6 7 8;assassin_a:4 5 6|7 8;assassin_u:1 2 3 4|5 6 7 8
bluefire_a:4 5 6|7 8;bluefire_u:1 2 3|4 5 6 7 8;fighter_a:4 5 6|7 8;fourarm_a:4 5 6|7 8;orc_u:1 2 3 4 5 6|7 8;shaman_a:3 4 5|6 7 8;shaman_u:2 3 4 5|6 7 8
spear_a:1 2 3|4 6 8;spear_u:1 2 3|4 5 6 7 8;colony_a:1 2 3|7 8 7 8;colony_u:1 2|3 4 5 6 7 8;gladiator_u:1 2 3|4 5 6 7 8;gnoll_a:3 5 6|7 8;gnoll_u:1 2 3|4 5 6 7 8
imp_a:2 3 4 5|6 7 8;ogremage_a:3 4 5|6 7 8;redcap_a:4 5 6 7|8;soulmage_a:1 3 5|6 7 8;soulmage_u:1 2 3 4 5|6 7 8;warden_u:1 2 3 4|5 6 7 8;werewolf_a:2 3 4 5|6 7 8
wight_a:4 5 6|7 8;wight_u:1 2 3|4 5 6 7 8
blackknight_a:4 5 6|7 8;blackknight_u:1 3 4 5 6|7 8;boneknight_a:2 3 4|5 6 7 8;boneknight_u:2 3 4|5 6 7 8;demon_a:2 4 5|6 7 8;demon_u:1 2 3|4 5 6 7 8
highshaman_a:3 4 5|6 7 8;highshaman_u:2 3 4 5|6 7 8;lantern_a:3 4 6|7 8;lycan_a:2 3 4 5|6 7 8;maskeater_u:1 2 3|4 5 6 7 8;musician_a:3 5 6|7 8;musician_u:1 2 3 4|5 8 5 8
queen_u:1|2 3 4 5 6 7 8;shade5_a:4 5 6|7 8;siege_a:2 3|5 7 8;storm_a:2 4 5|6 7 8;wolfking_u:1 2|3 4 5 6 7 8
asura_a:2 3 4|5 6 7 8;bonerain_a:3 5 6|7 8;bonerain_u:1 2 3|4 5 6 7 8;chimera_a:2 3 4|5 6 7 8;chimera_u:1|2 3 4 5 6 7;conductor_a:3 5 6|7 8;conductor_u:1 2 3 4|5 6 7 8
deathknight_u:1 2 3 4|5 6 7 8;dullahan_a:4 5 6|7 8;dullahan_u:1 2 3|4 5 6 7 8;frostgiant_u:3 4 5|6 7 8;general_a:4 5 6|7 8;general_u:2 3 4 5|6 7 8;ifrit_u:1 2 3 4 5|6 7 8
lich_a:2 3 4 5|6 7 8;lich_u:1 2 3 4|5 6 7 8;manticore_a:1 2 3|4 5 6 7 8;phantom_a:4 5 6|7 8;phantom_u:1 2 3 4 5 6|7 8;priest_a:4 5 6|7 8;priest_u:1 2 3|4 5 6 7 8;vampire_a:4 5 6|7 8;wyvern_u:1 2|3 4 5 6 7 8
archdemon_a:1 2 3|4 5 6 7 8;archlich_a:3 4 5|6 7 8;archlich_u:2 3 4 5|6 7 8;basilisk_a:2 3 4|5 6 7 8;bonedragon_a:2 3 4|5 6 7 8;drake_a:2 3 4|5 6 7 8
lighthouse_u:1 2 3|4 5 6 7 8;livingnest_u:1|2 3 4 5 6 7 8;maestro_u:1 2 3 4|5 6 7 8;marshal_a:4 5 6|7 8;marshal_u:2 3 4|5 6 7 8;rakshasa_a:2 3 4|6 7 8;reaper_a:4 5 6|7 8
shadowlord_a:4 5 6|7 8;stormeye_u:1 2|3 4 5 6 7 8;thousandhand_u:1 2 3|4 5 6 7 8;yaksha_a:1 2|3 4 5 6 7 8;yaksha_u:3 4 5 6|7 8
abyss_a:2 3 4|5 7 8;abyss_u:1 2|3 4 5 6 7 8;asuraking_a:2 3 4|5 6 7 8;asuraking_u:1 2|3 4 5 6 7 8;bonestorm_u:1|2 3 4 5 6 7 8;bonewarlord_a:4 5 6|7 8;calamity_a:2 3 4|5 6 7 8;calamity_u:2 3 4|5 8
deadking_a:1 2 5|6 7 8;deadking_u:1 2 3|4 5 7 8;demonlord_u:1 2 3 4|5 6 7 8;elderdragon_a:2 3 4|5 6 7 8;elderdragon_u:1 2|3 4 5 6 7 8;firstvamp_u:1 2 3|4 5 6 7 8;mirrorlord_u:1 2 3 4|5 6 7 8
nightreaper_a:2 3 4 5|6 7 8;nightreaper_u:1 2 3 4 5 6|7 8;requiemchoir_a:2 3 5|6 7 8;requiemchoir_u:1 2 3|4 5 6 7 8;rotqueen_a:3 4 5|6 7 8;rotqueen_u:1 2|3 4 5;soulguide_a:4 5 6|7 8;soulguide_u:1 2 3 4|5 6 7 8;wargod_u:1 2 3 4 5 6|7 8
chaosdragon_a:3 4 5|6 7 8;gobemperor_u:1 2 3 5|6 7 8;graveyard_a:1 2 3|4 5 6 7 8;graveyard_u:1 2|3 4 5 6 7 8;eternalflame_u:1 2 3|4 5 6 7 8;lastbier_a:2 3 4|5 6 7 8;lastvanguard_a:1 2|3 4 5 6 7 8;lastvanguard_u:2 3 4 5|6 7 8
mimicgod_u:1 2 3|4 5 6 7 8;suragod_u:1 2|3 4 5 6 7 8;underking_a:3 4 5|6 7 8;underking_u:1 2 3 4|5 6 7 8
archfiend_a:2 3 4|6 7 8;archfiend_u:1 2|3 4 5 6 7 8;coverall_u:1 2|3 4 5 6 7 8;deathself_a:4 5 6|7 8;deathself_u:1 2|3 4 5 6 7 8;endlesswar_a:4 5 6 7|8;endlesswar_u:1 2|3 4 5 6 7 8;undyingsoul_a:3 4 5|6 7 8;voidself_a:3 4 5|6 7 8;voidself_u:1 2 3|4 5 6 7 8
h_archer_a:2 3 5|6 7 8;h_priest_a:2 3 4|6 7 8;h_shield_a:4 5 6|8;m_ash_a:2 3 4|5 6 7 8;m_boar_a:2 3 4|5 6 7 8;m_doll_a:4 5 6|7 8;m_fangel_a:1 2 3|4 5 6 7 8;m_first_a:2 3 4 5|6 7 8;m_hung_a:2 3 4|5 6 7 8;m_nameless_u:1 2 3|4 5 6;m_obs_a:1 2 3|4 5 6 7 8;m_silver_a:1 2 3|4 5 6 7 8''')

add('''archer_a:2 3 4|5 6 7 8;archer_u:1 2 3|4 8;bonearcher_a:1 2 3|5 6 7 8;bonearcher_u:1 2 3|4 5 6 7 8;bonefort_a:1 2 3|5 6 7;bonefort_u:1 2|3 4 5 6 7 8;chariot_a:2 3 5|6 7 8;deathknight_a:4 5 6|8
demonlord_a:2 3 5|6 7 8;eldertitan_a:2 3 5|7 8;elementmother_u:1 2|6 7 8;eternalflame_a:1 3 5|6 7 8;faceless_a:2 3 4|5 6 7 8;faceless_u:1 2 3|5 6 7 8;firstvamp_a:2 3 5|6 7 8;hundred_a:2 3 5|7 8
ifrit_a:3 4 5|6 7 8;lavasea_a:1 2 3|4 5 6 7 8;lighthouse_a:3 5 6|7 8;m_lord_a:2 3 4|6 7 8;maskeater_a:1 2 3|6 7 8;mountain_a:2 3 5|7 8;plaguemother_u:1 2|3 4 5 6 7 8;scout_u:1 2 3|4 5 6 7 8
shade_a:3 4 5|6 7 8;sniper_a:1 2 4|5 6 7 8;suragod_a:3 4 5|6 7 8;thousandhand_a:2 3 4|5 6 7 8;troll_a:2 3 5|6 7 8;vamplord_a:2 4 5|6 7 8;volcano_u:1|2 3 4 5 6 7 8;walkingtomb_a:2 3 4|5 6 7 8
warden_a:3 4 5|7 8;wargod_a:4 5 6|7 8;wyvern_a:1 2 3|5 6 7 8;fighter_a:4 5 6|7 8;gnoll_a:4 5 6|7 8;blackknight_a:4 5 6|7 8;musician_a:4 5 6|7 8;h_shield_a:4 5 6|7 8;m_first_u:1 2|3 4 5 6 7 8''','y')
add('''skl_a:4 5 6|7 8;m_golem_a:2 3 4|5 6 7 8;m_tusker_a:1 2 3|4 5 6 7 8''','z')

# 9차분: 목록에서 빠졌던 형태들
add('''doppel_a:2 3 4 5|7 8;doppel_u:3 4 5 6|7 8;ruingod_a:3 4 5 6|7 8;ruingod_u:3 4|6 7 8;chariot_u:1 2 3 4|5 6 7 8;shade5_u:1 2 3 4|5 6 7 8;lycan_u:1 2 4|6 7 8
centipede_a:1 2 3 4 6|7 8;centipede_u:1 2 3 4|5 6 7 8;direwolf_u:1 2 3|4 5 7 8;worldwolf_a:1 2 3 4|5 6 7 8;worldwolf_u:1 2 3|7 8;firstbeast_a:1 2 3 4|5 6 7 8
firstbeast_u:1 2 3|5 6 7 8;hundred_u:1 2 3 4|5 7 8;vampspawn_a:3 4 5 6|7 8;vampspawn_u:3 4 5|6 7 8;undyingsoul_u:1 2 3 4|5 6 7 8;gladiator_a:3 4 5 6|7 8;wolfking_a:1 2 3|4 5 6 7 8
stalker_a:3 4 5 6|7 8;stalker_u:2 3 4 5|7 8;wisp_u:1 2 3 4 5|6 7 8;storm_u:1 2 3 4 5|6 7;fourarm_u:1 2 3 4 5 6|7 8;elemental_u:1 2 3 4|5 6 7 8''')
add('''redcap_u:1 2 3 4 5 6|7 8;sniper_u:1 2 3|4 5 6 7 8;lantern_u:2 3 4 5|6 7 8;bonewarlord_u:1 2 3 4|5 6 7 8;bonemount_a:1 2 3 4|5 8;lastbier_u:1 2 3 4|5 6 7 8
slimecity_u:2 3|4 5 6 7;plague_u:1 2 3|4 5 7 8;asura_u:1 2 3 4|5 6 7 8;shadowlord_u:1 2 3 4|5 6 7 8;mirror_u:2 3|4 6 7 8''')
add('minotaur_u:1 2 3|6 7 8')
