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
- its measured time against its budget (from the lane run in task 4.1).

Result is `compliant` or `fixed`. `fixed` names what changed. A wrong size is
fixed by correcting `TEST_SIZES` when the file's content is right for the
other size, or by making the file in-process when that is a small local edit.
Calling helpers in-process is otherwise not pursued here: the lane is already
about 12 s.

The record is a new `### Audit, 2026-11` subsection under "Test rules" in
`docs/testing.md`: one table, columns File, Size, Result, Reason, one row per
file. The same table, with the commit that checked it, goes in
`evidence.md`. Group rows in "Current structural groups" or "Current
integration groups" are updated only where a file's apparatus changes (the
clone rows).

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
  `git worktree add --detach <candidateRoot> HEAD`, removed in the file's
  existing clean-up, or another non-clone way that gives a committed tree at
  `HEAD`. The test still copies the listed paths over it as today.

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
today's only exemption has one rule.

### D4. Lane timeout

`evaluateTimings` sets `failed` when `laneSeconds > BUDGETS.lane *
TIMEOUT_FACTOR` and prints `lane: N s, over timeout 600 s (budget 300 s)`.
Between budget and timeout it keeps today's "over budget" line, without the
"reporting only" wording. Both entry points already return non-zero when
`report.failed`, so no entry-point change is needed.

## Alternatives rejected

- **Only make the lane fail.** Reaches Item 2's next usable state, but leaves
  the clone exemptions open-ended and records no audit, both of which the
  roadmap asks for.
- **Shared Git template now (option b).** Saves little on a 12 s lane; the
  owner moved it to Item 3.
- **Keep set-up clones with reasons.** The owner chose to remove them.

## Risks

- A replacement set-up could quietly weaken a test. Mitigation: assertions
  are unchanged, and each rewritten file must still fail on a deliberately
  broken input it already guards (task 2.x checks).
- `git worktree add` in `osgk-release-bundle` touches the source repository's
  worktree list. Mitigation: remove it in the existing `finally`/clean-up and
  check `git worktree list` is unchanged after the run; if that cannot be made
  reliable, use another non-clone snapshot (for example `git archive HEAD`
  into a fresh `git init` and commit).

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| Exemption without a reason fails; adding a reason passes the ratchet | new cases in `tests/test-rules.test.mjs` (small, pure) |
| Lane over 600 s fails; 300-600 s reports only | new cases in `tests/test-rules.test.mjs` calling `evaluateTimings` |
| Set-up clones are gone and the three files still pass | `node scripts/test-rules.mjs --check` passes with only the `integration-check` entry; each file passes alone; before-and-after times in `evidence.md` |
| Each rewritten file still guards what it did | each file's test count is unchanged, and one existing failure case per file is confirmed to still fail when its guarded input is broken (temporary, not committed) |
| All 23 files are audited | audit table in `docs/testing.md` and `evidence.md` has 23 rows |
| Both entry points enforce the lane timeout | unit cases above plus real `./osgk-test`, `./osgk-test --integration` and `node scripts/pre-integration-check.mjs` runs showing the lane line |

These new unit cases join the existing `test-rules` group; no new group or
guide entry is needed beyond the `test-rules` row's purpose staying accurate.
The change modifies no agent-behaviour documentation or instructions, so no
live behaviour check applies. Paused files are not run.

## Effect envelope

Local edits to the paths in the proposal's Impact, local test runs and the
pre-integration check. No push, publication, roadmap write or Windows host.

## Documentation Plan

`docs/testing.md`:

- "Test rules": add `### Audit, 2026-11` (D1); state the lane timeout in
  "Budget and timeout"; state the reason requirement in "Entry rule and the
  limits list"; add `exempt-no-reason` to "Static check".
- Group rows for `governed-workspace`, `external-advisory-publication` and
  `osgk-release-bundle`: replace clone wording with the new set-up.
