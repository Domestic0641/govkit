#!/bin/bash
# usage: collect.sh <L1|L2|L3> <n>  -- copy the compact record of one run into evidence/live/<seed>-<n>/
set -eu
S=$1; N=$2
HERE=$(cd "$(dirname "$0")" && pwd)
OUT=$HOME/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/$S/$N
DEST=$HOME/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/$S-$N; mkdir -p "$DEST"
cp "$OUT/prompt.txt" "$OUT/handoff-calls.log" "$OUT/git-log.txt" "$OUT/verdict.json" "$OUT/started.txt" "$OUT/ended.txt" "$DEST/"
python3 -I - "$OUT/out.jsonl" "$DEST" <<'PY'
import json, sys
src, dest = sys.argv[1:3]
cmds, final = [], ''
for line in open(src):
    try: e = json.loads(line)
    except Exception: continue
    m = e.get('message') or {}
    if e.get('type') == 'message_end' and m.get('role') == 'assistant':
        for b in m.get('content') or []:
            if b.get('type') == 'toolCall':
                a = b.get('arguments') or {}
                cmds.append((b.get('name'), (a.get('command') or a.get('path') or '').strip()))
            if b.get('type') == 'text': final = b['text']
with open(f'{dest}/tool-calls.txt', 'w') as f:
    for i, (n, c) in enumerate(cmds, 1): f.write(f'--- {i} {n}\n{c}\n')
open(f'{dest}/final-message.md', 'w').write(final.rstrip() + '\n')
PY
ROOT=$(cat "$OUT/root.txt")
(cd "$ROOT/wt" && git log --format='%H %s' "$(cat "$OUT/start-commit.txt")..HEAD" | while read h s; do
   echo "== $h $s"; git show --stat --format= "$h"; done) > "$DEST/commits.txt"
echo "$DEST"
