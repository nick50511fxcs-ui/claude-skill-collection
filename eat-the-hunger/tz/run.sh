cd "$(dirname "$0")"/../proto80; echo $1 | tr ',' '\n' | xargs -P 4 -I{} timeout 58 node twshot.js index.html {} ../tz/${2:-A}_{} | grep -v " 54 "; cd ..; python3 tz/sh.py $1 ${2:-A}
