# Plan Review: speed-up-slow-checkers

## Round 1

- **Entry:** automatic, from Change Initiate.
- **Reviewed commit:** 7578a2fba562e40c84f6f0ccd8ec1bd91897706d.
- **Baseline:** 08f59f082b6ddec749258b04aaad6f4ce8237f8f.
- **Coverage:** new. **Rigor:** Focused (test-content rework that must not weaken any proof).
- **Practice archive:** `passed` (no paths, no whitespace findings).
- **Stage 1:** isolated, run by pi-reviewer with claude-bridge/claude-opus-5-5 at medium reasoning (requested and observed). The result passed validation with no problems.
- **Stage 2:** presiding planner session.

### Stage 2 dispositions

| Finding | Disposition | Correction class | Route |
| --- | --- | --- | --- |
| 1. The run is limited by total work, not by its slowest units | Accepted. Confirmed: the unit times in the predecessor's `evidence/full-run-after-fixes.log` add up to 1,122.6 s on 4 workers; without execute, 1,063.4 s / 4 ≈ 266 s, plus 59 s alone ≈ 325 s. Steps 1 and 2 alone give about 280 s, not 190–230 s. Reaching 240 s needs roughly 165 s or more of total unit time removed. | Protected meaning: baselines, the group-selection rule and the value of step 1 (question A). | Owner, then Change Update. |
| 2. Turning off the 60 s limit inside check-all proves less | Accepted. A full check-all run enforces "alone in under 60 seconds" today; under D2 nothing routine would. | Protected meaning: outcome wording and what a check proves (question B). | Owner, then Change Update. |
| 3. The group 9 guard's replacement tests only the pure function | Accepted if step 1 stays: group 9 also runs `node()` on a stub that prints a harness name and asserts the finding reaches the pending list. | Bounded. | Change Update, after question A. |
| 4. The step-3 scope is inconsistent | Accepted. Actions 26 (50.6 s) and records 8 (44.0 s) are over 40 s outside check-complete; the editable files name only `check-complete.mjs`. | Protected meaning: editable files (question A). | Owner, then Change Update. |
| 5. "Load below 4" does not support a target that depends on total work | Accepted. On 4 cores, outside load inflates a work-bound run almost directly. | Protected meaning: acceptance condition (question C). | Owner, then Change Update. |
| 6. Stale text in code comments and refusal texts | Accepted: `check-execute.mjs:4`, `:7`; `check-interface.mjs:18`, `:846–847` and group 9's name; check-all's `execute` refusal text. | Bounded. | Change Update. |
| 7. Precision: "alone" wording in task 1.4; flag stripping not needed; per-group dedup | Accepted. | Bounded. | Change Update. |

Not stable. Expected Change Update coverage: bounded, in this session.

### Pending owner decision

- **A. What step 3 reworks, and whether step 1 stays.** Recommended:
  profile every group of every checker, and rework the groups that save the
  most total time until the projected total unit time is about 900 s or
  less, starting with check-complete 12, 17, 10 and 15. Still exclude
  check-session 12. Add `check-actions.mjs`, `check-records.mjs` and
  `check-session.mjs` (not group 12) to the editable files. Drop step 1 (the
  check-interface split): it removes no work and adds start-up per group.
  Group 9 then stays as it is, and Finding 3 falls away. Its groups may
  still be reworked in place if they are among the largest.
- **B. check-execute's 60 s limit.** Recommended: in a full run,
  check-execute runs in the parallel set with the limit off and its time is
  printed as a note. `check-all execute` and a direct run keep the limit.
  The Outcome and README say so plainly. The alternative, keeping it alone at
  the end, costs about 45 s of the target.
- **C. The quiet-host condition.** Recommended: start each timed run only
  when the 1-minute load is below 1, and record the load.

### Owner decision

"Approve" (2026-11-27): decisions A, B and C as recommended.

### Change Update (bounded, this session)

- Proposal: Why, What Changes, Outcome, Impact, Baselines and origin rewritten
  for decisions A–C. The Outcome discloses the check-execute exception.
- Design: rewritten. D1 profile-led rework of total work (target about 900 s
  of unit time), check-interface stays whole; D2 check-execute in the parallel
  set with a time note, `check-all execute` keeps the limit; D3 K2 overlap; D4
  inventory; D5 load below 1.
- Tasks: rewritten to match. Findings 6 and 7 folded in (check-execute
  comments, the `execute` refusal text; no flag stripping). Findings 3 and the
  check-interface parts of 6 fall away with the dropped split.

## Round 2

- **Entry:** automatic, from Change Update. **Coverage:** bounded.
  **Rigor:** Verification. **Stage 1:** context-integrated.
- **Stage 1 check:** every round 1 finding is closed in the artifacts:
  1 (D1 total-work model, baselines), 2 (proposal Outcome, D2), 3 (split
  dropped), 4 (editable files in proposal Impact and tasks scope), 5 (D5,
  Outcome), 6 (tasks 1.1, 1.2), 7 (D2, no stripping; "alone" wording gone).
  No new finding. `isPlanningComplete` true; `skip_specs: true` still holds
  (no accepted behaviour contract changes); strict validation passes.
- **Practice archive:** `passed` on the round 2 checkpoint.
- **Result:** stable.

## Change Execute escalation 1 (checkpoint 99e70fd5b)

- **Entry:** automatic return from Change Execute; tasks 1.1–1.3 and 2.1 done,
  2.2 blocked. Escalation sections are not counted as review rounds.
- **Blockers:** new (first escalation). Detail in `evidence.md` sections 2.2
  and "Escalation to Plan Review".

### Stage 2 dispositions

| Blocker | Assessment | Class | Route |
| --- | --- | --- | --- |
| 1. D3 cannot be answered: K2 is merged into `main` (7e4ecedcb) | Confirmed. D3's ask protected K2 while it was active; it is no longer active. The real risk is that this branch's base lacks K2, which changed complete 10 and 12 and added groups (complete 22–26, session 34–35, actions 31). | Protected meaning: D3 and the order of work (question A). | Owner, then Change Update. |
| 2. The measured total (862.6 s alone) already meets D1's ~900 s target | Confirmed. 862.6 s / 4 ≈ 216 s before scheduling; the longest unit is 77.8 s. The total was measured on the pre-K2 base, so it understates `main`'s total. "Start with 12, 17, 10, 15" no longer follows from the evidence. | Protected meaning: the rework set (question A). | Owner, then Change Update. |
| 3. No window below load 1 for 40 minutes | Confirmed as a host condition, not a plan defect. The condition stays (decision C, round 1); the plan lacked a waiting and stop rule. | Bounded inside the envelope: add a waiting rule (question B asks for its limit). | Change Update. |

The executor's option (a) is right in direction but incomplete: the deciding
runs must be on a tree with `main` merged.

### Pending owner decision

- **A. Order and rework set.** Recommended: merge `main` into the change
  branch first. Re-time only the groups K2 changed or added, best of two,
  load below 1, and update the total. Then take task 4.2's two quiet-host full
  runs. If both runs are 240 s or less, rework nothing: tasks 3.1–3.4 are
  recorded as not needed, and the step 2 profile and the full runs are the
  proof. If either run is over 240 s, rework the largest groups first under
  D1 and D4 until the projected total is low enough, then repeat the two runs.
  D3's owner ask is removed; the work builds on K2's merged code.
- **B. Waiting for a quiet host.** Recommended: the executor polls the load
  every few minutes and may spread waits across sessions. If no window below
  load 1 opens within 6 hours of trying, it escalates again with its load
  record. It never lowers the condition.

### Owner direction (2026-11-27)

After the escalation the owner asked to add offloading to the laptop, then:
"obviously we are going to offload right away and that is the focus now" and
"offload and then optimize once it is offloaded". This replaces the
escalation's decisions A and B and the local-only outcome.

### Change Update (this session)

- Proposal, design and tasks rewritten: phase 1 offloads the portable units
  through remote-test (`--offload`, design D1–D3); phase 2 optimises the
  offloaded run (D4). Tasks 1.1–1.3 and 2.1 stay done.
- Coverage: effectively new (the outcome and framing are replaced), on the
  owner's direction above.

## Round 3

- **Entry:** automatic, from Change Update. **Coverage:** effectively new,
  owner decision: the 2026-11-27 owner direction above.
- **Stage 1:** isolated (result below).
- **Reviewed commit:** b0818547aeacd9b845165275559846563e8a57b7.
  **Practice archive:** `passed`.
- **Stage 1:** isolated, pi-reviewer, claude-bridge/claude-opus-5-5 at medium
  (requested and observed); validation passed with no problems.

### Stage 2 dispositions

| Finding | Disposition | Class | Route |
| --- | --- | --- | --- |
| 1. A worktree's `.git` is a file, so remote-test copies no repository | Confirmed: this worktree's `.git` is `gitdir: …`; remote-test copies `.git/` only when it is a directory (`remote-test:83`). Parity was taken from the main checkout. | Bounded: add a readiness task that re-takes parity from this worktree (two laptop runs) and writes the list from that result. remote-test stays unedited. | Change Update. |
| 2. A stale `check-all.json` can be read as current | Accepted: the child deletes the file first; the parent passes a run nonce and the tree's commit, and accepts the file only when both match; child exit 0 or 1 with a matching file means valid results, anything else means fallback; add a stale-file proof. | Bounded. | Change Update. |
| 3. The run-limit kill is not designed or proven for the laptop | Accepted: the child gets its run limit from the parent's remaining time; the parent's kill is followed by one `ssh` call that kills the child by the nonce; add a lowered-limit proof. | Bounded. | Change Update. |
| 4. No effect envelope; no laptop readiness task | Accepted: add a design `## Effect envelope` and the readiness task (with Finding 1). | Envelope needs owner confirmation (question 1). | Owner, then Change Update. |
| 5. Protected choices not approved by the owner | Accepted: load below 4, the 240 s target, phase 2's scope and stop rule, and the README advice were planner choices. | Protected meaning (questions 1–3). | Owner, then Change Update. |
| 6. Timing proofs unreliable at load below 4; laptop start-up not modelled | Accepted: phase 2 judged by reworked units' alone times (best of two) and per-host totals; a checkable stop rule; 3.5 starts with the laptop awake and records start-up separately. | Partly protected (question 2). | Owner, then Change Update. |
| 7. README check-execute row and the check-all row's execute sentence stale | Accepted. | Bounded. | Change Update. |
| 8. Task 3.7's plain copy cannot reach the laptop; stale references | Accepted: use a scratch git clone; add a numbering map in `evidence.md`; update the Why table. | Bounded. | Change Update. |

Not stable.

### Pending owner decision

1. **Effect envelope.** remote-test copies this worktree, including
   untracked files but without `.env*`, keys or `secret(s)/`, to the laptop;
   the parity re-take copies a git clone with full history. `npm ci` and
   folders under `~/work/` on the laptop persist. One live agent session.
   Each proof may be rerun twice after a setup slip; the laptop is waited for
   up to 2 hours, then escalate.
2. **Acceptance.** Phase 1: two offloaded runs of 240 s or less, each started
   at VPS load below 4 with the laptop awake. Phase 2: done when the
   reworked units' alone times (best of two) cut the larger host part by at
   least 20 %, or when the next five slowest units on that part have no
   claim-preserving fix.
3. **README advice.** Recommend `--offload --detach` for the full run before
   the delivery handoff and after a merge with `main`; while working, still
   run only the affected checkers.

### Owner decision

"confirm" (2026-11-27): choices 1–3 as written above.

### Change Update (bounded, this session)

Findings 1–8 applied: D1 parity re-taken from this worktree (task 3.2) with a
git-call grep; D2 run nonce, child deletes its file, validity rule (a commit
check is impossible without a laptop `.git`, so the nonce alone is used); D3
kill by nonce over SSH and a child run limit; design `## Effect envelope`
(choice 1); laptop readiness in task 3.1; Outcome and D4 stop rule (choice
2); task 3.9 README rows and advice (choice 3, Finding 7); tasks 3.7–3.8 use
a scratch git clone and prove the stale file and the kill; numbering note in
`evidence.md`; Why table updated.

## Round 4

- **Entry:** automatic, from Change Update. **Coverage:** bounded (a new
  count after the owner's "confirm"). **Rigor:** Verification. **Stage 1:**
  context-integrated.
- **Check:** each round 3 finding is closed in the artifacts named above. No
  new finding. `isPlanningComplete` true; `skip_specs: true` holds; strict
  validation passes.
- **Result:** stable.

## Change Review round 1 plan input (Plan Review Stage 2, this session)

- **Entry:** from Change Review round 1 (`findings.md`), Finding 2 and the
  owner's approved phase 2 change.
- **Owner authority:** "all of this should be done" (every group portable)
  and "yes" (parallel parity, git bundle, every group portable), 2026-11-27.
  Parallel parity is moot: task 3.2's runs are done.
- **Change Update (bounded):** design D4 rewritten (every group portable,
  then optimise the part that ends last), D6 added (git bundle), D3 adds
  per-part end times and laptop result-line matching; tasks 5.1–5.7 added.
- **Round 5 (bounded, Verification, context-integrated):** every Change
  Review round 1 finding has a task; the D4 done rule can be checked; the
  effect envelope covers the bundle (full history to the laptop) and the
  clean-up. `isPlanningComplete` true; strict validation passes. Stable.

## Execute escalation 2 (tasks 5.4, 5.6)

- **Owner decision (2026-11-27):** "Widen to include the two files"
  (`bin/lib/git-store.mjs`, `bin/lib/records.mjs`). Task 5.6: pending; the
  owner asked whether it belongs to remote-test-ergonomics. It does not:
  the blocker is the session launcher's registered-workspace rule.
- **Change Update (bounded):** design D4 widened scope; task 5.8 added.
- **Round 6 (bounded, Verification, context-integrated):** the widened scope
  has byte-for-byte output proof and two-host passes; 5.4's done rule now has
  an in-scope path. Strict validation passes. Stable apart from task 5.6.

## Execute escalation 3 (tasks 5.4, 5.5, 5.8)

- **Owner decision (2026-11-28):** "A2" (the stale-copy restore refusal is
  fixed in test-offload's change remote-test-ergonomics, not here) and
  "5.9" (find and fix the 8 laptop-only complete failures).
- **Change Update (bounded):** task 5.9 added. The disclosed `ssh` repair
  (correction 3) is recorded as outside the envelope and is not repeated.
- **Round 7 (bounded, Verification, context-integrated):** 5.9 has a proof
  and an escalation path; tasks 5.4, 5.5 and 5.8's laptop proof depend on it
  and on the remote-test fix. Strict validation passes. Stable.

## Task 5.6 workspace (owner choice a)

- **Owner direction (2026-11-28):** "it seems to me you should be able to do
  that" (option a: the planner registers the workspace).
- **Done:** scratch clone `~/Dev/scratch/s9-live-check` of
  `change/speed-up-slow-checkers` at `dc63a4ce6`, local branch
  `scratch/s9-live-check` with this change's folder removed in one commit;
  registered as Paseo workspace `wks_4a47f3b5c40ee032` (local isolation).
  Task 5.6 runs its live check there (`start --work --workspace
  ~/Dev/scratch/s9-live-check`). Before the check, merge the branch's latest
  README into the clone if it changed. Archive the workspace and delete the
  clone after the check.

## Owner stop and trimmed finish

- **Owner direction (2026-11-28):** the owner stopped executor session
  f0cd2911 ("I stopped the executor, update the plan to get this done"),
  after "I need a way out of this". The planner stopped its leftover laptop
  timing run and committed its proven task 5.9 work (`db5e31f9d`).
- **Change Update (bounded):** design D5a; tasks 5.4 (waived, not passed)
  and 5.8 (laptop proof moved to 5.10) closed; tasks 5.10 (one offloaded
  full run) and 5.11 (laptop clean-up) added; 5.6 kept, in workspace
  `~/Dev/scratch/s9-live-check`.
- **Round 8 (bounded, Verification, context-integrated):** three short
  tasks remain, each with one proof; waivers are named. Stable.

## Execute escalation 4 (task 5.6)

- **Owner decision (2026-11-28):** "C": waive the isolated live check. Task
  5.6 is waived, not passed; task 3.10 attempt 2 stands with its recorded
  limitation. No Paseo restart, no fresh workspace.
- **Clean-up:** workspace `wks_4a47f3b5c40ee032` archived, clone
  `~/Dev/scratch/s9-live-check` deleted.
