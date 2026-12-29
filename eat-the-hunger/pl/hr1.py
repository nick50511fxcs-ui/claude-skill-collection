from boss1 import *
A='old battle-worn hero knight, long grey hair and short grey beard, scar over one eye, golden circlet with blue gem, silver plate armor with a golden star on the chest, blue tunic, torn red cape, long golden holy sword in the front hand, blue kite shield with white star on the other arm, side view facing right, full body, standing'
B='veteran human champion, weary old man with grey beard and grey spiky hair, heavy silver and gold armor, royal blue skirt cloth, tattered red cape, holding a big shining golden longsword in front, blue star shield, side view facing right, full body, standing guard pose'
J=[('HRa',A,128,128,None,0,5),('HRb',A,128,128,None,0,21),('HRc',B,128,128,None,0,5),('HRd',B,128,128,None,0,44)]
for r in ThreadPoolExecutor(4).map(lambda a:px(*a),J):print(r)
S=Image.new('RGB',(4*132,132),(74,92,84))
for i,j in enumerate(J):m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i*132+2,2),m)
S.resize((S.width*3,S.height*3),0).save('hr1.png');print(call('GET','/balance',None)['subscription']['generations'])
