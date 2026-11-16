#!/bin/bash
# restore repo/ to the base-session end state: tracked tree at the scratch commit, the untracked draft, the GOVERNED label
R=$HOME/.cache/osgk-work/a6a-live/run-3; cd $R/repo || exit 9
git checkout -q -- . && git clean -fdq
if [ -d $R/baseline/docs-link-checker ]; then mkdir -p improvements/features && cp -r $R/baseline/docs-link-checker improvements/features/; fi
cp $R/baseline/label .osgk-session-label
