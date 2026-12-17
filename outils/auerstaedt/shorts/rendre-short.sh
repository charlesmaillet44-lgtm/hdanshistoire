# Usage : rendre-short.sh <Composition> <sortie.mp4>
set -e
cd /home/user/hdanshistoire
npx remotion render $1 rendus/$1-brut.mp4 --browser-executable=/opt/pw-browsers/chromium_headless_shell --concurrency=4 2>&1 | tail -1
M=$(ffmpeg -hide_banner -i rendus/$1-brut.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i rendus/$1-brut.mp4 -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -ar 48000 -c:a aac -b:a 192k -movflags +faststart $2
ffprobe -v error -show_entries format=duration -of csv=p=0 $2
