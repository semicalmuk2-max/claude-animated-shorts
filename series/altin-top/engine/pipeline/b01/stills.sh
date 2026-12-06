#!/bin/bash
# usage: stills.sh comp frames...   (rebundles, renders 0.5-scale stills to out/at_stills)
cd /c/Users/semih/Documents/cartoon-shorts
export TEMP=C:/remotion-tmp-altintop TMP=C:/remotion-tmp-altintop
comp=$1; shift
rm -rf ${SB:-out/bundle_atst}
npx remotion bundle src/index.ts --out-dir ${SB:-out/bundle_atst} > /dev/null 2>&1 || { echo bundle failed; exit 1; }
mkdir -p out/at_stills
for fr in "$@"; do
  npx remotion still ${SB:-out/bundle_atst} $comp out/at_stills/f$fr.png --frame=$fr --scale=0.5 --gl=angle > out/at_stills/log_$fr.txt 2>&1 && echo "ok $fr" || { echo "FAIL $fr"; tail -15 out/at_stills/log_$fr.txt; }
done
rm -rf $TEMP/remotion-webpack-bundle-* $TEMP/puppeteer_dev_chrome_profile-* 2>/dev/null
