from PIL import Image,ImageDraw,ImageFont
B=Image.open('../proto/bgs.png').convert('RGBA').crop((0,190,1280,650))
fo=ImageFont.truetype('/usr/share/fonts/opentype/unifont/unifont_jp.otf',24)
L=lambda s:[Image.open(x+'.png').convert('RGBA') for x in s]
old=lambda m,n,st=1:[f'{m}_{i}' for i in range(0,n,st)]
C=[('굶주린 새끼(1차)',120,L(old('walk',24,3)),L(['a1_0','a1_1','a1_2','a1_3','a1_4','a1_5','a1_7','a1_9']),(28,52)),
('해골(1차)',340,L([f'M_skel_w_{k}' for k in range(8)]),L(['M_skel_a2_1','M_skel_a2_1','M_skel_a_5','M_skel_a_6','M_skel_a_7','M_skel_a_8','M_skel_a_8','B_skel']),(48,84)),
('홉고블린(2차)',560,L([f'M_hob_w_{k}' for k in range(8)]),L([f'M_hob_a_{k}' for k in(1,2,3,4,5,6,7,8)]),(48,84)),
('오크(3차)',800,L([f'M_orc_w_{k}' for k in range(8)]),L([f'M_orc_a_{k}' for k in range(1,9)]),(48,84)),
('오거(4차)',1085,L([f'M_ogre_w_{k}' for k in range(8)]),L([f'M_ogre_a_{k}' for k in(1,2,3,4,6,7,8,8)]),(64,116))]
fr=[]
for t in range(48):
    S=B.copy();d=ImageDraw.Draw(S)
    for n,x,w,a,(ox,oy) in C:
        m=w[t//2%8] if t<32 else a[(t-32)//2]
        d.ellipse((x-60,405,x+60,427),fill='#1c2a1c');q=m.resize((m.width*5,m.height*5),0);S.alpha_composite(q,(max(0,x-ox*5),max(0,418-oy*5)),(max(0,ox*5-x),max(0,oy*5-418)))
        tw=d.textlength(n,font=fo);d.text((x-tw/2,432),n,font=fo,fill='#fff3b8',stroke_width=2,stroke_fill='#10181a')
    fr.append(S.convert('RGB').resize((1024,368)).quantize(200,dither=0))
fr[0].save('새그림체_비교.gif',save_all=True,append_images=fr[1:],duration=60,loop=0);fr[38].convert('RGB').save('c2.png')
