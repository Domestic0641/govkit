# Plan Review: draft-execute-workflow

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate (checkpoint `9fc6684a`,
  `initiate: draft-execute-workflow first plan`).
- **Placement:** branch `change/draft-execute-workflow`, base `d4fadebb`
  (merge base with `main`, equal to `main`), tip `9fc6684a`, worktree clean.
  The planner session is marked (`session-handoff.mjs mark-planner`:
  `marked`).
- **Readiness:** `openspec status` reports `isPlanningComplete: true`
  (proposal, design and tasks done; specs skipped). `skip_specs: true`, no
  delta files. `openspec validate --strict` passes. The CLI tracks 19
  tasks. Automated Evidence 1 to 9 and Human Acceptance 1 are present, in
  order. The design has one Effect envelope and one Documentation Plan.
  Result: `ready`.
- **Practice archive:** `passed`; no paths; no whitespace findings
  (source `9fc6684a`, target `d4fadebb`).
- **Count:** round 1 of the current count.
- **Coverage and rigor:** `new`; Focused. The drafts are non-normative
  workspace text and reversible. The material risks are bounded: the
  sitting dispatch, the boundary on kit text and the coverage of the named
  items. There is no runtime, permission or distributed-kit effect.
- **Stage 1:** isolated and read-only, from the plan-reviewer role in the
  change overlay.

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `134a2889-e31d-4ce0-9da0-ac9020b5db43`.
- **Selection:** role `plan-reviewer`, tier default, source `model-role`,
  layer `change`. Requested and observed: `pi-reviewer`,
  `claude-bridge/claude-opus-5-5`, thinking `medium`. One attempt,
  `started`.
- **Helper result:** `completed` (`review-collected`) with an `intake`
  line; cleanup done; repository post-check completed. The post-check
  cannot detect pushes, writes outside the worktree, or changes to other
  branches, worktrees or the stash. Validation: markers and Limitations
  found, no problems.
- **Usability:** usable; the result is unflagged.
- **Result:** three Review Findings: RF1 and RF2 material, RF3 minor. No
  Feedback Items. The full text was the helper output, kept at
  `/tmp/dew-pr1-start.out` for this session only. The summaries below are
  the record.
- **Reviewer limitations:** it had no shell. So it did not verify the
  ancestry of `9fc6684a`, the kit-drift claims, the base counts (D6), the
  model list, the helper's profile preview, or the Pi Bash time-limit cap.
  It did not read the full mapping brief, the action schema, the execute
  cards, the review drafts or the documentation-family packet, beyond
  checking that the task files' citations exist and agree with each other.
  Preflight and planning reproduced the ancestry, validation and base
  counts.

### Stage 2 (presiding planner)

Each finding was checked against the files before it was disposed.

| Label | Finding | Planner check | Disposition | Class |
|---|---|---|---|---|
| RF1 | R2's Finish says "Update the review row and its next step", but its permission is the execute row. Approved verbatim, it would edit A1a's finished row, and D2 step 5's file-level path check would not catch it. | Confirmed: `sittings/r2-owner-answers.md:96`, a copying slip from A1a's R2. Every other task file names the execute row. | Accept. R2 says "execute row". D2 step 5 adds a check: where a task permits only some rows or cells of a file (`W/STATUS.md`, the drift register, the change and frame ledgers), the sitting's diff touches only those. Automated Evidence 6 records it. | correction within protected meaning (task text, check) |
| RF2 | D2 writes the orchestrator's launch record into `evidence.md` while the sitting runs, and tasks 1.1 to 1.3 write records before S1. Both clash with step 1's and step 5's clean worktree, step 4's no-edit rule, and step 5's path check. | Confirmed: A1a met the same clash. Its `evidence.md:19-22` records an interpretation the design did not state ("commits its own records … before each launch"), and `evidence.md:316-322` records a record commit made during S3 and a check read "excluding this orchestrator's record commit". | Accept. D2 states the sequence. (1) Before each launch, the orchestrator commits its own records (`C/tasks.md`, `C/evidence.md`, `C/evidence/` only) and takes `B` after that commit. (2) It keeps the launch command and result outside the repository until the sitting passes step 5, then writes them with the check. (3) Step 5's path check leaves out orchestrator record commits that touch only those `C/` paths, as on a resume after a stop. Tasks 2.1 to 6.2 follow. | correction within protected meaning (record order) |
| RF3 | A material finding R1 leaves for an owner decision has no route to the owner. R1 keeps the sheet's questions as they are, and 6.1 presents only **Questions for the owner**. | Confirmed: `tasks.md` 5.1 and 6.1; `sittings/r1-audit-remediation.md`, Finish. | Accept. R1 adds each finding it leaves for an owner decision to **Questions for the owner**, numbered, with a recommendation. Task 5.1 says so, and 6.1's owner stop then covers it. | correction within protected meaning (route) |

- **Roadmap:** no roadmap consequence.
- **Owner:** no owner decision is required now. The owner's execution yes
  comes at the stable return.
- **Route:** Change Update in this session. Expected coverage is `bounded`
  (no correction replaces the result or its framing), so round 2 is a
  context-integrated Stage 1.

**Correction packet.**

- **Base:** `d4fadebb`. **Reviewed checkpoint:** `9fc6684a` (preserved).
- **Changed paths:** this change's `design.md` (D2), `proposal.md`
  (Automated Evidence 6), `tasks.md`, `sittings/r1-audit-remediation.md`,
  `sittings/r2-owner-answers.md` and `plan-review.md`.
- **Preserved:** the outcome and the confirmed items; the sittings, their
  order and models (D1); the waiting rule (D2 step 4); the stops (D5); the
  base counts (D6); Automated Evidence 1 to 5 and 7 to 9; Human
  Acceptance 1; `skip_specs: true`; the overlay; S1, S2 and S3's task text.

### Change Update (this session)

- **Applied:** RF1 to RF3 as dispositioned.
  - `design.md` D2: step 1 commits the orchestrator's records and takes
    `B` after them; step 3 keeps the launch record outside the repository
    until step 5; step 4 records the wait calls with step 5; step 5's path
    check leaves out record-only commits under `C/` and adds the row-level
    check.
  - `proposal.md`: Automated Evidence 6 adds the row-level check.
  - `tasks.md`: the introduction states the record order, 2.1 and 2.2
    move the launch record to the check, and 5.1 routes left findings to
    the questions.
  - `sittings/r2-owner-answers.md`: "execute row".
  - `sittings/r1-audit-remediation.md`: left findings become questions for
    the owner.
- **`skip_specs`:** kept (`true` before and after). The corrected plan
  still changes no accepted behaviour contract.
- **Proof:** Automated Evidence 6 gains the row-level check. The other
  labels are preserved.
- **Validation:** `openspec validate draft-execute-workflow --strict`
  passes.

## Round 2

### Preflight

- **Entry:** automatic, from Change Update in this session (checkpoint
  `9657d093`, `update: draft-execute-workflow plan review round 1
  corrections (RF1-RF3)`; predecessor `9fc6684a`, preserved).
- **Placement:** branch `change/draft-execute-workflow`, base `d4fadebb`
  (merge base with `main`), tip `9657d093`, worktree clean.
- **Readiness:** `isPlanningComplete: true`; 19 tasks; strict validation
  passes; labels unchanged and in order. Result: `ready`.
- **Practice archive:** `passed`; no paths; no whitespace findings
  (source `9657d093`).
- **Count:** round 2 of the current count.
- **Coverage and rigor:** `bounded`; Focused. The corrections change the
  order of the orchestrator's records, one check, and two task sentences.
  None replaces the result or its framing.
- **Stage 1:** context-integrated, in this session.

### Stage 1 (context-integrated)

Read the diff `9fc6684a..9657d093` and the parts of the plan it touches:
D2 steps 1 to 6 and "Interrupted sittings", the Effect envelope, Automated
Evidence 6, tasks 1.1 to 7.7, and R1's and R2's Finish and permission
lists.

- RF1: R2 now names the execute row. No task file names another
  workflow's row (`grep "review row"` over `sittings/` is empty). The
  row-level check in D2 step 5 and Automated Evidence 6 names the four
  files whose tasks permit only some rows.
- RF2: the sequence holds. Step 1 commits the records and takes `B`; the
  launch record stays outside the repository until step 5; step 5's path
  check leaves out only record commits under `C/tasks.md`, `C/evidence.md`
  and `C/evidence/`. A stop's records, committed while the sitting is idle
  or in error, are covered on resume. The task introduction, 2.1 and 2.2
  say the same, and the other launch tasks follow 2.1 and 2.2.
- RF3: R1 adds left findings to **Questions for the owner**, and task 5.1
  and 6.1 route them to the owner stop. D5's stop for "a finding needs an
  owner decision outside the stop below" still covers anything else.
- No new finding.

### Stage 2 (presiding planner)

- **Findings:** none to disposition. Round 1's three are corrected as
  dispositioned.
- **Nonblocking note:** S2 may also add a §13 erratum to
  `W/docs/mapping-brief.md`. Its task text limits that to the erratum
  section; S3's audit and Automated Evidence 7 check it.
- **Acceptance preview:**
  - Automated Evidence 1 to 8 are run in Execute (tasks 1.2, 2.2 to 6.2
    and 7.1 to 7.7).
  - Automated Evidence 9, the cost record, is recorded by Change Complete
    before the real archive. Change Review reads it as planned, not
    missing.
  - Human Acceptance 1 (the owner reads the drafts, with three named
    points) comes after independent review. It is not requested,
    inferred or recorded before then.
- **Roadmap:** no roadmap consequence.
- **Result:** stable at `9657d093`. Execution needs the owner's yes, which
  approves the five task files at `9657d093` verbatim, with their model
  pairs (design D1, D2).

### Execution approval

- **Owner words:** "execute", in answer to the stable return's question.
  That question asked for a yes approving the five task files at `9657d093`
  verbatim, with their model pairs, and starting Change Execute.
- **Approves:** `sittings/s1-converter.md`, `sittings/s2-distiller.md`,
  `sittings/s3-audit.md`, `sittings/r1-audit-remediation.md` and
  `sittings/r2-owner-answers.md` as they stand at `9657d093`. The model
  pairs are those in design D1: S1 Opus 5.5 medium, S2 Fable 5.1 high, S3
  Opus 5.5 high, R1 Fable 5.1 high, R2 Fable 5.1 medium. Execute records
  this as passed for the verbatim-task-text requirement.
- **Waived, not passed:** the separate ask before each launch, model pair
  included ("If I pre-approve it in the plan, I shouldn't have to approve
  it again.").
- **Launch:** Change Execute in a new session, through the helper, `worker`
  role (`claude-bridge/claude-opus-5-5`, high).
