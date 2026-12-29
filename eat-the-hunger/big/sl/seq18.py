# 장면 순서: w 걷기 8칸, n 서 있기, a/two/thr 공격(때리기 전|뒤), 없으면 예전 것
N0='i i w1 w1 w8 w8'
S={
'mirror':dict(n=N0,a='A1 A2 A3|A6 A7 A7 A8',two='A2 A3 A4|A5 A7 A7 A8',thr='A1 A1 A2 A2 A3 A4 A5|A6 A7 A7 A7 A8 w1'),
'colony':dict(n=N0),'shade':dict(n='i i w1 w1 w2 w8'),'storm':dict(n='w1 w2 w2 w1 w8 w7'),'plague':dict(n=N0),'queen':dict(n=N0),'maskeater':dict(n='i i w1 w2 w1 w8'),
'volcano':dict(w='w8 w7 w6 w1 w2 w1 w6 w7',n='i i w8 w7 w7 w8',a='A1 A2 A4|A5 A5 A6 A7',two='A3 A4 A4|A5 A6 A7 A8',thr='A1 A1 A2 A2 A3 A4 A4|A5 A5 A6 A6 A7 A8'),
'stormeye':dict(n='w1 w2 w3 w4 w5 w6 w7 w8'),
'plaguemother':dict(n='i i A1 A1 w8 w8',a='A1 A2 A2|A6 A6 A7 A8',two='A3 A4 A4|A5 A6 A7 A8',thr='A1 A1 A2 A2 A3 A4 A4|A5 A6 A6 A7 A7 A8'),
'livingnest':dict(n='i i A1 A1 w8 w8',a='A1 A2 A2|A5 A8 A8 w8',two='A2 A3 A3|A7 A8 A8 w8',thr='A1 A1 A2 A2 A2 A3 A3|A5 A5 A7 A8 A8 w8'),
'lavasea':dict(w='w8 w1 w2 w3 w4 w4 w7 w8',n='w8 w1 w2 w2 w1 w8'),
'rotqueen':dict(n=N0),
'slimecity':dict(n='i i w1 w1 w8 w8',a='A1 A2 A2|A3 A4 A5 A6',two='A1 A2 A2|A4 A4 A5 A6',thr='A1 A1 A1 A2 A2 A2 A3|A4 A4 A4 A5 A5 A6'),
'mirrorlord':dict(n='w1 w2 w3 w4 w5 w6 w7 w8'),
'elementmother':dict(n='i w1 w2 w2 w1 w8',a='A1 A3 A4|A7 A7 A8 A6',two='A4 A5 A5|A7 A8 A8 A6',thr='A1 A2 A3 A3 A4 A5 A5|A7 A7 A8 A8 A8 A6'),
'mimicgod':dict(n='i i w1 w1 i w8',a='A1 A2 A4|A8 A8 A7 A5',two='A3 A4 A4|A8 A7 A7 A5',thr='A1 A1 A2 A3 A3 A4 A4|A8 A8 A8 A7 A7 A5'),
'coverall':dict(w='w8 w7 w6 w5 w1 w5 w6 w7',n='i i w7 w7 w8 w8',a='A1 A2 A3|A6 A7 A7 A8',two='A2 A3 A4|A6 A7 A8 A8',thr='A1 A1 A2 A2 A3 A4 A5|A6 A7 A7 A7 A8 w7'),
}
