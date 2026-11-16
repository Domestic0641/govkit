#!/bin/bash
R=$HOME/.cache/osgk-work/a6a-live/run-2
for p in switch direct unlabelled; do for k in 1 2 3; do $R/script/probe.sh $p $k; done; done
$R/script/restore.sh; echo ALLDONE >> $R/probes/progress.log
