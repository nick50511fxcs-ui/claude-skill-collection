# 고른 첫 장면을 다듬어 움직이게 한다 (animate-with-text-v3)
import sys,os
ARG=sys.argv[1:];sys.argv=['x']
from sty import *
from PIL import Image
O=lambda n:Image.open('bf/'+n+'.png').convert('RGBA')
def cut(m,y0):
    p=m.load()
    for y in range(y0,m.height):
        for x in range(m.width):p[x,y]=(0,0,0,0)
    return m
def base():
    a=O('h_slam_c');p=a.load();g=[y for y in range(40,72) if sum(p[x,y][3]>0 for x in range(128))>124];cut(a,(g or [64])[0]);a.save('bf/B_hslam.png');print('땅 줄',g[:3])
    a=O('e_slam_c');p=a.load();g=[y for y in range(40,80) if p[3,y][3]>0 or p[140,y][3]>0];print('줄',g[:4]);cut(a,(g or [78])[0]);a.save('bf/B_eslam.png')
    O('u_vomit_b').save('bf/B_vomit.png')
    for n,s in(('hslash','h_slash_c'),('eslash','e_slash'),('hwave','h_wave'),('hburst','h_burst'),('pillar','e_pillar_b'),('jaw','u_jaw_b'),('heart','u_heart'),('gem','e_gem')):O(s).save(f'bf/B_{n}.png')
J={'hslash':(8,'the crescent of light sweeps fast and then breaks apart into thin golden streaks and sparks, fading away to nothing'),
'eslash':(8,'the crescent slash sweeps fast and then breaks apart into thin violet wisps, gears fall off, fading away to nothing'),
'hwave':(6,'the crescent blade of light flies left, flame trail flickering and streaming to the right, crescent stays in the same place, looping'),
'hburst':(8,'the light pillar flares, then narrows and breaks into falling golden sparks, fading away to nothing'),
'hslam':(8,'the explosion expands outward, rocks fly up and fall, smoke puffs drift apart and vanish, fading away to nothing'),
'eslam':(8,'the violet explosion expands outward, crystal shards fly away, flames shrink and vanish, fading away to nothing'),
'pillar':(8,'the violet fire beam roars upward with waving flames, looping, stays in the same place'),
'jaw':(8,'the monster jaws slam shut hard, upper fangs and lower fangs bite together, mouth closed'),
'vomit':(8,'the slime sprays forward fast, splatters into drops and falls down, fading away'),
'heart':(8,'the heart beats strongly, contracts and swells, arteries pulse, stays in the same place, looping'),
'gem':(6,'blue sand glows and flows upward in the hourglass, sparkling, stays in the same place, looping')}
J.update({'claw':(6,'the three claw marks slash quickly and thin out into violet wisps, fading away to nothing'),
'splash':(6,'the acid splash rises, drops fall and it fades away to nothing'),
'vortex':(8,'the vortex spins fast clockwise, wind streaks are pulled into the center, looping, stays in the same place'),
'break':(8,'the burst of light explodes outward, flesh pieces fly away and vanish, fading away to nothing'),
'bash':(6,'the star flash bursts and the shield shaped shockwave expands left, fading away to nothing'),
'heart2':(8,'the wounded heart beats strongly, golden cracks glow brighter, contracts and swells, stays in the same place, looping')})
def g(k):
    n,a=J[k];return anim('bf/F_'+k+os.environ.get('SX',''),f'bf/B_{k}.png',n,a,seed=int(os.environ.get('SD','7')))
if __name__=='__main__':
    if not ARG:base()
    with ThreadPoolExecutor(6) as p:
        for r in p.map(g,ARG or J):print(r)
    print(call('GET','/balance',None)['subscription']['generations'])
