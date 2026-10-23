#!/bin/bash
# usage: run.sh <n> ; one L3 run on the seeded scratch
N=$1; SCRATCH=$(cat /tmp/osgk-round-reset-scratch-path)
R=$HOME/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/l3b/$N; mkdir -p $R
cd $SCRATCH/repo
git checkout -q -f -B change/fixture-review seed-L3b && git clean -fdxq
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
