from sty import *
import icons6,json
L=[(k,d) for _ in range(2) for k,d in icons6.A];json.dump([k for k,_ in L],open('icons6.json','w'))
for _ in range(80):
    j=call('POST','/create-1-direction-object',{'description':'fantasy RPG game skill and item icon, chunky low-resolution pixel art, bold simple shape filling the frame, thick near-black outline, 3-4 tone shading, bright readable colors','size':24,'view':'sidescroller','item_descriptions':[d for _,d in L]})
    if 'oncurrent' not in str(j):break
    time.sleep(6)
print(str(j)[:200]);open('IC6.oid','w').write(json.dumps(j))
