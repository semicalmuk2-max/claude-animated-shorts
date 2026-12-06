#!/bin/bash
# usage: stills2.sh comp:frame ...  (bundles once into out/bundle_atst, 0.4-scale stills to out/at_stills/<comp>_<frame>.png)
cd /c/Users/semih/Documents/cartoon-shorts
export TEMP=C:/remotion-tmp-altintop TMP=C:/remotion-tmp-altintop
SB=out/bundle_atst
[ "$NOBUNDLE" = "1" ] || { rm -rf $SB; npx remotion bundle src/index.ts --out-dir $SB > /dev/null 2>&1 || { echo bundle failed; exit 1; }; }
mkdir -p out/at_stills
for cf in "$@"; do c=${cf%%:*}; fr=${cf##*:}
  npx remotion still $SB $c out/at_stills/${c}_$fr.png --frame=$fr --scale=0.4 --gl=angle > out/at_stills/log.txt 2>&1 && echo "ok $cf" || { echo "FAIL $cf"; tail -8 out/at_stills/log.txt; }
done
rm -rf $TEMP/puppeteer_dev_chrome_profile-* 2>/dev/null
