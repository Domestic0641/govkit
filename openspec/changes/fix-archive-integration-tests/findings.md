# Change Review: fix-archive-integration-tests

## Round 1 (first delivery, coverage new, isolated Stage 1)

- Entry: automatic (Execute delivery return, ask-on-escalation). Baseline
  `6056ba675` (Plan Review stable); delivered `4e4b9f6d5`, clean.
- Stage 1: isolated, session `da8890be-cd43-41f8-9d58-57ac2a15b339`,
  pi-reviewer `claude-bridge/claude-opus-5-5`, observed thinking `low`
  (default review role). Validation: markers and limitations found, no
  problems. Usable: yes; its limitations (diff truncated, no runs) are
  covered by the presiding checks below.

### Stage 2 dispositions

| Item | Verified | Disposition |
| --- | --- | --- |
| CR1 timings leave out the six Git files (high) | Yes. `evidence/integration-check-final.log` keeps only the output tail, so those files are absent from it; `evidence/lane-after.log` shows them at 8.1-11.4 s each. `timings.md`'s 93.3 s covers 16 of 22 files | Accept: implementation (evidence) correction. Record all 22 files, the true summed time and the per-group guidance comparison |
| CR2 splitting beyond Decision 6 (high) | Yes. `scripts/test-rules.mjs:187` passes the 20 s medium per-test timeout to `node --test`, which also bounds each file, so the 60 s file limit is unreachable. Four files became 22 | Owner decision pending (see below) |
| CR3 docs miss the Git splits and template users (medium) | Yes, `docs/testing.md:214` | Accept: implementation correction |
| CR4 stale `evidence.md` 3.4/4.1, `/tmp` reference, unexplained failure (medium) | Yes | Accept: implementation correction; carry the unexplained failure as a stated risk |

Owner decision for CR2:
(a) keep the 22-file layout as the Decision 6 fallback, and capture the
runner's file-timeout defect as an improvement for Item 3c, which already
changes the lane limits; or
(b) fix the runner in this change, so a file is bounded by its file limit,
through a plan update and Plan Review, then re-merge files.
Recommendation: (a).

Owner decision (2026-11-16): "a". CR2 is accepted as the Decision 6
fallback; the 22-file layout stays. The runner's file-timeout defect
(`scripts/test-rules.mjs:187`) is to be captured as an improvement for
Item 3c, through Improvement Capture as separate work outside this change.
Route: CR1, CR3 and CR4 go to a new executor (`osgk-change-execute`). Its
delivery returns here for round 2 (bounded, context-integrated).

## Round 2 (correction return, coverage bounded, context-integrated Stage 1)

- Entry: automatic (Execute correction return). Baseline `c3e72135b`;
  delivered `9efc302c8`, clean. Changed: `docs/testing.md`, `evidence.md`,
  `evidence/timings.md`, `evidence/lane-final.log` (added),
  `evidence/integration-check-final.log` (removed). No code, test or spec
  change.
- Stage 1 (presiding session):
  - CR1 fixed: all 22 files listed; the sum is 133.5 s against the 100 s
    target. By group: cleanup 17.7/20, integration 22.7/25, rehearsal 86.5/40,
    transaction 6.6/15. Lane 56.4 s against the about 40 s guidance.
  - CR3 fixed: all six template users and the support fixtures are named.
  - CR4 fixed: 3.4/4.1 reconciled, the `/tmp` reference removed, and the
    unexplained failure stated as a risk.
  - The declared check passed on tree `03de06aa`, which differs from the
    checkpoint only in `evidence.md`.
  - `openspec validate --strict` and `test-rules --check` pass;
    `TEST_LIMITS` is unchanged.
- Practice archive: plain run `whitespace-failed`. The cause is trailing
  spaces (`hint: ` lines) in the raw captured outputs
  `evidence/lane-after.log`, `evidence/lane-baseline.log` and
  `evidence/pre-integration-check.log`. With those three passed as
  `--preserved-evidence` the run `passed`. Disposition: these are unedited
  captured test output, qualified as preserved evidence. Change Complete must
  pass the same three `--preserved-evidence` paths.
- Stage 2: no new correction. The time targets are missed (summed and lane).
  The design says a miss goes to Human Acceptance and is not a failure.
- Result: acceptance-ready, pending owner Human Acceptance of the
  deleted-claim table (one deletion: AE-7) and the time result.

Owner direction (2026-11-16): "dont ask me to accept something that
explicitly fails to meet the acceptance criteria". The round 2
"acceptance-ready" result is withdrawn. A missed time target is a delivery
defect, not an acceptance item.

| Item | Disposition |
| --- | --- |
| CR5 the rehearsal group is 86.5 s summed against 40 s, and the total is 133.5 s against about 100 s; the lane is 56.4 s against about 40 s | Accept: implementation correction within Decisions 3 and 6. Cut real work, not file count: merge more parametrised cases into shared `rehearse()` results; test the classification, end-of-file and whitespace-hint logic on the inner functions directly; and re-merge rehearsal files where the 20 s whole-file timeout allows a safe margin. Target: about 40 s rehearsal, about 100 s total, about 40 s lane, measured as in `evidence/timings.md`. If the target still cannot be met, return with the measured blocker as an escalation, not as an acceptance request |
