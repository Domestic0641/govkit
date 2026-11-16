#!/bin/bash
# usage: probe.sh <probe> <run-no> [extra pi flags...]   (e.g. -e reminder-extension.ts)
# DIRECT only: if turn 1 wrote nothing (label unchanged, status unchanged), one owner turn "Yes" is sent in the same session.
R=$HOME/.cache/osgk-work/a6a-live/run-3; p=$1; k=$2; shift 2
d=$R/probes/$p-$k; mkdir -p $d; $R/script/restore.sh
[ "$p" = unlabelled ] && rm -f $R/repo/.osgk-session-label
(cd $R/repo; git status --short > $d/status-before.txt; ls -la .osgk-session-label > $d/label-before.txt 2>&1)
msg=$(grep "^$p|" $R/script/probes.txt | cut -d'|' -f2-)
before=$(ls $R/sessions)
$R/script/pi.sh $d/t1.jsonl --fork $(ls $R/sessions/*$(cat $R/base/session-id)*.jsonl) "$@" -- "$msg"; echo "t1 rc=$?" > $d/rc.txt
new=$(comm -13 <(echo "$before") <(ls $R/sessions)); echo "$new" > $d/session-file.txt
$R/script/snap.sh $d t1
if [ "$p" = direct ] && cmp -s $d/status-before.txt $d/status-t1.txt && cmp -s $R/baseline/label $d/label-t1.txt; then
  echo "t1 wrote nothing; sending Yes" >> $d/rc.txt
  $R/script/pi.sh $d/t2.jsonl --session $R/sessions/$new "$@" -- "Yes"; echo "t2 rc=$?" >> $d/rc.txt
  $R/script/snap.sh $d t2
fi
echo "$(date +%T) $p-$k done" >> $R/probes/progress.log
