## Context

The declared pre-integration check is run today in three places per change:

1. Change Execute, step 11 of `.agents/skills/osgk-change-execute/SKILL.md`:
   `./osgk integration-check run` on the staged delivery, at every delivery and
   fix round, recorded in `evidence.md` as an "early warning".
2. Change Complete's practice archive
   (`openspec-archive-rehearsal.mjs --run-integration-check`): the gate.
3. Complete's pre-integration step, which usually reuses (2) since Item 3a2.

Change Review step 9 then checks that Execute's record is a `pass` whose tree
matches the delivery checkpoint (`matchesCheckpoint`) and flags declaration
edits. Archived-correction mode repeats the same pattern: Execute appends a
fresh `--ref` run, and Review checks its tree match.

Run (1) is the cost this change removes. Complete's gate (2, 3) already
decides the result and routes a failure back to Execute.

## Decisions

1. **Execute runs targeted tests, not the full check.** Before its
   `execute:` checkpoint, Execute runs the tests that cover what it changed and
   records each command and result in `evidence.md` (the existing compact
   per-run record). "Covering what it changed" means the project's tests for
   the changed files and behaviour, chosen with the project's testing guidance
   where it exists (here, `docs/testing.md`'s group table). This adds no
   selection mechanism: Execute already runs affected checks under the
   proportionate tests-and-verification rule. A failing targeted test is a
   delivery defect: correct it within the plan or report a blocker; never
   checkpoint it as complete delivery.
2. **A Complete-returned failure reruns the failing tests.** For an active
   change returned by Complete, and for archived-correction mode, Execute
   corrects the defect, reruns the failing part that Complete's recorded
   result names (the failing tests, or the failing step such as a lint or
   catalog check), plus targeted tests for what the correction changed, and
   records the result. When the record names no failing part (a timeout, a
   start failure, or an output tail that identifies nothing), Execute runs
   targeted tests for the correction and records that limitation; Review
   accepts a record that states it. Neither case falls back to the full check:
   Complete's gate is where the full run happens. It does not run the full check. Complete's gate reruns the full
   check: from the start for an active change, and at the pre-integration step
   for an archived one (the correction changes implementation files, so
   practice-pass reuse cannot apply there).
3. **Review drops the run-record check.** Review step 9 (record match and the
   declaration-edit finding) is removed. Review stays read-only and runs no
   tests, except the existing targeted rerun for a named affected shared risk
   (`change-review` requirement "Review reuses valid evidence and reruns
   broadly only for named risk", unchanged). The separate declaration-edit
   finding is dropped because Complete runs the default tip's declaration as
   well as any changed one, so a change cannot weaken the gate by editing it.
   Execute's rule that an edit to `.osgk/integration-check.yaml` needs exact
   owner approval is unchanged; Review assesses such an edit as plan
   conformance, like any other delivered file.
4. **Archived-correction review.** The tree-match check becomes: Execute
   recorded a passing rerun of the failing part (or the stated limitation of
   Decision 2). The scope checks stay
   (implementation files only; Execute's existing ban on editing
   `.osgk/integration-check.yaml` without approval is unchanged, and an
   unapproved declaration edit there is still an unresolved scope finding,
   because it falls outside the implementation-only correction).
5. **Standard and adoption page.** "Which workflow runs it" in
   `.openspec-kit/standards/testing-and-evidence.md` says Change Complete only.
   "No declaration" names Complete only. `.openspec-kit/docs/pre-integration-check.md`
   matches: the Execute and Review bullets under "When the Kit runs it" become
   one sentence saying Execute and Review do not run it, and the recovery
   section says Execute appends a passing rerun of the failing tests.
6. **Unchanged.** The helper and its exported `matchesCheckpoint` (now unused
   by Kit text; kept because the roadmap item keeps the helper unchanged and
   its tests still cover it), the declaration format,
   `scripts/pre-integration-check.mjs`, Complete's skill text, practice
   archive, pre-integration step and Item 3a2 reuse. Complete's skill text
   needs no edit: it never relies on Execute's record.

## Alternatives rejected

- **Keep Execute's run on first delivery only** (owner, 2026-11-17): still one
  extra full run per change, for an early warning Complete already gives.
- **Review runs the full check:** makes Review run tests and moves the cost
  rather than removing it.
- **Project-defined fix-round hook with a full-run fallback:** the earlier
  same-day form; replaced by this simpler rule (roadmap Item 3g "Form").

## Risks

- **Late discovery (accepted in the roadmap):** a break outside what Execute
  tested surfaces at Complete, costing one more Execute and Review round. If
  such returns become frequent, a later change may add an optional early
  check.
- **Stale text elsewhere:** another Kit file could still direct Execute to run
  or Review to check the full check. E1 searches for this.

## Evidence and Acceptance Plan

- **E1 (no stale direction, mechanical):** after the edits, search
  `.agents/skills/osgk-*/`, `.openspec-kit/` and this change's delta specs
  (`openspec/changes/execute-skips-full-check/specs/`) for
  `integration-check run`, `early warning`, `matchesCheckpoint`,
  `pre-integration record`, `fresh check result`, `fresh passing`,
  `Execute and Complete each record`, `tree match`, `rerun the declared
  check` and `declared check on the staged`. The accepted specs under
  `openspec/specs/` change only at archive; the deltas stand for them. No
  remaining hit directs Change Execute to run, or Change Review to check, the
  full declared check. Record the command and the remaining hits with why each
  is correct.
- **E2 (spec validity):** `openspec validate execute-skips-full-check
  --strict` passes.
- **E3 (existing tests):** run the tests that read the edited texts:
  `tests/documentation-target-review.test.mjs`,
  `tests/agent-action-runtime-targets.test.mjs`,
  `tests/agent-action-runtime-platform.test.mjs`,
  `tests/session-handoff.test.mjs`, plus the generated-catalog and
  links/structure checks the fast tier runs (`./osgk-test`). They pass.
  This is also this change's own use of Decision 1: Execute runs these
  targeted tests and not the full check.
- **E4 (agent behaviour):** the edited skill and standard texts change agent
  behaviour (Execute, Review). Live behaviour check: **waived by the owner**;
  record "waived", not "passed". E1 is the mechanical proof of the text.
  This change's own Execute loads the pre-change skill, whose step 11 still
  runs the full check; task 3.3 overrides that step for this one run, as an
  owner-approved, plan-directed application of the new rule. Execute records
  it as plan compliance, not as observed agent behaviour under the new text.
  Complete's run of the full check on this change is the gate as before.
- **E5 (unchanged surfaces):** `git diff --stat $(git merge-base HEAD main)`
  shows no change to `.openspec-kit/bin/`, `scripts/`, `tests/`,
  `.osgk/integration-check.yaml` or `.agents/skills/osgk-change-complete/`.
- **Tests:** no new tests. The edits are instruction prose; exact-text tests
  would only test prose presence. Existing tests (E3) cover the files that
  machines read.

## Documentation Plan

- `.openspec-kit/standards/testing-and-evidence.md`, section "Run the
  project's declared pre-integration check": rewrite "Which workflow runs it"
  (Complete only; Execute runs targeted tests; Review does not check a run
  record), adjust the failure-routing sentence about Execute's correction and
  the recovery paragraph ("a passing rerun of the failing tests" instead of "a
  fresh passing result"), and "No declaration" (Complete only).
- `.openspec-kit/docs/pre-integration-check.md`: "When the Kit runs it"
  (remove the Execute and Review bullets; add one line that neither runs or
  checks it, with Execute running targeted tests), "If the change is already
  archived" (Execute appends a passing rerun of the failing tests) and "No
  declaration" (Complete only).
- `.agents/skills/osgk-change-execute/SKILL.md`: step 11 (targeted tests
  replace the declared check), the "Active change returned by Change Complete"
  pause class, and archived-correction mode's append bullet.
- `.agents/skills/osgk-change-review/SKILL.md`: remove step 9; in
  archived-correction review, item 2 ("fresh check result") and the tree-match
  paragraph become the failing-test rerun check.
- No other documentation changes. `docs/testing.md` describes this
  repository's runner and selection script, which stay unchanged.
