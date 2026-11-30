# Area-based test selection for the pre-integration check

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Area-based test selection for the pre-integration check
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The kit runs a project's declared pre-integration check three times for each
change: once in Change Execute, once in the Change Complete archive rehearsal,
and once at Change Complete pre-integration. Each run executes the whole
declared command, even when the change touches no tested code, or when the
tree has not changed since the last pass.

The desired outcome is that a project can safely run less. The check should
run only the tests that the change can affect, reuse a pass for an identical
tree, and fall back to the full suite whenever selection is uncertain.

## Current understanding and evidence

- **Cost in this repository.** The full suite takes about 175 s per run. Four
  test files take about 73 % of that time: agent-action-runtime,
  openspec-archive-rehearsal, default-branch-integration and branch-cleanup.
  Three runs per change cost roughly 9 minutes, much of it repeated.
- **Declaration format allows no selection.** `.osgk/integration-check.yaml`
  accepts only `version`, `command` and `timeout`. Any other key makes it
  invalid (`openspec/specs/project-integration-check/spec.md`).
- **The testing standard rules out a catalog.**
  `.openspec-kit/standards/testing-and-evidence.md` says: "Do not require a
  registry, score, quota, per-test form, universal tier, or a change to every
  group of tests."
- **External precedent.** The Dagster ETL project implements this approach
  (`docs/testing.md`, "Release test catalog", and
  `src/dagster_etl/lib/release_test_evidence.py`). Its declared
  pre-integration check runs only the groups that its diff against the default
  branch requires, plus a check of the test catalog. Passes are recorded and
  keyed on the clean checked tree, so a pass on the change branch stays valid
  after a merge that leaves the files identical. To keep its small file-level
  catalog, the project recorded a departure from the kit testing standard
  (owner decision, 2026-10-29). This shows the approach works in practice, and
  that the kit standard, not the idea, is what stands in the way.
- The helper's result record already names the checked tree id and a SHA-256
  digest of the declaration. Reuse can be keyed on these.

## Recommendation

Add optional, fail-safe test selection to the kit's pre-integration check, in
four parts:

1. **Optional areas in the declaration.** A project may map path patterns to
   test areas, each with its own command or test files. The full declared
   command runs when any changed path matches no area, the declaration or test
   infrastructure itself changes, the base cannot be determined, or anything
   else is uncertain. Projects without areas keep today's behaviour.
2. **Reuse of passing results.** Record a pass keyed on the checked tree id
   plus the declaration digest. A later run of the same tree and declaration,
   such as Complete repeating Execute's check on an unchanged tree, reports
   the earlier pass instead of re-running. Only clean, committed trees are
   recorded.
3. **Area-coverage check.** A cheap check fails when a test file belongs to no
   area, so new tests cannot silently fall out of selection.
4. **Testing-standard change.** Allow a small file-level test catalog when it
   backs test selection. Keep "no registry" as the default for everything
   else.

### Phasing

The first, smaller step is the existing change
`skip-suite-for-untested-paths`. This packet gives that change context; it
does not widen that change's scope. The later parts can be planned separately.
Result reuse together with the standard change is the next most valuable
step.

## Alternatives considered

- **Result reuse alone.** The cheapest part, and it removes repeated runs on
  an identical tree. It does nothing when the trees differ between runs, so it
  doesn't replace selection.
- **Leave selection to each project.** This is the Dagster ETL situation: each
  project builds its own mechanism and departs from the kit standard. It
  duplicates work and makes the standard misleading.
- **No change.** Rejected because of the measured, repeated cost.

## Minimum sufficiency

The smallest complete version is result reuse plus the testing-standard
change. Selection and the coverage check remain because reuse cannot help
genuinely different trees. Both are optional for projects, and every uncertain
case falls back to the full suite, so neither adds risk for projects that
don't adopt them.

## Related proposals and roadmap fit

- Related change: `skip-suite-for-untested-paths`, the first step.
- Archived change `project-declared-pre-integration-check` defined the current
  declaration and helper. Archived improvement
  `proportional-test-evidence-architecture` shaped the testing standard's
  current "no registry" default.
- No active roadmap clearly fits. The packet stays standalone.

## Boundaries and unresolved points

- Any area mapping must never let a change pass without running the tests
  that cover the changed paths. The fallback is always the full suite.
- Still to decide: whether selection uses the diff against the default branch
  or against the last passing tree; where reuse records are stored, and how
  they are cleaned up; and how the record reports a reused pass.
- Revisit if the suite becomes fast enough that three full runs cost little,
  or if the number of check runs per change changes.
