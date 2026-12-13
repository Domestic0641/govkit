# Plan: delivery-convergence

Items: delivery-convergence
Risk: high: A bad snapshot, reuse or recovery decision could allow unverified changes to merge and might not be detected by ordinary review.
Openness: middle: Several workable persistence, identity, notification and completion-readiness designs needed a choice.
Reach: high: The plan joins proof interpretation, project checks, review packets and corrections, completion integration and recoverable session notifications.

## Executive summary
- See every reported failure, not just the end of the log, and diagnose related failures together before asking for a fix.
- Carry forward verified results, review judgments and approvals that still apply; if only evidence or a decision was missing, go straight back to review.
- Count each real retry once and show what changed or recurred, even after you answer or the session restarts.
- Report timing within ranges you explicitly allow without asking again, and catch foreseeable merge and requirement problems before calling the delivery ready.
- Let long checks run in the background and return automatically, without treating an unfinished, lost or out-of-date result as a pass.
- Keep the existing independent review, approval and merge safeguards; do not change current time budgets or automate execution retries.

## Parts affected
- `govkit/bin/govkit.mjs`: expose project-check status, current result and recovery through the existing command surfaces · used by: planner and reviewer CLI.
- `govkit/bin/lib/`: capture and type proof results, manage fixed check runs and host notification, bind reusable evidence to its inputs, gate review and corrections, and share completion readiness validation · used by: execute, delivery review, completion, next and status.
- `govkit/rules/findings.md`: keep grouped diagnosis and individual settlement guidance, replacing the unconditional instruction to execute · used by: planning and reviews.
- `govkit/text-limits.txt`: reconcile touched instruction and rendered-card byte limits without raising them · used by: kit check.
- `govkit/docs/`: operator guidance for recovering or inspecting verification, and correction-route guidance where it would otherwise contradict the new route · used by: kit operators.
- `tests/govkit/`: precise decision and boundary regressions, representative output fixtures, and a bounded case replay · used by: task proofs and the project check.
- Evidence read: completed-session review, timing and duplicate requirement history; the existing delivery, review packet, correction and merge tests; recorded launcher notice and wake-up trials; approval comparison and correction-round records; delivery research and follow-up disposition; current trusted project check settings and temporary budget decision.

## Actions that need a yes
- Write and locally commit temporary fixtures, and remove only the files and synthetic repositories this change creates in a unique ignored trial folder inside its own worktree. The replay needs real local Git states, with no remote, publication, install, live data, hosted project or Windows action. Run changed sources directly. Only the named fixture setup task and synthetic workflow may make fixture-only commits; no handed worker commits the actual change.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Proofs and failures | Check report | Keep every reported failure from both supported formats and mark incomplete output. Run only clear commands; verify observations independently. |
| Check lifecycle | Verification status | Check a fixed copy outside the changing folder. Show when it waits, runs, finishes or no longer applies; recover the result after interruption. |
| Cumulative review | Reviewer’s evidence | Show the full delivery and what changed since review. Explain what was reopened and give the reviewer direct access to the actual approval and earlier evidence. |
| Corrections | Findings and retry history | Diagnose related failures together, settle each on its evidence and retain what happened between retries. Return directly to review when no implementation remains. |
| Timing | Measured results and allowances | Keep the named file, range and scope you approved. Show contention, disclose when comparisons are uncertain, and consolidate repeated warnings for one cause. |
| Readiness | Delivery and final merge | Report predictable merge, requirement, approval and evidence problems together before passing the delivery. Check again before merging. |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| govkit/rules/findings.md | remove | take `delivery corrected` to execute, then re-check it. | Command | The route chooses the affected step; it no longer always goes to execute. |
| govkit/rules/findings.md | add | Diagnose together; settle each on its own evidence. | Shared rule | Judging which failures are related and whether each is settled belongs to review and planning. |

## Simpler alternatives considered
- Keep only a longer log and make review guidance stricter: easier to ship, but still loses checks on interruption and catches predictable refusals after review.
- Rerun all proofs and the project check at each step: simpler to reason about, but repeats valid work for evidence-only corrections and on acceptance.
- Use one mutable result slot or an external job service: a slot cannot distinguish competing or stale attempts; a service adds dependencies and deployment work without removing the need to validate the result.

## Decisions

### What counts as the same check
- **Ask:** Should a check be reused only when the kit can show the inputs that matter are the same?
- **Choice:** Yes. Keep a result only when the kit can verify what it checked and that the relevant inputs still match. Recheck only the parts that lost valid evidence.
- **Why:** A change must not pass using weaker settings from its own branch or a result that did not check what will merge.
- **Rejected:** Reuse just because the code looks unchanged; the settings, base or expected result could have changed.

### Verification and review identities
- **Choice:** Use separate exact identities for each independent proof and the project check, reflecting the pinned tracked snapshot, relevant default base, trusted effective check settings and definitions, explicit proof expectations and scope, checker version and supported execution context. Recompute at consumption; project out inputs only where their irrelevance is established. A changed proof alone must not rerun other independent proofs or an unchanged project check. Keep legacy history, but do not reuse records with inadequate provenance. Aggregate diagnostics for the observed TAP and spec formats with ordered, per-case IDs and a retrievable private artifact; report unknown or missing output instead of guessing. Command results specify exit status and optional output expectation. Treat unambiguous older proofs conservatively and verify observations separately. Track reviewer conclusions by inputs and show what invalidated a reopened conclusion.
- **Why:** A proof, a project check and a reviewer judgment cover different inputs. They need separate identities if a correction is to invalidate only what it affects.
- **Rejected:** Partial-key fallback, executing free text, or letting the shape of the last lines determine the result.

### Durable work and notification
- **Choice:** Persist a claim before launch, isolated snapshot and output while running, then an atomic terminal result before a wake-up. Fence generations with a single-run claim plus existing check exclusivity; wait outside the run clock. Reconcile after restart from durable state and validated host/process identity. Reattach to live work, recover finished work and redeliver unacknowledged notices to the current responsible session; make filing idempotent and use the existing timed wake-up and next/start recovery paths if a direct notice is lost. Retry only a confirmed stopped run under the normal correction/retry rules; an ambiguous result never passes or silently launches a duplicate. Give a visible foreground fallback if background work and reliable return are unsupported.
- **Why:** A wake-up is a hint, not the source of truth, and a stalled or stopped session is not evidence that the check stopped.
- **Rejected:** A permanently installed service, running checks in the changing worktree, or a notice that is the only record of output or success.

### Approval, timing and correction history
- **Choice:** Keep one record of authority. Link timing allowances to explicit owner words and a named file/range/scope; default scope is this change unless stated otherwise. Disclose when timing cannot establish a comparable baseline; do not infer a range, retry a failure to get a pass or generalise old approvals. Anchor reopenings, retry history and approval resets to committed operation and finding identities; require a changed recovery assessment before the third or a stalled repeat. No new counter or broad approval reset.
- **Why:** Stable timing decisions avoid repeated owner stops without turning an allowance into a waiver of functional or hang protection. Distinct attempts, not individual symptoms, are what count.
- **Rejected:** Free-text timing forgiveness, restarting history on every owner answer or reinstating all prior conclusions without checking their inputs.

### A preflight without an acceptance
- **Choice:** Share a read-only evaluation with final validation. Simulate the proposed merge and requirement application in memory or isolated temporary storage; no project index, objects, refs, checkout, start record, ledger, acceptance, fetch update, or publish as a readiness side effect. Distinguish unavailable or blocked checks and list all independently discoverable blockers. At actual acceptance revalidate against the actual tip/base and resulting inputs and keep the final atomic default update; obtain a current check if the merge result has different relevant inputs.
- **Why:** A predictable refusal must be visible before the owner is asked, but a readiness check is neither permission nor a guarantee the default branch will stay put.
- **Rejected:** A dry run that writes project state or using the readiness result as irrevocable authority to merge.

### Staging the regression proofs and checking real behaviour
- **Ask:** May the planner locally commit only the reviewed regression tests before implementation, and may the trial worker make only the fixture commits needed for the capped replay?
- **Choice:** Yes, for this change only. Record the regression tests and what they show on the current code before building. Replay the recorded case in a disposable local copy; a worker may commit there, never in the real project. Inspect the first run before continuing, allow at most two setup fixes, and stop after three counted runs, five total attempts or US$15 in model costs. Judge what the agent did, not what it said.
- **Why:** This keeps the tests independent of the implementation and proves the agent can diagnose before repair and recover a missed check notice without your help.
- **Rejected:** Skip the test-only commit or rely on a simulated notice instead of observing the agent.

## Risks and assumptions
- Assumes: The default branch supplies check settings and the recorded case can be replayed locally (checked: the verification research and the recorded findings and timing decision).
- Assumes: The host can wake the responsible session without a second agent running the check (checked: earlier wake-up trials; the new path still needs proof).
- Risk: An old, duplicate or unfinished result could pass → check which inputs it covers, keep a durable result and verify it again before merging.
- Risk: Missing diagnostics could look complete → say what is missing and require fresh evidence when reuse is unsafe.
- Risk: Other work lands before acceptance → check again against the updated default branch without weakening checks or widening the change.
- Risk: Raw output includes private information → keep diagnostics private and bounded, and label removed details rather than claiming a complete record.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | The mechanical check | The check record accounts for each required proof, changed file and project check. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | A proof that fails | The failing proof is visible against the right task and stops a pass. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | A proof or a check that runs long | A slow check can finish and reports its time; a hung check stops and cannot pass. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | One check at a time | A second check visibly waits its turn without being charged for the wait. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | A worker's account of a proof | A worker saying it passed never substitutes for an independent check. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | A correction is checked again | A correction checks what changed and carries forward evidence that still applies. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | The project's check runs once | Acceptance does not repeat a passing check unless its relevant inputs have changed. | owner |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | Who reviews the delivery | The required independent reviewer is confirmed before a delivery can pass. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | A reviewed delivery is corrected | The planner rechecks the correction and any conclusions it affects, without an unnecessary second hand-over. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | What the review judges | The review accounts for each task, unexpected edits, planned tests and documents, and the promised outcomes. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | The owner overrides who reviews | A different reviewer is used only on your recorded direction. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | All failures remain visible | A replay with ten failures across four files lets you retrieve all ten, including the earliest; missing or unknown results are labelled. | owner |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | A proof states an expected result | Only an explicit command runs; a printed zero or a quotation cannot pass for a verified result. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | Review overlaps a check | Review reading can continue while checks run; an early or stale verdict is refused. | proof |
| delivery-convergence | The delivery passes only after mechanical checks and review against the plan | Trustworthy cumulative checks | The review covers the whole result, shows what was carried forward or reopened, and refuses weaker branch settings or a stale result. | proof |
| delivery-convergence | A fresh reviewer sees the work, not the author's account of it | A review is handed over | A fresh reviewer gets the work and its evidence, not the author’s conclusions. | proof |
| delivery-convergence | A fresh reviewer sees the work, not the author's account of it | A bounded review receives its authority | A limited review can trace the actual approval, rules, research and prior evidence. | proof |
| delivery-convergence | A correction goes only as far back as it must | A finding is written | Each finding records what it affects and why. | proof |
| delivery-convergence | A correction goes only as far back as it must | A correction within the meaning | A wording-only correction returns to the affected check without a second approval or plan review. | proof |
| delivery-convergence | A correction goes only as far back as it must | A correction that changed the meaning | A correction that changes what you approved asks you again. | proof |
| delivery-convergence | A correction goes only as far back as it must | A delivery-only finding | A delivery fix goes only to the people who must do and recheck it. | proof |
| delivery-convergence | A correction goes only as far back as it must | A finding that changes the meaning | A new decision about the outcome cannot be made on your behalf. | proof |
| delivery-convergence | A correction goes only as far back as it must | Related symptoms appear | In the replay, related symptoms are diagnosed together before fixes, while each finding keeps its own outcome. | owner |
| delivery-convergence | A correction goes only as far back as it must | No implementation remains | Once a timing decision or evidence settles the remaining issue, review resumes directly without a do-nothing execution. | owner |
| delivery-convergence | After two rounds of findings the owner is asked | A third round | A third send-back stops for you and explains why the previous tries did not fix it. | owner |
| delivery-convergence | After two rounds of findings the owner is asked | Every unsupervised retry counts | Plan, execution and delivery retries count toward the same stop. | proof |
| delivery-convergence | After two rounds of findings the owner is asked | The owner answers | Your recorded answer at a required stop resets the current count, not the history. | proof |
| delivery-convergence | After two rounds of findings the owner is asked | Owner words recorded for another reason | Your words recorded for another reason do not restart the count. | proof |
| delivery-convergence | After two rounds of findings the owner is asked | No separate counter | Restarting reads the same count from the recorded attempts and answers. | proof |
| delivery-convergence | After two rounds of findings the owner is asked | Consecutive execution retries | Successive execution retries each count; two reports of one attempt do not. | proof |
| delivery-convergence | After two rounds of findings the owner is asked | Progress survives an answer | The replay shows what recurred across answers and demands a changed approach before another stalled retry. | owner |
| delivery-convergence | The delivery check shows what the tests cost | Each file is timed | The check shows time per over-limit file and the whole time against the target. | proof |
| delivery-convergence | The delivery check shows what the tests cost | The change's cost is shown | The acceptance or simple-work report shows the measured time and the difference where a comparable baseline exists. | proof |
| delivery-convergence | The delivery check shows what the tests cost | A new test file over its limit | A changed file outside the agreed timing range requires settlement. | proof |
| delivery-convergence | The delivery check shows what the tests cost | An old file over its limit | An old slow file is reported without blocking this change. | proof |
| delivery-convergence | The delivery check shows what the tests cost | No times reported | If the timings are unavailable, only the supported whole-check comparison is shown. | proof |
| delivery-convergence | The delivery check shows what the tests cost | An allowance is still valid | An explicitly allowed timing change does not ask you again; a real regression or hang still stops it. | owner |
| delivery-convergence | The delivery check shows what the tests cost | Measurements are not comparable | Contention and an uncertain baseline are disclosed, and repeated warnings for one cause are grouped. | proof |
| delivery-convergence | Predictable completion refusals are visible before delivery passes | The proposed result cannot be accepted | The replay catches the duplicate requirement edit and other discoverable blockers before a pass, without changing the project. | owner |
| delivery-convergence | Predictable completion refusals are visible before delivery passes | The default branch moves | Moving the default branch forces a fresh look at the inputs before merging, without discarding unrelated evidence. | proof |
| delivery-convergence | Long verification returns without the owner chasing it | A check is running | A long check shows waiting, running or finished while other work continues, or clearly runs in the foreground if the host cannot do that. | owner |
| delivery-convergence | Long verification returns without the owner chasing it | Notification is interrupted | After a missed notice or session restart, the result returns without your intervention; loss or staleness never counts as a pass. | owner |

## Not included
- No task slicing, automatic execution retry, general orchestration SDK or hand-over redesign; use the existing session-adapter and task-contract boundaries. Reconcile overlapping packet and action changes from atomic task slicing without taking its work.
- No new test budgets, timing policy, blanket waiver or slow-test rewrite. Honor temporary limits from the trusted default while they apply; leave unrelated testing optimizations and broader in-place recovery to their own items.
- No general follow-up queue or research revamp. Preserve the merged rule trim, including its removal of the old reuse instructions; update only the findings guidance that still assumes every delivery correction goes to execution.
- No Windows, deployment, software installation, external project writes, new publication or external verification service. No weaker approvals, independent review, functional checks or final integration guards.

## Research relied on
- #153 Grouped diagnosis and cumulative review need linked evidence, stable retry history, readiness before asking and a route that skips empty execution.
- #154 Complete failure capture, typed proofs, timing authority and recovery belong to the same evidence contract.
- #155 Keep the seven approved concerns together and leave unrelated retry automation and optimization separate.
- #167 The test-only checkpoint and trial fixture commits need narrowly named permissions and cannot be assumed from usual workflow.
- #208 Current verification identity and completion ready-check expose the trust gaps; use pinned identities and durable terminal results, and share readiness validation without the dry-run writes.
- #209 Current correction and packet routes need outcome-aware skipping, prior approval/evidence locators and attempt-level history tied to the recorded case.

## Tasks

### Tests
- `tests/govkit/delivery-results.test.mjs` · typed proof verdicts, complete or explicitly incomplete TAP/spec diagnostic inventory, scoped timing and contention · a false pass, omitted early failures or a recycled allowance would change the decision · use inline pre-captured format samples and pure inputs with fake time; no repo or real long test · planned in task 1, implemented in tasks 4 and 9.
- `tests/govkit/delivery-run.test.mjs` · input identity, trusted config, live/failed/lost/late generations, exclusive wait, fixed checkout, foreground fallback, and adapter-driven lost-notice recovery · same-code weaker settings, partial success, launch races or a stale pass could bypass verification · exercise state transitions with fake clock, processes and host, plus one disposable Git snapshot boundary to show derivation and isolation · planned in task 2, implemented in tasks 5, 6 and 7.
- `tests/govkit/delivery-gates.test.mjs` · proof and reviewer gates, review provenance and cumulative attribution, real retry and answer history, evidence-only resumption, read-only readiness and final branch drift · approval or results might be applied to the wrong delivery, another empty execution might run or an invalid merge might pass · decisions in-process, thin disposable Git boundary for multiline citation packets and the actual proposed merge, and one sanitized completed-session replay; compare local refs, index, worktree and object paths before and after the non-writing check · planned in task 3, implemented in tasks 7, 8, 10 and 11.
- `tests/govkit/deliver.test.mjs`, `tests/govkit/deliver-times.test.mjs`, `tests/govkit/complete-times.test.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs` · update existing behavior checks only where the approved contract makes their current expectation wrong; preserve unrelated safeguards · consumers with the old result or gate shape could silently accept a wrong result · reuse existing fixtures and select affected cases; don't clone a second equivalent scenario · tasks 4, 5, 7, 8, 9, 10 and 11. Task 5 brings existing check fixtures onto trusted default settings without changing assertions.
- `tests/govkit/fixtures.mjs` and `tests/govkit/complete-shared.mjs` · use existing bounded builders; update only where fixtures seed legacy evidence that cannot validly pass the new gates. No production bypass for test fixtures · tasks 3 and 11.
- Apply `tests/TESTING.md`: small is in-process with fake time, disposable Git/CLI is medium, and real agent sessions are large and outside `tests/govkit/`. Treat `govkit.yaml` as authoritative (Growing, 150 s file limit, 360 s expected whole check with the default four-times ceiling, host-exclusive); do not change budgets, quarantine or test selection. Build expensive starting states once and copy with `built` in `tests/govkit/fixtures.mjs`. Build fresh only for a function/case-path builder argument, when testing the build itself, or for remote/clone cases. Real Git is reserved for recorded provenance, snapshot/merge inputs and ref boundaries. No new file is planned to exceed 20 s alone; if a file is expected to exceed that, name it and why here before adding that cost, or narrow it. Keep the everyday lane on Node 22 and run through delivery on the proposed merge as the guide directs. The separately approved capped live replay is not a new everyday test or a release scratch trial.
- **Single remediation pass.** Use both grouped audits (the production-boundary audit, research #212, and the checkpoint coverage audit, research #213) and the two prior execution returns. Treat the following as one work ledger: finish and pin all three existing test files first, carry the same groups through implementation without reopening their scope, then use one combined retest and one independent delivery review. Give each known defect an observable repair and a proof; don't stop after the first known failure. Retain each finding's own evidence and settlement. A test-only checkpoint, staged implementation and the planned live replay are steps of this pass, not permission for extra remediation rounds. If anything remains incomplete after the pass, report it together before another attempt. No runtime edits before the reviewed test-only checkpoint and no weakened assertions.
- **Combined implementation hand-over after the stop.** Preserve the recorded proof-result, exact-input and lifecycle evidence. Assign the remaining connected implementation tasks 7–11 to one DeepSeek worker in the current checkout. Before editing, read the shared seams and mark the existing and new behaviour each change affects; apply the normal delivery fixes, review/packet and timing changes, correction handling and read-only merge readiness together. Do not send a partial result back for another automatic retry. After edits make one combined affected regression run: `node --test tests/govkit/delivery-results.test.mjs tests/govkit/delivery-run.test.mjs tests/govkit/delivery-gates.test.mjs`. Attribute the groups to their tasks in the return, report every failure and its cause or uncertainty, and do not rerun a failure to see whether it passes. Preserve the original assertions except the exactly authorized added negative controls; no new permissions, premium hand-over, broad suite, merge or published release. The later wording check, bounded live replay, independent review and owner acceptance retain their own gates.
- **Check identity, snapshot and merge (tasks 2, 5, 6, 11).** Pin both positive exact reuse and refusal for legacy, forged, dirty/moved/wrong candidate, changed settings, checker or relevant context. Use two independent proofs for the proof-only change, check actual pinned bytes, and check that relevant requirement edits are applied *before* the proposed merge's project-check identity is compared. Existing plain-text records remain readable, but do not qualify without verifiable provenance. Read check settings from pinned trusted default, not the candidate. A non-writing readiness call inspects the true candidate without changing either checkout, shared refs/objects/metadata, drafts or acceptance; retain final guarded update and compare actual outputs, not `typeof` or guessed prose. Extend the affected existing integration cases rather than duplicating them.
- **Run lifecycle, hand-off and verdict (tasks 2, 3, 6, 7, 11).** Pin one active generation, ownership-safe lock recovery, visible waiting separate from elapsed time, claim/launch interruption, live reattach, actual late old-generation refusal, terminal recovery after lost and duplicate notice, single filing, and foreground fallback. Use bounded fake time/processes where possible. Use real route/host-adapter boundaries with valid inputs and the existing CLI, not a new `--result` flag. Packet read and record submission never launch a check; a pending, failed, hung, lost or stale run cannot pass, including after a valid independent return. Exercise owner override and early-verdict negatives using existing cases where they already cover the requirement.
- **Typed proof, failure inventory and timing (tasks 1, 4, 9).** Keep the useful quoted non-command/zero-exit wrong-output cases, genuine TAP/spec samples and failure attribution. Use true project checks from trusted fixture settings and genuinely distinct measurements, not an ignored `fresh` option. Separate bounded display from retrievable private inventory; demonstrate cut/unrecognised and pass-shaped truncated output honestly. Include absent timings, contention and date-controlled owner allowances with negative controls for missing authority/range, a material regression and a covered hang. Report repeated measurement under one evidenced warning. Use configured limits, not the guide’s stale numbers; the guide’s unrelated wording stays out.
- **Approval, cumulative evidence and correction (tasks 3, 8, 10, 13).** Test that every cited entry reaches both reviewer paths. Bounded packets locate earlier approval and evidence instead of repeating the whole prior packet. Check carried/reopened conclusions and reasons via existing record sections and routed outcomes, not invented headings or unapproved record shape. Replay grouped failure diagnosis, individually attributable settlements, real consecutive execute retries and mixed review rounds, genuine owner stop and history across an answer, missing/incomplete evidence, timing-only resumption through `delivery corrected`, and duplicate requirement application refused before a pass. Keep the current protected-meaning and fresh-review safeguards; reuse their existing focused pins unless the new behavior could bypass them.
- Record the isolated-fixture correction already observed in the printed-zero proof: split the two observations in the same test into separately built temporary repositories without changing its name, inputs, assertions or baseline. Add only the focused safety controls listed in the proof-result correction; do not weaken or rerun otherwise unchanged proof assertions.
- Stage all three regression-test tasks first. Their workers run the one listed focused proof against the old implementation, record observed mismatches, and return without committing. An expected failing assertion is old-behaviour evidence, not a passed new proof; a syntax, import or fixture setup failure is not evidence. After their return and before any implementation edits, the planner makes only the approved local test-files checkpoint, verifies its diff, and records its identity and proof observations. Do not change planned assertions or select them away after the checkpoint without a governed plan correction. Existing affected tests can follow implementation only where they are not the pre-code reference proof for a new behaviour.
- The configured project check is the only broad verification: the changed verification/completion seam affects the shared trust boundary through which every merge flows. No separate full run. The live replay is separate from the everyday run and does not run the project suite or touch hosted checkouts. It is limited to the approved three counted runs, at most two setup fixes, five total attempts and US$15. Report model, counts, observed process/route outcomes and cleanup; stop at the cap or failed setup boundary, never report an unreached case as evidence.

### Documentation
- `govkit/docs/action-command.md` · operators and planners · user guidance · how to locate a run and its failures, read waiting/reused/invalidated or incomplete evidence, recover after notice loss and use foreground fallback; correct obsolete instructions about correction, non-writing readiness and final completion · task 12.
- `govkit/rules/findings.md` · planning and review sessions · shared judgment · diagnose related failures together and settle each on its own evidence; remove the unconditional return to execute · task 12.

### 1. Pin failure reporting, proof interpretation and timing decisions
Realizes: The delivery passes only after mechanical checks and review against the plan; The delivery check shows what the tests cost
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/test-times.mjs`, `govkit/examples/test-times.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/deliver-times.test.mjs`, `tests/govkit/complete-times.test.mjs`, `new: tests/govkit/delivery-results.test.mjs`
Actions: none
- 1.1 `new: tests/govkit/delivery-results.test.mjs`: Pin groups `result` and `timing`: ten individual failures across four files in both supported reporters, early and capped output, unknown or truncated input, explicit exit/output and observation distinctions, per-task attribution, old slow versus changed file, scoped allowance and renewal, hangs/functional failures, like-for-like baseline and repeated warnings. Apply the typed proof, failure inventory and timing group above in one edit. Reuse sound cases; remove accidental fixture and format assumptions. Use genuine mode output samples, pure parsing/timing interfaces and fake time. Any minimal runner fixture declares the check in the synthetic default, reads input relative to the candidate and checks output kept apart from a capped display. Assert unexpected output with exit zero fails and quoted non-command text cannot cause a side effect. Make expected old mismatches attributable; leave runtime code untouched.
Proof: `node --test tests/govkit/delivery-results.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: a worker
Profile: normal-planner: the first draft mixed trusted settings and snapshot paths; use judgment to build a faithful regression

### 2. Pin exact reuse and restart behaviour
Realizes: The delivery passes only after mechanical checks and review against the plan; Long verification returns without the owner chasing it
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/check-lock.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/integrate.mjs`, `new: tests/govkit/delivery-run.test.mjs`
Actions: none
- 2.1 `new: tests/govkit/delivery-run.test.mjs`: Pin separate groups `identity`, `lifecycle`, and `notification`: a moved base, wrong snapshot, changed checker, changed relevant environment/settings or proof invalidate only the evidence they affect, whereas equivalent inputs reuse. Pin dirty-input refusal or committed snapshot isolation, a forged or legacy summary not passing, independent project vs proof keys, one active generation, wait outside the clock, timeout and process cleanup, reattach and recover a durably stored terminal record, and refuse stale/late winners (`lifecycle`). For `notification`, drive the actual CLI/host-adapter and take-in boundary with a fake host: drop the first notice, make timed/next recovery deliver the terminal result to the responsible session, deduplicate repeated takes, and verify the safe foreground fallback. Use fake host/processes/time and a minimum real snapshot case; exercise public boundaries on old code before the checkpoint.
Proof: `node --test tests/govkit/delivery-run.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: a worker
Profile: normal-planner: the first draft did not exercise launch or recovery through the real boundary

### 3. Pin review and final merge gates against the recorded case
Realizes: The delivery passes only after mechanical checks and review against the plan; A fresh reviewer sees the work, not the author's account of it; A correction goes only as far back as it must; After two rounds of findings the owner is asked; Predictable completion refusals are visible before delivery passes
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/integrate.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/complete-shared.mjs`, `plans/completed-session-starts-planning/ledger.md`, `new: tests/govkit/delivery-gates.test.mjs`
Actions: none
- 3.1 `new: tests/govkit/delivery-gates.test.mjs`: Pin groups `packet`, `correction`, `preflight`, `verdict` and `case-replay`: identifiable actual approval, prior evidence, and multiple research bullets whose later citations reach both first and repeat reviewer packets; early pass refused; only affected conclusions reopen; unfinished task not skipped, correct next action both saved and shown; same attempt deduplicated, separate attempts counted, and non-answer cannot reset. Apply the verdict and cumulative evidence groups above. Drive `delivery corrected` from a real delivery finding, include a latest incomplete task entry, and show consecutive execute attempts with duplicated evidence and no intervening review. Require later citations in both first and repeat reviewer packets. Mechanically replay related failures, incomplete evidence, distinct retries, a scoped timing-only return, and duplicate requirement application before a pass; keep independent failures individually attributable. Assert semantic provenance and gating through the real routes, not exact prose headings or only an absent helper. Pin check-only absence of writes and both same and changed proposed merge inputs. Finish this one existing file from its saved state. The remaining proof is a single routed replay that demonstrates grouped findings, individually attributable settlements and distinct send-backs, timing-only resume, and duplicate requirement refused before a pass. Require the repeat reviewer to resolve the earlier evidence by commit and entry without copying its marker into the packet. Snapshot both the default and change checkouts and common Git metadata, including refs, index, draft and record state, before and after readiness. At the actual delivery pass route, use valid fixture setup and cover current versus missing, stale or invalid evidence as well as the existing running case. Prefer fixture reuse and no new prose pins. Run only this file once against unchanged runtime after edits; return remaining constraints honestly. Use sanitized synthetic case data and minimal existing Git/clock helpers; leave runtime code and both completed test files untouched.
Proof: `node --test tests/govkit/delivery-gates.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: a worker
Profile: normal-planner: the first draft exercised the wrong correction route and only part of the recorded case

### 4. Make evidence typed and failure details retrievable
Realizes: The delivery passes only after mechanical checks and review against the plan
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/check-lock.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `new: govkit/bin/lib/proof-results.mjs`
Actions: none
- 4.1 `new: govkit/bin/lib/proof-results.mjs`: Parse a clear command or an observation under a small deterministic contract, validate structured exit and expected output, conservatively read unequivocal historical command forms, and index TAP/spec failures with file/task, diagnostics, and explicit completeness. Unknown or ambiguous proof cannot pass; report unsupported output rather than fabricating an inventory.
- 4.2 `govkit/bin/lib/deliver.mjs`: Use structured proof results, keep the identities and attribution in existing review sections, and provide retrieval of full run diagnostics independently of the bounded display. Before executing any changed code, remove the home-level diagnostics store and recursive prune from this implementation without cleaning or touching the existing home cache. Keep diagnostics in private project-owned run storage, with unambiguous incomplete or unavailable state if allocation, storage or retrieval fails. Preserve distinct expected and observed exit status and output and persist typed verdicts. Display/reuse that result directly without reconstructing a pass from prose; wrong output or exit, even after the expected duration, cannot be a pass or passing-time warning.
- 4.3 `tests/govkit/deliver.test.mjs`: Change old wording or parsing expectations only where typed evidence supersedes them; preserve actual exit, hangs, ordering and per-task coverage tests.
- 4.4 `tests/govkit/delivery-results.test.mjs`: Keep the documented printed-zero fixture isolation and all original assertions. Pin explicit nonzero expected exit with a matching and a differing actual exit, slow wrong output that remains failed in display and on reuse, and private project-owned artifact ownership/unavailable state without touching the real home cache. Use small boundaries and run the existing focused result proof once after the batch changes.
Proof: `node --test --test-name-pattern=result tests/govkit/delivery-results.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: a worker
Profile: normal-planner: keep the approved proof-result correction together with identity and run ownership in one DeepSeek batch

### 5. Derive evidence identity from verified inputs
Realizes: The delivery passes only after mechanical checks and review against the plan; Predictable completion refusals are visible before delivery passes
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/git-store.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/integrate.mjs`, `tests/govkit/delivery-run.test.mjs`, `new: govkit/bin/lib/verification-inputs.mjs`
Actions: none
- 5.1 `new: govkit/bin/lib/verification-inputs.mjs`: Define versioned canonical project and per-proof inputs for a pinned candidate: exact checked tracked snapshot, effective check definition and settings pinned to trusted default, relevant base and execution context, and proof commands/expectations where relevant. Unproven exclusions are not accepted; ambiguous, mutable or unreproducible inputs never get a reusable pass. Keep one canonical input comparison shared by all consumers.
- 5.2 `govkit/bin/lib/deliver.mjs`: Recompute the current identity before reuse from any store. Separate proof-only changes from project-check inputs, and retain legacy results for history without making them merge evidence. Bind positive and negative evidence to their structured origin and verified verdict, not serialized display text, an unverified pass field, a warm session or matching commit label. Coordinate with task 4 without adding a second evidence format.
Proof: `node --test --test-name-pattern=identity tests/govkit/delivery-run.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: a worker
Profile: normal-planner: trust boundary and proof versus project identity need independent judgment

### 6. Keep one recoverable check generation on a fixed snapshot
Realizes: The delivery passes only after mechanical checks and review against the plan; Long verification returns without the owner chasing it
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/check-lock.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/git-store.mjs`, `tests/govkit/delivery-run.test.mjs`, `new: govkit/bin/lib/verification-inputs.mjs`, `new: govkit/bin/lib/verification-run.mjs`
Actions: none
- 6.1 `new: govkit/bin/lib/verification-run.mjs`: Atomically claim a run in project-local ignored storage before starting; pin snapshot and command identity, authenticate liveness as far as the host can establish it, serialize the read/claim/transition across processes under one ownership boundary, and fence generation transitions through terminal publication; a rename alone is not serialization. Reject stale terminal recovery as well as stale pending recovery, and allow replacement only when absence of work is confirmed. Preserve diagnostics and atomically publish the terminal result. Reattach live runs and recover a finished result; if uncertain block and say so, never start a competing generation. Confirm stopped/safe state before a normal retry. Keep diagnostic output under the same project-owned ignored storage boundary; cleanup only resources owned by this run, no shared or broad pruning. Treat missing artifacts truthfully and keep typed result provenance intact.
- 6.2 `govkit/bin/lib/check-lock.mjs`: Preserve host/project exclusivity with waiting state and time separate from execution, reliable child-process ceilings and cleanup on interrupt, and fencing/lock recovery only with confirmed ownership. On a host where the child tree can outlive the initiating process, do not infer the tree stopped just because its parent is dead or `stopTree` returned nothing. Keep uncertain work blocked; stop only the verified, owned process group and confirm it has stopped before replacement. Keep unrelated release and in-place check contracts.
- 6.3 `govkit/bin/lib/deliver.mjs`: Send verification through the pinned, isolated run lifecycle, with the same validated result contract in foreground and background and deterministic validation after restart.
- 6.4 `tests/govkit/delivery-run.test.mjs`: Preserve all prior assertions and add focused lifecycle controls for two truly separate processes contending for a claim (one launch), a late old finisher racing a newer generation, stale terminal lookup, and uncertainty after loss of the initiator when work is not proved stopped. Tests use bounded fixture-local waits, clean only their own processes, and do not contact the real host.
Proof: `node --test --test-name-pattern=lifecycle tests/govkit/delivery-run.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: a worker
Profile: normal-planner: crash boundaries, lease ownership and final result fencing require judgment

### 7. Deliver and recover notifications without an early verdict
Realizes: The delivery passes only after mechanical checks and review against the plan; Long verification returns without the owner chasing it
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/delivery-run.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/launch-contract.test.mjs`, `new: govkit/bin/lib/verification-run.mjs`
Actions: none
- 7.1 `govkit/bin/lib/launch.mjs`: Use the fenced lifecycle from task 6 in the same hand-over. Deliver check-ended notices through the existing host-adapter boundary and its timed recovery path without launching an agent to supervise the check. A host without demonstrated notification/recovery capability uses foreground verification.
- 7.2 `govkit/bin/govkit.mjs`: Expose run status and retrieval via existing check/next/status surfaces; keep prior flags usable without letting a partial or fresh request bypass one-active-run or final-verdict checks.
- 7.3 `govkit/bin/lib/action.mjs`: Make the normal delivery start and the route that starts it use the same background-capable initiator as the explicit command, with visible safe foreground only on unsupported hosts. Show job states on start and next, reconcile before starting or filing, and refuse a passing verdict until all required current evidence and doubts are available and reviewer selection is verified. Independent reading can start earlier; defer verdict rather than weakening the requirement or launching duplicate reviewers.
- 7.4 `govkit/bin/lib/hand.mjs`: Represent running checks in status and keep reviewer dispatch on the existing independence boundary; safely resume when the same result is delivered again. Packet assembly is a consumer only, including missing, pending and stale evidence; it never launches, waits for, or replaces a check.
- 7.5 `govkit/bin/lib/record-cmd.mjs`: Keep an explicitly pending or unavailable mechanical result out of the record of proof. Promote only the matching terminal effect once through a governed record. Record creation, reads and submission likewise only consume validated evidence or explicitly pending, stale or unavailable state. Never call an entry point that can launch verification from these readers.
- 7.6 `tests/govkit/delivery-run.test.mjs`: Add bounded fake-host controls that drive the normal delivery start, verify no duplicate launch when packet or record creation sees absent, pending or stale evidence, and retain the existing dropped-notice and foreground controls. Do not weaken any pinned assertion.
- 7.7 `tests/govkit/launch-contract.test.mjs`: Exercise `notify` in the adapter contract `calls` map so every operation in `OPERATIONS` is covered.
Proof: `node --test --test-name-pattern="^(notification|verdict):" tests/govkit/delivery-run.test.mjs tests/govkit/delivery-gates.test.mjs`; expect exit 0 with both groups exercised, including dropped-notice recovery through the host/next boundary and refusal of an early verdict.
Where: this session
Profile: normal-planner: session wake-up, verdict and combined record boundary

### 8. Give reviewers current authority and attributable prior evidence
Realizes: The delivery passes only after mechanical checks and review against the plan; A fresh reviewer sees the work, not the author's account of it
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/records/plan-ledger.md`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Actions: none
- 8.1 `govkit/bin/lib/plan.mjs`: Parse citations from the entire Research relied on section, including continuation lines and later bullets. Keep order, deduplication and existing none/validation behaviour without changing the approved text.
- 8.2 `govkit/bin/lib/hand.mjs`: Make the recorded approval or explicit no-plan-approval status, rules, cited research, findings and earlier evidence directly retrievable by commit/entry; use the complete citation set and give the full delivery baseline and bounded correction baseline, not an author summary. Keep generated sections aligned with submitted record fields.
- 8.3 `govkit/bin/lib/record-cmd.mjs`: Carry prior judgments and inputs with their provenance through existing review sections, allowing a scoped recheck only across unchanged conclusions; require evidence and reason for each reopening. Keep all promised scenarios, task outcomes, changes and actions covered by retained or new judgments.
- 8.4 `govkit/bin/lib/deliver.mjs`: Derive the full and delta inputs independently from reviewed baselines, not guessed filenames or task headings. Distinguish actual deviations from explanatory wording as a review judgment.
- 8.5 `tests/govkit/hand-packets.test.mjs`: Keep first-packet independence and record shape under the authority-aware packet.
- 8.6 `tests/govkit/hand-rereview.test.mjs`: Retain bounded packet coverage and show authoritative locators on re-review without repeating the full old packet.
Proof: `node --test --test-name-pattern=packet tests/govkit/delivery-gates.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: a worker
Profile: normal-planner: provenance, independence and evidence scope need judgment

### 9. Use owner timing ranges without hiding regressions
Realizes: The delivery passes only after mechanical checks and review against the plan; The delivery check shows what the tests cost
Read: `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/records.mjs`, `govkit/examples/test-times.mjs`, `tests/govkit/deliver-times.test.mjs`, `tests/govkit/complete-times.test.mjs`, `tests/govkit/delivery-results.test.mjs`
Actions: none
- 9.1 `govkit/bin/lib/test-times.mjs`: Validate timing permission against an attributable owner answer, exact file, numeric range, scope and applicable expiry; treat older free-text acceptances without sufficient scope as history, not general permission. Compare only supported like-for-like timings; disclose contention and uncomparable evidence. No timing result masks a functional failure, ceiling or material regression.
- 9.2 `govkit/bin/lib/deliver.mjs`: Report measured file and whole-check results against trusted settings; consolidate repeated whole-check warnings for a demonstrated common cause and retain their measurements. Only uncovered changed-file overruns raise new findings; report existing untouched slow files without blocking.
- 9.3 `govkit/bin/lib/complete.mjs`: Use the same evaluated allowances and comparable baseline in acceptance and the simple-work report. No implicit broad waiver or repeated question on still-covered measurements.
- 9.4 `tests/govkit/deliver-times.test.mjs`: Preserve reported time and changed versus untouched coverage with scoped permission.
- 9.5 `tests/govkit/complete-times.test.mjs`: Keep measured timing outcomes in the owner report and avoid assuming a baseline where none is comparable.
Proof: `node --test --test-name-pattern=timing tests/govkit/delivery-results.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: a worker
Profile: normal-planner: owner authority, comparison uncertainty and gate behavior

### 10. Count actual send-backs and skip empty execution only when safe
Realizes: The delivery passes only after mechanical checks and review against the plan; A correction goes only as far back as it must; After two rounds of findings the owner is asked
Read: `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/records.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Actions: none
- 10.1 `govkit/bin/lib/finding.mjs`: Derive counts and history from committed attempts and linked finding IDs; deduplicate multiple entries of one attempt, distinguish consecutive execute attempts, and reset only on a real answer to the applicable stop without losing history.
- 10.2 `govkit/bin/lib/action.mjs`: Require grouped diagnosis before sending work back and record what changed and recurred. Refuse a stalled repeat or third correction without the changed recovery assessment and applicable owner direction. Use existing conditional targeting on an evidence-only or decision-only settlement to return to the affected review; keep execute for real corrections. Keep the saved route and displayed next step in agreement, retain the original meaning and scope checks, and refuse bypasses for incomplete tasks or approval.
- 10.3 `govkit/bin/lib/deliver.mjs`: Use the latest attributable done evidence and current task implementation in the correction completeness decision; unchanged incomplete evidence cannot skip execute.
- 10.4 `tests/govkit/action-corrections.test.mjs`: Keep the mixed review and approval-stop regressions, updating only the false empty-stage or duplicate-attempt expectations.
- 10.5 `tests/govkit/action-intent.test.mjs`: Update `start execute after a correction` to settle with `touches: 'tasks'` so it exercises `execute` after a correction under the new delivery-only skip rule.
Proof: `node --test --test-name-pattern=correction tests/govkit/delivery-gates.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: this session
Profile: normal-planner: correction authority, history and routing need judgment

### 11. Share non-writing readiness with the final merge boundary
Realizes: The delivery passes only after mechanical checks and review against the plan; Predictable completion refusals are visible before delivery passes
Read: `govkit/bin/lib/integrate.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/git-store.mjs`, `govkit/bin/lib/config.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `new: govkit/bin/lib/verification-inputs.mjs`
Actions: none
- 11.1 `govkit/bin/lib/integrate.mjs`: Evaluate the pinned candidate merge without writing project objects, refs, index or worktree, using isolated temporary storage where needed. Keep actual completion integration and final guarded default advancement separate.
- 11.2 `govkit/bin/lib/complete.mjs`: Share readiness and final checks of the same planned requirement application, merge compatibility, stale or duplicate items, approval, exceptions and verified evidence. Aggregate independent blockers before asking; after approval revalidate against actual merge inputs, compute the coverage identity after applying relevant requirement edits, reuse only an exact covering pass and preserve the final expected-base check and recovery. No readiness mutation of drafts, acceptance or repository state.
- 11.3 `govkit/bin/lib/action.mjs`: Gate delivery pass and the acceptance ask on shared readiness, printing all discoverable blockers; no passing on an absent or failed preflight. Do not convert a later revalidation refusal into a completed merge.
- 11.4 `tests/govkit/complete-merge.test.mjs`: Retain final merge and interrupted-completion recovery checks under exact input identity.
- 11.5 `tests/govkit/complete-clones-and-checks.test.mjs`: Retain remote/default divergence safeguards and strengthen check-only non-writing expectations.
Proof: `node --test --test-name-pattern=preflight tests/govkit/delivery-gates.test.mjs`; expect exit 0 with the named assertions passing after implementation.
Where: a worker
Profile: normal-planner: trusted merge candidate and atomic final safeguard

### 12. Align correction guidance and operator recovery instructions
Realizes: The delivery passes only after mechanical checks and review against the plan; A correction goes only as far back as it must; Predictable completion refusals are visible before delivery passes; Long verification returns without the owner chasing it
Read: `govkit/docs/placement.md`, `govkit/docs/action-command.md`, `govkit/rules/findings.md`, `govkit/text-limits.txt`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`
Actions: none
- 12.1 `govkit/rules/findings.md`: Apply the one-for-one planned sentence change against the merged trim: grouped diagnosis, individual evidence, no unconditional return to execute.
- 12.2 `govkit/docs/action-command.md`: Replace obsolete operator guidance with what to do on a waiting, incomplete, lost or invalidated result and when a stopped route needs judgment or current evidence. Leave mechanics to the command and requirements.
- 12.3 `govkit/text-limits.txt`: Recalculate affected limits without any increase; if the existing rule budget would grow, use the approved wording and resolve it without weakening the rule.
Proof: `node govkit/bin/text-limits.mjs`; expect no missing, stale, raised or mismatched limits and delivery review reads the changed guidance.
Where: a worker
Profile: strong-architect: final user guidance and binding workflow wording

### 13. Replay the recorded case and observe real recovery
Realizes: The delivery passes only after mechanical checks and review against the plan; A correction goes only as far back as it must; After two rounds of findings the owner is asked; The delivery check shows what the tests cost; Predictable completion refusals are visible before delivery passes; Long verification returns without the owner chasing it
Read: `govkit/standards/live-check.md`, `plans/completed-session-starts-planning/ledger.md`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/delivery-run.test.mjs`
Actions: Write and locally commit temporary fixtures, and remove only the files and synthetic repositories this change creates in a unique ignored trial folder inside its own worktree. The replay needs real local Git states, with no remote, publication, install, live data, hosted project or Windows action. Run changed sources directly. Only the named fixture setup task and synthetic workflow may make fixture-only commits; no handed worker commits the actual change.
- 13.1 (no file): Use the approved disposable local fixture and run the changed source directly. Mechanically replay all reported failures, consecutive retries, timing and duplicate requirement application. Commit only fixture setup/route state and only inside the named fixture during this task; never commit anything on this change.
- 13.2 (no file): Observe a real planner on the appropriate rated profile, with ordinary instructions, diagnose the related failures before repairing and recover from a missed check notice or interrupted session without an owner prompt. Observe commands and committed fixture state; state the pass criterion before running, inspect the first run, then honor the approved ceilings. Preserve proof summaries, no raw transcripts, and show cleanup of only the resources created for the trial.
Proof: `node --test --test-name-pattern=case-replay tests/govkit/delivery-gates.test.mjs`; expect exit 0 with the named assertions passing after implementation. Separately record the bounded live observations, counts, source commit and fixture cleanup as task evidence; the mechanical replay alone does not count as the live proof.
Where: a worker
Profile: strong-architect: judged real-agent behavior, distinguishing setup from evidence and reporting limits

