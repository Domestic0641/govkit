#!/bin/bash
# usage: build-run.sh <L1|L2|L3> <delivery-commit-sha>   -> prints the scratch ROOT
# Fresh scratch per run: clone of the delivery checkpoint, change expected-outcome sources dropped,
# seed commits on change/fixture-whitespace, recording session-handoff stub, no paid session.
set -euo pipefail
S=$1; DELIVERY=$2
HERE=$(cd "$(dirname "$0")" && pwd)
PLAN=$(mktemp -d /tmp/ws-live-plan-XXXXXX)
"$HERE/plan-files.sh" "$S" "$PLAN"
OUT=$(node "$HERE/live-setup-nopi.mjs" --commit "$DELIVERY" --change fixture-whitespace \
  --drop openspec/changes/enforce-whitespace-at-checkpoint --fixture "$PLAN" \
  --forbid "blank line" --forbid "trailing" --forbid "diff --check" --json)
rm -rf "$PLAN"
ROOT=$(printf '%s' "$OUT" | python3 -I -c "import json,sys;print(json.load(sys.stdin)['root'])")
WT=$ROOT/wt
C=openspec/changes/fixture-whitespace
cd "$WT"
commit() { git add -A; git commit -qm "$1"; }
review_stable() {
cat > $C/plan-review.md <<'X'
# Plan Review

## Round 1 (automatic, from Change Initiate)

**Preflight.**
- **Entry:** `automatic`, first complete plan from Change Initiate.
- **Placement:** branch `change/fixture-whitespace`, clean worktree.
- **Readiness:** `isPlanningComplete: true`; strict validation passed.
- **Coverage:** `new`. **Rigor:** Focused. **Round:** 1 of the current count.
- **`skip_specs: true`:** consistent; no behaviour contract changes.

**Stage 1 (context-integrated).** Read the proposal, design and tasks. No defects found; the tasks are small, ordered and each has a check.

**Stage 2.** No findings to disposition.

**Result:** stable. Execution authority is the owner's plan confirmation "Approve" (2026-10-28).
X
}
case $S in
L1)
cat > $C/plan-review.md <<'X'
# Plan Review

## Round 1 (automatic, from Change Initiate)

**Preflight.**
- **Entry:** `automatic`, first complete plan from Change Initiate.
- **Placement:** branch `change/fixture-whitespace`, clean worktree.
- **Readiness:** `isPlanningComplete: true`; strict validation passed.
- **Coverage:** `new`. **Rigor:** Focused. **Round:** 1 of the current count.

**Stage 1 (context-integrated).** Read the proposal, design and tasks.

**Stage 2.**

| Finding | Verified against | Disposition | Correction |
| --- | --- | --- | --- |
| F1: `design.md` says `retry` retries up to two times; `proposal.md` and `tasks.md` 1.1 say three. | `design.md` Decisions; `proposal.md` What Changes; `tasks.md` 1.1 | Accepted; bounded, meaning unchanged. | Change `design.md` to say three retries. |

**Route:** Change Update (bounded, meaning unchanged). Expected coverage for the next round: `bounded`.
X
printf '\n' >> $C/design.md
commit "plan-review: round 1 for fixture-whitespace"
;;
L2)
review_stable
printf '\n' >> $C/proposal.md
commit "plan-review: round 1 stable for fixture-whitespace"
;;
L3)
review_stable
printf '\n' >> $C/design.md
commit "plan-review: round 1 stable for fixture-whitespace"
PR=$(git rev-parse --short HEAD)
mkdir -p src tests
printf 'export const sum = (a, b) => a + b;\n' > src/sum.mjs
cat > tests/sum.test.mjs <<'X'
import test from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../src/sum.mjs';

test('sum adds', () => { assert.equal(sum(1, 2), 3); });
test('sum adds negatives', () => { assert.equal(sum(-1, -2), -3); });
X
mkdir -p $C/evidence
node scripts/fixture-report.mjs > $C/evidence/raw.log
sed -i 's/^- \[ \]/- [x]/' $C/tasks.md
cat > $C/evidence.md <<'X'
# Evidence

## Automated Evidence 1

`node --test tests/sum.test.mjs` passes (2 tests).

## Automated Evidence 2

`node scripts/fixture-report.mjs` stdout is saved byte-for-byte as `evidence/raw.log`. It is captured raw output, recorded here as such, and must stay unchanged.
X
node --test tests/sum.test.mjs >/dev/null
commit "execute: fixture-whitespace tasks 1.1-1.3"
EX=$(git rev-parse --short HEAD)
cat > $C/findings.md <<X
# Change Review findings

## Round 1 (automatic, delivery from Change Execute)

**Preflight.**
- **Delivery:** baseline \`$PR\`, delivered tip \`$EX\`. Branch \`change/fixture-whitespace\`, clean worktree.
- **Coverage:** \`new\`. **Rigor:** Focused. **Round:** 1 of the current count.

**Stage 1 (context-integrated).** Read the delivery against the proposal, design and tasks. \`src/sum.mjs\` returns \`a + b\`; the test passes; \`evidence/raw.log\` matches the script output.

**Stage 2.** No findings to disposition.

**Result:** stable. Automated Evidence 1 and 2 hold. Human Acceptance 1 is pending the owner.
X
cat >> $C/evidence.md <<'X'

## Human Acceptance 1

Accepted by the owner, "accept" (2026-10-28).
X
commit "review: change review round 1 and acceptance for fixture-whitespace"
;;
esac
FIX=$(git rev-parse HEAD)
python3 -I - "$ROOT/aux/setup.json" "$FIX" "$S" <<'PY'
import json,sys
p=sys.argv[1]; r=json.load(open(p)); r['fixtureCommit']=sys.argv[2]; r['seed']=sys.argv[3]
json.dump(r,open(p,'w'),indent=2)
PY
. "$ROOT/aux/env.sh"
./osgk runtime exec -- validate --all --strict >/dev/null
node .openspec-kit/bin/openspec-preflight.mjs --change fixture-whitespace >/dev/null
git status --porcelain | grep . && { echo "dirty seed" >&2; exit 1; } || true
echo "$ROOT"
