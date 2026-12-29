# bash capall.sh 폴더 머리말 형태.. : 네 개씩 동시에 찍는다
cd "$(cd "$(dirname "$0")/../.." && pwd)"/big; D=$1; H=$2; shift 2; printf '%s\n' "$@" | xargs -P 4 -I{} node cap2.js $D {} sl/cap/${H}_{} 
