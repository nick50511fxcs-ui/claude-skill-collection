import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/k1.py').read().split("if __name__")[0])
P={'O_R1':'Same two-headed ogre sprinting to the right: torso leaning forward, front knee lifted very high, back leg stretched far behind, club held up behind his shoulder in the rear hand, front fist swinging.',
'O_F1':'Same two-headed ogre at the end of a huge straight punch to the right in a deep lunge: bare front fist fully extended far to the right at chest height, club held far behind him on the left in the rear hand.',
'O_F0':'Same two-headed ogre coiled before a punch: weight on the deeply bent back leg, torso leaning and twisted back to the left, bare fist pulled back beside his ribs, club held low behind him on the left.'}
b0=bal();par([(lambda k=k,s=s:pix(f'{k}{s}','ogre2_D',P[k]+KE,s)) for k in P for s in(3,9)],6);print(b0,'→',bal());sheet2('k5',[f'{k}{s}' for k in P for s in(3,9)],6)
