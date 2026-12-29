import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/k2.py').read().split("if __name__")[0])
S=' Plain body animation only, clean transparent background, nothing else in the picture.'
J={'H_arm':('hunger_W','The imp unwinds its whole body and throws its long clawed arm far out to the right, leaning deep forward, the arm stretching enormously long.'+S,'hunger_A'),
'H_run':('hunger_L','Wild run cycle to the right: the imp bounds in huge strides, legs crossing and swapping, long arms swinging, body bobbing up and down. It stays in the center.'+S,'hunger_L'),
'E_slam':('elder_G','The skeletal king bends forward and drops into a very deep lunge to the right, his raised hand coming all the way down to the ground far in front, cape lifting high behind.'+S,'elder_D'),
'E_slash':('elder_i','The skeletal king twists back pulling his arm far behind him, then steps into a wide lunge and extends the arm fully to the right, cape streaming.'+S,'elder_S')}
b0=bal();par([(lambda k=k:an(k,J[k][0],J[k][1],J[k][2])) for k in J],4);print(b0,'→',bal())
