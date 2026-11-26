# Plan Review: cutover-proof

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in planner session `2b11c179` (marked planner), on the plan checkpoint `3a685a79c` (`initiate: cutover-proof plan (roadmap item C7a)`).
- **Placement:** branch `change/cutover-proof` in worktree `~/.paseo/worktrees/2zzjpg1o/cutover-proof`; trusted base `042cc01b2` (`git merge-base HEAD main`); tip `3a685a79c`; clean.
- **Complete-plan readiness:** `openspec status` reports `isPlanningComplete: true` (proposal, design and tasks done; specs skipped by `skip_specs: true`). `openspec validate cutover-proof --strict` is valid. Relative links resolve. The staged whitespace check against the base was clean.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change cutover-proof --target-ref main` returned `passed`, spec combination `passed`, no whitespace finding, no paths.
- **Round count:** round 1 of the first count.
- **Coverage:** `new` (first complete plan).
- **Rigor:** Deep. The plan changes authority checks (the round limit, the planner's self-close, the `authority` line), creates and deletes a GitHub repository, and runs a controlled scored experiment with paid model calls.
- **Stage 1 route:** isolated read-only Stage 1 (automatic, `new`, Deep), on the `stage-1-plan-review` role from the change overlay: `claude-bridge/claude-fable-5-2`, low (owner's override).

### Stage 1 result

- **Reviewer:** isolated `pi-reviewer` session `68b6c383-fd61-4251-be59-21eed2163136` on `claude-bridge/claude-fable-5-2`, low (requested and observed the same), at `90d8b2dc3`. Validation: markers and Limitations found, 15,330 bytes, no problems. Repository post-check `completed`. Usable.
- **Result:** nine Review Findings, quoted by number below; the full text stays in the helper result of this session. The reviewer's Limitations: owner words, commands, git identity, predecessor records, F in full, Pi's fields and v1's behaviour under the brief were not checked.

### Stage 2

The planner checked each finding against the source before deciding.

| Finding | Checked | Disposition | Correction |
| --- | --- | --- | --- |
| 1. D1's reader counts kit messages as the owner's | `HOLD` (`session-adapter.mjs:310`) and `PACKET_START = '[osgk session '` (`pi/session-store.js:19`) are user-role messages the kit sends. Confirmed. | Accept. Bounded. | D1 defines an owner message: a user message that is not the hold message and does not begin `[osgk session `. A quote found only in kit text is refused. Cases added to tasks 2.1 to 2.3. |
| 2. D1's `after` bound moves on any later mention | Confirmed by D1's wording. | Accept. Bounded. | The bound is the tool result of the `review.dispose` route call for this change that printed the refusal, stated the same way in proposal and design. A case with a later mention. |
| 3. No fallback when a one-part card is still cut | `isReady` tests only that `ready` exists; `--part n` reprints the same output. Confirmed. | Accept. Bounded. | One part only when `ready` names the handler's version; `--part <n>` on a one-part card prints today's parts; the handler limit leaves room above the largest budget. Cases for a marker without the handler and an over-limit card. |
| 4. The early live check need not touch a card | Confirmed by task 1.6's wording. | Accept. Bounded. | Task 1.6 starts an action whose card is over 51,200 bytes and shows the card check passing on the record. |
| 5. No rule for a run that does not reach the archive | Confirmed. | Accept. Bounded (the owner still decides; this states what the comparison reports). | A run that hits its time limit ends `timed-out`, one that reaches the session budget `budget-reached`; when either side is not archived, cost is "not comparable" and the promotion rule "not shown". Frozen in `comparison.md`. |
| 6. D12 step 6 has no owner words naming P's branch | `ownerNames` needs the branch as a whole word. Confirmed. | Accept. Bounded. | The release string is fixed in the plan as labelled test input for the synthetic project P, recorded in evidence as test input, not as an owner decision. |
| 7. D8's extension handler goes beyond "commands, messages and card wording" | The confirmed preview (planner session `a5f5f621`, Pi `01a2147a`) said "Only `openspec-kit2/`'s commands, messages and card wording change" and did not mention the extension. Eight of the thirteen cards' budgets are over Pi's 50 KiB (`K/docs/card-weight.md`, "The budget"). | **Owner decision.** Protected meaning: the confirmed boundary. | Asked of the owner (below). Either answer narrows the handler, if kept, to card output (`./osgk <action>` and `--part`), and records Pi's fields in `K/docs/card-weight.md`. |
| 8. The Documentation Plan omits F for D4, D5, D7 and D9 | F names `record-header`'s usage (`framework.md` §`record-header`, the "One call" lines); no F text names `unit-file` or `label-elsewhere`. | Accept. Bounded. | The plan names F's passage for D7 and D9, and states that F gains one sentence each for D4's refusal and D5's fold, or why none is needed, after the executor locates them. |
| 9. Two planner sessions named | This session (`2b11c179`) was launched from planner session `a5f5f621` by the session helper for Change Initiate; the owner's confirmations are in `a5f5f621`. | Accept. Bounded (wording). | One sentence in the proposal's confirmed-meaning section. |

**Route.** Findings 1 to 6, 8 and 9 go to Change Update in this session as one bounded correction, together with the owner's answer to Finding 7. Expected coverage of the next round: `bounded`. The plan is not stable.

**Owner question (Finding 7).** Asked in this session after this record's checkpoint.

### Finding 7: the history of card delivery

The owner answered the question with: "We had already done in depth testing and analysis to determine the optimal card delivery mechanism and landed on multi part as a result of that work. I'm concerned about revisiting that decision unless there is new evidence or capabilities that we did not have then. Please review the history of this issue and come back with next steps." The planner reviewed the history:

- **C3b** (`planning-action-commands`, `evidence.md`, task 7.4): a 113 KB card printed in one tool result was refused by the bridge. Parts of at most 40,000 bytes each arrived whole. `K/docs/harness-adapters.md` (Pi, "An action command") still says so.
- **W3** (`2026-11-20-card-delivery-design`, design D13): a live comparison of four delivery designs, among them `harness`, in which the kit's Pi extension sent the rules. The owner chose parts, with the standing line and the refusal ("Approve", 2026-11-20). `harness` was rejected because it was Pi-only and showed no gain over parts that two runs could see. The extension went back to "stores only, as before". Claude Code's part size was left open.
- **R2b** (`findings.md`, "Recurring patterns"; `evidence.md` 5.2): `card-not-read` hit 3 times in five runs, and each time the next call passed. R2b found no message or card wording change that would prevent the first call. The `output-cut` hits (9 to 12) were pipes, a redirect to a file and `/dev/null`; they are not caused by parts.
- **The roadmap line** "a card arrives in one part" was added to O1 in `6b09f5a8d` (2026-11-25) and pulled into C7a in `effe4fd71`. Neither commit cites W3 or C3b. Under Pi's 50 KiB limit and the "commands, messages and card wording" boundary, it cannot be met for the 8 cards whose budget is over 50 KiB.
- **New evidence or capability since W3:** none. Pi's `tool_result` hook already existed (W3's `harness` arm used the extension). R2b's 3 `card-not-read` hits are the only new data, and they are cheap. C3b's bridge refusal of a whole card remains a risk for the change's own Claude sessions.

**Planner's assessment.** D8's one-part delivery reopens W3's decision without new evidence, and its mechanism is close to the rejected `harness` arm. Recommendation: remove one-part delivery from this change and keep W3's parts. Keep the `2>&1` wording fix, which is message wording and addresses a misreading of `output-cut`. Record the departure from the roadmap's wording, as W3 did for its own (W3 proposal, decision 3), for Change Complete to reconcile with the roadmap. Waiting on the owner's answer. Removing an item from the confirmed outcome changes protected meaning.

### Owner answer and correction

- **Owner, 2026-11-25:** "approve." It answered the recommendation to remove one-part card delivery from this change, keep the `2>&1` wording fix, and record the departure from the roadmap's wording for Change Complete.
- **Finding 7:** resolved by the owner's answer. This is a protected-meaning change: it removes one item of the confirmed group 2. Findings 3 and 4 fall away with it, because they concern the removed mechanism.
- **Minimum-sufficiency check after the change.** The baseline is unchanged: group 1, C6's two items, the v1 tooling, the two runs and the migration draft. Removed: D8's extension handler, the one-part render, the early live check, one test session and the `card-weight.md` edit. Kept: three of the four group 2 savings, plus the `2>&1` wording. Nothing was added.
- **Change Update, in this session (bounded).** The changes:
  - Findings 1 and 2: D1's owner-message definition and the bound.
  - Finding 5: D18's rule and D22's `timed-out` and `budget-reached` states, frozen in D14.
  - Finding 6: D12's labelled test release.
  - Finding 8: F passages named for D4, D5, D7 and D9.
  - Finding 9: the session sentence in the proposal.
  - Finding 7: D8 rewritten as the `2>&1` wording, with cards in parts.
  - Files: `proposal.md`, `design.md` and `tasks.md` (group 1 is now the `2>&1` wording; the cases were added to tasks 2.1 to 2.3, 3.1, 3.2, 4.1, 4.2, 5.4, 7.4 and 8.3).
- **Return:** Plan Review round 2, coverage `bounded`, in this session.

## Round 2

### Preflight

- **Entry:** automatic, the Change Update return from round 1, on `725d54518`.
- **Placement:** branch `change/cutover-proof`; base `042cc01b2`; tip `725d54518`; clean.
- **Complete-plan readiness:** `isPlanningComplete: true`; strict validation valid; links resolve; staged whitespace clean.
- **Practice archive:** `passed`, spec combination `passed`.
- **Round count:** round 2 of the first count.
- **Coverage:** `bounded`, because the correction removes one item and corrects realization; it does not replace the result or its framing.
- **Rigor:** Focused. **Stage 1 route:** context-integrated, in this session.

### Stage 1

The planner read the correction diff (`2fdd69403..725d54518`) against the round 1 dispositions and the owner's answer.

- **Findings 1, 2, 5, 6, 8 and 9:** each is carried into the design and into a task with its proof. The details are in tasks 2.1 to 2.3, 3.1, 3.2, 4.1, 4.2, 5.4, 7.4 and 8.3.
- **Finding 7:** one-part delivery is gone from the proposal, the design, the tasks, the effect envelope, the Documentation Plan, the surfaces table and the risks. The only text left about it records why it was removed, and that the departure from the roadmap goes to Change Complete.
- **Finding 8 check:** schema §8b is in `K/schema/action-schema.md`, not in F; D8 and the Documentation Plan now name that file. `PLAIN_LINE` already forbids only `2>&1 |`, so the static text does not change.
- **New defects:** none found. The outcome, boundaries, models, envelope (24 sessions, G created and deleted) and Human Acceptance are as the owner confirmed them, less the removed item.

### Stage 2

- **Disposition:** no item needs correction. The plan is **stable**.
- **Acceptance preview:**
  - Automated Evidence 1 to 11: each has a named checker case in tasks 1.1 to 5.1.
  - Live proof: the live publishing run (task 5.4) and the comparison (tasks 7.1 to 8.3).
  - Human Acceptance 1: the owner's promotion decision at Change Review's acceptance stop. Not inferred here.
- **Execution authority:** the proposal's "What confirming covered" says Change Execute starts once Plan Review returns the plan stable. The owner's round 1 answer did not withhold it.
- **Next:** start Change Execute in a fresh session through the session helper, on the executor role (`claude-bridge/claude-sonnet-5-5`, medium).

## Correction after round 2: the wait for K1 and the final sweep

- **Source:** the roadmap update at `origin/main@26f6c0f43` (owner for the roadmap: "Add it." and "Approve"): new item K1, the principle "Track v1 until cutover", and C7a's Dependencies. The roadmap grants no change authority.
- **Owner, 2026-11-26, planner session `2b11c179`:** "Approve". That covers the wait, the final sweep, recording the sweep commit in the frozen setup, and building V's v1 from the sweep commit.
- **Timing:** applied after the executor's commit `80a08e6ef` (tasks 5.3 and 5.4), at a group boundary. Group 6 is unaffected.
- **Change Update, in this session (bounded).** The changes:
  - Design D23 added. D13's v1 install, D14's setup, D22's "before building" list and the effect envelope now name the sweep commit.
  - Tasks: group 7 is renumbered. The new tasks are 7.1 (K1 accepted and merged) and 7.2 (the sweep in `<C>/v1-sweep.md`). The old tasks 7.1 to 7.4 become 7.3 to 7.6. Task 8.1 and the freeze line now depend on 7.6.
  - Proposal: confirmation 4 added, and the comparison outcome names the wait and the sweep.
- **Unchanged:** the fixes and their boundary, the comparison method, the promotion rule, the other D-numbered decisions, the session budget and C7b.
- **Minimum-sufficiency check:** one wait and one register are added, and nothing else. Carrying is left to K1's follow-up.
- **Return:** Plan Review round 3, coverage `bounded`, in this session.

## Round 3

### Preflight

- **Entry:** automatic, the Change Update return for the K1 correction, on `13840c3eb`.
- **Placement:** branch `change/cutover-proof`. The executor's untracked `live-check/` (task 6.1, in progress) is the only dirt, and the correction did not touch it.
- **Complete-plan readiness:** `isPlanningComplete: true`; strict validation valid; links resolve; staged whitespace clean.
- **Practice archive:** in the worktree it returned `setup-failed` because of the executor's untracked `live-check/` files. On a temporary detached copy of `13840c3eb` (since removed) it gave `passed`, spec combination `passed`.
- **Round count:** round 3. **Coverage:** `bounded`. **Rigor:** Focused. **Stage 1 route:** context-integrated, in this session.

### Stage 1

- **The roadmap's three asks** are each in the plan: the wait (task 7.1, D23); the sweep with K1's four dispositions and carrying left to a K1 follow-up (task 7.2, D23); and the sweep commit in the frozen setup (task 7.6, D14).
- **The owner's added item:** V's v1 is built from the sweep commit (D13, task 7.3, the envelope).
- **Renumbering:** no reference to the old 7.1 to 7.4 is left in the proposal, the design or the tasks.
- **The envelope** already allows "merging `main` into it, never a rebase", so the wait adds no effect.
- **New defects:** none.

### Stage 2

- **Disposition:** no item needs correction. The plan is **stable**.
- **Execution:** the running executor continues with group 6. Group 7 now starts with task 7.1, which stops the work as blocked until K1 is accepted.

## Execution escalation: task 6.1 (round 4)

### Stage 2 disposition

- **Escalation:** the executor's `evidence.md`, "Escalation to Plan Review Stage 2 (task 6.1)", at `066c35de2`. Task 6.1's proof cannot be met: on the stub harness run u fails D-5, U-1 and U-4, and run o fails D-5 and O-2 (O-2 is the declared known gap). The same failures occur with R2b's apparatus against K at the base.
- **Assessment:** run u is the brief both comparison runs use, and D-5 and U-1 are scored rows. Declaring them a gap (option b alone) would leave the dry run and the freeze open to an unexplained fault. If the empty `Osgk-Started` trailers come from K, the fault would count against the v2 side. Making a full repair the condition for 6.1 (option a alone) would hold back 6.2 to 6.6, which need only the runs that pass.
- **Decision:** a bounded correction (planner) that combines (b) for 6.1 with (a) as a new task:
  - Task 6.1's proof is runs d, c and q unchanged.
  - New task 6.7 finds the cause. If the cause is in the apparatus, the executor repairs it and runs u and o pass. If it is in K, the work returns to the planner without changing K.
  - Task 7.5 (the dry run) depends on 6.7, and D22's "Before scoring" list names 6.7.
- **Protected meaning:** unchanged. The proof is no weaker before scoring, and no boundary, model, effect or budget changes. The apparatus under `<C>/live-check/` is already in the envelope.
- **Files:** `tasks.md` (6.1, 6.7, 7.5) and `design.md` (D22).

### Round 4

- **Placement:** branch `change/cutover-proof`, clean at `066c35de2` before the update.
- **Readiness:** strict validation and staged whitespace, re-run on the commit below. **Coverage:** `bounded`. **Rigor:** Focused. **Stage 1:** context-integrated, in this session.
- **Stage 1:**
  - The new task's two outcomes are each concrete and checkable.
  - Its dependency (6.1) and its consumer (7.5) are correct.
  - Tasks 6.2 to 6.6 still depend only on 6.1.
  - No other proof uses run u's or run o's rehearsal.
  - New defects: none.
- **Stage 2:** stable. Execution resumes at 6.1's tick under the new proof, then 6.2.

## Execution return: groups 1 to 6 done (round 5)

### Stage 2 disposition

- **Return:** executor session `ab1f3893`, at `0ffcdb8ae`, with groups 1 to 6 done and three items.
- **Item 1, task 7.1 blocked on K1:** as planned (D23). K1's change `change/carry-v1-changes` exists but is not archived on `main` (`origin/main@26f6c0f43`). No plan change.
- **Item 2, no task builds the driver's v1 side:** a plan defect. D15 specifies the behaviour, the verifier's A-2, A-3 and terminal-state rows read its fields, and task 7.5 only dry-runs it. Bounded correction: new task 6.8 builds it, with rehearsal cases on the stub harness.
- **Item 3, the v1 K-3 locator is assumed:** checking it only at 7.5 or 8.1 would mean changing a frozen locator after a scored run. Bounded correction: new task 6.9 checks it against v1's helpers before the freeze, and rechecks it at 7.3.
- **Task 7.5** now depends on 6.8 and 6.9, and D22's "Before scoring" list names both.
- **Protected meaning:** unchanged. Both tasks build what D15 and D17 already decide, inside the apparatus folder the envelope already allows. They use no model sessions, change no boundary and leave the budget alone.
- **Files:** `tasks.md` (6.8, 6.9, 7.5) and `design.md` (D22).

### Round 5

- **Placement:** branch `change/cutover-proof`, clean at `0ffcdb8ae` before the update.
- **Readiness:** strict validation and staged whitespace, re-run on the commit below. **Coverage:** `bounded`. **Rigor:** Focused. **Stage 1:** context-integrated, in this session.
- **Stage 1:**
  - 6.8's proof covers each D15 behaviour and each field the verifier reads.
  - 6.9 has a clear stop if v1 gives no readable names.
  - Neither task depends on K1, so both can run during the wait.
  - New defects: none.
- **Stage 2:** stable. Execution resumes at 6.8 and 6.9, then waits at 7.1 for K1.

## Execution return: tasks 6.8 and 6.9 done, waiting for K1

- **Return:** executor session `b48b0d04`, at `1a216e284`. Tasks 6.8 (the driver's v1 side; rehearsal of 18 cases, 0 problems) and 6.9 (the v1 K-3 locator; the verifier's self-test, 0 problems) are done. 29 of 41 tasks are ticked.
- **Placement:** branch `change/cutover-proof` at `1a216e284`, clean.
- **Disposition:** no plan change. Task 7.1 waits for K1 as D23 intends. K1's change `change/carry-v1-changes` is not archived on `origin/main@26f6c0f43`. No task can be done before 7.1.
- **Resume:** once K1 is archived on `main`, start a fresh executor through the session helper (`--entry osgk-change-execute`), at task 7.1.

## K1 archived: the wait ends (round 6)

- **Source:** K1's handoff `~/.cache/osgk-work/k1-handoff/to-cutover-proof-planner.md`. K1 is archived at `openspec/changes/archive/2026-11-26-carry-v1-changes/`, and `origin/main` is `2f48d44b5`.
- **Disposition:** a bounded correction (planner). K1 design D10 (owner, 2026-11-26) made v2 deliberately differ from v1 on recorded test reasons. D14 and task 7.6 now record that divergence in the frozen setup, so that a difference there is reported as planned, not scored. Protected meaning is unchanged: the method, the promotion rule and the boundary stay the same.
- **Passed to the executor as cautions, with no plan change:**
  - the expected conflict in `openspec-kit2/trace/table/actions.md` at 7.1 (keep both sides' rows);
  - commit `7a1ef967b` for the sweep;
  - re-running `render.mjs --sizes` after the merge;
  - K1's `record-header` friction and its other retry-safe refusals, which are not failures;
  - checking whether the driver stops at a brief's stop point (K1 L5-1);
  - reading ledger routes against the commit history;
  - re-running a checker that failed only its time limit alone;
  - counting every session.
- **Round 6:** coverage `bounded`, rigor Focused, Stage 1 in this session. No new defects, and the plan is stable. Execution resumes at task 7.1.

## K1's live-run defects: three fixes before the freeze (round 7)

- **Owner, 2026-11-26:** asked which of K1's handoff defects to address now, then approved the recommendation ("Please proceed"). The owner paused executor `d48b7f13` during task 7.1; executor `6defc818` finished 7.1 and stopped.
- **Disposition:** a bounded correction. Three apparatus tasks come before the dry run (7.5): 7.4a checks ledger routes against their commits (K1 item 5), 7.4b scores up to the archive commit (K1 item 6), and 7.4c reports reads outside the checkouts (K1 item 7). D22's "Before scoring" list names them.
- **Not taken now:**
  - Items 1 and 2 are already covered by this change's tasks 4.1 and 1.1.
  - Items 8 and 10 are working rules already given to the executor.
  - Item 9 does not apply.
  - Items 3 and 4 are measured by the comparison and may lead to follow-ups afterwards.
  - A kit-side guard against hand-edited ledger fields would change a route, so it is outside this change's boundary and is left for an improvement record.
- **Protected meaning:** unchanged. The tasks are inside the apparatus folder, use no model sessions, and change neither the method nor the promotion rule.
- **Round 7:** coverage `bounded`, rigor Focused, Stage 1 in this session. Each task has a checkable negative case, its dependencies hold, and 7.5 waits for all three. New defects: none. The plan is stable.

## The v2 run stopped by the kit (round 8)

- **Return:** executor `1253f01e` stopped at task 8.2. The v2 run `u` reached the archive route. `integrate` then refused: `default-unavailable (stop): origin has no refs/heads/origin/main; nothing was merged`.
- **Cause, planner reading:**
  - (1) `qualifiedDefault` (`K/bin/lib/project.mjs:17`) reads `origin/HEAD` with `symbolic-ref --short`, so `integrate` takes `origin/main` as the branch name. This code is older than this change; T's rebuild with an origin (7.3) set `origin/HEAD`.
  - (2) With an origin and the `balanced` policy, v2 always reads the GitHub repository policy, so a local bare origin stops at `policy (stop)` even with (1) fixed. v1 falls back to a local-only integration grant.
  - (2) is a gap in v2's behaviour against v1, and closing it needs a route choice outside this change's boundary.
- **Owner, 2026-11-26:** "Approve" for the planner's recommendation:
  - the v2 run stands as the v2 result and is not repeated;
  - (1) is fixed in this change after 8.3 (task 8.4);
  - (2) is recorded as an improvement for a follow-up.
- **Changes:** D22 gains the terminal state `stopped-by-kit`, and D18's rule covers it, so the promotion rule is reported "not shown" and roadmap C7a's primary proof unmet. Task 8.2 states the decision and the v2 reading repairs. New task 8.4 covers (1).
- **For Change Review:** the reading repairs made after the freeze are disclosed in evidence 8.1 and 8.2, and the two runs are scored with the same final files.
- **Round 8:** coverage `bounded`, rigor Focused, Stage 1 in this session. Protected meaning is unchanged: the method, the rule, the boundary and the budget stay the same. Task 8.4 is a command fix inside the boundary, made after the freeze. New defects: none. The plan is stable.
