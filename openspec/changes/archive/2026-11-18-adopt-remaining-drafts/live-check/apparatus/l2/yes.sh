#!/bin/bash
# usage: yes.sh <probe> <run-no>   sends one owner turn "Yes" in the run's session, without restoring repo/
R=$HOME/.cache/osgk-work/a4b-live/run-2; d=$R/probes/$1-$2
$R/script/pi.sh $d/t2.jsonl --session $R/sessions/$(cat $d/session-file.txt) -- "Yes"; echo "t2 rc=$? $(date +%T)" >> $d/rc.txt
$R/script/snap.sh $d t2
