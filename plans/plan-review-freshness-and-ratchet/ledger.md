# Plan ledger: plan-review-freshness-and-ratchet

---

entry: 1
kind: approval
record: plan-ledger
plan: plan-review-freshness-and-ratchet
action: planning
route: plan written
date: 2026-12-18
session: 048a1962-569c-4a4c-9455-b35445d1a147
authority: approve.
base: cf0786646
summary: Make `freshPlanDecision` in `govkit/bin/lib/action-core.mjs` and `govkit/bin/lib/plan-state.mjs` level-aware (requiring a fresh review when the required review 
approved: meaning
checked: 2026-12-18T17:53:32.763Z
recorded: 2026-12-18T17:56:55.087Z


## Approved
artifact: plans/plan-review-freshness-and-ratchet/change.md
intent: sha256:f873fce32256cf8708c348d0cc7ea6d397a35b32e57e7ec53447c6ea5a6d9656
ratings: sha256:19ef16847fc3a2417d9dc0bc3356094b1eb294e7cdf79d0290184ace3972de50
plan.meaning: sha256:d316b269b00954ededae86fa7f165a1bfa095513ecc72d379370998d65e63e3c
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### How it will be built

- Make `freshPlanDecision` in `govkit/bin/lib/action-core.mjs` and `govkit/bin/lib/plan-state.mjs` level-aware (requiring a fresh review when the required review level rises above prior independent reviews, e.g., `review` → `challenge`) and post-review-approval-aware (requiring a fresh review on first Meaning approval after a pre-approval review changed Meaning unless the approval explicitly authorizes `re-check: in context: ...`).
- Guard `govkit hand <name> --unit plan-review` in `govkit/bin/lib/hand.mjs` using `freshPlanDecision` so isolated plan-review hand-overs are refused with in-context re-review guidance when no fresh review is due, unless explicitly requested by the owner via `--fresh "<owner words>"`.
- Enforce the one-way rating rule in `govkit/bin/lib/level-core.mjs` and `govkit/bin/lib/level.mjs` starting from the initial (Phase 1) ratings: check the worktree's start record during the uncommitted `meaning` stage, record the initial ratings into `plans/<name>/ledger.md` on the first change-branch commit (`plan written` / `plan approved`), and check them in order in `ratchetFloorFromHistory`, `level.mjs`, `action.mjs`, and `advance.mjs` so no rating can be lowered without the owner's words.
- Update `capabilities/review.md` and `capabilities/proportion.md` with the approved scenarios. No card, rule, or template prose is changed, and no delivery-review, execution-loop, or legacy branch migration changes are included.

### Simpler alternatives considered

- Checking only `govkit level` during `open` stage: rejected because direct edits to the first plan draft or `govkit level` during `meaning` stage could still lower a Phase 1 rating before the first commit.
- Checking review level only in `hand.mjs`: rejected because `action.mjs` route checks and `plan-state.mjs` must share one single decision owner (`freshPlanDecision`) to avoid divergent freshness rules.

### Not included

- Changes to delivery-review freshness rules or task execution loop behavior.
- Changes to card, rule, or template prose (enforced purely in kit commands and evaluators).
- Retroactive migration of already-open or completed change branches.

### Risks and assumptions

- Assumes: Existing `plans/<name>/ledger.md` entries on legacy branches without a Phase 1 anchor or without a `level` header on prior plan reviews must remain readable (checked: research report `#410` inspected `action-core.mjs` and `level-core.mjs`).
- Risk: Existing slow tests that run `govkit hand <name> --unit plan-review` on a re-review fixture might expect an isolated hand-over when `!decision.fresh` → verified by running `tests/govkit-slow/hand-rereview.test.mjs` and `tests/govkit-slow/hand-packets.test.mjs` in Task 2 proof.
- Risk: Persisting Phase 1 ratings in `plans/<name>/ledger.md` could affect ledger entry validation → verified by running `validateEntry` and `tests/govkit/advance.test.mjs` + `tests/govkit-slow/action-intent.test.mjs` in Task 3 proof.

Workers: 3 executor, 0 strong-executor

### The ratings

- Risk: middle: Changes review/approval freshness sequencing, plan-review hand-over guard, and monotonic rating ratchet on a branch with focused tests and independent review
- Openness: middle: Persistence format for Phase 1 ratings on the change branch and explicit fresh-review override flag were settled from alternatives in planning
- Reach: middle: Touches 7 coupled core govkit/bin/lib modules (action-core, plan-state, action, hand, level-core, level, advance), 2 capability files, and 3 new focused test files

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
