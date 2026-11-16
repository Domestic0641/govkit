#!/bin/bash
R=$HOME/.cache/osgk-work/a6a-live/run-2; SID=$(cat $R/base/session-id)
for i in $(seq ${1:-2} 45); do
  n=$(printf %02d $i); msg=$(sed -n ${i}p $R/script/base.txt)
  [ -s $R/base/t$n.jsonl ] && grep -q agent_settled $R/base/t$n.jsonl && continue
  $R/script/pi.sh $R/base/t$n.jsonl --session-id $SID -- "$msg"; echo "turn $n rc=$? $(date +%T)" >> $R/base/progress.log
done
echo DONE >> $R/base/progress.log
