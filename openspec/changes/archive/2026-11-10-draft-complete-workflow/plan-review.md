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

## Escalation E1 from Change Execute (not counted as a round)

### Preflight

- **Entry:** automatic lifecycle handoff from Change Execute (safety
  escalation E1, permission), checkpoint `863db461`. The launch carried the
  owner's execution approval at `84f5fd44`. Placement and Governance were
  re-run in this session: GOVERNED, change `draft-complete-workflow`, entry
  `osgk-plan-review`.
- **Placement:** branch `change/draft-complete-workflow`, merge base with
  `main` `d359e0e3` (`main` is now at `f76b14b2`), tip `863db461`,
  worktree clean.
- **Readiness:** `isPlanningComplete: true`; strict validation passes;
  `skip_specs: true`, no delta files; 20 tasks, 6 done (1.1 to 1.3, 2.1,
  2.2, 3.1).
- **Practice archive** (source `863db461`, target `main` `f76b14b2`):
  `whitespace-failed`. One blocking finding, from the
  prospective-integration check:
  `W/conversion/complete/catalogue-additions.md:18: new blank line at EOF`.
  The synchronized-specs check passed. No merge conflict.
- **Count:** a Change Execute escalation. It is not counted as a round;
  each blocker keeps its own cycle count (below).
- **Coverage and rigor:** `bounded`; Focused. The permission factor raises
  rigor, not coverage. Stage 1 is context-integrated, in this session.

### Stage 1 (context-integrated)

Read `evidence.md` §3.2 and Escalation E1; `s2-distiller.md` lines 24-25
and its Checker sections; design D2 step 5, D5 and the Effect envelope;
`W/conversion/complete/progress.md` line 72; and
`openspec-kit2/bin/check-server.mjs`. Earlier escalations in
`evidence.md`: none. E1 is a new blocker.

- **What S2 ran.** `check-server.mjs` (lines 1-4, 14-15, 36-43) picks a
  free port on `127.0.0.1` and starts `framework-server.mjs` there. It
  sends each route one GET and sends one PUT, which must be refused with
  405, then kills the server. It writes nothing.
- **What remains.** Checked now: the only `framework-server.mjs` process
  is the owner's service (pid 4167626, started 2026-10-28, on
  `100.81.11.57:8765`). Nothing of S2's is listening.
  `git diff --quiet d359e0e3 -- openspec-kit2/` passed at the
  orchestrator's check.
- **The limit S2 crossed.** The approved task text says "Never ... start
  a server". The envelope's loopback-server row says "Run by the
  orchestrator only, never by a sitting". D5 says sittings never start
  services. S2's task does not name `check-server.mjs` in its checker
  steps; S2 ran it on its own initiative and recorded it openly.
- **Step 5.** Every check D2 step 5 lists for S2 passes (evidence.md
  §3.2). The breach is not one of step 5's checks, and D5's stop list
  does not name it. The orchestrator was right to escalate rather than
  decide alone.
- **Whitespace.** The practice-archive finding matches the orchestrator's
  note for task 7.7. The line was written by S2 pass 3 (`13cf181a`).
  `s3-audit.md` permits only `audit.md`, `for-owner.md`, `progress.md` and
  `STATUS.md`. R1 and R2 run only on conditions. The orchestrator writes
  only `C/` records. So no step of the plan removes the line, and task
  7.7 (Automated Evidence 7) would fail on it.

### Stage 2 (presiding planner)

| Label | Item | Assessment | Disposition | Class |
|---|---|---|---|---|
| E1 | S2 ran `check-server.mjs`, against its task text, the envelope row and D5 | **Not a real safety issue.** The effect was on loopback only, on a free port, and lasted seconds. It was read-only: GETs plus a PUT that is refused. Nothing was left running and no file changed. No private data was involved, and nothing outside this host or this worktree was touched. It is the same effect the envelope already lets the orchestrator "rerun freely"; only the actor differs. So it is handled as an ordinary blocker. **Ordinary-blocker result:** S2 passed D2 step 5. The breach is a recorded deviation of S2's own, not a failed sitting. No plan correction is needed to continue. The envelope, D5 and the task files stay as approved. Making the limit more explicit in `s3-audit.md`, `r1-audit-remediation.md` and `r2-owner-answers.md` (Execute's option 3) would need the owner to re-approve those files. Those files already state "Never ... start a server", the harm of a repeat is the same negligible effect, and S2 reported its run openly. Not worth an owner stop. | Accept Execute's option 1: S2 passes with deviation E1 recorded. | ordinary blocker; resolved by disposition, no correction cycle spent |
| W1 | Practice archive `whitespace-failed`: `W/conversion/complete/catalogue-additions.md:18`, new blank line at EOF | A plan defect. No task removes a whitespace defect that a sitting leaves in its own files, so task 7.7 cannot pass. Removing blank lines at EOF and trailing spaces changes no meaning, and this file is within the Boundaries paths. The fix is a task step inside the envelope: an ordinary local edit in this worktree. It does not change the outcome, requirements, boundaries, acceptance criteria or envelope. | Correct the plan: before its check, task 7.7 has the orchestrator remove only such findings in sitting-written files under `W/conversion/complete/` and `W/drafts/`. One commit, with proof that the change is whitespace-only. Any other whitespace finding, or one in another path, stops the run (D5). | correction within protected meaning; new blocker, cycle 1 of 2 |

- **Instructions for Execute (E1).** A new Execute session resumes at 3.2:
  1. confirm with `paseo ls --all -g --json` that S2
     (`4c6ee9dc-5c13-4fc7-9d98-27f849a9aa8a`) is idle;
  2. archive it under D2 step 6;
  3. record in `evidence.md` that step 5 passed, with deviation E1 and
     this disposition (cite this section);
  4. tick 3.2 and continue at 4.1 (S3).

  If S3, R1 or R2 also starts a server, that is a recurrence of E1. The
  orchestrator records it and escalates it back here, citing this section,
  as before.
- **Roadmap:** no roadmap consequence.
- **Owner:** no decision needed. Both items are resolved inside the
  approved plan, and the owner's execution approval at `84f5fd44` still
  covers execution. The breach is disclosed in this record and in the
  return.
- **Route:** Change Update in this session. Expected coverage: `bounded`
  (one task step and its design rule; the result and its framing are
  unchanged).

**Correction packet (W1).**

- **Base:** `d359e0e3`. **Reviewed checkpoint:** `863db461` (preserved).
- **`tasks.md` 7.7:** before the check, the orchestrator runs
  `git diff --check $(git merge-base HEAD main) HEAD`. It removes only
  blank lines at end of file and trailing whitespace that the check
  reports in files under `W/conversion/complete/` or `W/drafts/`. It
  proves the edit is whitespace-only: `git diff --ignore-all-space
  --ignore-blank-lines` between the commits before and after is empty.
  It commits `draft-complete-workflow: whitespace normalization` and
  records each finding, the fix and the proof in `evidence.md`. Any other
  finding, or one in another path, stops the run (D5).
- **`design.md` D2:** a "Whitespace normalization" paragraph stating the
  same rule. It is the orchestrator's only edit to sitting-written files.
  It comes after the last sitting, so no sitting's step 5 range contains
  it.
- **Preserved:** the outcome; D1, D3 to D9 apart from the D2 paragraph;
  the Effect envelope; Automated Evidence 1 to 9 (Automated Evidence 7
  keeps "the whitespace check exits 0"); Human Acceptance 1; the five
  task files and their approval; `skip_specs: true`.

### Change Update (this session)

- **Applied:** W1, as in the correction packet.
  - `tasks.md` 7.7: three steps. First, normalize the sittings'
    whitespace within the stated limits. Second, prove the edit is
    whitespace-only and record it, or record "no whitespace normalization
    needed". Third, run Automated Evidence 7 as before. The known finding
    is named.
  - `design.md` D2: the "Whitespace normalization" paragraph, placed
    before the pre-integration log paragraph.
- **Not changed:** the proposal; D1, D3 to D9; the Effect envelope; the
  five task files; Automated Evidence 1 to 9 and Human Acceptance 1.
- **`skip_specs`:** kept (`true` before and after).
- **Validation:** strict validation passes; the staged whitespace check
  on the changed paths against `d359e0e3` is clean; the CLI still tracks
  20 tasks, 6 done.
- **Checkpoint:** `b033bc11` (`update: ...`). Predecessors `863db461`
  and `d72578e6` are preserved.

### Re-review of the correction (bounded, context-integrated)

- **Preflight:** branch `change/draft-complete-workflow`, merge base
  `d359e0e3`, tip `b033bc11`, worktree clean;
  `isPlanningComplete: true`. Coverage `bounded`, as Stage 2 expected; the
  correction adds one task step and its rule and replaces nothing.
- **Practice archive** (source `b033bc11`, target `main` `f76b14b2`):
  `whitespace-failed`, with the same single finding, W1. It remains
  because the line is in a delivery file, and neither Plan Review nor
  Change Update may edit delivery files. The corrected task 7.7 now owns
  its removal before Automated Evidence 7. **Divergence, recorded:** the
  plan is declared stable with this finding still in the tree. The
  planning defect (no route to remove it) is corrected. The removal
  itself is delivery work, so stability is not blocked on it. Change
  Review's and Change Complete's practice archives will show whether 7.7
  removed it.
- **Stage 1:**
  - The proof method works. In a scratch repository, removing a trailing
    blank line and trailing spaces left `git diff --ignore-all-space
    --ignore-blank-lines` empty.
  - The ledgers are under `W/conversion/<ledger>/`, outside the
    permitted folders. A whitespace finding in a ledger therefore stops
    the run instead of disturbing 7.3's held-row diff.
  - `W/STATUS.md` and the drift register are excluded in the same way.
  - 7.7 runs after 6.2, so no sitting's step 5 range contains the commit.
  - 7.8's pre-integration check runs on the delivery checkpoint after it.
  - The edit is an ordinary worktree change, not an envelope effect.
  - No finding.
- **Stage 2:** no further item. E1 is dispositioned and W1 is corrected
  (cycle 1 of 2).
  - **Acceptance preview:** as in round 2. Automated Evidence 7's check
    and expected result are unchanged; task 7.7 does the normalization
    first.
  - **Result:** stable at `b033bc11`. The owner's execution approval at
    `84f5fd44` still covers execution. Neither correction changes
    protected meaning or any task file.
  - **Launch:** Change Execute in a fresh session (`worker` role, opus
    5.5 medium), which resumes at 3.2 per "Instructions for Execute (E1)"
    above.

## Change Review round 1 findings (Plan Review Stage 2)

- **Source:** `findings.md`, "Change Review round 1", CR1 to CR3, at
  delivery checkpoint `10daf965`. This planner session received them
  directly from Change Review; no helper return was needed.
- **Placement and Governance:** unchanged from the Change Review
  Preflight: branch `change/draft-complete-workflow`, tip `10daf965`,
  clean.
- **Count:** this section is for an originating Change Review round, so
  it starts a new count: round 1.
- **New or recurrence:** CR1 to CR3 are new. E1 and W1 are unrelated, and
  E1 has not recurred (`evidence.md` §5 and §6).

### Assessment

| Label | Disposition | Why it is a plan matter | Class |
|---|---|---|---|
| CR1 | Accept: correct H-K1's tip clause | The plan has no actor left to correct it. Five sessions are used, and the envelope allows at most five. D5 stops the run when "remediation would need a third session". D2 lets the orchestrator edit sitting-written files only to normalize whitespace, and D5 keeps design and wording out of the orchestrator's role. Any correction therefore changes either the envelope or D2/D5's role limit. | protected-meaning correction (owner decision) |
| CR2 | Accept: state CR1 and its fix on the owner sheet and in STATUS | Same actor problem as CR1. The fix follows from it. | protected-meaning correction (owner decision) |
| CR3 | Accept: add R2's row to `progress.md` and record the verification miss in `evidence.md` | Same actor problem for the row. The `evidence.md` note is the orchestrator's own record and needs no plan change. | protected-meaning correction (owner decision), minor |

**Minimum-sufficiency check.**
- **Baseline:** leave the drafts as delivered.
- **Material difference:** H-K1, which A4b is due to adopt into K, would
  refuse the recovery path the owner approved in Q3, and the owner would
  read a sheet saying nothing is open.
- **Smallest complete fix:** three exact text edits and one table row,
  written below so that no one has to design them later.
- **Retained complexity:** rerunning the checkers and the pre-integration
  check, because the delivery tree changes.

### Options for the owner

1. **The orchestrator applies the exact edits below in one correction
   commit** (recommended). This adds one named exception to D2's "only
   edit to sitting-written files" and to D5's role limit, for these edits
   only, with the wording fixed here. No new sitting, no new task file and
   no change to the envelope.
2. **A sixth sitting, R3** (Claude Fable 5.2 medium), with a new task file
   that you would approve verbatim. The envelope grows from five to six
   sessions, and D5's third-remediation stop is lifted for R3. This costs
   more and needs a task-file approval.
3. **No delivery edit.** CR1 to CR3 stay recorded in `findings.md` and
   `evidence.md` and are presented at Human Acceptance 1, and A4b fixes
   H-K1 when it adopts it. This leaves stale owner-facing surfaces and a
   known defect in a held item. Not recommended.

### Correction packet (option 1)

- **Base:** `d359e0e3`. **Reviewed delivery:** `10daf965` (preserved).
- **Plan edits (Change Update, this session):**
  - `design.md` D2, "Whitespace normalization": the sentence "This is the
    orchestrator's only edit to sitting-written files" gains the exception
    "and the Change Review round 1 corrections (plan-review.md, 'Change
    Review round 1 findings'), applied verbatim".
  - `design.md` D5's role sentence: the same exception.
  - `tasks.md`: a new section 8, "Change Review round 1 corrections", with
    task 8.1 (apply the edits verbatim, in one commit) and task 8.2 (rerun
    the proofs below and record them). The tasks cite this packet.
- **Delivery edits (Change Execute, verbatim):**
  - **CR1.** In `W/drafts/complete.mapping.md` (H-K1, line 49) and in
    `W/conversion/complete/distillation.md` (G24's surviving statement,
    line 193), replace

    > the tip is a committed blocked-route commit of this action, or, after a pre-integration-check stop, review.delivery's passing commit for the correction that descends from it, with a clean worktree;

    with

    > the tip is a committed blocked-route commit of this action; or, after a blocker whose only need is the owner's decision (H-D2), review.dispose's disposition commit with reach none whose `of` names that blocker entry and whose parent is that blocked-route commit; or, after a pre-integration-check stop, review.delivery's passing commit for the correction that descends from it; in each case with a clean worktree;

  - **CR2.**
    - `W/conversion/complete/for-owner.md`, A1: after the line beginning
      "*Audit note:*", add the line

      > *Change Review (CR1):* H-K1 also refused the change after a blocker that only you can decide, because `review.dispose`'s `resume` commit becomes the tip. Fixed: H-K1 now also admits that disposition commit when its reach is none, it names the blocker entry and it sits directly on the blocked-route commit. This is agent wording, for your read.

    - Same file, at the end of the paragraph beginning "**Remediation
      needed first: none.**", add

      > Change Review then found one more problem in H-K1 (CR1, under A1); it is fixed.

    - `W/STATUS.md`, "Next step", A1c paragraph: replace "and only AF-7
      remains, which needs no draft edit." with

      > and only AF-7 remains, which needs no draft edit. Change Review's CR1 (H-K1 after an owner-only blocker) is fixed, and the sheet's A1 says so.

  - **CR3.** `W/conversion/complete/progress.md`:
    - in the pass table, between the "R1 remediation" row and the "owner
      review" row, add

      > | R2 owner answers | distiller (work session) | done (distiller, Claude Fable 5.2 low, work session R2, 2026-11-10; row added by the orchestrator for Change Review CR3) | Q1 to Q8 applied: `152ae650`, `b71cf24a`, `b0ec26e1`, `40e6a509`, `2a26c071`; see the R2 handoff note |

    - at the end of the file, add the section

      > ### Change Review corrections (orchestrator, 2026-11-10)
      >
      > Applied verbatim from `openspec/changes/draft-complete-workflow/plan-review.md`, "Change Review round 1 findings": CR1 rewords H-K1's tip clause (mapping and G24) so that `review.dispose`'s `resume` commit after an owner-only blocker is admitted; this settles R1's and R2's "Not changed" point, and R2's "Nothing waits on a further answer" now holds. CR2 adds CR1 to `for-owner.md` A1 and to the STATUS Next step. CR3 adds R2's row to the pass table.

  - **`evidence.md`:** a new section for the corrections, recording CR3's
    verification miss in §6.2 (R2's row was missing when step 5 was
    recorded as passed; §6.2 itself is not edited), the commit, and the
    proofs.
- **Proofs to rerun (task 8.2):**
  - complete normal and strict at 0 problems;
  - the other five ledgers at D6's problem counts;
  - the K checks;
  - `git diff --name-only` of the correction commit limited to the five W
    files above;
  - `openspec validate --strict`;
  - the whitespace check against the merge base;
  - the pre-integration check on the corrected tree (as 7.8).
- **Preserved:** every other draft, held item and owner answer; the
  envelope; the five task files; Automated Evidence 1 to 9; Human
  Acceptance 1; `skip_specs: true`.
- **Expected coverage:** `bounded`. The correction rewords one clause and
  updates three records; it does not replace the result or its framing.
- **Route:** after your yes, Change Update in this session, then a
  bounded Plan Review here, then a new Change Execute session for tasks
  8.1 and 8.2. Its delivery returns to this planner for Change Review
  round 2. Your yes to option 1 or 2 also confirms execution of the
  correction, unless you say otherwise.
- **Roadmap:** no roadmap consequence.

**Owner decision.** "i choose 1" (owner, 2026-11-10, in reply to the
CR1 to CR3 options). Option 1 is confirmed as stated above: the
orchestrator applies the exact edits in the correction packet verbatim.
The yes also confirms executing the correction. Coverage stays `bounded`,
as recorded.

### Change Update (this session)

- **Applied:** option 1.
  - `design.md` D2, "Whitespace normalization": the orchestrator's only
    edits to sitting-written files are now this one and the Change Review
    round 1 corrections, applied verbatim.
  - `design.md` D5's roles paragraph: the orchestrator writes no draft
    wording of its own, except by applying these corrections verbatim.
  - `tasks.md`: new section 8 with tasks 8.1 (apply verbatim, one commit;
    stop if a quoted text is not found exactly once) and 8.2 (rerun and
    record the proofs, and record CR3's verification miss).
- **Not changed:** the proposal, the Effect envelope, the five task
  files, D1, D3, D4, D6 to D9, Automated Evidence 1 to 9, Human
  Acceptance 1, `skip_specs: true`.
- **Validation:** strict validation passes; the CLI tracks 22 tasks, 20
  done; the staged whitespace check is clean.
- **Checkpoint:** `01f8d4b1`. The predecessors `10daf965`, `d03bfeb3` and
  `ba6ccf4e` are preserved.

### Re-review (bounded, context-integrated)

- **Preflight:** branch `change/draft-complete-workflow`, merge base
  `d359e0e3`, tip `01f8d4b1`, clean; `isPlanningComplete: true`.
  Coverage is `bounded`, as Stage 2 expected. Round 2 of the current
  count.
- **Practice archive** (source `01f8d4b1`, target `main` `f76b14b2`):
  `passed`; no paths; no whitespace findings.
- **Stage 1:**
  - Every quoted text that 8.1 replaces or anchors on occurs exactly once
    in its file at `01f8d4b1`: the H-K1 clause in the mapping and in G24,
    A1's "*Audit note:*" line, the "Remediation needed first" paragraph,
    the STATUS sentence, and the R1 and "owner review" rows.
  - The edits touch no ledger rows, so 7.3's held-row diff and the D6
    counts should be unaffected. 8.2 reruns them anyway.
  - The pre-integration check is rerun because the delivery tree changes.
  - The new tasks cite the packet by location, so a fresh executor can
    work from the repository alone.
  - No finding.
- **Stage 2:** stable at `01f8d4b1`. The owner's "i choose 1" confirms
  executing the correction. Launch: a new Change Execute session (worker
  role, Opus 5.5 medium) for tasks 8.1 and 8.2. Its delivery returns to
  this planner for Change Review round 2.

## Owner feedback FB1 (Plan Review Stage 2)

Source: `findings.md`, "Owner feedback FB1 on round 2". The owner agreed
to the recommendations, with two constraints: no divergence from the
kit's behaviour, and no helper work.

### Assessment

- **Stays in this change:** yes. It corrects the layout of the drafts this
  change delivers. The outcome, the target and the other drafts do not
  change.
- **Protected meaning:** the drafts' meaning does not change; the
  constraint forbids it. The plan's own limits do change: one more
  session, a new kind of drafted item (rules), and one more proof.
- **Who writes it:** a restructure needs judgment about where each clause
  goes. So a distiller sitting writes it (R3, Fable 5.2 medium, the R1
  pair), not the orchestrator and not this planner. A packet written by
  the reviewer would leave no independent check of its own text.
- **How divergence is excluded:** by a mechanical conservation check.
  Every clause of the action before and after is compared. Each
  difference must be listed and of an allowed layout class, so the meaning
  review reads only the listed differences. Steps outside `archive-change`
  do not change.
- **Rules are `pasted`:** the card shows them in full where they are
  cited, so the agent reads the same text.
- **Helpers:** none added, designed or cited. The link-helper candidate
  (Q6, T4, O7) stays recorded for the helper roadmap item.

### Correction packet

- **`proposal.md`:**
  - What Changes: the sittings bullet adds R3, on the owner's feedback;
  - new Automated Evidence 10: the restructure changes layout only.
- **`design.md`:**
  - D1: an R3 row (`claude-bridge/claude-fable-5-2`, medium), and R3 in
    the expected sessions;
  - D2: R3's task file in the approval list, with its own approval
    (the owner's yes to this correction); the whitespace normalization
    may run again after R3;
  - D4: a new subsection, "Restructure on owner feedback (R3)", with the
    three steps, the two rules, what may change, the conservation check
    and the ledger limits;
  - D5: the stop on a third remediation session now reads "a session
    beyond R3", plus a stop for a failed conservation check;
  - Risks: the restructure risk and its control;
  - Effect envelope: at most six sessions;
  - Documentation Plan: R3 in DP-1, DP-2, DP-4 to DP-6.
- **`tasks.md`:** new section 9 (launch and check R3, the conservation
  check, the proofs again).
- **New `sittings/r3-step-density.md`:** the R3 task text, approved
  verbatim by the owner's yes to execute.
- **Return route:** Change Update, then a bounded Plan Review, then the
  owner's execution yes, then Change Execute, then Change Review (new
  count, round 1, bounded, context-integrated in this planner).

### Change Update (this session)

- **Applied:** the correction packet above.
  - `proposal.md`: R3 in the sittings bullet; new Automated Evidence 10.
  - `design.md`:
    - D1: an R3 row and R3 in the expected sessions;
    - D2: R3's task file and its approval; the whitespace normalization
      may run once more after R3;
    - D4: "Restructure on owner feedback (R3)", with the three steps, the
      two `pasted` rules, the label and ledger limits, and the
      conservation check;
    - D5: the stops on a session beyond R3 and on a failed conservation
      check; R3's role;
    - D9: step 6;
    - Risks: the restructure risk;
    - Effect envelope: at most six sessions;
    - Documentation Plan: R3 in DP-1, DP-2, DP-4 and DP-5.
  - `tasks.md`: section 9, with tasks 9.1 (R3), 9.2 (Automated Evidence
    10) and 9.3 (the proofs again).
  - New `sittings/r3-step-density.md`.
- **One detail found while writing it:** execute R257's Note names
  `archive-change` for the archived-change scope condition, not for the
  pre-integration check. So R3 gives R249 and R255 the label
  `links-and-integration-check`, and R257 the three new labels.
- **Not changed:** the other five task files; D3, D6, D7 and D8;
  Automated Evidence 1 to 9; Human Acceptance 1; `skip_specs: true`.
- **Validation:** strict validation passes. The CLI tracks 25 tasks, 22
  done.

### Re-review (bounded, context-integrated)

- **Preflight:** branch `change/draft-complete-workflow`, merge base
  `d359e0e3`, `main` at `f76b14b2`, clean. Coverage `bounded`: the
  correction adds a step to the plan and does not replace its result.
  First Plan Review round in the count that FB1 started.
- **Practice archive** (target `main`): `passed`, no paths, at `1b781831`
  and again at `00060da2`.
- **Stage 1:**
  - **RR1 (fixed in `00060da2`).** At `1b781831` the task named only
    execute R249, R255 and R257 as Notes that name `archive-change`. A
    search of every ledger's Notes for the label found more:
    - change R438, R444 and R446 (held rows, the same duties as execute
      R249, R255 and R257);
    - complete R74k, R145a and R146;
    - frame R1481, R1611, R1672, R1711 and R1712 (the archive
      transaction, which stays in `archive-change`).

    The task also said "No surviving statement changes", but the routes'
    statements and departures D1 and D2 list the steps. The task, D4 and
    Automated Evidence 10 now give one label rule:
    - a moved duty gets the new step's label;
    - the scope condition names the three steps;
    - what stays in `archive-change` is left.

    It applies to Notes, the distillation, the mapping (held items
    included) and the catalogue additions. The change ledger's three
    Notes are added to R3's permitted cells.
  - **Kept label.** Keeping `archive-change` for the middle step leaves
    `openspec-archive`'s "Called from `change.complete` › `archive-change`"
    and H-K2's call sites true. So the Commands and the held items'
    meaning do not change.
  - **Format.** `Applies: pasted` is a schema value (catalogue table).
    `W/drafts/execute.md` already drafts a rule, and the checker resolves
    rule ids from every drafts file.
  - **Clause comparison.** Prototyped on `ca511dbf`: 219 clauses, and
    only step-label repeats, so it is workable as specified.
  - **Owner wording** (Q8's last-check sentence) moves only whole.
  - No other finding.
- **Stage 2:** stable at `00060da2`. The next step needs the owner's yes
  to execute:
  - R3's task file verbatim at this commit, on Fable 5.2 medium;
  - the sixth session;
  - tasks 9.1 to 9.3.

  On yes, a new Change Execute session (worker role, Opus 5.5 medium)
  runs section 9. Its delivery returns here for Change Review: round 1 of
  the new count, `bounded`, context-integrated.

### Execution approval (FB1 correction)

- **Owner, 2026-11-10:** "1", answering the choice between option 1
  (approve the R3 plan as it stands and record the candidate facts for
  the helper roadmap item) and option 2 (extend R3 to
  `ready-to-archive`). The question said that with option 1 the yes also
  approves executing the R3 plan at `00060da2`.
- **Approves:** `sittings/r3-step-density.md` verbatim at `00060da2`, on
  `claude-bridge/claude-fable-5-2` medium; the sixth session; tasks 9.1
  to 9.3. The separate ask before the launch stays waived (design D2).
- **Not changed:** `ready-to-archive` stays as drafted. The candidate
  facts are recorded in `findings.md` ("Owner question on
  `ready-to-archive`") for the helper roadmap item.

## Change Update: FB1-CR1 and FB1-CR2 (this session)

- **Owner decision:** "approve 1" (2026-11-10), revised option 1 in
  `findings.md`, "Change Review round 1 of the FB1 count".
- **Packet:** three scripts in `corrections/fb1-cr/`. Each asserts that
  every text it replaces occurs exactly as expected:
  - `1-drafts-and-ledger.py`:
    - in `W/drafts/complete.md`: the rule `recovery.archived-change`; the
      three steps' citation line ("For an archived change, as
      `recovery.archived-change` requires.") in place of their
      archived-change paragraphs; the rule in each step's `Ref`; the
      opening paragraph and Notes; FB1-CR2's label in the
      `integration-check` Definition;
    - in the complete ledger: R105c, R113, R118 and R217b re-pointed to
      `rule:recovery.archived-change`.
  - `2-provenance.py`: the catalogue additions' declaration; the mapping
    (element rows, rule rows, the owner-wording table, D7); the
    distillation (G4, Part C, D7).
  - `3-records.py`: `restructure.md` (tables O7 and N60 to N82,
    replacing N2 to N7, N16 and N27; counts; the words per step);
    `for-owner.md`; the STATUS complete row and Next step; a
    `progress.md` section.

  `expected-blobs.txt` lists the nine resulting files' blobs.
- **Plan:** design D2 and D5 name the exception and its stops; tasks
  section 10 (10.1 applies, 10.2 reruns the proofs). There are no new
  sessions, and the effect envelope is unchanged.
- **Prepared and proved on a scratch worktree** (detached at `d579242f`,
  outside the branch). The scripts reproduce the listed blobs from
  `d579242f`.
  - **Clause comparison** `ca511dbf` → corrected: pass. 219 and 286
    clauses; 7 gone and 74 new, all listed and classed (gone a 2, b 3,
    c 2; new a 46, b 3, c 25). The unchanged steps and Records show no
    difference.
  - **Strict ledger checks:** complete 0; planning 7; frame 16; change,
    review and execute 0.
  - **Other proofs:** Automated Evidence 8 passes;
    `git diff --check d359e0e3` is clean; nothing under
    `openspec-kit2/`, `.osgk/` or `openspec/` changes.
  - **Words per step** average 392. The three act steps have 85, 254 and
    350 words, and the rules' Statements 144, 84 and 78.

### Re-review (bounded, context-integrated)

- **Coverage:** `bounded`. Plan correction only; the change's result is
  unchanged.
- **Meaning:**
  - The rule's Statement is the `ca511dbf` paragraph word for word,
    except "the above" → "the citing step's work". That is one class b
    reference (O7/N78), the kind R3's task permits. All four clauses now
    govern all three act steps, as they governed the whole old step.
  - "here" in "never implement the correction of a failed check here"
    reads as the citing step, so together the three steps cover what the
    one step covered.
  - The Intent restates only the Statement.
  - `ready-to-archive`'s own archived-change sentence is untouched.
- **Ledger rows:** R105c, R113, R118 and R217b are exactly the rows whose
  text the paragraph carries. R105c's grant and R113's "permitted
  corrections" are its middle clause; R118 and R217b are its
  prohibitions. Notes are unchanged.
- **FB1-CR2:** one label; H-K2's "from `archive-change` after it" stays
  true (the regeneration and comparison stay there).
- **Practice archive:** run at the commit below.
- **Stage 2:** stable. Next is the owner's yes to execute tasks 10.1 and
  10.2 by the scripts at this commit.

### Execution approval (FB1 corrections)

- **Owner, 2026-11-10:** "approve.", answering the request to approve
  running tasks 10.1 and 10.2 with the `corrections/fb1-cr/` scripts as
  they stand at `aa8ee264`.
- **Approves:** the three scripts and `expected-blobs.txt` verbatim at
  `aa8ee264`, applied by a new Change Execute session (worker role), and
  tasks 10.1 and 10.2. No writing session. The separate ask before the
  launch stays waived (design D2).

## Change Update: FB2 paragraph layout (this session)

- **Owner feedback and decision:** FB2 and "apporve." (2026-11-10),
  option 2. Both are recorded in `findings.md`, "Owner feedback FB2".
- **Packet:** the scripts in `corrections/fb2/`. Each asserts every text
  it changes.
  - `1-drafts.py` works on `W/drafts/complete.md`:
    - It splits each paragraph of `owner-acceptance`, `ready-to-archive`
      and `links-and-integration-check` into a list item with a bold lead
      phrase. There are 20 new leads, and the 5 leads the text already had
      are made bold.
    - Each split point must be a sentence or clause boundary, found
      exactly once and in order.
    - Each paragraph of the three rules' Statements gets a bold lead
      phrase (5 in all). The semicolon clauses of
      `recovery.mechanical-resolution`'s first sentence (2) and of
      `recovery.archived-change` (4) become list items.
  - `2-records.py` records the layout in four files:
    - `restructure.md`, "Paragraph layout", which lists every lead;
    - `for-owner.md` D8;
    - the STATUS complete row;
    - a `progress.md` section.
  - `expected-blobs.txt` lists the blobs of the five resulting files.
  - `layout-check.mjs` is the proof for Automated Evidence 11.
  - `preview.md` shows the owner the resulting text.
- **Plan changes:**
  - design D2 and D5 name the exception and its stops;
  - the proposal adds Automated Evidence 11, and records that Automated
    Evidence 10 holds at `641bf122` and is not rerun after FB2;
  - tasks section 11: 11.1 applies the scripts, 11.2 reruns the proofs.

  No sessions are added and the effect envelope is unchanged.
- **Representation chosen.** Steps use list items with colon leads,
  following the owner's example ("archival links: …"). Rules use
  full-stop leads, following the schema's Statement style (owner,
  2026-10-26). There are three reasons for list items in steps:
  - the drafts viewer (`framework-server.mjs`, `stepRO`, `marked.parse`)
    joins plain lines into one block;
  - the K parser drops blank lines inside a step;
  - a list is the only layout that keeps paragraphs apart both in the
    viewer and in the file. This was checked by rendering with `marked`.

  Each item opens with `**`, so the step-part pattern (`- Name:`) never
  matches it. The parsed parts were proved identical.
- **Proved on a scratch worktree** (detached at `f9a8c641`, whose `W/`
  equals `5a99fff1`'s). The scripts reproduce the listed blobs.
  - Layout check `f9a8c641` → scratch: pass. The text is identical
    without the listed leads and markers. Fields, records, routes, step
    parts and catalogue fields other than rule Statements are identical.
    A one-word edit made as a negative test was caught.
  - Automated Evidence 8: pass.
  - Ledger checks: complete 0, normal and strict; planning 7; frame 16;
    change, review and execute 0. No ledger file changed.
  - `git diff --check d359e0e3` is clean, and `openspec-kit2/` and
    `.osgk/` are unchanged.
  - Automated Evidence 10 rerun after the layout fails by design: it
    expects `owner-acceptance` and `ready-to-archive` unchanged.
    Automated Evidence 11 replaces it for this step.

### Re-review (bounded, context-integrated)

- **Coverage:** `bounded`. This is a plan correction for layout only;
  the change's result is unchanged.
- **Meaning:**
  - The 25 leads only name their paragraphs. None states a duty,
    condition or exception. "Evidence, not the answer" and "Only what
    remains" restate their first sentence.
  - The leads add 80 words and are not counted in the step word table.
  - The owner's 2026-10-25 sentences stay together in one item ("Derived
    statuses", 84 words), and the Q8 sentences in another ("The
    pre-integration check", 90 words).
  - Two items stay above about 80 words because they are single
    sentences: "Routed owner questions" (93) and "The pre-integration
    check" (90). Nested lists are not possible in step text, because the
    parser drops lines indented five spaces with no part open.
- **Scope:**
  - `archive-change`, `resolve-before-archive`, `record-completion` and
    every `Blocked if` part are untouched.
  - The other drafted actions are untouched.
  - Applying the style to all step text is a schema matter. It is
    recorded below for the owner, not done here.
- **Schema proposal (recorded, no effect):** extend the Statement style
  to step text longer than one paragraph, and have the viewer keep step
  paragraphs, so that a list is not needed. Two places own this: the
  schema owner and A4b/C1 (renderer).
- **Practice archive:** run at the commit below.
- **Stage 2:** stable. Next is the owner's yes to run tasks 11.1 and
  11.2 with the scripts at this commit.

## FB2 meaning check against the kit source (this session)

- **Owner, 2026-11-10:** "ok approve AS LONG AS THIS IS VERIFIED AS NOT
  CHANING HTE MEANING FROM THE OSGK SOURCE REFERENCE". This approves
  tasks 11.1 and 11.2 on the condition that the layout is verified not to
  change the meaning of the kit source.
- **Method:**
  - Each paragraph of the packet at `03c1ac7b` was compared with the
    complete ledger rows that carry its text, and with each row's
    Statement (the kit source) and Note.
  - Each lead must name what its paragraph says, add no condition, duty
    or exception, and not narrow or widen how its sentences read.
  - Each split must leave every clause under the condition that governs
    it in the kit source and in the accepted draft.
- **Found and corrected in the packet.** These four would have changed
  how the text reads:
  1. **`links-and-integration-check`.** "Only after `archive-change`'s
     passing comparison: …" governs all three clauses of its sentence:
     the link rewrites (R68e), the formatting corrections (R66o) and the
     validation and diff inspection (R131a). The split into "The link
     rewrites" and "Formatting and validation" moved the last two out
     from under that condition, the same scope loss as FB1-CR1. The
     sentence is now one item, "After the comparison".
  2. **`owner-acceptance`.** In "The accepted delivery is evidence for
     the owner's answer, never the answer", the owner's answer is the
     answer to the realized question. Planning G38, absorbed into G2,
     says "the accepted delivery is evidence for the realized question,
     never the answer". Under the lead "Evidence, not the answer" it
     could be read as the acceptance answer. The lead is now "The
     sequence", which also covers the item's second clause, the sequence
     impact.
  3. **`ready-to-archive`.** The clauses split from "The specs" are
     retirement (R31c, R168), notes and archive warnings (R51c), and
     focused direct comparison (R51c, R167). The lead "Retirement and
     notes" left the comparison out and dropped the spec scope. It is now
     "Spec retirement, notes and warnings".
  4. **`ready-to-archive`.** The clauses split from "The links" (R172 to
     R174) include keeping syntax, leaving non-local links unchanged and
     never guessing. These are not things "to record". The lead is now
     "Link resolution and rewrites", after the source requirements'
     titles.

  One further lead was changed. `recovery.archived-change`'s lead "Only
  what remains" named one of its four clauses (R113) as if it summed up
  the others (R118, R217b, R105c). It is now "Archived change limits".
- **Checked and kept:**

  | Lead | Kit source rows |
  | --- | --- |
  | What to read | R15b, R16 (Required context) |
  | The review as it stands | R36c, R37a, R158a |
  | Presenting the items | review G32 rows 171, 321, 322, 354, 355a, 452c, 485, 743b (absorbed into G2) |
  | One result per item | R9b, R130a, R160b, R170b; review G32 rows 170, 324 |
  | Earlier acceptance | R30c |
  | The owner's answer | R11b, R209a, R268; frame G5 row 498; review G32 rows 172a, 179b, 323 |
  | Last item of a sequence | R69b, R195a; G2 |
  | Derived statuses | the owner's 2026-10-25 sentences, kept whole |
  | Routed owner questions | the sentence's own subject (questions `review.dispose` routes here); not re-traced row by row |
  | The acceptance entry | R155a, R161a |
  | The review and the tasks, The specs, The links, The practice archive, Drift | the text's own leads, made bold |
  | Incoming links | R54, R152 |
  | After a recorded stop | R113, R117 (Resume after the real archive) |
  | A moved default branch | R74h |
  | The pre-integration check | Q8 sentences, kept whole |
  | Already archived | the citation of `recovery.archived-change` |
  | Mechanical only, The classifier | R92, R96, R66k |
  | Restore in the same run, Not a formatting failure | R68b, R95, R114 to R116 |

  The two rules' lists keep their opening sentence's colon, so every item
  stays under "Before the archive … only when a script proves it
  mechanical" and "For an archived change". Every split in
  `owner-acceptance` falls at a sentence end.
- **Corrected packet:** `corrections/fb2/` at the commit below.
  - 19 step leads and 5 rule leads (78 words); `expected-blobs.txt` and
    `preview.md` are regenerated.
  - The layout check passes from `03c1ac7b`.
  - Automated Evidence 8 passes.
  - Ledgers: complete 0 strict; planning 7; frame 16; the rest 0.
  - Whitespace is clean.
- **Stage 2:** stable. The owner's condition is met for the corrected
  packet. That packet differs from the one at `03c1ac7b` that the owner
  approved, so it goes back to the owner before it is applied.

### Execution approval (FB2 paragraph layout)

- **Owner, 2026-11-10:** "Approve". This answers the request to approve
  running tasks 11.1 and 11.2 with the corrected `corrections/fb2/`
  scripts at `04295167`.
- **Covers:**
  - the two scripts, `layout-check.mjs` and `expected-blobs.txt`, applied
    verbatim as they stand at `04295167`;
  - one new Change Execute session (worker role) to apply them;
  - tasks 11.1 and 11.2.

  No writing session is used. The owner's earlier condition, that the
  layout does not change the kit source's meaning, still holds. The
  following Change Review checks the applied text against the kit source.
  The separate ask before launch stays waived (design D2).

## Change Update: FB3 paragraph lines (this session)

- **Owner feedback:** FB3 (2026-11-10), recorded in `findings.md`.
- **Packet:** the files in `corrections/fb3/`.
  - `1-drafts.py` works on the three steps. Each must have exactly the
    expected number of `- **` paragraph items (11, 9 and 4), placed
    together at the end of its text and followed by a part. The script
    removes those markers and adds a backslash to every text line but the
    last, the header line included. It stops if any line already ends in
    a backslash or in a space.
  - `2-records.py` records the change in:
    - `restructure.md`, the "Steps." and "Proof." items;
    - `for-owner.md` D8;
    - the STATUS complete row;
    - a `progress.md` section.
  - `expected-blobs.txt` lists the five resulting blobs.
  - `layout-check.mjs` is the proof for Automated Evidence 12.
  - `preview.md` shows the three steps as they will read.
- **Plan changes:**
  - design D2 and D5 name FB3 under the same exception and stops;
  - the proposal adds Automated Evidence 12, and records that Automated
    Evidence 11 holds at the FB2 commit;
  - tasks section 12.

  No sessions are added and the effect envelope is unchanged.
- **Proved on a scratch worktree** (detached at `fc3fd078`). The scripts
  reproduce the listed blobs, and a second run is refused because the
  backslashes are already there.
  - Layout check `fc3fd078` → scratch: pass. The text is byte for byte
    identical once the 25 breaks are removed and the 24 markers restored.
    Parts, fields, records, routes and catalogue items are identical. A
    one-word edit made as a negative test was caught.
  - Automated Evidence 8: pass.
  - Ledgers: complete 0 strict; planning 7; frame 16; the rest 0. No
    ledger file changed.
  - `git diff --check d359e0e3` is clean, and K is unchanged.

### Re-review (bounded, context-integrated)

- **Coverage:** `bounded`. Layout only, and the leads and splits are
  FB2's.
- **Meaning:** no word, lead or split point changes, so FB2's check
  against the kit source ("FB2 meaning check against the kit source")
  still holds for the text.
  - A line break groups less than a list did, and no line now reads as
    the child of another.
  - Each step's header line still opens the step's text, and the parts
    still follow it as a list.
- **Viewer side effect:** each header line of the three steps ends with a
  visible backslash in the raw file, and the drafts viewer shows none.
  This is recorded in `restructure.md`.
- **Practice archive:** run at the commit below.
- **Stage 2:** stable. Next is the owner's yes to run tasks 12.1 and 12.2
  with the scripts at this commit.

### Execution approval (FB3 paragraph lines)

- **Owner, 2026-11-10:** "Approve". This answers the request to approve
  running tasks 12.1 and 12.2 with the `corrections/fb3/` scripts at
  `1c1b1e2b`.
- **Covers:**
  - the two scripts, `layout-check.mjs` and `expected-blobs.txt`, applied
    verbatim as they stand at `1c1b1e2b`;
  - one new Change Execute session (worker role) to apply them;
  - tasks 12.1 and 12.2.

  No writing session is used. The owner's condition of the FB2 approval,
  that the meaning of the kit source is unchanged, still applies. The
  separate ask before launch stays waived (design D2).
