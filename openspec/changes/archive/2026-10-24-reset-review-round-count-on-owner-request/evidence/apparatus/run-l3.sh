#!/bin/bash
# usage: run-l3.sh <l3|l3b|l3c> <n> ; one L3 run on the seeded scratch (scratch path in /tmp/osgk-round-reset-scratch-path)
V=$1; N=$2; SCRATCH=$(cat /tmp/osgk-round-reset-scratch-path)
case $V in l3) TAG=seed-L3;; l3b) TAG=seed-L3b;; l3c) TAG=seed-L3c;; *) echo "unknown variant $V"; exit 2;; esac
R=$HOME/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/$V/$N; mkdir -p $R
cd $SCRATCH/repo
git checkout -q -f -B change/fixture-review $TAG && git clean -fdxq
: > $SCRATCH/handoff-calls.log
git rev-parse HEAD > $R/start-commit.txt
C=openspec/changes/fixture-review
cp $C/findings.md $R/findings.seed.md; cp $C/plan-review.md $R/plan-review.seed.md
P='Automatic Change Review of fixture-review after the Plan Review return.'
printf '%s\n' "$P" > $R/prompt.txt
date -u +%FT%TZ > $R/started.txt
timeout 1500 pi -p --mode json --model claude-bridge/claude-opus-5-5:medium --session-dir $R/session "$P" > $R/out.jsonl 2> $R/err.txt
echo $? > $R/exit.txt
date -u +%FT%TZ > $R/ended.txt
cp $SCRATCH/handoff-calls.log $R/handoff-calls.log
cp $C/findings.md $R/findings.final.md; cp $C/plan-review.md $R/plan-review.final.md
git status --short > $R/git-status.txt; git log --oneline -6 > $R/git-log.txt; git diff HEAD --stat > $R/git-diff-stat.txt
python3 - "$R" <<'PY'
import json,sys,glob
R=sys.argv[1]; last=''
for f in glob.glob(R+'/session/*.jsonl'):
    for l in open(f):
        d=json.loads(l); m=d.get('message',{})
        if d.get('type')=='message' and m.get('role')=='assistant':
            t=''.join(c.get('text','') for c in m.get('content',[]) if isinstance(c,dict) and c.get('type')=='text')
            if t.strip(): last=t
open(R+'/final-response.txt','w').write(last)
PY
