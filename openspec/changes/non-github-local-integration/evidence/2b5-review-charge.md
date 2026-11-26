# Task 2b.5: Fable 5.2 low review of group 2b, before the live tests

Owner (2026-11-26): "can we have opus low build this part. then have fable low review it before we go into the live tests?" Read-only and advisory.

Scope: commits `132e07f8f` and `48842bb95` (diff against `602e4ae15`). The plan: `design.md` D4–D4b, D9 (items 1–7, audit rows 1–14, divergences 1–6, which the owner approved), `tasks.md` group 2b, `plan-review.md` ("The owner approves D9's divergences"), and the owner's answer "A" widening 2b.1a (`evidence.md`).

1. Does the code do what D9 and D4 say, and nothing more? Name any behaviour that is not in D9's design or its approved divergences, including the new `bin/lib/completion-default.mjs` and its reach (which actions, which callers).
2. Do the cases in `check-complete.mjs`, `check-session.mjs` and the others test the paths they claim (2b.1's list), or can any pass without the behaviour? Are the fixture migrations faithful (no assertion weakened to pass, e.g. group 22's dirty-worktree allowance)?
3. Does the `framework.md` text match D9 item 6 exactly, with trace rows, and do the shortened `sessions.context` sentences still say what D9 says? Is `card-weight.md`'s note enough, given the executor's remark on reference totals?
4. GitHub remotes: is behaviour unchanged for them in every path?
5. Readiness for the live run `u-l2` and the quick completion check: anything that would make a fresh DeepSeek Flash planner or worker fail to follow the hand-on (start command, place, launch act, waiting, return, the relay of the grant).

Report findings with locators and severity. Do not edit anything.
