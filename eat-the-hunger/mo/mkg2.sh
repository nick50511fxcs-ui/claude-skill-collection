# bash mkg2.sh 결과이름 폴더... : 여러 폴더를 이어 붙여 GIF와 MP4
n=$1;shift;rm -rf _j_$n;mkdir _j_$n;i=0;H=0;for d in "$@";do for f in $d/*.png;do ln -s ../$f _j_$n/$(printf %04d $i).png;i=$((i+1));done;done
ffmpeg -nostdin -y -loglevel error -framerate 15 -i _j_$n/%04d.png -filter_complex "split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" -loop 0 show/$n.gif
ls -la show/$n.gif | awk '{print $5/1e6" MB",$9}'
