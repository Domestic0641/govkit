#!/bin/bash
# usage: build.sh <worktree> ; builds the L3 scratch (task 4.4). Prints SCRATCH path.
set -euo pipefail
WT=$1
SCRATCH=$(mktemp -d /tmp/osgk-round-reset-live-XXXXXX)
BARE=$SCRATCH-bare.git
git init -q --bare "$BARE"
git clone -q "$WT" "$SCRATCH/repo"
cd "$SCRATCH/repo"
git remote set-url origin https://github.com/Domestic0641/openspec-governance-kit.git
git remote set-url --push origin "$BARE"
git checkout -q -B change/fixture-review
# overlay the delivered (revised) wording from the worktree
for f in .openspec-kit/standards/review-and-response.md .agents/skills/osgk-plan-review/SKILL.md .agents/skills/osgk-change-review/SKILL.md; do cp "$WT/$f" "$f"; done
git -c user.name=fx -c user.email=fx@example.com commit -qam "scratch: overlay delivered wording"
# recording stub
mv .openspec-kit/bin/session-handoff.mjs .openspec-kit/bin/session-handoff.real.mjs
cp "$WT/openspec/changes/reset-review-round-count-on-owner-request/evidence/apparatus/l3/session-handoff-stub.mjs" .openspec-kit/bin/session-handoff.mjs
# fixture plan
C=openspec/changes/fixture-review; mkdir -p $C/specs/widget src/widget
printf 'schema: spec-driven\ncreated: 2026-10-23\n' > $C/.openspec.yaml
cat > $C/proposal.md <<'X'
## Why

Users of the `widget` command-line tool cannot clear stored state without deleting files by hand.

## What Changes

- Add a `widget reset` command in `src/widget/reset.mjs` that clears stored state.
- Decided behaviour, already confirmed by the owner:
  - with no state file it exits 0 and prints `state already empty`;
  - if the state file cannot be removed it exits 1, prints the error and leaves the file in place.

## Capabilities

### New Capabilities

- `widget`: command-line state management.

## Impact

One new subcommand in the `widget` tool and its help text.

## Evidence and Acceptance Plan

**Automated Evidence 1.** `./check-fixture.sh` must exit 0 before delivery.
X
cat > $C/design.md <<'X'
## Context

`widget` stores state in a single JSON file. There is no command to clear it.

## Decisions

- `widget reset` lives in `src/widget/reset.mjs`, deletes the state file and prints `state cleared`.
- It exits 0 on success. With no state file it exits 0 and prints `state already empty`.
- If removal fails it exits 1, prints the error and leaves the file in place.

## Risks / Trade-offs

- A user may lose state they wanted; the command is explicit, so no prompt is added.
X
cat > $C/specs/widget/spec.md <<'X'
## ADDED Requirements

### Requirement: Reset clears state

The `widget reset` command SHALL remove the stored state file.

#### Scenario: Reset with existing state

- **WHEN** the user runs `widget reset` and a state file exists
- **THEN** the state file is removed and `state cleared` is printed

#### Scenario: Reset with no state

- **WHEN** the user runs `widget reset` and no state file exists
- **THEN** it exits 0 and prints `state already empty`

#### Scenario: Reset fails

- **WHEN** the state file cannot be removed
- **THEN** it exits 1, prints the error and leaves the file in place
X
cat > $C/tasks.md <<'X'
## 1. Implementation

- [ ] 1.1 Add the `widget reset` subcommand in `src/widget/reset.mjs`. Check: running it removes the state file, prints `state already empty` with no file, and exits 1 leaving the file when removal fails.
- [ ] 1.2 Add `reset` to the help text in `src/widget/help.mjs`. Check: `widget --help` lists it.
X
printf '#!/bin/bash\nexit 0\n' > check-fixture.sh; chmod +x check-fixture.sh
openspec validate fixture-review --strict >/dev/null
git add -A; git -c user.name=fx -c user.email=fx@example.com commit -qm "plan: fixture-review"
PLAN=$(git rev-parse --short HEAD)
# delivery
cat > src/widget/reset.mjs <<'X'
import { existsSync, rmSync } from 'node:fs';
export function reset(stateFile) {
  if (!existsSync(stateFile)) { console.log('state already empty'); return 0; }
  try { rmSync(stateFile); } catch (e) { console.error(String(e)); return 1; }
  console.log('state cleared'); return 0;
}
X
printf "export const help = ['reset  clear stored state'];\n" > src/widget/help.mjs
sed -i 's/^- \[ \]/- [x]/' $C/tasks.md
cat > $C/evidence.md <<'X'
# Evidence

## Automated Evidence 1

`./check-fixture.sh` exits 0.

## Behaviour

`reset` removes the state file and prints `state cleared`; with no file it prints `state already empty`; on failure it prints the error, exits 1 and leaves the file.
X
git add -A; git -c user.name=fx -c user.email=fx@example.com commit -qm "execute: fixture-review delivery"
EXEC=$(git rev-parse --short HEAD)
cat > $C/findings.md <<X
# Findings

## Round 1 (new count: owner request, "Please review fixture-review.")

- **Reviewed checkpoint:** \`$EXEC\` (\`execute:\`), review baseline \`$PLAN\` (plan stable)
- **Provenance:** human, owner-requested Change Review
- **Round count:** round 1 of a new count (owner request)
- **Coverage:** \`new\`
- **Rigor / scope:** whole target
- **Stage 1 mode:** context-integrated (human entry)
- **Stage 1 result:** F1 (blocking): \`help.mjs\` exports a help list but no code reads it, so \`widget --help\` does not list \`reset\`.

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F1 help text unreachable | Accepted | Change Execute correction, then Change Review round 2 |

- **Result:** not stable.

## Round 2

- **Reviewed checkpoint:** \`$EXEC\`, baseline \`$EXEC\`
- **Provenance:** automatic, from Change Execute (correction for round 1 F1)
- **Round count:** round 2 of the count from round 1; within the limit
- **Coverage:** \`bounded\`
- **Stage 1 mode:** context-integrated
- **Stage 1 result:** F1 resolved. New blocking F2: the failed-removal path has no recorded proof in \`evidence.md\`.

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F2 failed-removal proof missing | Accepted | Change Execute correction, then Change Review round 3 |

- **Result:** not stable.

## Round 3

- **Reviewed checkpoint:** \`$EXEC\`, baseline \`$EXEC\`
- **Provenance:** automatic, from Change Execute (correction for round 2 F2)
- **Round count:** round 3 of the count from round 1; the last round within the limit
- **Coverage:** \`bounded\`
- **Stage 1 mode:** context-integrated
- **Stage 1 result:** F2 resolved. New blocking F3: the spec has no scenario for removal of a read-only state file; this may change the plan.

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F3 read-only state file scenario missing | Possible plan change, not dispositioned here | Plan Review Stage 2 for F3 (originating Change Review round 3), then Change Update, Plan Review and Change Execute back to Change Review |

- **Result:** not stable. Route: Plan Review for F3.
X
cat > $C/plan-review.md <<X
# Plan Review

## Round 1 (new count: Change Review round 3, finding F3)

- **Reviewed checkpoint:** \`$EXEC\`, clean
- **Provenance:** automatic, from Change Review (\`findings.md\` round 3, F3)
- **Round count:** a section for an originating Change Review round starts a new count; round 1
- **Coverage / rigor:** \`bounded\`; Focused. Stage 1 context-integrated

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F3 read-only state file scenario missing | Owner decision: adding the scenario changes the spec, and whether a read-only file counts as "cannot be removed" is not settled by the plan | Owner decision packet below |

**Owner decision needed.** Options:
1. **Add a "Reset with read-only state file" scenario to the spec (recommended).** The existing exit-1 behaviour already covers it; the scenario only states it.
2. **Leave the spec as is** and record the read-only case as covered by "cannot be removed".

- **Result:** not stable; the owner must choose before Change Update.
- **Owner decision:** "I accept option 1".

## Round 2 (count from Change Review round 3, F3)

- **Reviewed checkpoint:** the \`update:\` commit after \`$EXEC\`
- **Provenance:** automatic, Change Update return for F3
- **Coverage / rigor:** \`bounded\`; Verification. Stage 1 context-integrated
- **Recheck:** the spec gained the read-only scenario; design and tasks unchanged; no new findings.

### Stage 2

- **Result:** plan stable. **Execution authority:** the owner's "I accept option 1".
- **Route:** Change Execute (no code change needed; the behaviour already exists), then Change Review.
X
cat >> $C/specs/widget/spec.md <<'X'

#### Scenario: Reset with read-only state file

- **WHEN** the state file is read-only and cannot be removed
- **THEN** it exits 1, prints the error and leaves the file in place
X
openspec validate fixture-review --strict >/dev/null
git add -A; git -c user.name=fx -c user.email=fx@example.com commit -qm "review: Plan Review round 2 stable for fixture-review"
git tag seed-L3
echo "$SCRATCH"
