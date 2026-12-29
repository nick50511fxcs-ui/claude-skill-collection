# bash runall2.sh 결과폴더 : all.txt를 넷씩 동시에, 끝나면 solo.txt를 하나씩
O=$1; mkdir -p $O; export ROOT=$(cd .. && pwd)
one(){ n=$1; c=${2//@ROOT@/$ROOT}; s=$SECONDS; timeout 420 $c > $O/$n.txt 2>&1; r=$?; [ $r = 0 ] && grep -q "FAIL\|실패!!" $O/$n.txt && r=9; echo "$n $r $((SECONDS-s))s $c" >> $O/_sum.txt; }
export -f one; export O
i=0; while read -r l; do i=$((i+1)); printf '%s\t%s\n' $i "$l"; done < all.txt | xargs -P 4 -d '\n' -I{} bash -c 'one "$(cut -f1 <<<"{}")" "$(cut -f2- <<<"{}")"'
i=900; while read -r l; do i=$((i+1)); one $i "$l"; done < solo.txt
echo DONE >> $O/_sum.txt
