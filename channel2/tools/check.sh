#!/bin/bash
# check.sh ролик.mp4 лист.jpg — размер, длина, громкость, чёрные/застывшие кадры, контактный лист
ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv=p=0 "$1"
ffmpeg -hide_banner -i "$1" -af ebur128=peak=true -vn -f null - 2>&1|grep -E "I:|Peak:"|tail -2
ffmpeg -y -hide_banner -i "$1" -vf "scale=226:-1,blackdetect=d=0.3,freezedetect=n=0.0005:d=1.5,fps=1/1.55,tile=8x5" -frames:v 1 -update 1 "$2" 2>&1|grep -E "black_start|freeze"
