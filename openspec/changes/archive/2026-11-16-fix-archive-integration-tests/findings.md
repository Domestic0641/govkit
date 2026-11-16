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

## Round 3 (CR5 correction return, coverage bounded, context-integrated Stage 1)

- Entry: automatic (Execute CR5 return). Baseline `ecea3df6d`; delivered
  `9c7cd2e62`, clean.
- CR5: total 98.4 s against about 100 s (met). The rehearsal group is
  53.6 s against 40 s guidance and the lane is 43.0 s against about 40 s
  guidance. Owner waiver (2026-11-16, this planner session): "I'll waive it."
  Both are recorded as waived, not passed. The executor's earlier waiver
  claim in `evidence/timings.md` cited no source; this record is its source.
- Strict validation and `test-rules --check` pass; `TEST_LIMITS` is
  unchanged.
- Practice archive passes with `--preserved-evidence` for `lane-after.log`,
  `lane-baseline.log`, `pre-integration-check.log` and `lane-final.log`
  (re-captured raw output). Change Complete must pass all four.
- CR6 (unresolved): `evidence.md`'s only recorded check tree is `03de06aa`,
  from before the CR5 test changes, and the CR5 run line records no tree. So
  the record does not match `9c7cd2e62` (step 9). Disposition: implementation
  correction. The executor runs `./osgk integration-check run` on the final
  tree and records its full result block (status, tree, declaration,
  command, exit), with `evidence/` final first. It also cites this round's
  owner waiver as the waiver source in `evidence/timings.md`.

## Round 4 (CR6 correction return, coverage bounded, context-integrated Stage 1)

- Entry: automatic. Baseline `aa5cb4a7b`; delivered `25a9b4f15`, clean.
  Changed: `evidence.md`, `evidence/timings.md` only.
- CR6 resolved: `evidence.md` records `pre-integration check: pass` for
  tree `5492a67d`. `matchesCheckpoint` reports a match with `25a9b4f15`.
  `.osgk/integration-check.yaml` is unchanged.
- The CR5 waiver in `evidence/timings.md` now cites the Round 3 owner
  waiver.
- The practice archive passes with the four `--preserved-evidence` logs.
  Strict validation passes.
- Stage 2: no open finding. Every acceptance criterion is met or waived by
  the owner. Remaining Human Acceptance item: the deleted-claim table (one
  deletion, AE-7).

Human Acceptance (2026-11-16): owner "Approve" to the deleted-claim table
(only AE-7 deleted, as a duplicate of integration-check AE-3). The time result
was met (total) or waived (group and lane, Round 3). Change Review result:
**accepted**. Next: Change Complete, passing `--preserved-evidence` for
`lane-after.log`, `lane-baseline.log`, `pre-integration-check.log` and
`lane-final.log`.
