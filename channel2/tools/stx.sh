# stx.sh s10 OUT "планы" "планы"  (W,Q)
S=${SCR:?укажи SCR}; . $S/v/bin/activate; cd /home/user/-/channel2/$1; O=$S/$2; T=$2; shift 2; rm -rf $O; i=0; rm -f $S/lx_$T*
for g in "$@"; do i=$((i+1)); timeout 560 python film.py still $O $g > $S/lx_$T$i 2>&1 & done; wait; grep -hE "Error|line [0-9]+, in" $S/lx_$T* | tail -12; cd $S; python /home/user/-/channel2/tools/two.py $O ${C:-8}; ls ${O}_*.png
