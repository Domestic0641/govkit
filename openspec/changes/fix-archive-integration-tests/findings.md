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
