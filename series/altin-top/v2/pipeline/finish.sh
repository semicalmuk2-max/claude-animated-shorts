#!/bin/bash
cd /c/Users/semih/altintop/v2
until grep -q "%" run_all.log; do sleep 30; done
pkill -f asm_loop.sh 2>/dev/null
R=/c/Users/semih/Documents/Zombi/altin-top/render_v2
rm -f $R/_seg/s4_tr.mp4 $R/_seg/s4_en.mp4 $R/at2_s4_* $R/at2_s4g_*
bash render2.sh s4_o_ben s4_o_gec s4
python assemble2.py --skip-done
python seg_cleanup.py
echo FINISHED
