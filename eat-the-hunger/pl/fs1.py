from boss1 import *
A='giant ancient starving goblin boss with four muscular arms, one big glowing yellow eye and the other eye scarred shut, huge torn ragged ears, sharp crooked teeth, green skin with glowing light blue cracks, visible ribs, patched brown leather loincloth, four clenched empty fists raised, colored metal wrist bracers: light blue, purple, red and gold, barefoot, full body, facing right'
J=[('FSa',A,128,128,'BW_body.png',420,5),('FSb',A,128,128,'BW_body.png',300,5),('FSc',A,128,128,'BW_body.png',200,11),('FSd',A,128,128,'BW_body.png',300,33)]
for r in ThreadPoolExecutor(2).map(lambda a:px(*a),J):print(r)
S=Image.new('RGB',(4*132,132),(74,92,84))
for i,j in enumerate(J):m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i*132+2,2),m)
S.resize((S.width*3,S.height*3),0).save('fs1.png')
