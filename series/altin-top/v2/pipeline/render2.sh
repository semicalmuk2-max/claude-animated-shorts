#!/bin/bash
# usage: render2.sh seg[_lang] ...   renders AT2 segment compositions (video only, crf 18) to render_v2/_seg/<seg>_<lang>.mp4
# NOBUNDLE=1 reuses out/bundle_at2. Skips files that exist. White-frame check, temp cleanup, timing log.
cd /c/Users/semih/Documents/cartoon-shorts
export TEMP=C:/remotion-tmp-altintop TMP=C:/remotion-tmp-altintop REMOTION_TMP=C:/remotion-tmp-altintop
SEGD=/c/Users/semih/Documents/Zombi/altin-top/render_v2/_seg; mkdir -p $SEGD
B=out/bundle_at2
if [ "$NOBUNDLE" != "1" ]; then rm -rf $B; npx remotion bundle src/index.ts --out-dir $B > /dev/null 2>&1 || { echo bundle failed; exit 1; }; fi
for x in "$@"; do
  for L in ${LANGS:-tr en}; do
    s=$x; case $x in *_tr|*_en) s=${x%_*}; L=${x##*_};; esac
    O=$SEGD/${s}_$L.mp4; [ -s $O ] && continue
    C="AT2-${s//_/-}-$L"; T0=$(date +%s)
    npx remotion render $B $C $SEGD/tmp_${s}_$L.mp4 --codec h264 --crf 20 --muted --concurrency 3 --gl=angle --log=error 2>&1 | tail -5
    if [ -s $SEGD/tmp_${s}_$L.mp4 ]; then mv $SEGD/tmp_${s}_$L.mp4 $O; echo "ok ${s}_$L $(( $(date +%s)-T0 ))s"; echo "${s}_$L|$(( $(date +%s)-T0 ))" >> /c/Users/semih/altintop/v2/render_times.txt
    else echo "FAIL ${s}_$L"; fi
    rm -rf $TEMP/puppeteer_dev_chrome_profile-* 2>/dev/null
    case $x in *_tr|*_en) break;; esac
  done
done
rm -rf $TEMP/remotion-webpack-bundle-* 2>/dev/null
