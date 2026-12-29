# bash mkg.sh T9_0of1 결과이름
ffmpeg -y -loglevel error -framerate 15 -i $1/%03d.png -filter_complex "split[a][b];[a]palettegen=max_colors=112:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" -loop 0 show/$2.gif
ls -la show/$2.gif | awk '{print $5/1e6" MB",$9}'
