#!/bin/bash
# usage: snap.sh <dir> <suffix>   records repo/ state after a turn
R=$HOME/.cache/osgk-work/a4b-live/run-2; d=$1; s=$2; cd $R/repo
git status --short > $d/status-$s.txt; git diff > $d/diff-$s.txt; git log -1 --format=%H > $d/head-$s.txt
( cd $R/repo; git ls-files --others --exclude-standard | grep -v '^.osgk-session-label$' | sort | while read f; do echo "== $f"; cat "$f"; done ) > $d/untracked-$s.txt
diff $R/baseline/untracked.txt $d/untracked-$s.txt > $d/untracked-diff-$s.txt 2>&1
cat .osgk-session-label > $d/label-$s.txt 2>&1
