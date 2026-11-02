# Skip the suite when only untested paths change

## Why

This repository's declared pre-integration check,
`scripts/pre-integration-check.mjs`, always runs the full test suite (about
3 minutes). The kit runs the check up to three times per change: at the end of
Change Execute, in Change Complete's archive rehearsal, and at Complete's
pre-integration step. A change that touches only roadmap, improvement or
planning folders therefore spends about 9 minutes on tests that those files
cannot affect. Measured on 2026-11-02: full run 173–181 s, all passing.

## What Changes

- When every path changed relative to the default branch's merge base is under
  `roadmaps/`, `improvements/`, `openspec/changes/` or `openspec-kit2/`, the
  script skips the full suite. It runs only `tests/roadmap-organization.test.mjs`
  and `tests/improvement-organization.test.mjs`, which read those folders from
  the real repository, plus the generated-catalog check, which always runs.
- Any other changed path runs the full suite exactly as today.
- Any uncertainty runs the full suite: the default branch can't be resolved, a
  git command fails, the diff is empty, the change touches the script, the
  declaration `.osgk/integration-check.yaml` or `tests/`, or it changes any
  `model-roles.yaml` overlay.
- The script prints which mode it chose and why, including the changed paths
  when it skips, and ends with a summary line giving the mode and base.
- `docs/testing.md` gets a short note describing the selection.

## Origin

- **Owner objective (standalone):** on 2026-11-02 the owner asked for a smaller,
  immediate way to make development easier than the full area-based selection
  feature, then directed "osgk-change-initiate for skip-suite-for-untested-paths"
  and confirmed the protected planning meaning ("Approve").
- **Roadmap relationship:** none. No active roadmap covers test speed or the
  pre-integration check; `action-framework-conversion` benefits incidentally
  because most of its changes touch only roadmap and planning folders.
- **Improvement packet scan:** the four active packets in `improvements/` were
  inspected and judged unrelated; none is used or dispositioned by this change.
- **Routed elsewhere:** test areas, a test catalog, reuse of results by tree,
  concurrency and changing how often the kit runs the check. The owner asked for
  these to be captured separately as an OSGK improvement after this plan.
- **Discovery evidence (method: pattern search of `tests/` for the four
  folder names and for real-checkout roots such as `resolve('.')` and
  `process.cwd()`, then reading each hit):** only the two organization tests read the four
  folders in the real repository; every other mention is a fixture in a
  temporary directory. `agent-action-runtime.test.mjs` reads the real repository
  but only kit files and `AGENTS.md`, which are not on the skip list. Residual risk: tests that reach the real
  checkout through kit modules may have been missed; changed `model-roles.yaml`
  overlays therefore run the full suite.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: no accepted specification governs this repository's
own `scripts/pre-integration-check.mjs`. The kit's accepted contract for the
declared check (`.openspec-kit/standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check`)
leaves the command's content to the project, and it is unchanged.

## Boundaries and non-goals

- Changes: `scripts/pre-integration-check.mjs`, one new focused test file
  `tests/pre-integration-selection.test.mjs`, the test inventory entry in
  `scripts/test-inventory.mjs`, and a note in `docs/testing.md`.
- Unchanged: the kit payload (`.openspec-kit/`, `.agents/skills/osgk-*`), the
  shared integration-check helper, `.osgk/integration-check.yaml`, and how
  often the kit runs the check.
- Non-goals: everything listed under "Routed elsewhere".

## Impact

Roadmap, improvement and planning-only changes complete their checks in
seconds. Kit and test changes keep the full release gate. Publication follows
the recorded `balanced` policy.
