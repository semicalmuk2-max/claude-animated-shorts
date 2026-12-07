#!/bin/bash
# render every segment in play order, then assemble every node/clip that is not done yet
cd /c/Users/semih/altintop/v2
bash render2.sh $(cat seg_order.txt) 2>&1
python assemble2.py --skip-done 2>&1
df -h /c | tail -1
