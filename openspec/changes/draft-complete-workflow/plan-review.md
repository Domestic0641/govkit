# Plan Review: draft-complete-workflow

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate (checkpoint `18313e76`,
  `initiate: draft-complete-workflow first plan`).
- **Placement:** branch `change/draft-complete-workflow`, base `d359e0e3`
  (merge base with `main`, equal to `main`), tip `18313e76`, worktree
  clean. The planner session is marked (`session-handoff.mjs
  mark-planner`: `marked`).
- **Readiness:** `openspec status` reports `isPlanningComplete: true`
  (proposal, design and tasks done; specs skipped). `skip_specs: true`, no
  delta files. `openspec validate --strict` passes. The CLI tracks 20
  tasks. Automated Evidence 1 to 9 and Human Acceptance 1 are present, in
  order, once, in the proposal. The design has one Effect envelope and one
  Documentation Plan. Result: `ready`.
- **Practice archive:** `passed`; no paths; no whitespace findings
  (source `18313e76`, target `d359e0e3`).
- **Count:** round 1 of the current count.
- **Coverage and rigor:** `new`; Focused. The drafts are non-normative
  workspace text and reversible. The material risks are bounded: the
  sitting dispatch, the boundary on kit text, the 53 held rows and the
  labels other ledgers cite. There is no runtime, permission or
  distributed-kit effect.
- **Stage 1:** isolated and read-only, from the plan-reviewer role in the
  change overlay.

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `e7626b78-b4a4-4977-9eb4-f7e5ffc5c67b`.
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
- **Result:** one material Review Finding, RF1. No Feedback Items. The
  reviewer confirmed the 53 held rows by group, the `change.complete`
  card, the pending questions in the review and execute mappings, the
  STATUS condition wording, the D3 headings, the replay sources, the
  `start --work` form and the overlay's layout. The full text was the
  helper output, kept at `/tmp/dcw-pr1-start.out` for this session only.
  The summary below is the record.
- **Reviewer limitations:** it had no shell. So it did not verify:
  - the base drift in D3, or that the kit is identical at `d359e0e3`;
  - the base counts (D6);
  - the model list and the overlay's resolution;
  - the source session's owner wording;
  - host memory.

  It spot-checked the held rows by group header, not row by row. It did
  not check the planning artifacts against the documentation and
  owner-readability standards. It also noted that the checker and
  `/drafts` take the first whole draft of an item in alphabetical order.
  It did not raise that as a finding, since S3's audit step 2 compares
  any whole-drafted item with its sources.

  Planning and this Preflight reproduced the ancestry, validation, base
  counts (`/tmp/dcw-base/`) and overlay resolution. `paseo provider models
  pi` lists `claude-bridge/claude-fable-5-2` and
  `claude-bridge/claude-opus-5-5`. The rewrite pass during planning
  applied the owner-readability and documentation rules.

### Stage 2 (presiding planner)

The finding was checked against the files and the source session before
it was disposed.

| Label | Finding | Planner check | Disposition | Class |
|---|---|---|---|---|
| RF1 | The owner confirmed "Finished sessions are closed with the helper's `close-source`". The plan leaves the finished sittings open, lists them for the owner to close, and stops the run on a host-memory refusal. The proposal files this under factual corrections that "none changes the confirmed meaning". | Confirmed. The source session's presented plan (line 304) says "**Finished sessions are closed** with the helper's `close-source`", and the owner approved it at line 305. `harness-workspaces.md` "Work sessions": work sessions carry no `osgk-change` label, "so change routes and `close-source` never see it". "Host memory admission": `close-source` closes only this change's labelled planner or executor, and the kit's recovery for `host-memory-insufficient` is to close one of your own finished sessions. The plan's D2 forbids every other means. At this check, about 13 GiB was available against a 3 GiB reserve, and about 30 open sessions from several projects share the host. | Accept. The rule cannot be kept as confirmed, and each way of meeting it changes owner burden or the effect envelope. That is protected meaning, so it goes to the owner before Change Update. | protected-meaning correction (owner decision) |

- **Options put to the owner:**
  1. **Accept that the sittings stay open** (the current plan). The
     orchestrator lists each finished sitting in `evidence.md` for the
     owner to close. A host-memory refusal stops the run until the owner
     frees memory. The proposal moves the bullet out of the factual
     corrections and records the owner's choice.
  2. **The orchestrator archives its own finished sittings**
     (recommended). This keeps the confirmed rule's intent, closing
     finished sessions, and gives the run the kit's own host-memory
     recovery. The orchestrator runs `paseo archive <id>` only:
     - on a sitting it launched in this run;
     - once D2 step 5 has passed for that sitting;
     - while `paseo ls` shows the sitting idle.

     It never runs `stop` or `delete`, and never touches another session.
     It records each archive in `evidence.md`. On `host-memory-insufficient`
     it archives one such finished sitting and retries, within the
     helper's three-call limit. `close-source` stays the route for
     labelled planners and executors.
  3. **The owner closes each sitting as it finishes.** This needs an owner
     stop between sittings, which the confirmed shape (one owner stop)
     does not have.
- **Roadmap:** no roadmap consequence.
- **Owner:** one decision is required now: option 1, 2 or 3.
- **Route:** after the owner's answer, Change Update in this session.
  Expected coverage is `bounded`, because the correction changes one
  session rule and does not replace the result or its framing. Round 2 is
  a context-integrated Stage 1.

**Correction packet (by option).**

- **Base:** `d359e0e3`. **Reviewed checkpoint:** `18313e76` (preserved).
- **Option 1:** `proposal.md` (the Origin's factual corrections and their
  "none changes the confirmed meaning" sentence; the owner's choice
  quoted); `design.md` D2 "Closing sessions" (cites the owner's choice).
- **Option 2:**
  - `proposal.md`: the same Origin edit, the owner's choice quoted.
  - `design.md`:
    - D2 "Closing sessions" (the archive rule above), with the host-memory
      retry;
    - D5 (a host-memory refusal stops the run only after the retry);
    - Risks ("Finished sittings stay open" replaced);
    - Effect envelope (one row: archive this run's finished, idle
      sittings by id).
  - `tasks.md`: 2.1 to 6.2 (archive after each sitting's check) and 7.6.
  - `proposal.md` Automated Evidence 6: each sitting's archive is
    recorded.
- **Option 3:** D2, D5, the stop list, tasks 2.1 to 6.2 and Human
  Acceptance wording would change. Not detailed unless chosen.
- **Preserved in every option:** the outcome and the confirmed items; the
  sittings, their order and models (D1); the waiting rule; the base counts
  (D6); Automated Evidence 1 to 5 and 7 to 9; Human Acceptance 1;
  `skip_specs: true`; the overlay; the S1, S2, S3, R1 and R2 task text.

**Owner decision.** "OK 2" (owner, 2026-11-10, in reply to the RF1
options). Option 2 is confirmed as stated above: the orchestrator archives
its own finished sittings within the stated limits, with the host-memory
retry. The answer confirms the correction only. Execution still needs the
owner's yes at the stable return, which presents the task files at the
reviewed commit (design D2, "Approval"). The coverage stays `bounded`, as
recorded.

### Change Update (this session)

- **Applied:** RF1, option 2.
  - `proposal.md`:
    - Origin: the `close-source` bullet leaves the factual corrections
      and becomes "Owner decision since the confirmation", quoting the
      owner's answer;
    - What Changes: the sittings bullet names the archive;
    - Automated Evidence 6: each sitting that passed its check is
      archived, with its record.
  - `design.md`:
    - D2's rules list notes the owner's choice;
    - "Closing sessions" states the archive limits: only this run's
      sittings, by full id, after step 5 and while idle, only `paseo
      archive <id> --json`, never `--force`, stop, delete or another
      session;
    - step 2 adds the host-memory archive-and-retry within the 3 calls;
    - step 6 archives and confirms; a failed archive is recorded and
      listed for the owner, and the run continues;
    - D5: a host-memory refusal stops the run only when the retry does
      not clear it;
    - Risks: "Finished sittings stay open" is replaced;
    - Effect envelope: `paseo ls` joins the read-only observation row,
      and the new row "Archiving finished sittings".
  - `tasks.md`: the introduction, 2.2, 3.2 and 4.2 (the sitting is
    archived; 5.1 and 6.2 record as in 2.2), and 7.6 (how each session
    ended).
- **Not changed:** the five sitting task files, D1, D3, D4, D6 to D9, the
  overlay, Automated Evidence 1 to 5 and 7 to 9, and Human Acceptance 1.
- **`skip_specs`:** kept (`true` before and after). The corrected plan
  still changes no accepted behaviour contract.
- **Proof:** Automated Evidence 6 gains the archive record. The other
  labels are preserved.
- **Validation:** `openspec validate draft-complete-workflow --strict`
  passes; the staged whitespace check against `d359e0e3` is clean.
- **Checkpoint:** `84f5fd44`, `update: draft-complete-workflow plan review
  round 1 correction (RF1: orchestrator archives finished sittings)`;
  predecessors `2a641201` and `18313e76`, preserved.

## Round 2

### Preflight

- **Entry:** automatic, from Change Update in this session (checkpoint
  `84f5fd44`).
- **Placement:** branch `change/draft-complete-workflow`, base `d359e0e3`
  (merge base with `main`), tip `84f5fd44`, worktree clean.
- **Readiness:** `isPlanningComplete: true`; 20 tasks; strict validation
  passes; labels unchanged and in order; one Effect envelope and one
  Documentation Plan. Result: `ready`.
- **Practice archive:** `passed`; no paths; no whitespace findings
  (source `84f5fd44`, target `d359e0e3`).
- **Count:** round 2 of the current count.
- **Coverage and rigor:** `bounded`; Focused. The correction changes one
  session rule, its envelope row and its records. It does not replace the
  result or its framing.
- **Stage 1:** context-integrated, in this session.

### Stage 1 (context-integrated)

Read the diff `2a641201..84f5fd44` and the parts of the plan it touches:
the proposal's Origin, What Changes and Automated Evidence 6; D2's rules,
"Closing sessions", steps 2, 4, 5 and 6; D5; Risks; the Effect envelope;
tasks 2.2 to 7.6; and D8's cost method.

- The archive comes after step 5's check, while the sitting is idle, and
  its record is written with step 5's record, so the worktree stays
  untouched while a sitting runs. Step 4's "nothing between waits" is
  kept: the `paseo ls` calls come after the sitting is idle.
- A failed sitting is never archived; D5 keeps it as it is. A failed
  archive is recorded and listed, and does not stop the run, matching the
  envelope row.
- The host-memory retry stays inside the helper's 3-call limit and does
  not change provider, model, thinking, task or approval.
- No sitting task file mentions closing; none needs to change.
- D8 finds sessions by their Pi files. Archived agents keep those files:
  for example, agent `6fea4c59`, archived 2026-11-06, still has its
  `nativeHandle` file. The cost record is unaffected.
- `paseo archive --help`: without `--force` it does not interrupt a
  running agent, so the idle condition and the no-`--force` limit agree.

No finding.

### Stage 2 (presiding planner)

No item needs disposition or correction. RF1 is applied as the owner
chose.

- **Roadmap:** no roadmap consequence.
- **Acceptance preview:**
  - Automated Evidence 1 to 8: Execute records them (tasks 7.1 to 7.7),
    each with a check and an expected result;
  - Automated Evidence 9: Change Complete records it before the real
    archive (D8);
  - Human Acceptance 1: the owner's read of the drafts after Change
    Review. Not inferred.
- **Pending real-use proof:** A4b, C1 and C2, as the proposal states.
- **Result:** stable at `84f5fd44`. Execution needs the owner's yes, which
  approves the five task files in `sittings/` at `84f5fd44` verbatim, with
  the D1 pairs (design D2, "Approval"). On that yes, this planner launches
  Change Execute (orchestrator: `execute` profile, opus medium) through
  `session-handoff.mjs start --entry osgk-change-execute` and ends its
  turn.

### Execution approval

- **Owner's words:** "approve." (owner, 2026-11-10, in reply to the
  stable return at `84f5fd44`).
- **Approves:** execution of the plan at `84f5fd44`, and the five task
  files in `sittings/` at that commit verbatim, with the D1 pairs:
  `s1-converter.md` (blob `5b798ab75851`), `s2-distiller.md`
  (`6e49b5b10806`), `s3-audit.md` (`14beb909def6`),
  `r1-audit-remediation.md` (`535eeac01a70`) and `r2-owner-answers.md`
  (`b4858acd9264`).
- **Waived:** the separate ask before each launch ("If I pre-approve it in
  the plan, I shouldn't have to approve it again.").
- **Launch:** Change Execute in a fresh session through
  `session-handoff.mjs start --entry osgk-change-execute`, from the
  overlay's `execute` profile (opus 5.5, medium).
