#!/bin/bash
# рендер роликов по очереди в 4 процесса, продолжает с места: render.sh <папка кадров> ролик:метка …
H=$(cd "$(dirname "$0")"; pwd); D=$1; shift
for a in "$@"; do v=${a%%:*}; k=${a##*:}; cd $H/$v; for p in 0 1 2 3; do nice python3 anim.py $D/fr$k $p 4 full > $D/v${k}_$p.log 2>&1 & done; wait; echo "$v $(ls $D/fr$k/f*.png | wc -l)"; grep -h ERR $D/v${k}_?.log | head; done
