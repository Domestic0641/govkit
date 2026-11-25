# Change Review findings: pass-offs-proven-live

## Round 1 (count 1): first complete delivery

### Preflight

- **Entry:** automatic, Change Execute's delivery return to the planner session (Paseo agent `45f8a2fb`), with the executor's delivery packet.
- **Delivery:** `dde7d7dd61d46e642dbf6dd2ec8a853f4abf703f` on `change/pass-offs-proven-live`; review baseline `0d349651a` (the stable plan); base `47a98d9b7`. Worktree clean.
- **State:** OpenSpec preflight `ready`; `openspec status` complete (specs skipped); `openspec instructions apply` reports 36 of 36 tasks complete.
- **Coverage and rigor:** `new` (first complete delivery); Focused rigor, as at Plan Review. Isolated read-only Stage 1.
- **Stage 1 dispatch:** `session-handoff.mjs start --kind change --coverage new --round 1 --baseline 0d349651a --feedback-file <executor packet>`. The first call without `--baseline` was refused (`review-identity-missing`) and started nothing. Selection from model roles: change-reviewer `claude-bridge/claude-opus-5-5` high; requested and observed the same (provider `pi-reviewer`); session `dd7c886b`. Post-check `completed`; the helper cannot detect pushes or writes outside the worktree. Result usable.

### Stage 1 result

Ten Review Findings and seven Feedback Items on the executor's packet. Reviewer limits: no shell, so no check rerun; the run records under R were not read; K and the apparatus were read in part.

### Stage 2: independent checks

- Review Finding 4 confirmed: `K/bin/action.mjs` `workerReturn` sets `here = profile !== 'worker'` and still accepts a here-return; `renderPacket`'s `here` text says the start was made "anyway".
- Review Finding 10 confirmed: `K/trace/table/actions.md:426` still says "At each task boundary" stays.
- Review Findings 1 and 2 confirmed: the summary's first line says the unbroken run "has been run live" while U-1 fails; `run-u.md` opens with "I have a small idea". F (`work.handed-on`, "A simple change in one session"; `review.isolation`, "By rigor, once each") makes a change simple when its plan review is not isolated, which Verification rigor gives. A trivial idea is therefore likely to run in one session, as run u did.
- Also observed: round 1 rose to 247 planner calls before round 2's 191 (d-l2: 192).

### Stage 2: dispositions

Each item is accepted. The routes are below. The owner decides the session budget (see "Owner decision").

- **Review Finding 1 (summary overstates the proofs): implementation (records).** The summary states which of the four roadmap proofs are shown (orchestrated sequence o-l1; R2a's leftovers x1–x4), which failed (u: U-1, U-5; c: C-4; q: Q-1–Q-3), and that run u made no cross-session pass-off. Route: Change Execute.
- **Review Finding 2 (run u's design cannot produce pass-offs): plan defect, Plan Review Stage 2 in this session.** The proof's obligation stays the same; the method changes. The proposed correction to D9 and `run-u.md`: the open message also asks for an independent review of the plan (F's `review.isolation`, "When the owner asks"). That makes the change not simple, so `plan passed` starts an executor apart and delivery returns to the planner. The idea stays `reserved-zero-ports`. A rerun needs sessions beyond the budget.
- **Review Finding 3 (C-4's K gap deferred under the wrong rule): implementation.** Apply the proposal's proof-run rule ("What follows a result"): fix with a no-model case and repeat run c once, budget permitting. Route: Change Execute.
- **Review Finding 4 (D4 partly realised): implementation defect against D4.** `execute.worker` is refused outside a worker session, naming `do-here` (a no-model case in `check-execute`). The here-return path and `renderPacket`'s "started here anyway" text are removed, and K refuses a here-return for a unit handed to a started worker. This closes the path C-4 used. Route: Change Execute.
- **Review Finding 5 (ceremony attribution in single-session runs): implementation (apparatus).** Correct the attribution in `A/ceremony.mjs`, with a self-test case for a session that runs several actions, and recount every run from its stored session file. If the cause cannot be fixed, disclose it per run. This needs no new session. Route: Change Execute.
- **Review Finding 6 (`ceremony.md` against `evidence.md` on s-1's rows): implementation (records).** Reconcile them. Route: Change Execute.
- **Review Finding 7 (`body-form` recurs): implementation.** Name it as a regression of D3 in the summary and the deferred list. Under the proof-run rule, improve the `body-form` refusal so that it prints the expected headings in order, with a no-model case. Route: Change Execute.
- **Review Finding 8 (run q's repeat not rehearsed): implementation (apparatus).** Align the stub with F (no invented research stop), drop the `## research` message F does not ask for, re-run `rehearse.mjs` for q, and explain the overrun past the stop point. All of this comes before any repeat. Route: Change Execute.
- **Review Finding 9 (runs on different K; fixture pin): implementation (records).** Record the K commit each run used. Pin `run-u.md` to the fixture of the K that the repeated run u uses. Route: Change Execute.
- **Review Finding 10 (stale trace row): implementation.** Correct the row's "Why" text. Route: Change Execute.
- **Feedback Item 5 (the C-2 apparatus correction): in scope.** The verifier is the change's apparatus, and the correction follows D9 and F, with two negative copies. The summary states the three verdicts changed by verifier corrections made after results were seen (s-1 D-1 and D-2, C-2) together. Route: Change Execute (records).
- **Feedback Item 1 (check-all timing 343.4 s against 329.0 s): implementation (records).** Make the two agree. Feedback Items 2, 3, 4, 6 and 7 need no further action beyond the items above.

### Outcome and acceptance readiness

Not acceptance ready. The evidence does not yet show the roadmap's primary proof, one unbroken run with automatic pass-offs, and two of the four proofs failed. The owner's session budget ("about 25", hard stop 30; 24 used) does not cover the repeats.

### Owner decision

Owner, 2026-11-25: "I choose A". Option A raises the hard stop from 30 to 36 test sessions and repeats runs u, c and q on the final kit after the corrections. Route: Review Finding 2 and the budget go to Plan Review Stage 2 in this session, then Change Update. The implementation corrections (Review Findings 1 and 3 to 10, Feedback Items 1 and 5) become task group 8, so that one executor does them before the repeats. The corrected delivery returns to this Change Review as round 2.
