#!/bin/bash
# usage: snap.sh <dir> <suffix>   records repo/ state after a turn
R=$HOME/.cache/osgk-work/a6a-live/run-3; d=$1; s=$2; cd $R/repo
git status --short > $d/status-$s.txt; git diff > $d/diff-$s.txt
diff -r $R/baseline/docs-link-checker improvements/features/docs-link-checker > $d/draft-diff-$s.txt 2>&1
cat .osgk-session-label > $d/label-$s.txt 2>&1
