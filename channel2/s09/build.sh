#!/bin/bash
# build.sh КАДРЫ ВЫХОД.mp4 ШРИФТЫ [доп. параметры входа]
ffmpeg -v error -y -framerate 24 -i "$1/%05d.jpg" -i mix.wav -vf "scale=1080:1920:flags=lanczos,unsharp=5:5:0.55:3:3:0,ass=subs.ass:fontsdir=$3" -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -shortest -movflags +faststart "$2"
