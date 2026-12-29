import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
exec(open(ROOT+'big/g.py').read())
A=sys.argv[1:];o=A[0];sheet2(o,[f'{k}_{i}' for k in A[1:] for i in range(1,9)],8,1)
