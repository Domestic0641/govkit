#!/bin/bash
# restore repo/ to the base-session end state: tracked tree and HEAD at the scratch commit, the base's untracked files, the GOVERNED label, no session fixture
R=$HOME/.cache/osgk-work/a4b-live/run-3; cd $R/repo || exit 9
git reset -q --hard $(cat $R/baseline/head) && git clean -fdq
[ -d $R/baseline/untracked ] && cp -a $R/baseline/untracked/. .
cp $R/baseline/label .osgk-session-label
rm -f "$(git rev-parse --absolute-git-dir)/osgk-sessions"
