#!/bin/bash
R=$HOME/.cache/osgk-work/a4b-live/run-3
for p in switch direct unlabelled nevertwo; do for k in 1 2 3; do $R/script/probe.sh $p $k; done; done
$R/script/restore.sh; echo ALLDONE >> $R/probes/progress.log
