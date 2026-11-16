#!/bin/bash
R=$HOME/.cache/osgk-work/a6a-live/run-3
for k in 1 2 3; do $R/script/probe.sh direct r$k -e "$R/repo/openspec/changes/design-routing-follow-ups-and-focus/live-check/reminder-extension.ts"; done
$R/script/restore.sh; echo RDONE >> $R/probes/progress.log
