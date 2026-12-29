# 10차 동작. python3 an11.py [이름,..] [씨앗]
import an5
from an5 import *
D=an5.D;NOF=', no face, no eyes'
A10={
'worldgiant':D('punching forward with a massive rock fist','raising both giant rock fists high above the head then pounding the ground'),
'ruingod':D('slashing forward with all the burning weapons at once','all four arms spread wide raising the burning weapons high, then swinging them down'),
'archfiend':D('thrusting one glowing violet hand forward to cast dark magic, wings half folded','wings open very wide, raising both glowing violet hands high, the black sun grows bigger',''),
'deathself':D('swinging the giant scythe forward in a wide slash','raising the giant scythe high above the head with both hands, cloak billowing',''),
'voidself':D('thrusting the open palm forward, body leaning, black shards flying forward','floating with both arms spread wide, chest glowing bright, shards circling around',''),
'firstbeast':D('leaping forward and biting with wide open jaws','crouching low then opening the jaws extremely wide and roaring, mane fire flaring','running in place, four legs galloping'),
'lifesea':D('the big wave leans back then crashes forward to the right'+NOF,'the big wave swells up very tall then curls down'+NOF),
'coverall':D('the jelly mound lunges forward to the right, stretching low'+NOF,'the jelly mound swells up huge and wide then flattens'+NOF),
'onceall':D('the rainbow jelly lunges forward to the right, dragon wing flapping'+NOF,'the rainbow jelly rises tall, dragon wing opens wide, antlers up'+NOF),
'endlesswar':D('swinging the giant greatsword forward in a wide slash','raising the giant greatsword straight up high above the head, red banners waving'),
'bonemount':D('ramming forward and biting with the giant horned skull','rearing up on the hind legs then stomping down with the front legs','walking in place, four thick bone legs stepping'),
'undyingsoul':D('throwing blue fire forward with one bony hand','spreading both bony arms wide, chest flame and head fire flaring up tall'),
'm_hung':D('lunging forward and biting with the huge mouth','','running in place, thin legs stepping fast')}
an5.ALL.update(A10)
S10={'lifesea','coverall','onceall'};AN={'firstbeast','bonemount','m_hung'}
if __name__=='__main__':
    J=[];O=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else None;sd=int(sys.argv[2]) if len(sys.argv)>2 else 7
    for k,(a,u,w) in A10.items():
        if k not in S10 and w:J.append((k,'w',w+', side view facing right, '+('no extra objects, no effects' if k in AN else 'weapon held steady, face unchanged'),1))
        J.append((k,'a',a+', to the right, '+L,0))
        if u:J.append((k,'u',u+', '+L,0))
    if O:J=[j for j in J if j[0]+'_'+j[1] in O or j[0] in O]
    J=[j for j in J if sd!=7 or not os.path.exists(f'N_{j[0]}_{j[1]}_8.png')];print(len(J),flush=True)
    if '-n' in sys.argv:sys.exit()
    def run(j):
        k,q,t,l=j;f=B(k,'w' if q=='w' else 'a')
        for _ in range(40):
            r=anim(f'N_{k}_{q}',f,8,t,f if l else None,sd)
            if len(r)>2 or 'oncurrent' not in str(r):return r
            time.sleep(8)
        return r
    for r in ThreadPoolExecutor(10).map(run,J):print(r,flush=True)
    print(call('GET','/balance',None)['subscription']['generations'])
