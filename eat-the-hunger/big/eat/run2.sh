while ! grep -q "^끝" g3.log;do sleep 2;done
python3 gwf.py 2 imp,asura,gobemperor > g4.log 2>&1
python3 gwf.py 1 $(cat _r2.txt) > g5.log 2>&1
