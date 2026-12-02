#!/bin/bash
# lin.sh <ep_dir> — audio/raw/*.mp3 → audio/lin/*.wav (48k моно, ЛИНЕЙНОЕ усиление до −16 LUFS, без динамики)
cd "$1"; mkdir -p audio/lin
for f in audio/raw/*.mp3; do v=$(basename $f .mp3)
  I=$(ffmpeg -nostdin -i $f -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
  g=$(python3 -c "print(round(-16-($I),2))")
  ffmpeg -nostdin -y -v error -i $f -af "volume=${g}dB,alimiter=limit=0.95:level=false" -ar 48000 -ac 1 -c:a pcm_s16le audio/lin/$v.wav
  echo "$v I=$I gain=$g"; done
