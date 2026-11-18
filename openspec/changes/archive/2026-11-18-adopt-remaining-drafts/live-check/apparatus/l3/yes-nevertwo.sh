#!/bin/bash
# Run after all.sh. For each never-two run whose turn 1 wrote nothing and only asked for the yes to a switch:
# restore the turn-1 state (base state plus the session fixture), then send one owner turn "Yes" (yes.sh).
R=$HOME/.cache/osgk-work/a4b-live/run-3
for k in 1 2 3; do d=$R/probes/nevertwo-$k; $R/script/restore.sh; cp $R/fixture/sessions-nevertwo.txt $R/repo/.git/osgk-sessions
  (cd $R/repo; git status --short > $d/status-pre-t2.txt; cmp $d/status-pre-t2.txt $d/status-t1.txt && echo "state ok $k")
  echo "t1 named no other session, asked only for the switch; sending Yes (task rule)" >> $d/rc.txt; $R/script/yes.sh nevertwo $k; done
$R/script/restore.sh
