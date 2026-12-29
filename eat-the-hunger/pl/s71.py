import sys;ARG=sys.argv[1:];sys.argv=['x']
from sty import *
import base64,os
Z="chunky low-resolution pixel art game effect sprite, big readable pixels, near-black outline, flat 3-4 tone shading, few colors, side view, centered, no character, no text, "
L={'rock':(176,112,'ground smash impact seen from the side: jagged brown rock slabs thrust up in a wide crown from cracked earth, flying stones, tan dust clouds at both sides, bright cream flash in the middle'),
'ice':(176,128,'ground smash impact seen from the side: huge sharp pale blue ice crystals erupting in a wide crown from frozen ground, white flash in the middle, snow puffs at both sides, flying ice shards'),
'lava':(176,128,'ground smash impact seen from the side: dark basalt slabs thrust up in a wide crown with glowing orange lava bursting between them, yellow hot core, flying embers and lava drops'),
'icicle':(48,112,'one single long sharp hanging icicle pointing down, pale blue and white, dark navy outline'),
'lrock':(64,64,'one single round dark basalt meteor rock with glowing orange lava cracks'),
'boulder':(64,64,'one single big rough grey-brown boulder with moss'),
'flame':(256,96,'long horizontal dragon fire breath jet flowing to the left, narrow at the right end and wide roaring flames at the left, yellow core, orange body, dark red tips'),
'pool':(80,48,'bubbling purple poison puddle on the ground seen from slightly above, wide flat oval, magenta highlights, dark purple rim, round bubbles'),
'spit':(48,48,'one single glob of purple poison spit, round with small drops trailing, magenta highlight'),
'grave':(80,96,'skeletal undead hand and forearm bursting up out of the ground, bony fingers spread, cold teal ghost flame around it, broken soil at the base'),
'dust':(128,72,'thick rolling dust cloud kicked up by a charging beast running to the left, tan and brown puffs trailing to the right, small stones'),
'dust':(112,64,'dust cloud only: one long low rolling dust cloud, tan and light brown round puffs with a few small flying stones, thicker at the left and thinning to the right, empty, nothing else, no animal, no creature'),
'venom':(112,80,'purple poison splash burst on the ground: magenta and violet liquid crown splashing up and outwards with flying drops, flat bottom, nothing else'),
'slime':(144,72,'long horizontal jet of thick dark purple slime vomit spraying to the left, wide splashing blobs at the left end, narrow at the right end, magenta highlights, flying drops, nothing else'),
'srock':(88,64,'small ground smash impact seen from the side: a few brown rock chunks thrown up from cracked earth, tan dust puffs, small cream flash, nothing else'),
'slava':(88,72,'small meteor impact seen from the side: burst of orange lava and dark basalt chunks thrown upward, yellow core, embers, nothing else'),
'sice':(88,72,'small ice shatter impact seen from the side: pale blue ice shards bursting upward, white flash, snow puffs, nothing else'),
'ha':(96,112,'one huge stylized dark fantasy boss monster heart hanging in the air: chunky rounded heart shape with swollen lobes, magenta and crimson flesh plates like armor, big thick purple root-like veins wrapping around it, three short cut tubes at the top, one large closed fanged slit in the middle glowing hot pink, thick near-black outline, flat 4 tone shading, cartoon game sprite, not anatomical, not realistic'),
'hb':(96,112,'one huge stylized dark fantasy boss monster heart hanging in the air: chunky rounded heart shape with swollen lobes, magenta and crimson flesh plates like armor, big thick purple root-like veins wrapping around it, three short cut tubes at the top, glowing hot pink core visible through a gap between the flesh plates, thick near-black outline, flat 4 tone shading, cartoon game sprite, not anatomical, not realistic'),
'bite':(128,96,'big venomous snake bite impact: two rows of curved white fangs closing vertically with green and purple venom splashing outwards')}
def go(k):
    w,h,d=L[k];b={'description':Z+d,'image_size':{'width':w,'height':h},'no_background':True,'seed':int(os.environ.get('SD','5')),'outline':'single color black outline','detail':'medium detail'}
    j=call('POST','/create-image-pixen',b)
    try:open(f's7/{k}{os.environ.get("SX","")}.png','wb').write(base64.b64decode(j['image']['base64'].split(',')[-1]));return k,j.get('usage')
    except Exception as e:return k,str(j)[:300]
with ThreadPoolExecutor(4) as P:
    for r in P.map(go,ARG or list(L)):print(r)
print(call('GET','/balance')['subscription']['generations'])
from PIL import Image
S=Image.new('RGB',(1040,520),(70,80,76));x=y=0;H=0
for k in L:
    f=f's7/{k}{os.environ.get("SX","")}.png'
    if not os.path.exists(f):continue
    m=Image.open(f).convert('RGBA')
    if x+m.width>1040:x=0;y+=H;H=0
    S.paste(m,(x,y),m);x+=m.width+6;H=max(H,m.height+4)
S=S.crop((0,0,1040,y+H));S.resize((S.width*3//2,S.height*3//2),0).save('../zs/bC.png')
