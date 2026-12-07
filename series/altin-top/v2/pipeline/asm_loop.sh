#!/bin/bash
# assemble nodes as their segments arrive, until every segment exists
cd /c/Users/semih/altintop/v2
while true; do
  python assemble2.py --skip-done 2>&1 | grep -v "^skip"
  n=0; for s in $(cat seg_order.txt); do [ -s /c/Users/semih/Documents/Zombi/altin-top/render_v2/_seg/${s}_en.mp4 ] || n=$((n+1)); done
  [ $n = 0 ] && break
  sleep 240
done
