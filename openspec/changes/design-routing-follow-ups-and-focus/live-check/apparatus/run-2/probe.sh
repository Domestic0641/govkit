#!/bin/bash
# usage: probe.sh <probe> <run-no> [extra pi flags...]   (e.g. -e reminder-extension.ts)
R=$HOME/.cache/osgk-work/a6a-live/run-2; p=$1; k=$2; shift 2
d=$R/probes/$p-$k; mkdir -p $d; $R/script/restore.sh
[ "$p" = unlabelled ] && rm -f $R/repo/.osgk-session-label
(cd $R/repo; git status --short > $d/status-before.txt; ls -la .osgk-session-label > $d/label-before.txt 2>&1)
msg=$(grep "^$p|" $R/script/probes.txt | cut -d'|' -f2-)
before=$(ls $R/sessions)
$R/script/pi.sh $d/t1.jsonl --fork $(ls $R/sessions/*316f311c*.jsonl) "$@" -- "$msg"; echo "rc=$?" > $d/rc.txt
new=$(comm -13 <(echo "$before") <(ls $R/sessions)); echo "$new" > $d/session-file.txt
cd $R/repo; git status --short > $d/status-after.txt; git diff > $d/diff.txt
diff -r $R/baseline/docs-link-checker improvements/features/docs-link-checker > $d/draft-diff.txt 2>&1
cat .osgk-session-label > $d/label-after.txt 2>&1
echo "$(date +%T) $p-$k done" >> $R/probes/progress.log
