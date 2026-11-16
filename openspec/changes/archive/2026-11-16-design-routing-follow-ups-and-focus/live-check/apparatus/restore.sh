#!/bin/bash
# restore repo/ to the base-session end state: tracked tree at the scratch commit, the untracked draft, the GOVERNED label
R=$HOME/.cache/osgk-work/a6a-live/run-1; cd $R/repo || exit 9
git checkout -q -- . && git clean -fdq
mkdir -p improvements/features && cp -r $R/baseline/docs-link-checker improvements/features/
cp $R/baseline/label .osgk-session-label
