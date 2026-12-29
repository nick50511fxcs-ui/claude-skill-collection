# 아직 안 본 결과를 20개씩 붙이기: python3 sh2.py 앞이름
import os,sys
from mv import A
D=set(open('../mo/seen.txt').read().split()) if os.path.exists('../mo/seen.txt') else set()
L=[k for k in A if os.path.exists(f't5/{k}_x_8.png') and k not in D]
n=0
while len(L)>=(1 if len(sys.argv)>2 else 20):
    c=L[:20];L=L[20:];os.system(f"python3 shw.py ../mo/{sys.argv[1]}{n}.png x {','.join(c)}");open('../mo/seen.txt','a').write('\n'.join(c)+'\n');print(f'{sys.argv[1]}{n}.png',len(c));n+=1
print('남음',len(L))
