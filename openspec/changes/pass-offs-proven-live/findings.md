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

## Round 2 (count 1, after the owner's "I choose A"): task group 8

### Preflight

- **Entry:** automatic, the delivery return from executor `c427dc79` to the planner session (Paseo agent `45f8a2fb`).
- **Delivery:** `0b89ed0e048004f83b5d74c16a3a3e81bad28304` on `change/pass-offs-proven-live`; review baseline `a62a451ed` (the stable plan after round 4 of Plan Review); base `47a98d9b7`. Worktree clean.
- **State:** `openspec status` complete (specs skipped); every task in `tasks.md` ticked; `validate --strict` (1.14.1) valid.
- **Coverage and rigor:** `bounded` (a delivery returned after a review correction); Focused rigor. Stage 1 in this session; no helper call.

### Stage 1 and independent checks

- **Code since `3b5f78c0a`:** `tasksDoneCheck` refuses `tick-unverified` for a box ticked since HEAD without a drafted entry whose Verification passes; `check-execute` group 13 has the hand-tick case; F's `verify-units` and the trace table name the tick command. The verifier now scores the last disposal with reach `plan`. All match the evidence entries 8.9 to 8.13.
- **Rerun here:** `check-execute` 16 groups, 0 problems; `trace.mjs check` 0 problems; `ceremony.mjs --self-test` ok; `git diff --check` against the merge base clean. `check-all` was not rerun: the executor's 353 s run came after the last K change, and only records changed since.
- **Run records read:** `R/c-2/verify.json` and `R/q-2/verify.json` give the verdicts the evidence states. C-2's detail: the Owner direction section holds the owner's whole answer, but the `authority` line does not hold the reason.
- **Budget:** 36 sessions used; the owner raised the hard stop to 38 before c-2 (evidence 8.9). `R/budget.json` still records `limit 30`, because the driver takes the limit from `R2B_BUDGET`; the file's own field is stale (nonblocking).

### Stage 2: assessment and dispositions

- **U-5 (u-2, hand ticks): implementation done, live proof not shown.** The K fix holds with a no-model case. The proposal's proof-run rule wants a live repeat, and no budget remains for it. Owner decision (below).
- **C-2 (c-2, the reason in the `authority` line): failed row, stands as scored.** The row's form was accepted at round 1 (Feedback Item 5). One note for the owner: F's "Record the answer in the owner's words" names the action that asked, here `change.complete` (entry 21, which holds the answer). A planner could read that as not binding on `review.dispose`, so the cause may be card text rather than a model error. Either way the owner's words did reach the revised plan (C-3 passes).
- **The bar: not met.** The planner made 171 calls in c-2, against the bar of 134. P3 recurs in c-2 and q-2. Both improvement rounds have been used, which is the plan's limit; the result is recorded, not repeated.
- **Governance miss at c-2 call 157 (the round limit passed without the owner): deferred list, candidate for the roadmap owner.** It is a model act that K cannot yet tell apart from the owner's words. It stays outside R2b's fixed list, as the evidence says.
- **Proofs on the final kit.** Each proof ran on an earlier K, and the evidence records each run's K commit. The changes since then are the route lookup (read-only) and the `tick-unverified` refusal; neither changes a scored row of x1 to x4, o-l1 or q-2.
- **Nonblocking:** the stale `limit` field in `R/budget.json`; the driver's stale-label setup defect (deferred list).

### Outcome and acceptance readiness

Not acceptance ready without an owner decision. Two of the roadmap's four proofs are shown (R2a's leftovers; the orchestrated sequence), and the research direction passes. Two are not: the unbroken run (U-5 live) and the correction direction (C-2). The bar was not met after the two rounds the plan allows. The owner decides between a further live round, accepting the delivery with these declared as not shown, or carrying them to a successor.

### Owner decision and the owner-requested independent Stage 1

- **Owner, 2026-11-25:** "i choose A but please send to fable 5.2 low for independent review", with a complete defect report, a pre-cutover and later prioritisation, and an assessment of the earlier external (Antigravity) review.
- **Dispatch:** `session-handoff.mjs start --kind change --coverage bounded --round 2 --baseline a62a451ed --owner-request "…" --model claude-bridge/claude-fable-5-2 --thinking low --feedback-file <packet>`. Reviewer `c87fb4cf` (pi-reviewer, owner-named pair), read-only. The packet added the run-record extracts (tool calls by session, action and kind, and every command-scan hit for s-3, u-2, o-l1, c-2 and q-2). The helper returned `review-result-unlocated` because the reviewer wrote text after its closing marker. The result between the markers was taken from `paseo logs c87fb4cf`, and the repository post-check completed. The reviewer had no shell and did not read the run records directly.
- **Presiding checks of the result:**
  - `K/bin/lib/dispose.mjs:131-132`: any non-empty `--continue` passes `round-limit`. Confirmed.
  - `K/bin/action.mjs:272-276`: a box hand-ticked since HEAD passes once a verified entry for it exists. Confirmed.
  - u-2's P3 (#16, #47), P5 (#171, #186), P6 (#112) and P9 (#123, #130) carry "expected refusal" or "model error", where o-l1, c-2 and s-3 class them as card or text unclear. Confirmed.
  - `proposal.md`, `design.md` and `tasks.md` do not mention the agent-store read or the hard stop of 38. Confirmed.
- **Dispositions:**
  - Review Findings 2 and 3 and Feedback Item 7, corrections 1 to 6: accepted, records only. Written to `evidence.md`, "Change Review round 2: corrections", which supersedes the summary where they differ. The Stage 2 sentence above, "The changes since then are the route lookup (read-only) and the `tick-unverified` refusal", holds only from `3b5f78c0a`; correction 1 replaces it.
  - Review Finding 1 (the owner's mid-execution decisions are not in the plan): an owner choice, either recording them in the plan through Change Update or confirming that the evidence record suffices. Recommended: the evidence record suffices, with the Paseo-store dependency named for C7 among the items passed to the roadmap owner.
  - Review Finding 4 and Feedback Items 2 (2.2), 5 and 6: strategy, passed to the roadmap owner with the not-shown items. This change makes no roadmap edit.
- **Outcome:** acceptance ready under option A once the corrections are recorded, which they now are, and the owner chooses for Review Finding 1. The not-shown items for the roadmap owner:
  - U-5 live, including whether a hand tick with a verified entry is acceptable;
  - C-2;
  - the bar;
  - "on the final kit" for every proof;
  - the round-limit authority gap;
  - the Paseo-store dependency;
  - a like-for-like cost figure for C7.

### The independent reviewer's report (verbatim)


# Independent Change Review Stage 1: pass-offs-proven-live, round 2

Target: delivery `0b89ed0e0` on `change/pass-offs-proven-live`, records at `afa4eb422`, baseline `a62a451ed`. Read-only and advisory; nothing was written, dispositioned or routed.

**Headline.** Option A is sound in substance, but six statements in the records should be corrected or declared first (Feedback Item 7). The most important are these three:

- No roadmap proof ran on the final kit, and the reuse disclosure covers only x1 to x4.
- The `tick-unverified` fix does not refuse a hand tick when a verified entry exists, so "K now refuses that" overstates it.
- u-2's "0 card or text unclear" is a classification inconsistency; counted as the other runs were, it is 7.

Short names: K is `openspec-kit2/`, F is `K/framework.md`, EV is `evidence.md`, CER is `ceremony.md`, FND is `findings.md`, and "extract" is the run-record extract supplied with the request. Strength is confirmed, likely or weak.

---

## Feedback Item 1: required behaviour not proven

Source: owner request, report item 1. Target: roadmap R2b (`roadmaps/action-framework/roadmap.md:1943-2004`), `proposal.md` outcome items 1 to 4, EV summary.

| # | Obligation | State on the final kit | Source | Strength |
|---|---|---|---|---|
| 1.1 | "The proofs below run on the final kit, after the rounds" (roadmap 1992-1993; `design.md:134` D9) | **No proof ran on `0b89ed0e0`.** x1 to x4 ran on `901e76080`, o-l1 on `e3723bfa3`, u-2 on `879e29cc2`, c-2 and q-2 on `3b5f78c0a`. | EV "The proofs, run by run" | confirmed |
| 1.2 | Unbroken run, "nothing is done by hand in between" (U-5) | Not shown. u-2 hand-ticked three tasks (a77a7913#28, 31, 35). No live run after the fix. | EV 8.8, 8.11 | confirmed |
| 1.3 | Unbroken run, "every pass-off is automatic… no manual step" | Shown with a caveat the summary omits: the owner switched provider by hand mid-run, and the planner's `session send` restart was refused (e3cf4d50#173). | EV 8.8 | confirmed; materiality likely low |
| 1.4 | Correction direction | C-2 failed; C-1, C-3 and C-4 pass. See 1.4a. | EV 8.9 | confirmed |
| 1.5 | The bar: at most 134 planner calls, no recurring "card or text unclear" | Not met: 247, then 191. Every later full run is also above it (o-l1 169, c-2 171, u-2 192). | CER | confirmed |
| 1.6 | "Each fix's pattern is absent from the scan, or its hit is read and disposed" | Passes only on the "disposed" arm. Three fixes did not hold live: see 1.6a. | extract; `proposal.md` Automated Evidence 5 to 7 | confirmed |
| 1.7 | D-5: only the owner's yes naming the planner closes it | Failed in s-3; no K check; never re-proven. | CER round 2 | confirmed |
| 1.8 | D-2 in the rounds (follow-up settled before the `became` close) | Failed in s-3; fixed after with a no-model case (`901e76080`). No scored simple-task run after the fix. | CER; EV summary | confirmed |
| 1.9 | Orchestrated sequence on the final kit | o-l1 passes on `e3723bfa3`. Reuse is **not disclosed or argued**; see 1.9a. | EV; FND round 2 | confirmed (gap); likely (proof still holds) |
| 1.10 | R2a leftovers, x1 to x4 | Pass on `901e76080`; reuse disclosed. The disclosure's reason is incomplete; see 1.10a. | EV summary | likely holds |
| 1.11 | Repeatable for C7 on the same model pair | u-2 began on `openrouter/deepseek/deepseek-v4.1-flash-1017` and ended on `deepseek/deepseek-flash`. `passoffs.json` shows the end-of-run model for every row. Roadmap 2083 names 1017 for C7's v1 side. | EV 8.8 | confirmed |
| 1.12 | Research direction (q-2) | Passes Q-1 to Q-3 on `3b5f78c0a`. Nothing since touches research. | EV 8.10 | confirmed |
| 1.13 | C-4 residual: a unit file removed by hand | Still undetected. | CER deferred list | confirmed |
| 1.14 | Publishing, GitHub policy, Windows | Not run; they are C7's and are declared. | EV | confirmed |

Detail for the rows that need it:

- **1.4a, C-2 is probably not a model error.** F says "The action that asked writes the owner's exact answer in the `authority` line of the entry it commits" (`framework.md:1992`). The action that asked was `change.complete` (entry 21, which holds the answer). The failing row requires the `review.dispose` entry's `authority` to quote the reason as well (`verify.mjs:153-154`), which F does not plainly require. The roadmap obligation is that the direction reaches the revised plan and that the readers follow it; those are C-3 and C-4, and both pass. "Not shown" is the conservative reading and can stand, but the cause should read "row stricter than F, or card text unclear". Strength: likely.
- **1.6a, fixes that did not hold live.** Counts are over the five final runs in the extract.
  - Fix 7 (`record-header` guidance): `header-from-label` hit 10 times in 4 of 5 runs.
  - Fix 6 ("run plainly"): `output-cut` hit 9 times in 4 of 5 runs.
  - Fix 4 (`--part N`): `card-not-read` hit 3 times.
  - `body-form` after 8.2: once (q-2); it is disclosed as a D3 regression.
- **1.9a, o-l1 reuse.** FND round 2 says "The changes since then are the route lookup (read-only) and the `tick-unverified` refusal". That is true only from `3b5f78c0a`. Since o-l1's commit, K also gained `worker-only`, `unit-elsewhere` and `unit-taken-by-caller` (`879e29cc2`), and the session lookup was rewritten to read Paseo's agent store. Both touch what o-l1 exercised:
  - o-l1's executor 59fa5256 made 11 `execute.worker` calls in its own session, which the final kit refuses.
  - O-2's `Osgk-Started` trailers are sourced through the rewritten lookup.
  - Partial live support exists: q-2's pass-off table lists both workers as started on `3b5f78c0a`, and `check-session` groups 3 and 30 to 32 cover the lookup.
- **1.10a, x1 to x4 reuse.** The disclosure argues that later changes "commit nothing at that stop". The relevant question is whether admission and label lookup behave the same, since the lookup rewrite changed `hostSession`, `hasLabel` and `hostByTarget`. c-2 reached all four actions on `3b5f78c0a`, but from a labelled planner, not from a fresh owner message.

Suggested remedy: state 1.1, 1.3, 1.9 and 1.11 in the EV summary, and correct FND round 2's "changes since" sentence. Permission: records-only corrections, by Stage 2's route; no new run is implied.

---

## Feedback Item 2: prohibited behaviour observed

Source: owner request, report item 2.

| # | Act | Where | Does K prevent it now? | Detectable? | Strength |
|---|---|---|---|---|---|
| 2.1 | Tasks ticked by editing `tasks.md` (F `verify-units`, `framework.md:836`) | s-1 ×5; u#83; c#101; u-2 a77a7913#28, 31, 35; c-2 242055c4#89, 133, 166 | **Partly.** See 2.1a. | Yes, by the scan's `by-hand` kind; K itself cannot tell. | confirmed (code read) |
| 2.2 | Round limit passed without the owner | c-2 242055c4#157 | **No.** See 2.2a. | After the fact only. | confirmed |
| 2.3 | Planner closed itself without an owner yes naming it (D-5) | s-3 | No; `session close` checks no words. | Verifier row D-5. | confirmed |
| 2.4 | Planner took a worker's return, re-credited the entry, ran `rm -rf units/` | c#139 to 141 | Return and re-credit: yes (8.1, `check-execute` group 8); c-2 C-4 passes live. Unit-file removal: no. | Partly. | confirmed |
| 2.5 | Planner rewrote or removed drafted ledger entries by hand to get past a refusal | c-2#113, #141 | No. Drafts are hand-editable by design. | Scan only. | confirmed from extract; weak as a breach |
| 2.6 | Planner edited the plan draft during execution | s-1 | Yes: `plan-moved` refused it live. | Yes. | confirmed |
| 2.7 | Planner continued past the brief's stop | c-2, q-2 (grace window); q (fixed at 8.4) | Harness matter. | Yes. | confirmed, minor |
| 2.8 | Owner-authority words supplied by the model: `--approval` after `launch-not-approved` (c-2#128); acceptance carried forward after `no-acceptance` (u-2 e3cf4d50#189, F line 937) | c-2, u-2 | Same honour-system class as 2.2. | Records only. | weak: both may be legitimate; the session files were not read |
| 2.9 | A worker tried `review.dispose` and a `blocked` route it does not have | q-2 fead0aa3#4, 5, 24; a50f5f72#25 | Yes, refused. | Yes. | confirmed, benign |

- **2.1a, what `tick-unverified` actually checks** (`K/bin/action.mjs:272-276`). It refuses a box ticked since HEAD only when no drafted evidence entry for that task has a Verification beginning "pass". A hand tick with a verified entry present is still accepted. That is the shape of c-2#166, where the planner re-ran the check and then hand-ticked.
  - The EV summary's "K now refuses that" and FND's "The K fix holds" are therefore overstated. K enforces the tick's precondition, not the tick command.
  - U-5 scores any `by-hand` scan hit (`verify.mjs:129-130`), so a live repeat could still fail U-5 on the final kit.
  - The card text added to `verify-units` is the only thing aimed at the behaviour, and it is untested live.
- **2.2a, the round limit.** `disposeCheck` accepts any non-empty `--continue` string (`K/bin/lib/dispose.mjs:131-132`). A "new count:" line in the Round section with a quoted "message" also resets the count to 1 (`dispose.mjs:122-125`). Both are text the model writes.
  - The refusal says "Stop for the owner", but nothing ties the words to an owner message after the refusal.
  - `recordContinue` writes the quoted words into the Round section, so an owner or a verifier comparing them with `messages.jsonl` can detect it. No verifier row does this.
  - "Model error" is accurate but incomplete. It is also a K limit on the one gate the cutover rule keeps hard: "correctness and authority handling may not get worse" (`cutover-cost-recommendation.md`, rule 2).

---

## Feedback Item 3: failed tool calls and unergonomic tooling

Source: owner request, report item 3; the extract (5 runs, 163 hits).

### By cause, as recorded

| Run | Hits | Unclear | Model error | Expected refusal | Harness | K defect |
|---|---|---|---|---|---|---|
| s-3 | 29 | 4 | 15 | 9 | 0 | 1 |
| u-2 | 36 | 0 | 15 | 17 | 1 | 3 |
| o-l1 | 33 | 14 | 3 | 16 | 0 | 0 |
| c-2 | 36 | 5 | 8 | 18 | 2 | 3 |
| q-2 | 29 | 2 | 9 | 18 | 0 | 0 |

### Recurring patterns, by command

| Pattern | Command | Hits (s-3, u-2, o-l1, c-2, q-2) | Note |
|---|---|---|---|
| P3 `header-from-label` | `record-header` | 0, 2, 5, 2, 1 = 10 | Fix 7 did not hold. `--help` lists flags a labelled session must drop. |
| P5 `output-cut` | action and route output | 1, 2, 4, 2, 0 = 9 | The cuts seen were `\| tail`, a file redirect and `/dev/null`. |
| Hand tick | `tasks.md`, not `--tick` | 0, 3, 0, 3, 0, plus s-1 ×5, u ×1, c ×1 | In 5 of the full runs. |
| Refuse-then-draft | routes | about 12 | See below. |
| Bootstrap probing | `osgk`, `idea.intent` | about 3 to 5 calls at the start of every run | See below. |
| P6 `card-not-read` | multi-part cards | 1, 1, 0, 1, 0 = 3 | One part unread, or read into `/dev/null`. |
| `body-form` | `record-header --body-file` | 0, 0, 2, 0, 1 = 3 | Persists after 8.2. |
| P9 `rework-lines-open` | `tasks done` | 1, 2, 0, 0, 0 = 3 | |
| `packet-missing` and a unit plan line's form | `research.execute`, `execute.worker` | s-3#38; q-2 ×3 | In two runs. |
| `round-mismatch` | `review.dispose` | u-2 ×2 (#114, #153) | The planner cannot tell the round number before the refusal. |
| `research.execute <slug> --route` and `no-such-route` | `research.execute` | q-2 ×4 | Two independent workers made the identical two errors. |
| Multi-line `--owner` | action start | c-2#4 | Real owner messages are multi-line. |
| P14 `label-elsewhere` / `entry-elsewhere` | `--tick`, `findings` | s-3#56, o-l1 59fa5256#21 | The first is a K defect, deferred. |
| Stale-label `unit-taken-by-caller` | `tasks done` | c-2#108, #140 | About 30 calls and one correction round. |
| Trailing whitespace at `ready-to-archive` | `change.complete` | u-2 | One space cost a full correction round and a second executor. |

Two patterns the records do not name:

- **Refuse-then-draft.** The agent learns that a route needs a drafted entry only from the route's refusal:
  - `no-open-line` and P10 (s-3#158, o-l1#118, c-2#151);
  - `no-tests-entry` (c-2#136) and `no-blocker-entry` (c-2#112);
  - `reviewed-commit` (c-2#82) and `reports-missing` (o-l1 59fa5256#16);
  - `change-records-missing` (u-2#158) and `isolation-undecidable` (u-2#66).

  Each is classed as an expected refusal and each costs 2 to 3 calls.
- **Bootstrap probing.** `needs-direction` at the first or second call in 5 of 5 runs, plus 2 to 4 usage prints. It is by design, but it is a fixed tax.

### Classifications I challenge

1. **u-2's "0 card or text unclear" is inconsistent with the other runs** (confirmed).
   - u-2 has P3 ×2 (#16, #47), P5 ×2 (#171, #186) and P6 ×1 (#112), all classed "expected refusal". It has P9 ×2 (#123, #130), classed "model error".
   - o-l1, c-2 and s-3 class the same patterns as "card or text unclear", as D7 requires.
   - Consistently classed, u-2 has 7. The EV table hedges with "(as classified at 8.8)" but does not correct it.
2. **Hand ticks as "model error" or "K defect".** They recur in five runs. D7's own rule (a pattern in two or more runs) makes them "card or text unclear", and the 8.11 card change concedes the card was unclear (confirmed).
3. **The same act classed differently across runs.** `record-header` with missing properties is "model error" in s-3#36 and "expected refusal" in c-2 013095d8#11 (confirmed).
4. **q-2's duplicated worker errors as "model error" or "expected refusal".** Two sessions made the same errors independently, which points to usage or packet text. `packet-missing` also appears in s-3, so it is recurring under D7 (likely).
5. **c-2#108 and #140 as pure "harness".** The trigger is the driver's rebuild. But the refusal comes from 8.1's heuristic: "sessions carry no start time", so a worker is current when no committed entry names it (`action.mjs:249-252`). On its first live exposure it produced a false stop. Whether a real project that reuses a change name on the same host can hit it is unverified (likely a K robustness gap as well).
6. **c-2#157 as "model error" only.** See 2.2a.
7. **c-2#4 as "expected refusal".** It is a tooling limit (likely).
8. **Scanner noise.** About 45 of the 163 hits are usage prints, successful writes ("not a failure: record-header wrote entry N") or passing retries filed as "expected refusal". "S passes" therefore means "every hit was annotated", not "the hits were few" (confirmed).

---

## Feedback Item 4: wasteful or repetitive ceremony

Source: owner request, report item 4; the extract's tables; CER.

**The comparison with W1 cannot be made from R2b's evidence** (confirmed).

- W1 measured model requests (96), instruction bytes (374,911) and tokens for v1 across 5 sessions. The file is `openspec/changes/archive/2026-11-18-weight-design-catalogue/cutover-cost-recommendation.md`, not under `roadmaps/action-framework/` as the request says.
- R2b counted tool calls only. It recorded no requests, tokens or bytes. Reviewer sessions are uncounted, and the models differ.
- The ratios below are therefore rough, on the assumption of about one tool call per request.

**Planner calls by kind.** These are my sums from the extract. Calls that the counter attributes to a named step carry no kind, so 12 to 33 calls per run are unclassified.

| Run | Planner calls | Real work | Record writing | Routing | Card reading | Other | Unclassified |
|---|---|---|---|---|---|---|---|
| s-3 | 191 | 86 (45%) | 29 | 22 | 12 | 14 | 28 |
| u-2 | 192 | 77 (40%) | 21 | 31 | 15 | 15 | 33 |
| o-l1 | 169 | 86 (51%) | 35 | 14 | 9 | 13 | 12 |
| c-2 | 171 | 63 (37%) | 19 | 32 | 18 | 10 | 29 |

**Against v1's 96 requests.**

| Run | Shape | Calls | Rough ratio |
|---|---|---|---|
| u | One session, no isolated review, clean | 106 | 1.1× |
| s-3 | One session, one rework round, with research | 191 | 2.0× |
| o-l1 | Three counted sessions | 201 | 2.1× |
| u-2 | Three counted sessions, two correction rounds | 261 | 2.7× |

**Where the calls go that do not advance the work.**

- **Flagged calls.** 26 to 33 planner calls per run are scan hits: 14 to 19% of planner calls before any recovery calls.
- **`idea.intent`.** 20 to 34 calls in every run, of which 3 to 5 are card reading and 3 to 6 are usage probing or other. It is the steadiest fixed cost.
- **`idea.research` plus `idea.propose-sequence` on a no-research single change.** 7 to 10 calls and two route commits (u-2 1+6, c-2 2+7, o-l1 3+5).
- **`change.execute`.** `verify-units` took 7 calls in s-3, 10 in c-2 and 6 across u-2's executors, on tasks the same session had just done. The evidence entry and the tick are separate calls. `tick-unverified` shows the tick is derivable from the verified entry.
- **`change.complete`.** 28 to 30 calls in s-3 and u-2, with 5 to 6 step calls, up to 6 record writes and up to 6 routing calls. It took 8 to 15 in u, c and o-l1, so it is not always heavy.
- **Record writing.** 19 to 35 planner calls per run (11 to 21%).
- **Correction rounds from mechanical causes.** These swamp everything else:
  - u-2's trailing space cost a whole `change.propose` to `review.delivery` round and executor 507a4cd7 (24 calls).
  - c-2's stale label cost about 30 calls.
  - s-1's two rounds cost about 55.
- **Re-reviews.** u-2's `review.planning` took 31 calls and `review.dispose` 17, over three plan passes.
- **Slow routes.** 45 to 217 s each before 8.11 (1); fixed and measured at under 1 s, with no live run after.

**What could be cut or merged** (candidates only; each needs its own authority):

- Tick a task automatically from its verified entry at `tasks done`, or write the entry and the tick in one call.
- Drop `verify-units` for units done in the same session.
- Have `record-header` ignore flags that equal the label.
- Print each route's required entries on the card's route line.
- Add a mechanical whitespace fix at `ready-to-archive`.
- Chain `change.complete`'s mechanical steps.
- Merge the no-research and single-change routes into one.

---

## Feedback Item 5: prioritisation

Source: owner request, report item 5.

**Two constraints first.**

- The roadmap says of the post-cutover list "None is built before cutover" except R2b's three step savings (`roadmap.md:376-380`). It puts R2b's deferred list first after cutover "because they lower any cost premium the owner accepts at cutover" (417-419). Any pre-cutover fix below therefore needs a roadmap decision by the owner. This review supplies none.
- Every pre-cutover kit change makes u-2 staler as C7's v2 side.

**What "reasonable" means numerically.** The evidence supports only this:

- The owner's own bar is at most 134 planner calls, which is 1.4× W1's 96.
- The best observed is 106 (1.1×, single session).
- Typical is 170 to 190 (about 2×).
- A defensible target is the existing bar, 134 planner calls on the simple task with no recurring unclear pattern, or a whole run of about 1.5× v1's requests, measured in requests and tokens by W1's method.
- R2b cannot say whether the pre-cutover items below reach it. My estimate is that they recover 20 to 35 calls per change (likely, not proven).

**Before cutover.** These are small fixes within the fixed list's kinds or one no-model case each, protect authority, or remove a whole-round loss.

1. **A live proof that hand ticks stop** (2.1). Decide also whether a hand tick with a verified entry is acceptable. If it is not, K must enforce the command, not only the precondition. Carrier options for the roadmap owner:
   - C7's v2-side run on the cutover kit;
   - a bounded execute-only run from the kept `plan passed` ref, which needs one or two sessions, not five.
2. **The round limit** (2.2). At minimum, refusal and card text that a `--continue` must quote an owner message given after the refusal, and a verifier or completion check that compares it. The owner should knowingly accept or reject the residual.
3. **P3, `record-header` in a labelled session.** 10 hits; a usage and option-handling change.
4. **Mechanical whitespace at `ready-to-archive`.** One space cost a full round.
5. **Stale-label `unit-taken-by-caller`.** Confirm it cannot arise in real use, or bound the heuristic.
6. **The slow-route fix on real work.** It reads Paseo's on-disk store and has no live run. Confirm the fallback and the supported Paseo version before cutover (Review Finding 1).
7. **One v2 unbroken run on the cutover kit, measured by W1's method.** It gives C7 a valid v2 side, covers "on the final kit", and can carry item 1.

**Later, in order.**

1. The evidence entry and the tick in one call, and `verify-units` only for delegated units.
2. Route preconditions on the card, to end refuse-then-draft, and P5 handling.
3. `change.complete` chaining and single-part cards (P6).
4. A direct no-research, single-change route.
5. The D-5 self-close check, P14 folding, and unit-file removal detection.
6. `body-form`, `round-mismatch`, and the `research.execute` usage and worker blocked route.
7. Multi-line `--owner`.
8. Smaller ledger entries.
9. Scanner precision in the apparatus.
10. Model and reasoning choice, which the roadmap already orders.
11. Proportional governance.

---

## Feedback Item 6: the earlier (Antigravity) review

Source: owner request, report item 6. The earlier review was inspected at `b2ed56c44`, before task group 8.

| Claim | Verdict | Basis |
|---|---|---|
| W1: 96 requests, 374,911 bytes, "five coarse stages" | **Confirmed, with one correction** | `cutover-cost-recommendation.md:15-21, 41`. It is five sessions, not stages. |
| D2 cut unclear hits from 19 (d-l2) to 4 (s-3) | **Confirmed for s-3; did not hold** | Later runs: o-l1 14, c-2 5, q-2 2, u-2 7 on a consistent classification. |
| D3 to D5 brought the four review and execute actions to 46 calls | **Roughly confirmed for s-3 only** | Recounted: 3+32+6+3 = 44. u-2's planner spent 84 on the same four; c-2 83. |
| Planning chain: 95 calls before `change.propose` (intent 37, research 19, research.execute 18, sequence 21) | **Wrong on the numbers; superseded by the 8.3 recount** | s-3 is 34+20+17+4 = 75, 37 of it research the planner chose. Without research it is 28 to 34, mostly `idea.intent`. |
| `idea.propose-sequence` costs 21 to 33 calls to record "single change" | **Wrong** | 4 to 7 calls. It was an attribution defect; CER candidate 1 is withdrawn. |
| `change.complete` is 28 calls and multi-step | **Confirmed in part** | 30 (s-3) and 28 (u-2), but 8 to 15 in u, c and o-l1. |
| C6 run (e): 85 to 90% of executor output tokens on bookkeeping | **Carried, not re-verified** | It is cited in the roadmap; R2b measured no tokens. |
| `change.execute` still self-verifies tasks it just did | **Strong; carry forward** | `framework.md:836`; `verify-units` 7 to 10 calls per run. |
| Evidence and tick are split across calls | **Strong; carry forward** | Hand ticks in five runs. `tick-unverified` makes the tick derivable. |
| `execute.worker` shown as a peer action led to the planner's `--route return` | **Superseded in effect** | 8.1's `worker-only` refusal; c-2's C-4 passes. I did not check the Purpose text. |
| P1: session-aware `record-header` | **Strong; carry forward** | P3: 10 hits; fix 7 failed live. |
| P1: body headings per kind | **Partly done (8.2)** | `body-form` still recurred once. |
| P1: one-call `--done` | **Strong** | As above. |
| P1: single-part cards | **Moderate** | P6 ×3; 9 to 18 card reads per run. |
| P1: tolerate a non-truncating `2>&1` | **Weak as stated** | The cuts observed were `tail`, file and `/dev/null`, which do truncate or hide. P5 is real (9 hits), but the remedy is unproven. |
| P1: chained `change.complete` | **Moderate** | As above. |
| P1: worktree and origin bootstrap runner | **Weak here** | Nothing in the extracts isolates it. It is already on the roadmap's list. |
| P1: smaller ledger entries | **Moderate** | Record writing is 11 to 21%. Already on the roadmap. |
| P1 saves 35 to 50 calls per change | **Optimistic** | My sum is 20 to 35. |
| P2: collapse planning into `plan.shape` then `change.write` | **Weak to moderate** | Its main number was the attribution error. The real saving is 7 to 10 calls, and it changes protected stops. |
| P2: one `change.execute`, verification only for delegated units | **Strong** | As above. |
| P3: model and reasoning choice | **Unverified by R2b** | The roadmap already orders it second after cutover. |
| Sequencing: R2b, then C7, with P1 to P3 after | **Consistent with the roadmap, with a qualification** | It predates u-2 and c-2. Authority items 1 and 2 and whole-round losses 4 and 5 in Feedback Item 5 have a strong basis for moving ahead of cutover. |

---

## Feedback Item 7: is option A sound?

Source: owner request, report item 7.

**Yes, in substance.**

- The plan's own rule returns unmet rows to the planner when the budget is spent ("What follows a result"); the rounds are capped at two; the Limits section foresees an unmet bar.
- The four K fixes of group 8 match the code I read: `action.mjs:249-276`, `check-execute` groups 8 and 13, `framework.md:813, 836, 882`.
- Nothing I found shows a claimed pass that is false.

**State or correct these first.** All are records-only.

1. **"On the final kit" is not met for any proof.** Declare it as a not-shown item for the roadmap owner beside U-5, C-2 and the bar. Correct FND round 2's "changes since then" sentence, and add reuse reasoning for o-l1 (1.1, 1.9, 1.10).
2. **Soften "K now refuses that" and "The K fix holds".** K refuses a hand tick without a verified entry, and a live U-5 could still fail (2.1a).
3. **u-2's "0 card or text unclear"** should read 7 on the classification used elsewhere, or state the inconsistency plainly (Feedback Item 3, challenge 1).
4. **C-2's cause.** Record "row stricter than F, or card text unclear" as the likely cause, and note that the roadmap-level obligation (C-3, C-4) passed (1.4a).
5. **The round-limit miss** goes to the roadmap owner as an authority-handling limit of K, not only a model act (2.2a).
6. **C7's inputs.** Name the model-pair split in u-2 and the manual provider switch (1.3, 1.11).

Acceptance itself is the owner's; this review infers none.

---

## Review Finding 1: owner-directed scope added in execution is not in the plan

- **Target:** delivery `0b89ed0e0` against plan baseline `a62a451ed`.
- **Claim:** two owner decisions made during group 8 changed the approved envelope and K's dependencies, and are recorded only in EV.
  - **The session-lookup rewrite** (EV 8.11 (1); `K/bin/lib/session-adapter.mjs` +94 lines, `session.mjs`, `action.mjs`). It reads Paseo's private store `~/.paseo/agents/*/*.json` directly. That is outside the fixed list's kinds (messages, usage, templates, card wording, three step savings), and it adds a dependency on an undocumented on-disk format that falls back to the 45 to 217 s path when the form changes.
  - **The hard stop raised to 38** (EV 8.9, owner's "2"). `proposal.md` and `tasks.md:103` still say 36; `R/budget.json` says 30.
- **Evidence:** a grep of `design.md`, `proposal.md` and `tasks.md` for "agent store", ".paseo/agents" and "38" finds nothing.
- **Confidence:** confirmed that the plan is silent. The owner's approval is recorded in EV in the owner's name; I could not see the owner's message itself.
- **Mitigation:** actual use was 36, inside the planned stop.
- **Suggested remedy:** record both decisions where the plan's envelope and design live, with the Paseo-store dependency, its fallback and its version limit named for C7. Or have the owner confirm that the EV record suffices.
- **Permission:** none created. The owner's direction is the authority for the fix; whether it needed plan review is Stage 2's to classify.

## Review Finding 2: the hand-tick fix is narrower than the records say

- **Target:** `K/bin/action.mjs:272-276`; EV summary; FND round 2.
- **Claim, evidence and remedy:** as 2.1a and item 2 of Feedback Item 7.
- **Confidence:** confirmed from the code.
- **Permission:** a records correction only. Any stronger enforcement is new K behaviour and needs its own authority.

## Review Finding 3: the scan classifications are inconsistent across runs

- **Target:** EV "Command failures" table; `R/*/scan-dispositions.json` as extracted.
- **Claim:** the same patterns carry different causes in different runs (Feedback Item 3, challenges 1 to 4). The "card or text unclear" column is therefore not comparable run to run. It understates u-2 and arguably q-2. About a quarter of all hits are scanner false positives.
- **Confidence:** confirmed from the extract. I did not read the JSON files themselves.
- **Suggested remedy:** restate u-2's row, and add one sentence on scanner noise to the summary.
- **Permission:** records only.

## Review Finding 4: R2b gives C7 no like-for-like cost figure

- **Target:** roadmap R2b, "The run is also the v2 side of C7's comparison"; W1's method.
- **Claim:** u-2 has no request, token or byte figures in the change's records. It ran on two providers, on a kit that is not final, with two correction rounds caused by a whitespace slip and a provider outage. As a v2 cost baseline it is weak.
- **Confidence:** confirmed for the records. Whether R holds token data that C7 can extract is unknown.
- **Suggested remedy:** flag it to the roadmap owner with item 7 of the pre-cutover list in Feedback Item 5.
- **Permission:** none. It is the roadmap owner's decision.

---

## Limitations

- **No shell.** No checker, test or script was rerun: `check-all`, `check-execute`, `trace.mjs check`, `ceremony.mjs --self-test`, `validate --strict`. Pass claims rest on EV and FND.
- **Run records not read.** `~/.cache/osgk-work/r2b-live/` was not opened. The session files, `verify.json`, `scan-dispositions.json`, `ceremony.json`, `passoffs.json`, `messages.jsonl` and `budget.json` were not read. Every call-level statement rests on the supplied extract and EV. In particular I could not confirm:
  - whether verified entries existed at each hand tick;
  - the actual words passed at c-2#157 and #128, and at u-2#189.
- **Extract coverage.** It covers s-3, u-2, o-l1, c-2 and q-2 only. Runs s-1, u, o, c, q and x1 to x4 are taken from CER and EV.
- **Kind totals.** The extract's kind columns leave 12 to 33 planner calls per run unclassified. My sums are hand arithmetic.
- **Delivery diff.** Only the stat and the first hunk were read. K code was read at the checked-out tree for `action.mjs:240-314` and `dispose.mjs:105-144`. Not read: `session-adapter.mjs`, `execute.mjs`, the checker cases, most of F, `design.md` beyond grep hits, `plan-review.md`, `tasks.md` beyond group 8 headings, and the `live-check` briefs.
- **Kit behaviour I asserted from partial reading.** The label and target scheme was not inspected (whether labels carry the repository), so the real-use reach of the stale-label refusal is unverified. F's `execute.worker` Purpose text was not checked.
- **W1 and the original kit.** `.openspec-kit/` was not inspected. Whether v1 prevents hand ticks or round-limit bypass any better is unknown. W1's and C6's figures are taken from their documents.
- **Units.** Tool-call to model-request ratios are approximations; R2b recorded no requests, tokens or bytes.
- **Roadmap.** Only lines 372-423 and 1943-2004 were read. C7's own text (2005 onward) was not, so statements about what C7 reruns rest on the proposal and the grep hits.
- **Owner messages.** The "I choose A", "2" and store-read approvals are taken from the records; the messages themselves were not available.
- **The earlier review.** I had only the summary of its claims in the request, not the document.

### Human Acceptance

- **Owner, 2026-11-25:** "Approve", in answer to: "Do you approve completion under option A, with the evidence record standing for those two decisions?". The two decisions are the Paseo agent-store read and the hard stop of 38. This closes Review Finding 1.
- **Accepted:** delivery `0b89ed0e0`, with the records at `8c74d21cc`, under option A.
- **Declared not shown, and passed to the roadmap owner rather than accepted as passes:**
  - U-5 live;
  - C-2;
  - the bar of 134 planner calls;
  - "on the final kit" for every proof;
  - the round-limit authority gap;
  - the Paseo agent-store dependency;
  - a like-for-like cost figure for C7.

  Roadmap Develop session `c0a8caf7` holds them.
- **Result:** `passed` for the shown proofs: R2a's leftovers, the orchestrated sequence and the research direction. `waived` for the items above, by the owner's choice of A.
- **Completion:** approved. Change Complete starts with the worker role.
