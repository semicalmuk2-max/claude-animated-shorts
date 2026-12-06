#!/bin/bash
# usage: render.sh <comp id> <out name e.g. altintop_b01_tr> <mix wav>
# 2K render (like YANKI), white-frame check + retry, mux, 1080p copy, bundle-temp cleanup, timing to PROGRESS log
set -e
cd /c/Users/semih/Documents/cartoon-shorts
export TEMP=C:/remotion-tmp-altintop TMP=C:/remotion-tmp-altintop REMOTION_TMP=C:/remotion-tmp-altintop
C=$1; NAME=$2; WAV=$3
OUT=/c/Users/semih/Documents/Zombi/altin-top/render; mkdir -p $OUT/2k out/altintop
T0=$(date +%s)
for TRY in 1; do
  npx remotion render ${BUNDLE:-out/bundle_altintop} $C out/altintop/raw_$NAME.mp4 --codec h264 --crf 16 --scale ${SCALE:-1} --concurrency 3 --gl=angle --log=error || true
  W=$(scripts/white_check.sh out/altintop/raw_$NAME.mp4 | sed 's/.*white=//')
  echo "render $NAME try $TRY white=$W"
  [ "$W" = "0" ] && break
done
if [ "${SCALE:-1}" = "1" ]; then
  ffmpeg -v error -y -i out/altintop/raw_$NAME.mp4 -i $WAV -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart $OUT/${NAME}_1080p.mp4
else
  ffmpeg -v error -y -i out/altintop/raw_$NAME.mp4 -i $WAV -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart $OUT/2k/${NAME}_2k.mp4
  ffmpeg -v error -y -i $OUT/2k/${NAME}_2k.mp4 -vf scale=1080:1920:flags=lanczos -c:v libx264 -crf 16 -preset slow -c:a copy -movflags +faststart $OUT/${NAME}_1080p.mp4
fi
rm -f out/altintop/raw_$NAME.mp4
rm -rf $TEMP/remotion-webpack-bundle-* $TEMP/puppeteer_dev_chrome_profile-* 2>/dev/null || true
T1=$(date +%s)
echo "done $NAME $((T1-T0))s"
echo "$NAME|$((T1-T0))" >> /c/Users/semih/altintop/render_times.txt
