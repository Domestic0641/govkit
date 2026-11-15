# Proposal: audit the unpaused tests

## Why

Item 1 (`test-rules`) gave every unpaused test file a size and limits and
recorded 4 `git clone` exemptions so existing files could pass. Its
measurement put the change lane at about 12 s of its 300 s budget. Nothing yet
records whether each file follows the rules, the clone exemptions have no
stated reason or end, and the lane total is only reported, so nothing stops
the lane growing past 5 minutes again.

## Origin

- **Owner direction:** on 2026-11-15 the owner said "Start the next item",
  then replied "Ok approve" to the Item 2 plan preview in planner session
  `22347ee2-d6c7-44b6-af62-91365443a0ec` (Pi session
  `01a1e144-4146-75be-a602-74515552cc11`). That reply was taken as option
  (a), the recommendation. The preview put these decisions to the owner,
  and "Ok approve" accepted them:
  - audit the 23 unpaused files, recording each as compliant or fixed with a
    short reason; the 9 paused files belong to Item 3 and get no audit row;
  - where a clone only sets up a test, replace it with a cheaper set-up and
    remove the exemption (`governed-workspace`,
    `external-advisory-publication`, probably `osgk-release-bundle`);
  - where the clone is the behaviour under test (`integration-check` AE-3),
    keep a permanent exemption with its reason, and accept only exemptions
    that give one;
  - make the lane fail over 600 s, changing `repository-test-limits`;
  - option (a): move the Git template to Item 3 rather than (b) add a
    shared template helper now;
  - `area-based-test-selection`, the paused files and the Kit standard are
    out of scope.
- **Owner decision carried (option a):** the roadmap's "one Git template per
  session copied per test" moves to Item 3. The unpaused files are already
  cheap; the heavy Git set-up is all in the paused files that Item 3 rebuilds.
  The roadmap text is corrected later by a separate roadmap correction; this
  change writes no roadmap bytes.
- **Narrowings of roadmap Item 2 that the correction must also carry:** the
  preview listed the roadmap's "call helpers in-process" and its
  recommendation left it out, because the lane is already about 12 s; this
  change converts a helper call only as a local fix for a file the audit
  finds out of rule. The roadmap's "compliant, fixed or paused" record covers
  only the 23 unpaused files here; the 9 paused files are Item 3's.
- **Roadmap trace:** `roadmaps/test-suite-standards/roadmap.md` Item 2
  (`audit-tests`) at `8cca3da00`, after Item 1 was integrated. Item 2's
  dependency (Item 1) is met.
- **Predecessor evidence:** `openspec/changes/archive/2026-11-15-test-rules/`
  (`evidence.md`: lane about 12 s, slowest test 5.3 s).
- **Improvement packets:** 10 active packets scanned.
  `area-based-test-selection` is related, but the roadmap decides it after
  Item 2 and the owner put it out of scope; it is unused and unchanged. The
  other 9 are unrelated. None are used or changed.
- **Overlap:** the only other active change branch,
  `change/design-routing-follow-ups-and-focus`, does not touch tests or test
  tooling.

## What Changes

- **Audit:** each of the 23 unpaused `tests/*.test.mjs` files is checked
  against the test rules and its size is checked against what it does. Each
  is recorded as compliant or fixed, with a short reason, in a new audit table
  in `docs/testing.md` and in the change's evidence.
- **Clone exemptions:** where a clone only sets up a test, it is replaced
  with a cheaper set-up and the exemption is removed. This is expected for
  `governed-workspace`, `external-advisory-publication` and
  `osgk-release-bundle`. Removing them leaves no open-ended set-up
  exemption, so a later clone fails the check unless it is behaviour under
  test. Where the clone is the behaviour under test
  (`integration-check` AE-3: a local clone of the checked tree works), the
  exemption stays as a permanent exemption with its reason.
- **Exemption reasons:** every limits-list exemption must give a reason; the
  static check refuses one that doesn't.
- **Entry-point coverage:** the audit also checks which entry points run
  each file; `pi-trust` and `integration-check` are in neither
  `./osgk-test` tier today and are fixed by joining the right tier.
- **Lane timeout:** a change lane over 600 s (twice its 300 s budget) fails
  the run, like the other limits. Between 300 s and 600 s it is reported only.

Not in this change:

- the Git template and the paused files (Item 3);
- the Kit standard (Item 4);
- `area-based-test-selection`;
- roadmap edits.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `repository-test-limits`: the lane total gets a timeout, and exemptions
  must give a reason.

## Impact

- `scripts/test-rules.mjs`, `scripts/test-inventory.mjs`,
  `tests/test-rules.test.mjs`.
- `tests/governed-workspace.test.mjs`,
  `tests/external-advisory-publication.test.mjs`,
  `tests/osgk-release-bundle.test.mjs`, and any file the audit finds out of
  rule.
- `osgk-test` (comment only), `docs/testing.md`.
- No `.openspec-kit` payload change. No Windows hosts. Paused files are not
  run.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: an exemption without a reason fails, and adding a reason passes the ratchet

- **Check:** new cases in `tests/test-rules.test.mjs` (small, pure).
- **Expected result:** `exempt-no-reason` for a reasonless exemption; no `ratchet` problem when only `reason` is added.

#### Automated Evidence 2: the lane fails over 600 s and only reports between 300 s and 600 s

- **Check:** cases in `tests/test-rules.test.mjs` calling `evaluateTimings` with lane totals 10, 320 and 601 s.
- **Expected result:** the three lane-line forms in design D4; `failed` only at 601 s.

#### Automated Evidence 3: the set-up clones are gone and the three files still pass

- **Check:** `node scripts/test-rules.mjs --check`; each rewritten file run alone before and after; test counts compared; one existing failure case per file confirmed to still fail on a broken input (temporary, not committed); `git worktree list` and the source repository's refs unchanged after `osgk-release-bundle` runs.
- **Expected result:** the check passes with only the `integration-check` entry; same test counts; times recorded in `evidence.md`; no source-repository write.

#### Automated Evidence 4: all 23 unpaused files are audited

- **Check:** the audit table in `evidence.md`.
- **Expected result:** 23 rows with size, entry points, result and reason; `pi-trust` and `integration-check` each run by a `./osgk-test` tier.

#### Automated Evidence 5: both entry points enforce the lane timeout on real runs

- **Check:** `./osgk-test`, `./osgk-test --integration`, `node scripts/pre-integration-check.mjs`, saved under `evidence/runs/`.
- **Expected result:** all pass; each prints the lane line with the 300 s budget and 600 s timeout; no paused file runs.

### Human Acceptance

#### Human Acceptance 1: the owner is satisfied with the audit and the one remaining exemption

- **Observation or decision:** the owner reads the audit summary in `docs/testing.md` and the `integration-check` exemption reason.
- **Expected result:** the owner accepts the audit results and the reason.
- **Timing:** After independent review
