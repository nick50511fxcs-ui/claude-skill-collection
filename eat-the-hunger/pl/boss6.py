from boss3 import *
from PIL import Image
if __name__=='__main__':
    m=clean(Image.open('T1b.png').convert('RGBA'));m=m.transpose(Image.FLIP_LEFT_RIGHT);m.save('TB.png');print(m.getbbox())
    go([('LBg','LB.png','the boar charges at full speed, galloping wildly with all four legs stretching far apart, head lowered, tusks forward, side view facing right, stays in the center of the frame, no dust, no effects',None),
    ('TBi','TB.png','breathing slowly and heavily, beard swaying, chest crystal glowing','TB.png'),
    ('TBa','TB.png','raising the left arm high above the head with a clenched fist, then smashing it down forward',None),
    ('TBo','TB.png','leaning back then roaring forward with the mouth wide open',None),
    ('TBd','TB.png','slumping forward exhausted, head hanging down, arms limp, eyes dim',None)])
