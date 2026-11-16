# Design: audit the unpaused tests

## Context

Item 1 (`test-rules`, archived at
`openspec/changes/archive/2026-11-15-test-rules/`) added `TEST_SIZES` and
`TEST_LIMITS` to `scripts/test-inventory.mjs`, the static check and shared
runner in `scripts/test-rules.mjs`, and the rules in `docs/testing.md` ("Test
rules"). `TEST_LIMITS` holds four `{ exempt: ['clone'] }` entries and no
`fileSeconds`. `evaluateTimings` reports the lane total against
`BUDGETS.lane` (300 s) and never fails for it.

The four clones today:

| File | Clone | Role |
| --- | --- | --- |
| `external-advisory-publication` | `must(f.root, 'clone', f.remote, peer)` (line 73) | set-up: a peer that pushes a divergent change |
| `governed-workspace` | `git clone --no-checkout remote receiver` (line 295) | set-up: a receiver that fetches the pushed checkpoint |
| `osgk-release-bundle` | `git clone --local --no-hardlinks cwd candidateRoot` (line 17); `git clone --bare root remoteUrl` (line 224) | set-up: a committed candidate snapshot; a bare remote |
| `integration-check` | AE-3 script runs `git clone --local --no-hardlinks . clone` (line 309) | behaviour under test: a local clone of the checked tree works |

## Decisions

### D1. Audit record

For each of the 23 unpaused files (the keys of `TEST_SIZES`), the executor
reads the file and checks:

- its size against the size table in `docs/testing.md` (small: in-process
  only; medium: temporary folders and `git`/`openspec` subprocesses);
- each static rule, and whether the file relies on an exemption;
- its measured time against its budget (from the lane run in task 4.2);
- which entry points run it (`FAST_TEST_FILES`, `INTEGRATION_TEST_FILES`, the
  pre-integration check) and whether it has a group row in `docs/testing.md`.

Two known gaps: `tests/pi-trust.test.mjs` and `tests/integration-check.test.mjs`
are in neither `./osgk-test` tier and have no group row. Fix: add `pi-trust`
(small) to `FAST_TEST_FILES` and `integration-check` (medium, runs the
integration check) to `INTEGRATION_TEST_FILES`, and add a group row for each.

Result is `compliant` or `fixed`. `fixed` names what changed. A wrong size is
fixed by correcting `TEST_SIZES` when the file's content is right for the
other size, or by making the file in-process when that is a small local edit.
Calling helpers in-process is otherwise not pursued here: the lane is already
about 12 s.

The per-file record is one table in `evidence.md` (columns File, Size, Entry
points, Result, Reason; 23 rows) with the commit that checked it.
`docs/testing.md` must not copy the file-to-size mapping, so it gets only a
short `### Audit, 2026-11` summary under "Test rules": counts of compliant and
fixed files, what was fixed, the one permanent exemption, and the
change's `evidence.md` named in plain text (it moves to the archive), as
"Measurements, 2026-11" does. Group rows in "Current structural groups" or "Current
integration groups" are updated only where a file's apparatus changes (the
clone rows) or a row is missing (the two files above).

Return to planning when a file needs more than a local edit to comply, or
would need a `large` size.

### D2. Removing set-up clones

Replace each set-up clone with plain Git commands that build the same state
without cloning:

- **Peer or receiver of a bare remote** (`external-advisory-publication`,
  `governed-workspace`): `git init`, `git remote add origin <remote>`, then
  `git fetch` of the needed refs. Keep the test's existing assertions
  unchanged.
- **Bare remote from a repository** (`osgk-release-bundle` line 224):
  `git init --bare <remoteUrl>` and `git push <remoteUrl>` of the refs the
  test needs (`HEAD`, the tag).
- **Candidate snapshot of the source tree** (`osgk-release-bundle` line 17):
  the snapshot needs the source's tags and history
  (`supportedCompatibilityCatalog` resolves `SUPPORTED_COMPATIBILITY_TAGS`,
  and `validatePredecessorIdentity` resolves `v1.12.0`), and the fixture
  commits inside it. Build it without writing to the source repository:
  `git init <candidateRoot>`; write the source's absolute object directory
  (`git rev-parse --path-format=absolute --git-common-dir` + `/objects`) to
  `<candidateRoot>/.git/objects/info/alternates`; then
  `git -C <candidateRoot> fetch --no-tags <source> HEAD 'refs/tags/*:refs/tags/*'`
  and `git -C <candidateRoot> checkout --detach FETCH_HEAD`. The source's
  objects are only read, new commits land in the candidate's own store, and
  nothing is registered in the source. Do not use `git worktree add` or a
  history-less snapshot. The test still copies the listed paths over it as
  today.

After each replacement, remove that file's `TEST_LIMITS` entry. The ratchet
allows removing entries. Each file's assertions stay the same; only set-up
changes.

Wording that matches `RE_CLONE` without cloning (for example a test name
containing `'clone'`) must also go, since an entry no longer exempts it.

If a replacement would change what the test proves (the clone turns out to be
behaviour under test), stop and return to planning instead of keeping the
exemption. The owner approved permanent exemptions only for
behaviour-under-test clones, and only `integration-check` is known to be one.

### D3. Exemption reasons

`TEST_LIMITS` entries with `exempt` gain a `reason` string:

```js
'tests/integration-check.test.mjs': {
  exempt: ['clone'],
  reason: 'AE-3 checks that a local clone of the checked tree works; the clone is the behaviour under test.',
},
```

`checkTestRules` adds problem `exempt-no-reason` when an entry has a
non-empty `exempt` and no non-empty string `reason`. The ratchet ignores
`reason`: `parseBaseLimits` already returns the full literal, and the ratchet
compares only `fileSeconds` and `exempt`. One `reason` per entry is enough;
today's only exemption has one rule. Existing cases in
`tests/test-rules.test.mjs` that use `exempt` without `reason` (around lines
36-69) gain a `reason` so they keep testing their own rule.

### D4. Lane timeout

`evaluateTimings` sets `failed` when `laneSeconds > BUDGETS.lane *
TIMEOUT_FACTOR`. The lane line has three forms (N to one decimal):

- within budget: `lane: N s of 300 s budget, 600 s timeout`
- over budget: `lane: N s of 300 s budget, 600 s timeout (over budget)`
- over timeout: `lane: N s of 300 s budget, 600 s timeout (over timeout)`

The "reporting only" wording goes. The existing assertions in
`tests/test-rules.test.mjs` (around lines 115 and 149) change to these forms.
Both entry points already return non-zero when `report.failed`.

The "lane" each entry point measures is the wall-clock total of its own
runs: one `./osgk-test` tier, or the full pre-integration run. The spec says
so. The comments in `scripts/test-rules.mjs` (lines 18-20) and `osgk-test`
(lines 5-6) that say the lane is never failed are updated.

## Alternatives rejected

- **Only make the lane fail.** Reaches Item 2's next usable state, but leaves
  the clone exemptions open-ended and records no audit, both of which the
  roadmap asks for.
- **Shared Git template now (option b).** Saves little on a 12 s lane; the
  owner moved it to Item 3.
- **Keep set-up clones with reasons.** The owner chose to remove them in the
  preview (proposal Origin), so no open-ended set-up exemption remains.

## Risks

- A replacement set-up could quietly weaken a test. Mitigation: assertions
  are unchanged, and each rewritten file must still fail on a deliberately
  broken input it already guards (task 2.x checks).
- The alternates snapshot depends on the source repository's objects staying
  present while the file runs. They are not pruned during a test run; if the
  method cannot resolve the tags or history, stop and return to planning.

## Evidence and Acceptance Plan

The labelled plan is in `proposal.md`. Its new unit cases join the existing
`test-rules` group; no new group is needed. The change modifies no
agent-behaviour documentation or instructions, so no live behaviour check
applies. Paused files are not run.

## Effect envelope

Local edits to the paths in the proposal's Impact, local test runs and the
pre-integration check. No push, publication, roadmap write or Windows host.

## Documentation Plan

`docs/testing.md`:

- "Test rules": add the `### Audit, 2026-11` summary (D1, no per-file table); state the lane timeout in
  "Budget and timeout"; state the reason requirement in "Entry rule and the
  limits list"; add `exempt-no-reason` to "Static check".
- Group rows for `governed-workspace`, `external-advisory-publication` and
  `osgk-release-bundle`: replace clone wording with the new set-up.
- New group rows for `pi-trust` and `integration-check` (D1).
