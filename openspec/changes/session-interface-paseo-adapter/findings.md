# Change Review findings: session-interface-paseo-adapter

## Round 1 (2026-11-19)

### Preflight

- **Entry:** automatic, from Change Execute's complete delivery, by the
  helper's return to the change's planner session.
- **Placement:** branch `change/session-interface-paseo-adapter`, its
  worktree, delivery `c48e3069c`, review baseline
  `main@3c65c378a1b04342afbb7ab4a0afae8631e58a1c` (the merge base). The
  default branch has since moved to `ace1d384f` by one commit that
  touches nothing under `openspec-kit2/`. Change
  `planning-action-commands` has not reached it.
- **Diagnostics:** `openspec status` and `openspec instructions apply`:
  `all_done`, 40 of 40.
- **Round count:** round 1.
- **Coverage and rigor:** `new`, the first complete delivery. Stage 1
  isolated and read-only.
- **Stage 1 reviewer:** `paseo-session: contained (pi-reviewer)`.
  Requested and observed: `claude-bridge/claude-opus-5-5` at `high`,
  from the change's model roles. Session `fbd1f995`. Result
  `completed`, `review-collected`; validation found no problem;
  repository post-check `completed`. The post-check cannot detect
  pushes, writes outside the reviewed worktree, or changes to other
  branches, worktrees or the stash. The result is usable.

### Stage 1

Seven Review Findings, no Feedback Items. The reviewer ran nothing and
read the scores as recorded. Checked in this session at the delivery:
the five checkers (`0 problems` each), strict validation (valid), the
diff's 55 paths (all under `openspec-kit2/` or the change folder), and
P (clean at `46aa3f71`). Each finding below was read against the files
it names, and each holds.

### Stage 2

| Finding | Class | Disposition |
|---|---|---|
| RF1. The adapter document says the extension delivers with `pi.sendUserMessage` and marks it proven; the build delivers through a separate process and `paseo send` | Implementation and documentation | **Accepted.** Correction C1 |
| RF2. Status cells claim "Proven by Sa" without a live observation, L1 contradicts the fallback, one correction rests on an unrecorded observation, and cells are run together or out of date | Documentation and evidence | **Accepted.** Correction C2 |
| RF3. Human Acceptance 1 cannot be met as written (the change has two entries, nothing is nested, the worker is closed), and tasks 9.5 and 9.7 are ticked on a proof of three sessions when two are open | Plan defect | **Possible plan change.** The planner's disposition during task 8.2 was wrong: S-2's own steps close the worker, so three open sessions could never hold. Continues in Plan Review Stage 2; the criterion is the owner's |
| RF4. LC-S1 passed, but the receiver piped `read` through `tail -60` and saw only the contract text, not the stopped session's fields | Evidence limit; design gap | **Accepted.** The verdict stands as scored. Correction C4 records the limit and a design gap. The limit goes into the acceptance summary |
| RF5. Closing a planner archives the target's workspaces after counting labelled sessions only, so an unlabelled open session there could be archived | Implementation, against design D6 | **Accepted.** Correction C3 |
| RF6. F's `return` promises `started-fresh` when no planner is open; the build needs `--action`, which F does not name | Plan defect | **Possible plan change.** The planner's choice after task 9.5 left F unchanged; the reviewer is right that every `--help` then prints an inaccurate contract. Continues in Plan Review Stage 2; a change to F beyond the drafts is the owner's |
| RF7. `session read` prints the adapter's name, against F's "no result names a harness", and one README row is now wrong | Plan defect (task 2.2 asked for the line) and documentation | **Accepted.** The plan is corrected by the planner inside F as approved: design D2 and correction C5 |

**Corrections for Change Execute** (tasks 11.1 to 11.6). No live
session is started, `scores.md` does not change, and F does not change
in these tasks.

- **C1 (RF1).** In `K/docs/harness-adapters.md`, the Pi row "`return`,
  the notice" and the Paseo row for the same need describe what is
  built: at `agent_settled` the extension starts a process of the kit,
  which waits until the harness reports the session idle and then
  delivers through the adapter. Status "Corrected by Sa", citing
  design gap P3 and probe 1. The header comment of
  `K/pi/session-store.js` says the same and no longer lists
  `sendUserMessage`. `evidence.md` 9.2's row is corrected by a new
  entry, not by rewriting the old one. *Preserved:* the extension's
  behaviour.
- **C2 (RF2).** In the same document: the rows for the refusal on low
  host memory, for seeing a stalled session, and the rename part of L3
  say "checked without a live session" in place of "Proven by Sa"; L1's
  Status says the change has two entries under the fallback; the
  correction for the parent link says its observation in probe 2 was
  not recorded (P2-3 and P2-4 are invalid); every Status cell ends its
  earlier sentence before the new one; the out-of-date sentences in L7
  and in the `start` label row are removed. The word-for-word check of
  Automated Evidence 11 is run again for this document and recorded.
- **C3 (RF5).** `archiveTargetWorkspaces` archives a workspace only
  when no open agent is in that workspace, labelled or not, and keeps
  it, with the reason, when it cannot tell. `check-interface` gains the
  case of an unlabelled open agent in the target's workspace: nothing
  is archived. L7's row says the same.
- **C4 (RF4).** A new entry in `evidence.md` beside LC-S1 states the
  limit in the scorer's words. `design-gaps.md` gains an entry: `read`
  prints the command's whole text after the fields, so a receiver that
  trims the output can lose the fields; interim: none; suggested
  destination: Sb.
- **C5 (RF7).** `session read` no longer prints the adapter, in text or
  JSON; `model-roles` already prints it. Group 9 of `check-interface`
  drops its exemption for that line. In `K/README.md`, the row for
  `bin/check-session.mjs` again follows only what it checks.
- **Completion:** the five checkers and strict validation pass at the
  new tip, recorded in `evidence.md`; the delivery returns to this
  review for a bounded round 2.

**Result of round 1:** not ready for acceptance. Five corrections go to
Change Execute under the plan's confirmed execution authority. RF3 and
RF6 wait for the owner in Plan Review Stage 2.

## Round 2 (2026-11-19)

### Preflight

- **Entry:** automatic, the executor's delivery of corrections C1 to C5
  (tasks 11.1 to 11.6) at `84ff1214e`, on the round 1 record
  `9cb44f55a`. Same branch, worktree and base.
- **Round count:** round 2 of the first count.
- **Coverage and rigor:** `bounded`: the changed surfaces and their
  proof. Stage 1 in this session. The delivery touched nine paths, all
  under `openspec-kit2/` or the change folder; `framework.md`,
  `scores.md` and the run records did not change, and no live session
  was started.

### Stage 1 and Stage 2

Checked here at `84ff1214e`: the five checkers (`0 problems` each),
strict validation (valid), and each correction read in its file.

| Correction | Result |
|---|---|
| C1 (RF1) | Corrected. Both rows of the adapter document describe the separate process, the wait for `idle` and `paseo send`, as "Corrected by Sa" with design gap P3. The extension's header comment agrees |
| C2 (RF2) | Corrected, with two cells left (below). The memory and stalled rows say "checked without a live session". L1 names the two entries. The parent link says its observation was not recorded. The cells no longer run together, and the out-of-date sentences are gone |
| C3 (RF5) | Corrected. A workspace is archived only when Paseo's agent files show no open agent in it, and is kept with the reason when they cannot be read. The new case of `check-interface` passes. The fields the code reads (`workspaceId`, `archivedAt`) are present in this host's agent files |
| C4 (RF4) | Corrected. The limit is recorded, and design gap P9 is added |
| C5 (RF7) | Corrected. `read` prints no adapter in text or JSON, group 9 has no exemption, and the README row is in its place |

**One new batch, exposed by C2 and C3 (correction C6).**

- L3's Status says the rename of a workspace that the owner opened was
  "checked without a live session". No code calls `paseo workspace
  rename`, so nothing checked it. The cell should say "not built", and
  `design-gaps.md` should carry the case.
- L7's Status still ends "Proven by Sa … 9.2". The check for open
  agents from Paseo's agent files is new in task 11.3 and has only the
  static case. The cell should say that part was checked without a live
  session.

Both are documentation only. They go to Change Execute with the
corrections that follow the owner's answers on RF3 and RF6, so that one
executor session makes them all.

**Result of round 2:** C1 to C5 are verified. Not ready for acceptance:
C6 is open, and RF3 and RF6 wait for the owner in Plan Review Stage 2.

## Round 3 (2026-11-19)

### Preflight

- **Entry:** automatic, the executor's delivery of tasks 12.1 to 12.6
  at `15d7bee71`, on the plan record `3bf10a181`. Same branch, worktree
  and base. The owner's answers at Change Review came between rounds 2
  and 3 (`plan-review.md`, "The owner's answers on RF3 and RF6, and one
  Feedback Item"), so this is round 1 of a new count.
- **Coverage and rigor:** `bounded`: the changed surfaces and their
  proof. Stage 1 in this session. Eight paths changed, all under
  `openspec-kit2/` or the change folder. `scores.md` and the run
  records did not change, and no live session was started.

### Stage 1 and Stage 2

Checked here at `15d7bee71`: the five checkers (`0 problems` each),
`render.mjs --sizes` (no row that is not `ok`), strict validation
(valid), 46 of 46 tasks done, the whole diff against the base (only
`openspec-kit2/` and the change folder), and a trial merge with the
default branch at `ace1d384f` (no conflict).

| Item | Result |
|---|---|
| C6 (round 2) | Corrected. L3's Status says the rename is not built, with design gap P10. L7's Status separates what the live runs showed from the check of open agents, which was checked without a live session |
| RF6, F's `return` | Corrected. The two lines are the drafts' section 10, word for word. Design gap P8 says what stays open for Sb |
| The owner's Feedback Item, the name's order | Corrected. `sessionName` gives `<profile> · <action> · <target>`; F's `session-label` is the drafts' section 11; both checkers hold a case for the order. The two sessions kept in T2 carry the new names in `paseo ls`, and `osgk session find` prints them. Proven without a live session: the live records keep the old order |
| RF3, Human Acceptance 1 | The reworded criterion matches what T2's project shows: two entries, the planner in one and the executor in the other, the worker closed, no nesting |
| The owner's wish to resume or fork a closed planner | Recorded as design gap P11 for Sb. Not built |

No new finding.

**Result of round 3: stable, ready for Human Acceptance.** Every
finding of rounds 1 and 2 is corrected or, for RF3 and RF6, decided by
the owner and delivered. Change Review ran at delivery `15d7bee71` and
finds it conforms to the reviewed plan, with these limits, which the
acceptance summary carries:

- Automated Evidence 13 holds on four of five launches; V-2 was not
  measured in the baseline (accepted by the owner).
- LC-S1 passed, but the receiver trimmed `read`'s output and saw none
  of the stopped session's fields (design gap P9).
- Three scored rows fail: two Paseo limits met by the fallbacks, and
  S5-1, which the `--action` clause now states.
- The refusal on low memory, a stalled session, the check for open
  agents before a workspace is archived, and the name's new order were
  checked without a live session.
- The observation that archiving a parent archives its children was
  not recorded.
- Named gaps N1 to N3 and design gaps P1 to P11 are open.

**Human Acceptance 1:** pending the owner.

### Human Acceptance (2026-11-19)

- **Human Acceptance 1: passed.** The owner looked at T2's project in
  Paseo and confirmed each point of the reworded criterion: the planner
  session in the change's entry ("yes"), the executor in the worktree's
  entry ("yes"), the worker closed ("correct") and no nesting
  ("correct"). The owner's one objection, the order of a session's
  name, was corrected (design D14) and shown in the acceptance request
  with the limits listed in round 3. The owner's answer to that
  request:

  > approve and complete.

- **Limitation:** the owner's look came before the names were changed;
  the request gave the new names as `paseo ls` shows them, and the
  owner approved on that.
- **Completion:** approved by the same words. Change Complete starts in
  a fresh session.
