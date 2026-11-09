# Findings: draft-execute-workflow

W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder.

## Change Review round 1

### Preflight

- **Entry:** automatic, the Change Execute return (delivery checkpoint
  `e813c413`, `execute:`; 19 of 19 tasks). Provenance: `automatic`.
- **Placement:** branch `change/draft-execute-workflow`, merge base
  `d4fadebb`, tip `e813c413`, worktree clean; this planner session.
  `main` is at `3fff00c5`: three roadmap commits since the base (the S2
  model comparison) touch `conversion-process.md`, `review.md` and
  `evidence/`, none of which the delivery touches (no common path).
- **Diagnostics:** `openspec status` planning complete; `openspec
  instructions apply` `all_done`, 19 of 19; `openspec validate --strict`
  valid; `git diff --check d4fadebb e813c413` clean.
- **Pre-integration record:** `pass`, tree `9af173ea`;
  `matchesCheckpoint(9af173ea…, e813c413…, {change})` returns `true`.
  `.osgk/integration-check.yaml` unchanged from base.
- **`skip_specs`:** `true`, as Plan Review approved. Delivery writes only
  the conversion workspace and this change folder; no accepted
  requirement or scenario is affected.
- **Count and coverage:** round 1 of the first count (no earlier
  `findings.md`); coverage `new` (first complete delivery); rigor Focused.
- **Stage 1:** isolated, read-only. `session-handoff.mjs start --kind
  change --coverage new --round 1 --baseline 9657d093`, first call
  `started`. Session `e398c39d-ccc4-40dd-8c24-44ff8b2044e9`, `pi-reviewer`,
  `claude-bridge/claude-opus-5-5` high, requested equal to observed
  (planner role, change layer). Validation: markers and Limitations found,
  11,054 bytes, no problems. Cleanup `true`, post-check `completed`.

### Stage 1 result (summary)

The reviewer confirmed the write limits, the 24 held rows against drafted
steps, and the plan items at their locators (the `verify-units` fold, `task`
and `outcome`, the result vocabulary, the tasks template's Documentation
section, the blocker's `of:` line, the documentation-family scenarios). It
raised four findings. Limitations: no shell or git (counts, commits and the
pre-integration tree taken from records), no session access, and the ledger,
distillation, catalogue additions, mapping brief, K cards and the
documentation-family packet not read in full.

- **CR1 (material).** H-K13 and `are-the-tasks-done` say `execution-stop`
  leaves "the worktree at its last commit". Under the one-commit invariant
  (K `schema/action-schema.md:38-46`), every task ticked and verified in a
  live run is uncommitted, so this discards delivered work. It contradicts
  A1a's `execution-stop` ("a ticked task is never undone here",
  `W/drafts/review.md:392`) and what the owner was told at Q4 ("ticked
  tasks are untouched"). "Drafted work is verified only against an
  unchanged task" then refers to work that no longer exists.
- **CR2 (material for Human Acceptance 1).** `for-owner.md`'s introduction
  says Q3 was answered "with your own wording" (the record says "the
  orchestrator's words, approved as written") and "Nothing on this sheet
  waits for a decision", while A3 is "still awaiting your word". HANDOFF
  item 31 is marked done with no mention of A3. A3 was not presented at
  the D5 owner stop.
- **CR3 (minor).** `progress.md` names neither its own closing commits nor
  S1's pass 0 commit `2b8b0b5a`; Automated Evidence 6's `progress.md` part
  is met only in part.
- **CR4 (minor).** The mapping introduction says the appended decision rows
  are R436–R438 (R439 is also appended); the mapping's Open questions use
  Q3 and Q4 twice (owner and C1 tooling); STATUS's execute row says the 59
  rows came from the change and frame ledgers (they also include 1
  planning and 4 review rows); `distillation.md`'s "Awaiting the owner"
  still reads as before the owner stop; `delegate-tasks` carries the
  owner's "(a)" label with no "(b)" and a general-scope sentence.

### Planner checks (this session)

Run on `e813c413` to cover Stage 1's no-shell limitation:

- `W/bin/check-mapping.mjs`, normal and strict: planning 7 and 7, frame
  11 and 11, change 0 and 0, review 0 and 0, execute 0 and 0 problems
  (equal to design D6's expected counts).
- K: `check-framework.mjs` 41 `ok`; `check-server.mjs` 0 problems,
  `/api/drafts` 6 actions; `git diff --quiet d4fadebb e813c413 --
  openspec-kit2/` exit 0.

### Stage 2 (presiding planner)

Each finding was checked against the files at `e813c413`.

| Label | Disposition | Class and reach | Evidence |
|---|---|---|---|
| CR1 | Accept. Confirmed: H-K13's definition sentence ("It leaves the worktree at its last commit, so a stopped unit's uncommitted …") and `are-the-tasks-done` (line 23) reset the whole worktree; K's one-commit invariant leaves this run's ticked and verified tasks uncommitted until the route's commit; A1a's definition keeps them. The owner accepted Q4 on the explanation "every running worker's uncommitted work is discarded … ticked tasks are untouched; the drafted evidence entries stay, marked superseded" (`for-owner.md`, Owner answers). Not a plan defect: the plan's meaning is the owner's answer, and R2's wording goes beyond it. Remedy within that answer: the discard covers only the stopped units' own uncommitted edits; the delivered work, ticks and evidence entries stay and are recorded by the transition commit, as A1a's definition says; "drafted work is verified only against an unchanged task" applies to drafted work that survives (a unit that returned before the stop), and a stopped unit's drafted entry is kept as superseded and never verified, since its edits are gone. | fidelity; delivery | `W/drafts/execute.md` line 23; `W/drafts/execute.mapping.md` H-K13 (line 73), D12 (line 144), the R151/R132 stop row (line 124), H-I3; the evidence template's stopped-unit line; `for-owner.md` D12 (line 47), Q4 Applied (line 71), Owner answers summary 4 (line 176); HANDOFF items 9 and 31; STATUS lines 361-362 |
| CR2 | Accept. Confirmed at `for-owner.md` lines 14 and 53 and the Owner answers record. At the D5 stop (sheet at `ffb212c4`, line 49) A3 read "AF-1 keeps that sentence in your Note until you confirm": a pending confirmation, not raised as a question, so the stop presented Q1–Q4 only. A process miss in the orchestrator's stop, not a draft defect; remedied by putting A3 to the owner now (below). Remedy: the introduction says Q3's record is the orchestrator's wording, approved as written; "nothing waits" agrees with A3's state after the owner's answer; A3, HANDOFF item 31 and STATUS record that answer. | fidelity; record; owner decision | `for-owner.md` lines 14, 53, 112-185; `evidence.md` 6.1, 7.2 |
| CR3 | Accept, narrowed. The pass 0 commit `2b8b0b5a` is an omission: add it to `progress.md`'s pass 0 row. A file cannot name the commit that contains it, so the closing commits part of Automated Evidence 6 was impossible as written: recorded here as a limitation of the plan's wording (the closing commits are listed in `evidence.md`), not a correction. | record; delivery (one row) | `evidence.md` 7.5; `W/conversion/execute/progress.md` |
| CR4 | Accept the first four as mechanical corrections: R436–R439 in the mapping introduction; distinct labels for the C1 tooling questions (with every reference updated); STATUS's 59 rows named by ledger (planning 1, frame 27, change 27, review 4); a line under `distillation.md`'s "Awaiting the owner" saying the owner stop and the Owner answers in `for-owner.md` supersede it. Not corrected: `delegate-tasks` carries the owner's approved Q3 record word for word, "(a)" and its general scope included (lesson CR1 of A1a: exact owner wording); the mapping already holds its general form for `work.delegation` at A4b. Nonblocking note for A4b. | fidelity; delivery | mapping introduction and Open questions (lines 146-155); STATUS line 62; `distillation.md` line 352; `drafts/execute.md` line 39 |

- **Roadmap:** none.
- **Plan:** no plan defect in the drafts' meaning. As in A1a, the plan gives
  Change Review corrections no writer: drafts are written only by
  sittings from approved task files, and both remediation sessions (R1,
  R2) were used.
- **Owner decision needed:**
  1. **A3:** confirm that `change.execute` has no `re-entry` step, so the
     2026-10-26 Note's open sentence ("Open for the execute workflow's
     pass 0 …") is resolved by D3. Recommended: confirm. Every entry
     already runs the whole procedure, and `are-the-tasks-done` reads what
     stays and what is reverted from the revised tasks entry; item 31's
     constructed case checks it (Automated Evidence 7). On a yes the
     correction removes that sentence from the drafted Note in
     `W/drafts/execute.md` (the K card keeps it until A4b adopts the
     draft) and records the confirmation. On a no, A3 stays open and is
     recorded as open on HANDOFF item 31 and as a point of Human
     Acceptance 1.
  2. **Who makes the corrections** for CR1 to CR4. Recommended: a new
     Change Execute session (worker role, `claude-bridge/claude-opus-5-5`
     high) makes these text corrections itself, inside the change's
     Boundaries, launching no sitting; it reruns the checkers, the K
     checks, validation and the pre-integration check, then returns here
     for a bounded round 2. Alternative: a correction sitting with its own
     task file, through Change Update and Plan Review first.
- **Acceptance:** not ready; Human Acceptance 1 stays pending. Automated
  Evidence 9 stays Change Complete's.
