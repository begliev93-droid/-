#!/bin/bash
# сборка готового ролика: assemble.sh <папка кадров> <ролик> <метка> [усиление дБ] → out/<ролик>_upload.mp4, _send.mp4
set -e
H=$(cd "$(dirname "$0")"; pwd); F=$1/fr$3; T=$1/seg$3; mkdir -p $T $H/$2/out; cd $H/$2
N=$(ls $F/f*.png | wc -l); : > $T/l.txt; P=()
for i in 0 1 2 3; do python3 ../compose.py $F $T/s$i.mp4 $((N*i/4)) $((N*(i+1)/4)) > $T/c$i.log 2>&1 & P+=($!); echo "file '$T/s$i.mp4'" >> $T/l.txt; done
for p in ${P[@]}; do wait $p; done
U=out/$2_upload.mp4
ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -i audio/mix.wav -map 0:v -map 1:a -c:v copy -af volume=${4:-2}dB,alimiter=limit=0.8:level=false,aresample=48000 -c:a aac -b:a 256k -movflags +faststart $U
ffmpeg -v error -y -i $U -c:v libx264 -crf 24 -preset medium -c:a copy -movflags +faststart out/$2_send.mp4
echo "кадров ожидалось $N"; ffprobe -v error -count_packets -show_entries stream=codec_type,width,height,nb_read_packets,duration -of csv=p=0 $U
ffmpeg -nostats -i $U -af ebur128=peak=true -vf blackdetect=d=0.2,freezedetect=n=0.0005:d=2 -f null - 2>&1 | grep -vE 'TARGET' | grep -E 'black_start|freeze_start|freeze_dur|I: |Peak:'
ls -la out
