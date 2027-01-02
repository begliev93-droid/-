# go.sh ролик папка "планы1" "планы2" "планы3"
# SCR = рабочая папка (кадры, окружение v)
S=${SCR:?укажи SCR}; . $S/v/bin/activate; cd /home/user/-/channel2/$1; O=$S/$2; mkdir -p $O; shift 2; i=0
for g in "$@"; do i=$((i+1)); SPP=6 nice -n 5 python film.py render $O $g > $O.log$i 2>&1 & done; wait; grep -h Error $O.log?; ls $O/?????.jpg|wc -l
