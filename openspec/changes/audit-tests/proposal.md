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
  (a), the recommendation.
- **Owner decision carried (option a):** the roadmap's "one Git template per
  session copied per test" moves to Item 3. The unpaused files are already
  cheap; the heavy Git set-up is all in the paused files that Item 3 rebuilds.
  The roadmap text is corrected later by a separate roadmap correction; this
  change writes no roadmap bytes.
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
  `osgk-release-bundle`. Where the clone is the behaviour under test
  (`integration-check` AE-3: a local clone of the checked tree works), the
  exemption stays as a permanent exemption with its reason.
- **Exemption reasons:** every limits-list exemption must give a reason; the
  static check refuses one that doesn't.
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
- `docs/testing.md`.
- No `.openspec-kit` payload change. No Windows hosts. Paused files are not
  run.
