# bash mk.sh 이름 폴더 : GIF 만들기
ffmpeg -nostdin -y -loglevel error -framerate 15 -i $2/%04d.png -filter_complex "split[a][b];[a]palettegen=max_colors=${C:-128}:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" -loop 0 $1.gif; ls -la $1.gif | awk '{print $5/1e6" MB",$9}'
