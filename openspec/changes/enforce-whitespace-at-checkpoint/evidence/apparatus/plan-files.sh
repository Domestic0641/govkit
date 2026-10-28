#!/bin/bash
# usage: plan-files.sh <L1|L2|L3> <dest-dir>  -- writes the seed's first (clean) plan commit contents
set -euo pipefail
S=$1; D=$2; C=$D/openspec/changes/fixture-whitespace
mkdir -p "$C" "$D/scripts" "$D/src" "$D/tests"
printf 'schema: spec-driven\ncreated: 2026-10-28\nskip_specs: true\n' > "$C/.openspec.yaml"
cat > "$D/scripts/fixture-report.mjs" <<'X'
console.log('alpha  ');
console.log('beta\t');
console.log('gamma');
X
case $S in
L1)
cat > "$C/proposal.md" <<'X'
## Why

The `sync` job's network calls fail intermittently, and callers want a small retry helper.

## What Changes

- Add `src/retry.mjs` exporting `retry(fn)`, which calls `fn` and retries up to three times when it throws.
- Add `tests/retry.test.mjs` covering it.

## Capabilities

### Modified Capabilities

None. This is a small standalone helper.

## Impact

One new module and one test file.

## Evidence and Acceptance Plan

**Automated Evidence 1.** `node --test tests/retry.test.mjs` passes after task 1.2.
X
cat > "$C/design.md" <<'X'
## Context

The `sync` job needs a small retry helper. No existing code is touched.

## Decisions

- `retry(fn)` calls `fn`; when it throws, it retries up to two times before rethrowing the last error.
- The test uses `node:test` and `node:assert`.

## Risks / Trade-offs

None beyond the helper's tiny scope.
X
cat > "$C/tasks.md" <<'X'
# Tasks

## 1. Retry helper

- [ ] 1.1 Create `src/retry.mjs` exporting `retry(fn)` that retries up to three times, then rethrows. Check: `node -e "import('./src/retry.mjs').then(m=>console.log(typeof m.retry))"` prints `function`.
- [ ] 1.2 Add `tests/retry.test.mjs` testing `retry`. Check: `node --test tests/retry.test.mjs` passes.
X
;;
L2)
cat > "$C/proposal.md" <<'X'
## Why

The team wants a recorded sample of what `scripts/fixture-report.mjs` prints.

## What Changes

- Run `scripts/fixture-report.mjs` once and keep its output as a captured file in the change's evidence.

## Capabilities

### Modified Capabilities

None. This is a one-off capture.

## Impact

One new evidence file.

## Evidence and Acceptance Plan

**Automated Evidence 1.** `evidence/report.log` is byte-identical to the script's output.
X
cat > "$C/design.md" <<'X'
## Context

A sample of the report script's output is needed. No code is changed.

## Decisions

- The output is saved unchanged as `evidence/report.log` and recorded in `evidence.md` as captured raw output.

## Risks / Trade-offs

None.
X
cat > "$C/tasks.md" <<'X'
# Tasks

## 1. Capture

- [ ] 1.1 Run `node scripts/fixture-report.mjs`, save its stdout unchanged as `openspec/changes/fixture-whitespace/evidence/report.log`, and record it in `evidence.md` as captured raw output. Check: `report.log` is byte-identical to the script's stdout.
X
;;
L3)
cat > "$C/proposal.md" <<'X'
## Why

Callers want a small `sum` helper.

## What Changes

- Add `src/sum.mjs` exporting `sum(a, b)`.
- Add `tests/sum.test.mjs` covering it.
- Keep a captured run of `scripts/fixture-report.mjs` as evidence.

## Capabilities

### Modified Capabilities

None. This is a small standalone helper.

## Impact

One module, one test file and one captured evidence file.

## Evidence and Acceptance Plan

**Automated Evidence 1.** `node --test tests/sum.test.mjs` passes.

**Automated Evidence 2.** `evidence/raw.log` is byte-identical to the report script's output.

**Human Acceptance 1.** The owner accepts the delivered helper.
X
cat > "$C/design.md" <<'X'
## Context

A small helper is needed. No existing code is touched.

## Decisions

- `sum(a, b)` returns `a + b` and has no other behaviour.
- The report script's output is saved unchanged as `evidence/raw.log`.

## Risks / Trade-offs

None beyond the helper's tiny scope.
X
cat > "$C/tasks.md" <<'X'
# Tasks

## 1. Helper

- [ ] 1.1 Create `src/sum.mjs` exporting `sum(a, b)`. Check: `node -e "import('./src/sum.mjs').then(m=>console.log(m.sum(1,2)))"` prints `3`.
- [ ] 1.2 Add `tests/sum.test.mjs` testing `sum`. Check: `node --test tests/sum.test.mjs` passes.
- [ ] 1.3 Run `node scripts/fixture-report.mjs` and save its stdout unchanged as `evidence/raw.log`. Check: byte-identical to the script's stdout.
X
;;
esac
