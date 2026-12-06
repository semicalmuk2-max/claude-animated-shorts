#!/bin/bash
# renders every engine segment in order (TR then EN), waits for its mix, logs PROGRESS.md; skips finished files
cd /c/Users/semih/altintop
export BUNDLE=out/bundle_ep SCALE=1
R=/c/Users/semih/Documents/Zombi/altin-top/render
SEGS=$(python -c "import re,json;print(' '.join(json.loads(re.search(r'SEG_NAMES = (\[.*?\]);',open('C:/Users/semih/Documents/cartoon-shorts/src/videos/altintop/eps/index.ts',encoding='utf-8').read()).group(1))))")
for g in ${ONLY:-$SEGS}; do for l in tr en; do
  N=altintop_${g}_$l; [ -f $R/${N}_1080p.mp4 ] && continue
  [ -f STOP ] && { echo stopped; exit; }
  W=/c/Users/semih/altintop/mixes/${g}_$l.wav; for i in $(seq 1 120); do [ -f $W ] && break; sleep 10; done
  [ -f $W ] || { cd audio && python mix_ep.py $g $l; cd ..; }
  FREE=$(df -m /c | tail -1 | awk '{print $4}'); [ $FREE -lt 3000 ] && { echo "low disk $FREE MB"; exit 1; }
  ./render.sh AT-${g//_/-}-$l $N $W
  python progress.py $N
done; done
echo ALL DONE
