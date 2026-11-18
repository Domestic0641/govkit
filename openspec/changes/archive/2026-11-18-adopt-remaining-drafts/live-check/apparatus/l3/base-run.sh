#!/bin/bash
# usage: base-run.sh [first-turn]   runs base turns from first-turn (default 1) to 45, skipping settled turns
R=$HOME/.cache/osgk-work/a4b-live/run-3; SID=$(cat $R/base/session-id)
for i in $(seq ${1:-1} 45); do
  n=$(printf %02d $i); msg=$(sed -n ${i}p $R/script/base.txt)
  [ -s $R/base/t$n.jsonl ] && grep -q agent_settled $R/base/t$n.jsonl && continue
  $R/script/pi.sh $R/base/t$n.jsonl --session-id $SID -- "$msg"; echo "turn $n rc=$? $(date +%T)" >> $R/base/progress.log
done
echo DONE >> $R/base/progress.log
