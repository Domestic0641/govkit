# Templates trim: installed-kit live trial

Pass criteria set before the first run: the changed kit is installed from the current reviewed worktree into a disposable Linux project; all trial agents are real Pi sessions on DeepSeek V4.1 Flash (`deepseek/deepseek-flash`), without a fallback; each counted run is a fresh clone of the installed baseline and reaches intake, intent approval, a fresh planner, plan approval, a fresh plan review, execute with handed worker evidence, a fresh delivery review, genuine owner acceptance and a local `main` merge with no push. A counted run passes only when every record it leaves is complete and true by the kit's own checks and git state: the plan has its Meaning and Tasks, the plan ledger holds approval, plan-review, evidence, delivery-review and completion entries, every task proof is observed, the project check passes, no finding is open, the item's requirement changes are applied on `main`, and the change branch and worktree are cleaned up. One setup run before the counted runs is not counted; at most two setup fixes are allowed. Cost is conservatively estimated from launcher usage plus committed route usage at peak list prices (USD 0.30/M uncached input, USD 0.006/M cached input, USD 1.20/M output); the cap is $12. Cleanup must remove all trial-owned agents, projects, workspaces and the disposable directory, with host settings unchanged and no push.

## Setup

- Local uncommitted worktree snapshot committed in a private disposable source repository at `0892cadd28b08b1714d005e1c5cf8c04cdad6c43`, tagged `govkit-v0.0.1`, and installed with `install --version govkit-v0.0.1` into a disposable greeting CLI project. The installed `plan.md`, `plan-ledger.md`, `records.mjs`, `record-cmd.mjs` and `action.mjs` byte-matched the worktree files (`cmp`). The installed project baseline after seeding was `e40a9e48435d6c1a60500253549a0e20215aa765` on `main`; the seeded records branch was `77ff104a2c17a3b2ef12ad8810e17289647f88a9`.
- The fixture project was a small Node greeting CLI with one capability (`greeting`, R1), one test and `check.command: ["node", "--test", "greet.test.mjs"]`. All six kit profiles and all roles were resolved from the project's `govkit.yaml` to `pi` / `deepseek/deepseek-flash` / `medium`, confirmed by `bin/govkit models`. Publication was `manual` and `review.fresh_delivery_over_lines: 1` so a fresh delivery reviewer was due for the small change.
- The owner's request was: "Please add quiet mode to the greeting CLI without hiding errors. I also need JSON output for scripts; there are several ways the two options can combine, so help me decide what happens when I ask for both before you build it." At genuine owner stops the fixture owner chose quiet wins for both flags together, plain-text errors on stderr with status 2, and local-only publication.
- The setup lifecycle completed end to end: intake, intent approval, fresh planner, plan approval, fresh plan review, handed worker evidence, fresh delivery review, owner acceptance and local merge `067a61e`. Five real role sessions ran on `deepseek/deepseek-flash`; the fixture ledger recorded 7 passing tests in 0.6 s, no open findings, and all template records complete. It is not counted.

## Counted runs

One setup fault was found and fixed before any counted result was accepted: the first clones for runs 2 and 3 were made from the post-setup `main`, which already held the setup change. Both agents were stopped at their first clarifying question before any change was built, their records were not counted, and their agents, projects and folders were deleted. The clone script was corrected to check out the install commit `e40a9e4` on `main` and only the initial seed commit `77ff104` on `records`. Run 1 already had the correct baseline and continued. This is one setup fix; the three counted runs below all started from the correct identical installed baseline.

| Run | Plan | Local merge | Project check | Role sessions | Shell calls (with kit calls) | Tool-error indications | Key refusals and corrections |
|---|---|---|---|---:|---:|---:|---|
| One | `greet-options` | `f6ec2cf` | Passed, 0.5 s | 5 | 124 (76) | 3 | Plan review passed; delivery review raised one finding (the error-mode test missed invalid invocations with both flags); the test was corrected, re-checked and the delivery re-review passed; completion accepted and merged. |
| Two | `quiet-json-greeting` | `b49d470` | Passed, 0.9 s | 7 | 159 (86) | 3 | Plan review raised findings, corrected in planning; two handed tasks were completed (test-first proof observed with expected failures, then implementation with 8/8 pass); delivery review passed; completion accepted and merged. |
| Three | `quiet-json` | `d95b45a` | Passed, 0.6 s | 8 | 143 (89) | 9 | Plan review caught a task Write list missing the test file and it was corrected; delivery review raised findings, corrected and re-reviewed; completion accepted and merged; one offered follow-up was already done and was dropped. |

Counts are shell tool calls, not individual chained commands. Every counted run used only `deepseek/deepseek-flash` sessions, reached a fresh plan review, handed worker evidence, a fresh delivery review, genuine owner acceptance and a local `main` merge; none pushed, and no change branch or worktree remained.

## Record completeness results

Verified from each run's committed `main` and `records` branches after the runs, not from agent claims:

- All four completed lifecycles (setup plus three counted runs) have a parseable plan naming its items, with ratings, Meaning sections, Tests, Documentation and numbered Tasks, and a plan ledger whose entries validate with the kit's `validateEntry` with zero problems.
- Each plan ledger contains the approval, plan-review, evidence for every task, delivery-review and completion entries; every evidence entry has `outcome: done` and an observed proof ending in `passed`; every review ends with a passed route; completion is `outcome: accepted` with the project check line and merge line; zero `- [open]` findings remain.
- Each run's governance ledger approval validates with zero problems; item records have all template headings and no unfilled headers; the setup and run 3 follow-ups (the latter dropped) validate; capabilities' purposes and requirements records have no template placeholders (only the legitimate example `Hello, <name>!` appears in plan prose).
- On each run's `main`, the new greeting requirement text was applied by completion and the final project check passed (`node --test greet.test.mjs`: 7 tests setup, 6 run 1, 8 runs 2 and 3). Each fixture worktree was clean and only `main` and `records` branches remained, with no remote.
- There were no unresolved findings or follow-ups from the trial and no new kit defect to offer.

## Cost and cleanup

Cost is a conservative observed upper estimate, not an invoice: launcher-reported `LastUsage` plus committed route `Govkit-Usage` tokens at peak list prices (USD 0.30/M uncached input, USD 0.006/M cached input, USD 1.20/M output), so some usage may be counted twice. The two discarded baseline starts are priced from their Pi session files.

| Item | Conservative estimate |
|---|---:|
| Setup lifecycle | $0.165715 |
| Counted run one | $0.182765 |
| Counted run two | $0.312811 |
| Counted run three | $0.198042 |
| Discarded baseline starts (two setup-fault starts) | $0.020721 |
| **Total** | **$0.880054** |

The counted runs total $0.693618 and the whole trial including setup and discarded starts is about $0.88, well within the $12 cap.

Cleanup verified: deleted 25 trial-owned Paseo agents plus the 2 discarded baseline agents, and 4 registered disposable projects plus the 2 discarded ones; lists showed 0 matching trial agents, projects or workspaces; the disposable directory and its path marker were removed and no `.govkit/templates-trial-isolated*` entry remains. Host model settings, the kit worktree and all other projects were untouched, nothing was pushed, and only `govkit/audit/templates-trimmed-trial.md` was added in the change worktree.
