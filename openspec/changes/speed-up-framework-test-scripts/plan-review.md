# Plan Review: speed-up-framework-test-scripts

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent `56364d3d`), on 2026-11-23.
- **Placement:** branch `change/speed-up-framework-test-scripts`, base `cf1fb5eed` (local `main`), tip `9f027be2c`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/speed-up-framework-test-scripts`, clean.
- **Complete-plan readiness: ready.** `openspec status`: proposal, design, tasks done; specs skipped (`skip_specs: true`, no delta files; K is outside the release payload and no accepted spec names the checkers); `isPlanningComplete: true`; `validate --strict` passes. Evidence and Acceptance Plan and Documentation Plan in the design.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change speed-up-framework-test-scripts --target-ref main`: `passed`, no paths, no whitespace findings.
- **Coverage:** `new`. **Rigor:** Focused. Test tooling outside the release payload; the risk is a check quietly proving less.
- **Stage 1:** isolated, `session-handoff.mjs start --kind plan --coverage new --round 1`; requested and observed `claude-bridge/claude-opus-5-5`, `medium`, `paseo-session: contained (pi-reviewer)`, session `1f079c8e`. Post-check `completed` (cannot detect pushes, outside writes, other branches or the stash). Validation: markers and Limitations found, no problems.

### Stage 1 result

Six Review Findings (RF1–RF6), two minor notes, and Limitations (C5 not on the base; nothing run or profiled; owner confirmation not read).

### Stage 2 dispositions

Checked in this session: `check-session.mjs` group 21 comment says it runs on "a clock that moves on at once"; `check-records.mjs:1146` reads only `--section=<n>`; `check-interface.mjs` group 9 checks every captured output. The owner confirmation was read in the source session (proposal, Confirmed meaning).

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1. Runner would start itself | **Accepted.** D5 excludes `check-all.mjs`; proof row added | Bounded; D5, task 1.2 | Change Update (this session) |
| RF2. A mistyped group passes; failure proof would not fail | **Accepted.** Missing result line counts as failure; non-numeric refused; proof is a forced failing case and `actions:999` | Bounded; D5, evidence table, task 1.2 | Change Update |
| RF3. Fixture copy/reset breaks linked worktrees and ref/config state | **Accepted.** Fresh per-case copy only, worktree added or repaired inside the copy, per-case names kept; no shared reset | Bounded; D3, task 3.1 | Change Update |
| RF4. Named causes don't match code; causes recorded only for some groups | **Accepted.** Measured cause recorded for every selected group; remedy follows the cause; group 7's hard-coded polling gets an injection point | Bounded; proposal item 1, D1, D4, tasks 2.2, 3.1, 3.2, 4.x | Change Update |
| RF5. Inventory can't see process-to-function moves or group 9 coupling | **Accepted.** Moves listed with reasons; group 9 captured set recorded and must not shrink; assertion forms per checker defined | Bounded; D2, D3, evidence table, tasks 2.2, 3.2, 6.2 | Change Update |
| RF6. `test-environment.md` §4 step 1 left stale; wording mismatch; no mapping source | **Accepted.** §4 step 1 replaced by `check-all` plus link; proposal wording aligned; rule points to the bin table | Bounded; proposal item 3, D6, Documentation Plan, tasks 5.1, 5.2 | Change Update |
| Minor: group renumbering by C5 | **Accepted.** Groups resolved by name after the rebase | Bounded; D1, task 2.1 | Change Update |
| Minor: one-run timing on a shared host | **Accepted.** Best of two runs, host load noted | Bounded; D1, evidence table, tasks 2.1, 6.1 | Change Update |

No correction changes the outcome, acceptance, boundaries or effect envelope; all keep the owner's "no group may prove less" and strengthen its proof. Minimum sufficiency unchanged: the injection point in `session.mjs` was already within D4's permitted effects. Expected coverage of the return: `bounded`.

## Round 2

### Preflight

- **Entry:** Change Update return (this session), coverage `bounded`, rigor Focused, context-integrated Stage 1. Round 2 of the current count.
- **Readiness:** `validate --strict` passes; `isPlanningComplete: true`; practice archive re-run on the update checkpoint (result in the commit message check below).

### Stage 1 (context-integrated)

Each round-1 correction checked against the corrected artifacts: D5 excludes the runner and treats a missing group line as failure (RF1, RF2); D3 forbids shared reset and handles linked worktrees and per-case names (RF3); D1 records every selected group's measured cause and D4 names the `session.mjs` injection point (RF4); D2 lists moves, assertion forms and group 9's set (RF5); D6, the Documentation Plan and task 5.2 replace §4 step 1 and the proposal matches (RF6). Tasks 1.2, 2.1, 2.2, 3.1, 3.2, 4.1, 4.2, 5.1, 5.2, 6.1, 6.2 carry the detail, so an executor need not rediscover it. No new defect found.

### Stage 2

No item requires disposition. **Plan stable.**

### Acceptance preview

- **Automated evidence:** full parallel run under 2 min on this 4-core host, no failures (best of two, load noted); before/after tables; D2 inventories matched with moves listed and group 9's set not shrunk; runner failure, missing-group, self-exclusion and group-translation runs.
- **Human acceptance:** the owner reviews `evidence.md`'s before/after comparison and inventory confirmation at Change Review. Nothing is inferred as accepted.
- **Execution:** confirmed with the meaning, but the recorded dependency is unmet: Change Execute starts only after C5 (`change-execute-and-delivery-review`) merges into `main`.

## Round 3 — Change Execute escalation 1

- **Entry:** the executor (session `ccc62ede`) stopped at task 6.1: 242.6 s and 237.9 s against the 2-minute target, tasks 4.2 and 4.3 open (`evidence.md`, Tasks 4.1, 5.1, 5.2 and 6.1). Not counted in the round limit (Execute escalation, first cycle for this blocker).
- **Cause:** every remaining slow group is bound by process starts per case; fixture reuse and fake time do not reduce them. D4 already permits in-process calls for logic cases; the executor did not apply it, asking for approval.
- **Owner direction:** 2026-11-24, "1" (revise the plan and continue).
- **Disposition:** accepted, bounded correction within protected meaning (same outcome, target, acceptance and envelope). New design D7, evidence row, task group 8. Context-integrated Stage 1: D7 keeps one process case per command, keeps concurrency/isolation/argv claims as processes, protects group 9's set, and requires a listed reason per conversion; tasks 8.1–8.4 carry that detail. No new defect. **Plan stable.**

## Round 4 — Change Execute escalation 2

- **Entry:** automatic return from the executor at `c467a355d` (tasks 18/18; `evidence.md`, Task 8.4). Same blocker as escalation 1 (the 2-minute target), so this is its second cycle; a further miss goes to the owner.
- **Checked here:** `evidence/after-d7-2.txt` ends "total 231.0 s on 4 cores, 1 checker(s) failed"; the run's CPU is 9.4 min, so the floor on four cores is about 2.4 min with no other load. The 2-minute target is not reachable inside this change's envelope, which excludes changing production reads.
- **Second finding:** `check-execute`'s own "alone under 60 s" limit fails under the parallel run (69.2 s, 79.1 s) and passes alone (36.2 s), so the full `check-all` exits 1.
- **Disposition:** changing the acceptance target is protected meaning; returned to the owner with a recommendation. No plan edit yet.
- **Owner decision:** 2026-11-24, "Accept and complete", answering the option-1 recommendation: restate the target as the measured result and run `check-execute` alone after the parallel set. Plan corrected (design D8, proposal "Acceptance revised after delivery", task 9.1). Context-integrated check: D8 keeps every check and makes the 60 s limit mean what it says. **Plan stable**; Change Execute resumes for task 9.1, then Change Review and Change Complete.
