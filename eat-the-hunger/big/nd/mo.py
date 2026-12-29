# 시안 동작: python3 mo.py 씨앗 형태_w 형태_a ..  (8장에 1회)
from nd import *
import mvc
TB,BN,WD=mvc.TB,mvc.BN,mvc.WD
os.chdir(R+'big/nd');CV=128;FX,FY=58,112
P={
'deathknight_w':'Heavy powerful walk cycle of the black armored death knight to the right. The two armored legs step wide one after the other, each knee lifts high and the foot stamps down, the shoulders roll, the body rises and sinks. The long blue cape streams behind to the left and waves, the blue fire on the helmet streams backwards. Both hands keep the giant ice-blue greatsword low in front, the sword rises and sinks a little with the steps and keeps its shape and size. '+TB,
'deathknight_a':'Mighty wide side swing of the giant ice-blue greatsword with the whole body. First the black armored knight twists the torso to the left, bends the knees deep and slowly pulls the greatsword with both hands far back to the left, the blade points far to the left behind the body at hip height. Then the whole body turns and the greatsword swings in a wide flat half circle at belly height from the far left across the front to the far right. At the end he stands in a deep lunge, both arms straight, the blade points far out to the right, the blue cape whips around. The sword keeps its shape and big size. '+TB,
'bonedragon_w':WD('bone dragon with purple wings and golden horns','The big purple wings lift and sink with every step, the purple soul fire in the chest flickers. ')+BN,
'bonedragon_a':'Claw slash with the whole body. First the bone dragon rears up high on the hind legs, leans the whole body back to the left, spreads the purple wings wide open and lifts one front claw high above the head, jaws closed. Then it throws the whole body forward to the right, the big claw rips down in a wide arc from the top to the front, the neck and the open jaws shoot far out to the right, the wings snap back. At the end the body is stretched long and low to the right. The purple soul fire stays in the chest. '+TB+BN,
'demonking_w':'Floating move cycle of the horned demon king, gliding to the right. The body leans forward and rises and sinks, the long purple robe and the wide red cape stream far behind to the left and wave like water, the two hands with purple flames swing forward one after the other, the flames stream backwards. The black sun with the golden ring always stays between the horns. The horns and the shoulder armor keep their shape. '+TB,
'demonking_a':'Mighty magic swing with the whole body. First the horned demon king turns the torso to the left and slowly pulls both hands with the purple flames far back to the left behind the body, crouching. Then the whole body turns and both arms sweep in a wide flat half circle at chest height from the far left across the front to the far right. At the end he leans far forward to the right, both arms stretched far out to the right with big purple flames, the red cape and the robe whip around behind to the left. The black sun with the golden ring always stays between the horns. '+TB,
}
def first(k):
    a=Image.open(k+'_new.png').convert('RGBA');x0,y0,x1,y1=a.getbbox();b=a.crop((x0,y0,x1,y1));A=Image.new('RGBA',(CV,CV));A.paste(b,(FX-(x1-x0)//2,FY-(y1-y0)));A.save(k+'_first.png');return A
if __name__=='__main__':
    sd=sys.argv[1]
    for q in sys.argv[2:]:assert len(P[q])<=1000,(q,len(P[q]))
    def go(q):return job(f'M_{q}_{sd}','/animate-with-text-v3',{'first_frame':e(first(q[:-2])),'action':P[q],'frame_count':8,'no_background':True,'seed':int(sd)})
    for r in ThreadPoolExecutor(6).map(go,sys.argv[2:]):print(r,flush=True)
    print('쓴 횟수',len(glob.glob('*.job')))
