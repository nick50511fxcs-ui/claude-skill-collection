from boss1 import *
A='giant two-headed ogre boss, two big ugly heads side by side on wide shoulders, one head red-faced and furious, the other head grey-green and stupid with a big underbite, fat muscular grey-green body, bone shoulder plate, leather belt with skull, holding a huge spiked wooden club in the front hand and an iron ball on a chain in the back hand, side view facing right, full body, standing'
B='massive two headed ogre brute, two separate heads on two thick necks, left head angry with red war paint and one horn, right head dull with a big underbite and tusks, big round belly, mossy green-grey skin, ragged red cloth, spiked club held low in the right hand, big stone fist on the left, facing right, full body, standing idle'
J=[('OGa',A,128,128,None,0,5),('OGb',A,128,128,None,0,21),('OGc',B,128,128,None,0,5),('OGd',B,128,128,None,0,44)]
b0=call('GET','/balance',None)['subscription']['generations'];print(b0)
for r in ThreadPoolExecutor(4).map(lambda a:px(*a),J):print(r)
S=Image.new('RGB',(4*132,132),(74,92,84))
for i,j in enumerate(J):m=Image.open(j[0]+'.png').convert('RGBA');S.paste(m,(i*132+2,2),m)
S.resize((S.width*3,S.height*3),0).save('og1.png');print(call('GET','/balance',None)['subscription']['generations'])
