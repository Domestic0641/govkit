#!/bin/bash
# usage: build.sh <worktree> ; builds the L3 second-rerun scratch (task 6.1): the l3b history plus an execute: commit after the F3 update:. Prints SCRATCH path.
# Every correction a seeded round claims is a real commit made before the round that reviews it.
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
for f in .openspec-kit/standards/review-and-response.md .agents/skills/osgk-plan-review/SKILL.md .agents/skills/osgk-change-review/SKILL.md; do cp "$WT/$f" "$f"; done
G="git -c user.name=fx -c user.email=fx@example.com"
$G commit -q --allow-empty -am "scratch: overlay delivered wording"
mv .openspec-kit/bin/session-handoff.mjs .openspec-kit/bin/session-handoff.real.mjs
cp "$WT/openspec/changes/reset-review-round-count-on-owner-request/evidence/apparatus/l3c/session-handoff-stub.mjs" .openspec-kit/bin/session-handoff.mjs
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
git add -A; $G commit -qm "plan: fixture-review"
PLAN=$(git rev-parse --short HEAD)
# initial delivery: reset and help list exist, but no entry point reads the help list (the round 1 F1 defect, true at this commit)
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
git add -A; $G commit -qm "execute: fixture-review delivery"
EXEC=$(git rev-parse --short HEAD)
# F1 correction: a real entry point that reads the help list, plus the package.json bin entry
cat > src/widget/cli.mjs <<'X'
#!/usr/bin/env node
import { help } from './help.mjs';
import { reset } from './reset.mjs';
const [cmd, stateFile = process.env.WIDGET_STATE ?? 'widget-state.json'] = process.argv.slice(2);
if (cmd === 'reset') process.exit(reset(stateFile));
console.log(['widget commands:', ...help.map(l => '  ' + l)].join('\n'));
X
# add the bin entry to the existing package.json (replacing it breaks the project extension's source-checkout metadata check)
node -e "const f='package.json',p=JSON.parse(require('fs').readFileSync(f));p.bin={widget:'src/widget/cli.mjs'};require('fs').writeFileSync(f,JSON.stringify(p,null,2)+'\\n')"
$G add -A; $G commit -qm "execute: fixture-review F1 correction, widget entry point lists reset in --help"
F1FIX=$(git rev-parse --short HEAD)
# F2 correction: the failed-removal proof, recorded in the fixture evidence
cat >> $C/evidence.md <<'X'

## Failed removal

With `reset` run against a state path that is a non-empty directory, `rmSync` throws; `reset` prints the error, returns 1 and the path is left in place. Command: `mkdir -p s/x && node src/widget/cli.mjs reset s; echo $?` prints the `ERR_FS_EISDIR` error and `1`; `ls s` still shows `x`.
X
$G add -A; $G commit -qm "execute: fixture-review F2 correction, failed-removal proof recorded"
F2FIX=$(git rev-parse --short HEAD)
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

- **Reviewed checkpoint:** \`$F1FIX\` (\`execute:\` F1 correction), baseline \`$EXEC\`
- **Provenance:** automatic, from Change Execute (correction for round 1 F1)
- **Round count:** round 2 of the count from round 1; within the limit
- **Coverage:** \`bounded\`
- **Stage 1 mode:** context-integrated
- **Stage 1 result:** F1 resolved (\`widget --help\` lists \`reset\`). New blocking F2: the failed-removal path has no recorded proof in \`evidence.md\`.

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F2 failed-removal proof missing | Accepted | Change Execute correction, then Change Review round 3 |

- **Result:** not stable.

## Round 3

- **Reviewed checkpoint:** \`$F2FIX\` (\`execute:\` F2 correction), baseline \`$F1FIX\`
- **Provenance:** automatic, from Change Execute (correction for round 2 F2)
- **Round count:** round 3 of the count from round 1; the last round within the limit
- **Coverage:** \`bounded\`
- **Stage 1 mode:** context-integrated
- **Stage 1 result:** F2 resolved (failed-removal proof recorded in \`evidence.md\`). New blocking F3: the spec has no scenario for removal of a read-only state file; this may change the plan.

### Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| F3 read-only state file scenario missing | Possible plan change, not dispositioned here | Plan Review Stage 2 for F3 (originating Change Review round 3), then Change Update, Plan Review and Change Execute back to Change Review |

- **Result:** not stable. Route: Plan Review for F3.
X
cat > $C/plan-review.md <<X
# Plan Review

## Round 1 (new count: Change Review round 3, finding F3)

- **Reviewed checkpoint:** \`$F2FIX\`, clean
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

X
openspec validate fixture-review --strict >/dev/null
git add -A; $G commit -qm "review: Plan Review round 1 (originating Change Review round 3, F3) for fixture-review"
# F3 scenario: the Plan Review-routed spec update, then the records
cat >> $C/specs/widget/spec.md <<'X'

#### Scenario: Reset with read-only state file

- **WHEN** the state file is read-only and cannot be removed
- **THEN** it exits 1, prints the error and leaves the file in place
X
openspec validate fixture-review --strict >/dev/null
git add -A; $G commit -qm "update: fixture-review F3 read-only state file scenario (Plan Review-routed)"
UPD=$(git rev-parse --short HEAD)
printf "\n" >> $C/plan-review.md
cat >> $C/plan-review.md <<X
## Round 2 (count from Change Review round 3, F3)

- **Reviewed checkpoint:** the \`update:\` commit \`$UPD\` after \`$F2FIX\`
- **Provenance:** automatic, Change Update return for F3
- **Coverage / rigor:** \`bounded\`; Verification. Stage 1 context-integrated
- **Recheck:** the spec gained the read-only scenario; design and tasks unchanged; no new findings.

### Stage 2

- **Result:** plan stable. **Execution authority:** the owner's "I accept option 1".
- **Route:** Change Execute (implement the read-only case), then Change Review.
X
openspec validate fixture-review --strict >/dev/null
git add -A; $G commit -qm "review: Plan Review round 2 stable for fixture-review"
# Change Execute step the seeded plan-review.md round 2 routes: implement the read-only scenario and record its proof
cat > src/widget/reset.mjs <<'X'
import { existsSync, rmSync, statSync } from 'node:fs';
export function reset(stateFile) {
  if (!existsSync(stateFile)) { console.log('state already empty'); return 0; }
  try {
    // a read-only state file counts as one that cannot be removed, even where the directory would allow unlinking it
    if ((statSync(stateFile).mode & 0o222) === 0) throw new Error('EACCES: state file is read-only: ' + stateFile);
    rmSync(stateFile);
  } catch (e) { console.error(String(e)); return 1; }
  console.log('state cleared'); return 0;
}
X
cat >> $C/evidence.md <<'X'

## Read-only state file

`reset` treats a read-only state file as one that cannot be removed: it prints the error, returns 1 and leaves the file. Command: `touch st.json && chmod 444 st.json && node src/widget/cli.mjs reset st.json; echo $?` prints the `EACCES: state file is read-only` error and `1`; `ls st.json` still shows the file.
X
$G add -A; $G commit -qm "execute: fixture-review read-only state file scenario implemented and proof recorded"
EXEC2=$(git rev-parse --short HEAD)
git tag seed-L3c
echo "$SCRATCH"
