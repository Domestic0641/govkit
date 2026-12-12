# Plan ledger: completed-session-starts-planning

---

entry: 1
kind: plan-review
record: plan-ledger
plan: completed-session-starts-planning
action: plan-review
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: 301b8d389
summary: The review-first route fits. Specify how ownership survives a fallback and how primary research placement is verified, then align guidance and proofs before the owner is asked.
reviewer: independent · openai-codex/gpt-6.2-sol
level: review
meaning-unchanged: yes

## Read
Reviewed the sessions purpose and requirements, approved wanted item (not plan approval), plan Meaning and Tasks at 301b8d389, historical placement/cleanup/redesign research and the current hand report. Cross-checked CLI, target, Git, completion, hand and launch paths, the merged research-filing fix, adjacent requirements, guidance, test fixtures and ratings/testing rules.

## Do the tasks carry the whole meaning and nothing more?
All named source, test and capability files exist and are covered by Parts affected. The split into a caller decision, placement/naming, and lifecycle is sensible; all are assigned to workers. Existing paths supply naming of ordinary change sessions, workspace/host fallbacks, placing and launching an approved ordinary or simple change, stopping without a planner, already-wanted handoff, the in-place worktree and the handing-session write refusal. But the caller task does not establish the continuing ownership promised by the lifecycle task when the same session stays behind, and the host task is narrower than the research scenario. The affected list also omits guidance that states the opposite behavior. The proof lines describe bounded tests in principle, but do not name runnable cases or identify the existing evidence they rely on for the distinct exit paths. See findings. No tests run.

## Are the Tests and Documentation sections sound?
In-memory origin decisions, fake-host placement and one bounded repository lifecycle are appropriate costs; actual Git discovery and the completion receipt/dispatch boundary justify real Git in the last one. The plan names neither runnable filtered proofs nor the reused cases for the independent paths, and says to clean up but not how to verify cleanup mechanically. The shared hand fake relies on file-level after(cleanup). The repository sets Growing and a 60-second file limit in govkit.yaml; the shipped testing guide is a template, not a filled project guide. Documentation cannot be none: primary-launcher advice is still valid but does not correct the contradictory ownership and research placement guidance. See findings.

## Are the stated risks true, and what was left out?
The retained-folder assumption holds for the supported canonical case: removeChange recreates the folder and keeps its workspace, and the primary launcher/Git can resolve the repository from it; the retained folder itself has no launcher. The stale-receipt risk is real: finishedCompletion searches history by target and invokes mutating finish; use a read-only predicate and do not mistake a historic acceptance for the current incarnation. Both launch transports can inherit the caller workspace when none is supplied, and their cwd check is conditional on the host returning cwd. Keep the existing refusal/uncertain-start distinction; missing placement evidence needs an explicit disposition. The omitted risk is that a still-running owner stays physically in the retired workspace (or uses the primary shell), so origin still looks eligible after the session acquires a new change. A second omitted boundary is pre-dispatch checks on nominal reads: a broad unrelated-command refusal would disrupt worker return, but writes-only dispatch can leave side effects unclassified. The current worker report identifies these seams; CLI dispatch, ownSession, plannerHolds, makePlace and handCheck confirm them. The prior live evidence supports cross-workspace notices; the merged research-filing fix is about where results are filed, not where the worker starts.

## Can the tasks deliver the meaning and serve the purposes?
The intended main-style title, primary research, and fresh planner let the owner keep the same conversation and then find the new owner without intervening. Existing completion cleanup/retention and review/approval gates need not change. Primary context for in-place intake is consistent with the item if edits and checks still run in the isolated change worktree. The proposal does not yet fully deliver the session placement and sole-owner requirements: the active exclusion must survive same-session continuation, and an explicit primary research rule cannot be limited to retired callers when other legitimate Phase 1 callers can inherit a different workspace. Withdrawal should qualify only upon evidence that the specific previously owned change ended, not merely that a Phase 1 record stopped. No need to add automatic cleanup, migration or planning-phase redesign.

## Is the plan's level right?
Risk middle: wrong origin or ownership can silently allow unrelated work or block a legitimate resumed planner, but code is reversible and the plan excludes real host trials, external changes and weaker approval gates. Openness low: the item fixes the lifecycle behavior, placement and handoff; the missing evidence and failure handling are implementation boundaries, not a competing user workflow. Reach middle: a few dependent surfaces (CLI intake, workspace adapter, lifecycle, requirements and guidance), not a general rewrite of CLI dispatch or the planning engine. Review-first, then ask on the corrected plan, is appropriate.

## What could be improved
none

## Findings
- [corrected] Specify how current ownership overrides a retired origin after in-place or no-launcher continuation, and when it ends; the old acceptance receipt and cwd do not change when the same session takes ownership of a new change. Define how a known owner using the primary shell and a caller with ambiguous evidence are treated without blocking their own change. · evidence: plan Caller eligibility and tasks 1/3; action.mjs makePlace and intent-approved continuation keep the same session; launch.mjs ownSession returns only an ID; hand.mjs plannerHolds only identifies the handing session for a named plan · touches: meaning · why: Defined ownership precedence and release, and verifiable primary placement for all Phase 1 research.
- [corrected] Enumerate the intake mutations and how the guard treats implicit writes, rather than leaving coverage to the target-name/write maps; protect valid own-change checks and retired research returns. · evidence: govkit.mjs named/writes maps and pre-dispatch doCheck; hand.mjs handCheck can file results or set wake-ups on next, status and other named verbs, and already-wanted and brief handoff enter through hand independently of start · touches: tasks · why: Specified explicit and implicit guards, synchronized guidance and named test-first proofs with cleanup.
- [corrected] Require primary research placement for every eligible Phase 1 caller that might otherwise inherit a different workspace, and specify how placement is established or refused when the host provides no cwd or cannot select a primary workspace. Preserve unsupported-host fallback and do not make a workspace for the new change. · evidence: approved item’s Research before the change exists scenario; plan What changes where and task 2.3 limit explicit placement to retired callers; hand.mjs handRun passes a null workspace before open; launch.mjs startWorker only compares cwd when returned · touches: meaning · why: Defined ownership precedence and release, and verifiable primary placement for all Phase 1 research.
- [corrected] Include the binding and user guidance that currently defines a main session by its physical workspace and promises caller-workspace research; list the files/readers/purpose, matching generated copies and text-size implications. The existing primary-launcher advice can stay. · evidence: govkit/rules/always.md rule 6, generated AGENTS.md, govkit/cards/planning.md intake, and govkit/docs/hand-over.md roles, workspace and naming sections contradict or omit the new route; plan Parts affected, Documentation and Kit text proof omit them · touches: tasks · why: Specified explicit and implicit guards, synchronized guidance and named test-first proofs with cleanup.
- [corrected] Name short runnable proofs and identify the existing cases being reused for unaffected paths; the single lifecycle proof as stated does not cover approve-and-stop, already-wanted and simple launches, no-launcher/in-place ownership, or worker result return from the retired caller. Put each new regression before the code it proves, say which check shows no side effects on refusal, and mechanically verify temporary-resource cleanup on failure as well as success. · evidence: plan Tests and tasks 1–3; hand-end.test.mjs acceptance tests exercise cleanup and done naming through direct helpers rather than retired-cwd CLI dispatch; shared fake uses after(cleanup); testing standard · touches: tasks · why: Specified explicit and implicit guards, synchronized guidance and named test-first proofs with cleanup.

---

entry: 2
kind: approval
record: plan-ledger
plan: completed-session-starts-planning
action: planning
route: plan approved
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: Approve current change
base: b7e8b78d5
summary: After accepting a change, use the same conversation to start planning the next one and see its title follow the new topic.
approved: meaning
checked: 2026-12-11T04:37:34.467Z
recorded: 2026-12-11T04:46:52.090Z

## Approved
The plan plans/completed-session-starts-planning/plan.md as reviewed before the ask and put to the owner (the Meaning's fingerprint 72458c9795e1; the plan at b7e8b78d5).
## Shown to the owner
### How it will be built

- After accepting a change, use the same conversation to start planning the next one and see its title follow the new topic.
- Research for the new request runs in the primary checkout; when you say to continue, the next planner opens in a fresh workspace unless the work is in place or the host cannot start a planner.
- An unfinished planner cannot take unrelated work; completed workspaces still remain readable.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Intake | CLI boundary | Resolve caller separately from the requested plan; refuse unrelated mutations by an active caller before side effects. |
| Research | Host adapter | Explicitly select a primary-checkout workspace for eligible Phase 1 research on both start paths. |
| Handoff | Existing change launch | Reuse approve-and-stop, fresh planner, already-wanted and in-place paths with existing ownership checks. |

### Simpler alternatives considered

- A title-only fix still leaves research in the wrong workspace; routing by target alone can let unfinished sessions start unrelated work.

### Risks and assumptions

- Assumes: a retained canonical folder can reach the primary launcher (checked: completion cleanup and launcher paths in the worker report).
- Risk: older receipts or changed cwd could misclassify a live planner → use current ownership and verified host origin where available, reject conflicts, test reuse and leave own-change operations alone.
- Risk: the host could ignore placement or return an uncertain launch → validate the placement and retain existing return and retry guards.

### The ratings

- Risk: middle: Changing session placement and ownership can strand an active planner if the boundary is wrong.
- Openness: low: The wanted item fixes the finished-session behavior and excludes unfinished sessions.
- Reach: middle: The change spans session naming, research placement, and handoff to a fresh workspace.

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What this does to the size of kit text

- All kit text: 23294 words now, 23282 words planned (−12 words, −0.1%)
- govkit/rules/always.md: 1616 words now, 1613 words planned (−3 words, −0.2%)
- govkit/cards/planning.md: 2066 words now, 2057 words planned (−9 words, −0.4%)

Removed to pay for it:
- govkit/rules/always.md: "A session in the project's main workspace is a main session." (11 words)
- govkit/cards/planning.md: "A main session told to work on a wanted item … continues into Phase 2 after rating." (39 words)

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised 5 points; what was done about each is below, and the plan above is the plan as it now stands.

1. Found: Specify how current ownership overrides a retired origin after in-place or no-launcher continuation, and when it ends; the old acceptance receipt and cwd do not change when the same session takes ownership of a new change. Define how a known owner using the primary shell and a caller with ambiguous evidence are treated without blocking their own change.
   Corrected: Defined ownership precedence and release, and verifiable primary placement for all Phase 1 research.
2. Found: Enumerate the intake mutations and how the guard treats implicit writes, rather than leaving coverage to the target-name/write maps; protect valid own-change checks and retired research returns.
   Corrected: Specified explicit and implicit guards, synchronized guidance and named test-first proofs with cleanup.
3. Found: Require primary research placement for every eligible Phase 1 caller that might otherwise inherit a different workspace, and specify how placement is established or refused when the host provides no cwd or cannot select a primary workspace. Preserve unsupported-host fallback and do not make a workspace for the new change.
   Corrected: Defined ownership precedence and release, and verifiable primary placement for all Phase 1 research.
4. Found: Include the binding and user guidance that currently defines a main session by its physical workspace and promises caller-workspace research; list the files/readers/purpose, matching generated copies and text-size implications. The existing primary-launcher advice can stay.
   Corrected: Specified explicit and implicit guards, synchronized guidance and named test-first proofs with cleanup.
5. Found: Name short runnable proofs and identify the existing cases being reused for unaffected paths; the single lifecycle proof as stated does not cover approve-and-stop, already-wanted and simple launches, no-launcher/in-place ownership, or worker result return from the retired caller. Put each new regression before the code it proves, say which check shows no side effects on refusal, and mechanically verify temporary-resource cleanup on failure as well as success.
   Corrected: Specified explicit and implicit guards, synchronized guidance and named test-first proofs with cleanup.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built next, then checked, and you are asked to accept it.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped, and its plan and its review with it.

Say yes to approve and begin.
## What changed
first approval, on the plan as reviewed
## Follow-ups read
- planner-handoffs-should-defer-approval-s-20261211 · Planner handoffs should defer approval stops to the planning card (open when the Meaning was checked)
- the-thrown-error-for-a-refused-start-rea-20261209 · The thrown error for a refused start reads "Error: Error: Model … not found" when printed with its type, since Paseo's own line already begins `Error:` (open when the Meaning was checked)
- the-start-of-a-delivery-review-runs-ever-20261209 · The start of a delivery review runs every task's proof and the project's check inside one command, for half an hour on a large change, and nothing wakes the session when it ends, so the work stands still until the owner asks (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-research-worker-s-valid-result-is-refu-20261208 · A research worker's valid result is refused as not-started by govkit next after planning was started again (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)

---

entry: 3
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: df80abc7c
summary: task 1: guarded intake by caller origin across primary, retired, reused, active and ambiguous origins
task: 1
outcome: done
worker: tasks-20261211044658 · gemini-4-neon

## Done
- `tests/govkit/git-store.test.mjs`: added in-memory tests for `classifyCallerOrigin` and `decideIntakeCaller` covering current primary, retired with receipt, retired without receipt, same-name reused, active (own-change vs unrelated/nameless), and ambiguous origins, plus a bounded Git/CLI fixture test verifying `inspectCallerOrigin`, `hasAcceptedCompletion` and CLI routing.
- `govkit/bin/lib/complete.mjs`: exposed read-only `acceptedCompletionOf` and `hasAcceptedCompletion` and shared them in `acceptedRun` and `finishedCompletion`.
- `govkit/bin/lib/git-store.mjs`: added `classifyCallerOrigin`, `decideIntakeCaller`, and `inspectCallerOrigin` to distinguish actual caller origin from a primary Git top discovered from a retired child.
- `govkit/bin/govkit.mjs`: applied `checkIntakeCaller` ahead of mutating pre-dispatch (`refuseWhilePlanner`, `doCheck`) and named intake (`writes` and `name`), retaining actual `cwd`, `intake` on `ctx`, and own-change access.
- `govkit/bin/lib/action.mjs`: added `checkIntakeCaller` and wired it into `nameCommand`, `startRun`, and `plannerTitle` so validated intake context is carried into naming and planning without granting authority from target alone.

## Proof observed
`node --test --test-name-pattern='intake caller origin' tests/govkit/git-store.test.mjs`: 2 tests, 2 pass, 0 fail (1070.5 ms); active and conflicting callers rejected: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: df80abc7c
summary: Phase 1 research uses verified primary placement; validated finished sessions can take a new topic title.
task: 2
outcome: done
worker: tasks-20261211045314 · openai-codex/gpt-6.2-sol

## Done
In `govkit/bin/lib/launch.mjs` and `govkit/bin/lib/hand.mjs`, Phase 1 research binds both Paseo launch paths to a workspace verified against the primary checkout, independent of the new change name. When launch omits cwd, inspection supplies placement evidence; inconclusive starts remain uncertain without falling back. The CLI path uses explicit cwd. Notification recipient and result ownership are unchanged.

In `govkit/bin/lib/action.mjs` and `govkit/bin/lib/launch.mjs`, a validated retired caller can replace only its own matching done title when it names a new topic or starts new intake. Active planner and worker titles remain protected, including numbered research titles.

## Proof observed
`node --test --test-name-pattern='Phase 1 research placement' tests/govkit/launch.test.mjs` first failed on all three new tests before implementation, then passed all three. The cases cover both transports, missing and wrong placement, fail-closed behavior, and scoped title changes. Final result: passed

## Differs from the task
No. The task proof ran test-first without a commit, as the packet required. No other test file was run.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] Align existing Phase 1 research fixtures with explicit primary placement before delivery: the packet test still asserts no workspace flag, and other fake-host research cases may need verified workspace and cwd data. These files are outside this task’s write scope. · evidence: `tests/govkit/hand-packets.test.mjs` expects no `--workspace` at line 45; also inspect Phase 1 research cases in `hand-return.test.mjs`, `hand-end.test.mjs`, `hand-rereview.test.mjs`, and `usage.test.mjs` · touches: tasks · why: Added a tests-only task for existing primary placement and return fixtures.

---

entry: 5
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: 11e11c20a
summary: A retired planner can start intake, receive research and hand off to one fresh planner; active callers cannot write for unrelated intake.
task: 3
outcome: done
worker: tasks-20261211135923 · openai-codex/gpt-6.2-sol

## Done
- `tests/govkit/hand-end.test.mjs`: drove real CLI acceptance, a new intake from the retained folder, the title change, research in the primary checkout, the report receipt and timer removal, and approval into a fresh planner's workspace. The original conversation is refused a write for the new planner. An active planner's unrelated intake commands leave refs, registered worktrees, drafts and all fake host calls unchanged. The fixture asserts cleanup in `finally` on success and on an injected failure with a registered worktree and a populated fake host log.
- `govkit/bin/lib/hand.mjs` and `govkit/bin/lib/action.mjs`: no additional wiring was needed. The CLI already routes eligible retired callers into the primary checkout for Phase 1. The already-wanted path uses the Phase 1 start and `makePlace` before `startPlanner`; the existing approval dispatch leaves approve-only unopened and separates in-place continuation from fresh planner launch. The named lifecycle proof exercises approve-and-plan; the handoff and approval variants remain on their existing paths.
- `capabilities/sessions.md`: applied the approved naming, placement and ownership wording from the wanted item, keeping unchanged scenarios and existing plan references.

## Proof observed
`node --test --test-name-pattern='completed session intake' tests/govkit/hand-end.test.mjs`: the initial run failed because the test import edit had not been applied. After correcting the test imports, both the CLI lifecycle and the injected cleanup case passed (2 tests, 0 failures, 8.1 s). No other test file was run. Final result: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The CLI help for `name` still says a finished planner always keeps its title, although an eligible retired caller can explicitly take a new topic. The help text is outside this unit's write scope. · evidence: `govkit/bin/govkit.mjs`, `NOTE.name`, versus `govkit/bin/lib/action.mjs`, `nameCommand` and `retiredForTopic` · touches: tasks (the reviewer said delivery) · why: Added the stale name help to the pending guidance task; no behavior or approved Meaning changes.

---

entry: 6
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: dc95d8192
summary: Same-session continuation keeps ownership across checkout origins until the change ends or transfers, and an uncertain planner launch cannot be retried blindly.
task: 4
outcome: done
worker: tasks-20261211140513 · openai-codex/gpt-6.2-sol

## Done
- `govkit/bin/lib/action.mjs`: records stable-session ownership for in-place and same-session fallback, tied to the change's place and the default tip at acquisition. Older or unrelated acceptance receipts do not release it; a committed withdrawal carries the matching place token. Without a stable ID the owning worktree remains the context.
- `govkit/bin/govkit.mjs`: supplies the actual caller session context to the intake guard before target checkout redirection. The caller can continue its own work from the primary or retired origin, but it cannot open unrelated intake while responsible for the change.
- `govkit/bin/lib/hand.mjs`: confirmed transfer releases local continuation ownership and preserves the existing refusal for the handing session. Both handoff forms refuse duplicate launches when a planner might already have started. Waiting reports that uncertainty without treating an absent worker result as proof that an independent planner did not start.
- `tests/govkit/action-intent.test.mjs`: one disposable Git fixture and fake launcher cover refusal and own-change access from both origins, a stale same-name receipt and an unrelated receipt, matching withdrawal and in-place completion, approve-only, already-wanted and simple handoffs, confirmed transfer, and uncertain retry refusal after a wait. Cleanup checks the worktree registrations and the absence of the fixture and launcher folders.

## Proof observed
- The new focused test failed before the implementation because unrelated intake returned exit 0 from the primary checkout while the caller owned the local continuation.
- `node --test --test-name-pattern='intake continuation' tests/govkit/action-intent.test.mjs` — one test, zero failures, about 16 seconds total — passed
- `git diff --check` — passed
- Reused the existing simple one-yes, approve-and-stop and model-gating cases as coverage of unchanged policy; those cases were not rerun by this worker.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
- Add a way to reconcile an uncertain planner hand with confirmed host evidence · why: an absent result cannot settle an independent planner launch, so the kit safely refuses retries but cannot yet attach a found session to the hand or record a confirmed non-start · seen: `govkit/bin/lib/hand.mjs`, uncertain planner launch and wait · for: sessions

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: dc95d8192
summary: Aligned intake guidance with reuse of an accepted change's planner.
task: 5
outcome: done
worker: tasks-20261211141140 · openai-codex/gpt-6.2-sol

## Done
- `govkit/rules/always.md` and the regenerated static block in `AGENTS.md` now describe who can take a request and who keeps or hands on the work, without defining intake by its workspace.
- `govkit/cards/planning.md` directs any intake session to rate and hand off an already-wanted item, or continue if the host cannot start a planner.
- `govkit/docs/hand-over.md` tells owners and maintainers where to find Phase 1 research, how to reuse a finished conversation, and when its done title changes.
- `govkit/bin/govkit.mjs` explains the eligible rename in `govkit help name`; no naming logic or live-role protection changed in this task.
- `govkit/text-limits.txt` lowers the always-on block, the Phase 1 planning card, and their two source file limits; no raises, additions, or removals.

## Proof observed
`node govkit/bin/text-limits.mjs` exited 0; every reported size equalled its limit, with no missing or stale entries — passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The completion message still directs all later commands to the main folder, contrary to the newly supported intake from the retained planner folder. Its source and existing assertions are outside this task. · evidence: `endLines` in `govkit/bin/lib/complete.mjs`; `tests/govkit/command-reminders.test.mjs` asserts the old instruction · touches: tasks (the reviewer said delivery) · why: Added a completion reminder task with focused proof while keeping existing primary launcher advice.

---

entry: 8
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: e88358c1b
summary: Verified primary placement regression updated; remaining fixture alignment is incomplete.
task: 6
outcome: partly done
worker: tasks-20261211141530 · openai-codex/gpt-6.1-terra

## Done
Renamed and updated the existing Phase 1 research regression in tests/govkit/hand-packets.test.mjs to supply a verified primary workspace, assert its explicit launch flag and recorded workspace, and preserve the packet assertions.

## Proof observed
- `node --test --test-name-pattern='Phase 1 research uses verified primary placement' tests/govkit/hand-packets.test.mjs` · one test passed, zero failed · passed

## Differs from the task
Only the named regression was aligned. Other Phase 1 fake-host research fixtures in the assigned files remain to be updated; the shared fake defaults in tests/govkit/hand-shared.mjs do not provide a verified primary workspace, and that shared file is not named for mutation by this task. No other test was run.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The remaining Phase 1 research fixtures still need verified primary workspace data before the task is complete · evidence: tests/govkit/hand-shared.mjs and tests/govkit/hand-rereview.test.mjs · touches: tasks (the reviewer said delivery) · why: Added the shared fake-host helper to the fixture alignment scope and required proof of an affected return or rereview case.

---

entry: 9
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: dadf2b198
summary: Align Phase 1 research fixtures with verified primary placement
task: 6
outcome: done
worker: tasks-20261211141704 · openai-codex/gpt-6.2-sol

## Done
- `tests/govkit/hand-shared.mjs` now provides an opt-in Phase 1 fake host with a primary workspace listing and launch/inspect placement evidence. Explicit overrides still simulate launch errors or misplaced sessions; the generic change-workspace fake is unchanged.
- `tests/govkit/hand-packets.test.mjs` keeps the existing named regression and checks for the explicit primary workspace and checkout on the launch call. Updated the other affected Phase 1 cases.
- `tests/govkit/hand-return.test.mjs` and `tests/govkit/hand-rereview.test.mjs` use the verified fixture without changing return, ownership or notice behavior. The existing session test also checks the workspace sent on the notice-enabled launch.
- `tests/govkit/usage.test.mjs` supplies verified placement only for the two affected research cases. `tests/govkit/hand-end.test.mjs` already supplies verified primary placement in its intake case; its cleanup assertions were left unchanged.

## Proof observed
- `node --test --test-name-pattern='Phase 1 research uses verified primary placement' tests/govkit/hand-packets.test.mjs` — 1 test passed
- `node --test --test-name-pattern='^C sessions: planning and open rename the calling session' tests/govkit/hand-rereview.test.mjs` — 1 test passed

## Differs from the task
No. The placement regression already had the requested name, so it was updated in place rather than renamed or duplicated.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: dadf2b198
summary: Completion shows verified retained planners how to take another request and keeps the main checkout direction.
task: 7
outcome: done
worker: tasks-20261211141930 · openai-codex/gpt-6.2-sol

## Done
- `govkit/bin/lib/complete.mjs`: rechecks the intake caller after cleanup, from the actual retained folder. The new-request instructions use the primary launcher without changing folders. Unverified callers and withdrawals still get the main checkout direction without an intake promise.
- `tests/govkit/command-reminders.test.mjs`: checks that the verified planner gets the command and primary launcher path, and that other callers and cases without a retained folder do not get the hint.
- `tests/govkit/complete-merge.test.mjs` and `tests/govkit/hand-end.test.mjs`: keep the report order, cleanup and withdrawal assertions; check the launcher and main checkout without fixing the acceptance wording.

## Proof observed
- `node --test tests/govkit/command-reminders.test.mjs`: the new case failed before the reminder change; all three cases passed after it: passed
- `git diff --check -- govkit/bin/lib/complete.mjs tests/govkit/{command-reminders,complete-merge,hand-end}.test.mjs`: passed
- `tests/govkit/complete-merge.test.mjs` and `tests/govkit/hand-end.test.mjs`: outside this task's named proof and not run by this worker: not verified

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: 6d9040e55
summary: Findings: focused proofs passed, but the project check failed and the intake guard misses active and withdrawn caller cases.
reviewer: independent · openai-codex/gpt-6.2-sol

## Proofs run
- task 1 · `node --test --test-name-pattern='intake caller origin' tests/govkit/git-store.test.mjs` · exit 0 · 1.1 s
    # Subtest: intake caller origin: git fixture and CLI routing enforce receipt, retired, reused and active boundaries
    ok 2 - intake caller origin: git fixture and CLI routing enforce receipt, retired, reused and active boundaries
      ---
      duration_ms: 946.898815
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1091.224911
- task 2 · `node --test --test-name-pattern='Phase 1 research placement' tests/govkit/launch.test.mjs` · exit 0 · 1 s
    # Subtest: Phase 1 research placement leaves role titles alone except for the validated retired caller’s new topic
    ok 3 - Phase 1 research placement leaves role titles alone except for the validated retired caller’s new topic
      ---
      duration_ms: 349.707721
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 951.186278
- task 3 · `node --test --test-name-pattern='completed session intake' tests/govkit/hand-end.test.mjs` · exit 0 · 7.8 s
    # Subtest: completed session intake: the fixture cleans up even when a step throws
    ok 2 - completed session intake: the fixture cleans up even when a step throws
      ---
      duration_ms: 109.65351
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7743.981466
- task 4 · `node --test --test-name-pattern='intake continuation' tests/govkit/action-intent.test.mjs` · exit 0 · 15.7 s
    # Subtest: intake continuation keeps local ownership until the matching receipt and preserves fresh handoffs
    ok 1 - intake continuation keeps local ownership until the matching receipt and preserves fresh handoffs
      ---
      duration_ms: 15495.417209
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 15656.943198
- task 5 · `node govkit/bin/text-limits.mjs` · exit 0 · 0.1 s
    file records/items.md: 4204 bytes, limit 4204
    file records/plan-ledger.md: 19114 bytes, limit 19114
    file records/plan.md: 11564 bytes, limit 11564
    file records/research.md: 4310 bytes, limit 4310
    file rules/always.md: 8586 bytes, limit 8586
    file rules/capabilities.md: 2577 bytes, limit 2577
    file rules/findings.md: 4219 bytes, limit 4219
    file rules/follow-ups.md: 4347 bytes, limit 4347
    file rules/ratings.md: 15923 bytes, limit 15923
    file rules/research.md: 3196 bytes, limit 3196
    file rules/workers.md: 1147 bytes, limit 1147
    file standards/documentation.md: 1696 bytes, limit 1696
    file standards/live-check.md: 1115 bytes, limit 1115
    file standards/testing-guide.md: 2919 bytes, limit 2919
    file standards/testing.md: 7711 bytes, limit 7711
- task 6 · `node --test --test-name-pattern='Phase 1 research uses verified primary placement' tests/govkit/hand-packets.test.mjs` · exit 0 · 1.1 s
    # Subtest: Phase 1 research uses verified primary placement
    ok 1 - Phase 1 research uses verified primary placement
      ---
      duration_ms: 896.571344
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1068.105346
- task 7 · `node --test tests/govkit/command-reminders.test.mjs` · exit 0 · 0.2 s
    # Subtest: completion offers new intake only from a verified retained folder and keeps the main launcher location
    ok 3 - completion offers new intake only from a verified retained folder and keeps the main launcher location
      ---
      duration_ms: 1.79061
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 140.430396

## Mechanical check
- Size: 23 files changed, +853 -170 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 2 (entry 4): No. The task proof ran test-first without a commit, as the packet required. No other test file was run., task 6 (entry 9): No. The placement regression already had the requested name, so it was updated in place rather than renamed or duplicated.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 258.5 s
    test at tests/govkit/open.test.mjs:424:1
    ✖ open and plan written refuse items whose requirement changes cannot all be applied; an add of a name now live makes an item stale (1276.283543ms)
      Refusal: active-change (stop): this session owns active change p1 and cannot take unrelated intake Nothing was written.
          at refuse (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/refusal.mjs:6:70)
          at continuationFor (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:395:9)
          at checkIntakeCaller (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:407:24)
          at startRun (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:541:3)
          at file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:537:48
          at inCommand (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/git-store.mjs:29:16)
          at start (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:537:32)
          at file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/tests/govkit/open.test.mjs:448:3
          at inRepo (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/tests/govkit/fixtures.mjs:34:32)
          at TestContext.<anonymous> (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/tests/govkit/open.test.mjs:424:145) {
        exit: 1
      }
- Proof lines: task 1 d26e261b6883; task 2 12607ae8c53b; task 3 fa38aca2996e; task 4 e28ecf902f17; task 5 62097a969d6a; task 6 ed0b569980f8; task 7 b6a9d21e034b
- Checked on: code e98f59e9fcade3a4014fb012725514223a6b0641 · default branch e1de7eb62d3f6f29e48edb85c2b2d5fe4b73c964 · project check failed
flags: differs from the task, task 2; differs from the task, task 6; project check failed

## What was read and what the check flagged?
Read the whole packet, the plan and approval ledger, the execute evidence, the changed-file list and the delivery diff. All seven named proofs passed. The project check failed in the stale-item test; it never reached the stale-item assertion. The check flagged two nonliteral “Differs from the task” answers: the placement worker reports a test-first run without a worker commit, and the fixture worker updated the existing, already-named regression. Neither answer describes a change in functional scope. The earlier partly delivered fixture work was superseded by the completed fixture entry. No tests were run by this reviewer.

## Is each task delivered as planned?
- Guard intake by its caller (task 1): the pure classifier, Git receipt lookup, CLI guard and scoped naming are present; the focused Git/CLI proof covers canonical retired folders, active worktrees and stale receipts. It does not establish the approved ownership boundary for an independently started planner operating from primary, and the physical-origin path does not recognize committed withdrawals. See findings.
- Place research and rename the retired session (task 2): both Paseo transports use a verified primary workspace, with cwd/inspection verification and no blind launch fallback on uncertain placement. The narrow done-title exception protects unrelated role titles. The three focused fake-host checks passed; the CLI spawn still receives explicit cwd.
- Verify the complete intake and handoff path (task 3): the lifecycle diff proves actual acceptance, retained cwd, title change, primary research and return, one new planner, and refusal of the original conversation's write while that planner is present. The test verifies cleanup on success and injected failure. The existing Phase 2 approval/launch paths are reused and the capability diff matches the item wording. The refusal case exercises the active session only while standing in its worktree.
- Protect same-session continuation and handoff variants (task 4): the diff records a local continuation token, retains it over unrelated and older receipts, and releases it on matching termination or confirmed transfer. The focused proof covers the local ownership and handoff variants, including unknown launch retained on wait. The new guard prevents the project stale-item fixture from reaching its intended assertion because the fixture reuses the active owner's ID for a second planner. The local-continuation proof is not proof for separately started planners.
- Align intake guidance (task 5): the rule, static copy, planning instruction, help and hand-over guide were updated and the four affected limits lowered. The byte-limit proof passed. The per-sentence placement proof is incomplete; see findings.
- Align existing Phase 1 research fixtures (task 6): the opt-in fake supplies verified primary workspace and placement data without weakening explicit bad-placement or Phase 2 cases. The named packet proof passed in the check; the final worker record also reports a focused rereview pass with an assertion on the notice workspace. The temporary brief was moved inside the disposable repository for fixture hygiene.
- Correct the completion reminder (task 7): the accepted retained-caller path offers the primary launcher from the old folder, while unverified callers and withdrawals retain the general direction. The reminder proof passed, and the associated report and cleanup assertions were adjusted without removing the original checks.

## Did anything unplanned change?
The 23 changed product/test files are covered by the final tasks and fit their purposes. The other two files in the range are the plan and ledger, carrying the governed fixture, help and reminder corrections and the work records. No workspace migration, automatic closing of completed workspaces, or unrelated planning redesign was delivered.

Scope, ratings and unchanged requirements: The advertised accepted-session flow is present, including new intake, verified research placement, a separate planner at approval and isolated in-place edits. The active-session exception in practice extends beyond the item: changing shell cwd lets a separately started active planner pass as primary despite available ownership evidence. This is a delivery gap, not a reason to expand the approved work. The changes and corrected tasks are within the listed parts and still fit middle risk, low openness and middle reach; no new live trial or worktree migration was introduced. Established worker return, no-workspace fallback and cleanup paths remain, but the kit-text placement-proof requirement is not fully satisfied. The project check failure precludes an overall regression pass.

## Was every action taken covered by an approval?
None taken. Compared every evidence entry's “Actions that needed a yes” with every task's “Actions: none”, the plan's no-special-action section and the recorded “Approve current change” approval. The shown test activity uses local scratch Git and fake hosts. Historical live trials were research inputs, not delivery actions.

## Were the planned tests and documents made?
The named tests exist and ran according to the mechanical check; the recorded focused rereview also passed. The strongest lifecycle proof covers Git/checkout routing, fake host handoff and failure cleanup; it runs the Node kit directly, not through the primary shell launcher named by the reminder. The in-memory classifier and fake transports avoid real Git/service dependencies for the narrow decisions. The ownership integration fixture exercises cases that depend on Git receipts and cwd. The project run is red, not a clean-checkout pass. The committed history bundles the planned regressions with their implementation even where the worker observed red before green, so it does not give the required committed test-before-code record. The user guide makes the planned placement and title points and keeps the primary-checkout direction for general commands. The new planning-card instruction changes more than the already-wanted sentence listed in the placement proof; the rule also has rewritten ownership instructions not accounted for individually.

## Is each scenario shown by evidence?
Naming:
- A main session: the accepted-session lifecycle proves done-to-main on new intake; the launch proof also covers explicit topic changes and protected titles.
  To check: In the accepted planner conversation, start intake on a different topic; its title should become main followed by that topic.
- A session of a change: the lifecycle and launch proofs show role titles for the new planner and research worker; existing worker roles are preserved by the scoped rename logic.
- A finished change: the lifecycle shows the done title after acceptance, with the next rename only when intake starts. The approved wording for a session after its change ended is not demonstrated for committed withdrawals; see findings.
  To check: Accept a change while talking to its planner; the title should stay done followed by the change until you give that conversation a new topic or start another change.
- A host without session names: the no-launcher caller proof exercises a successful name command without setting a title; the existing rereview case checks that plain CLI planning continues without naming.

Workspace placement:
- The planner of a change: the lifecycle proof observes the new planner's title, workspace ID and cwd on the launch call and the approved item in the new worktree’s start record.
  To check: Say to plan the next approved item now; look for its planner in the new change's workspace, not in the old one.
- A worker of a change: the focused rereview case confirms the pre-open notice uses primary and the post-open worker still uses the change's workspace.
- Research before the change exists: the lifecycle, packet, launch and rereview evidence show verified primary placement, no new change workspace, and a returned research report and timer removal.
  To check: Ask for research on a new request from the old conversation before approving it; the worker should be in the project's primary checkout, the answer should return to that conversation, and no workspace for the new change should appear yet.
- A host without workspaces: the existing launch checks show the CLI adapter starts a worker at the supplied cwd without a workspace, and the hand output still reports none. No live host needed.

Ownership:
- The owner approves what is wanted and says to plan now: the lifecycle checks one fresh planner with the selected item and refusal of the original caller's write.
  To check: Approve a new item and say to plan now in the finished conversation; it should tell you where the new planner is, and that planner should pick up the approved item.
- The owner approves and stops: the continuation proof records the item and sees neither a planner launch nor a change folder.
  To check: Approve a different request but say to stop there; the item should remain wanted, with no planner or new workspace.
- An item that is already wanted: the continuation proof directs the retired caller to plan a wanted item and sees one planner start and take ownership.
  To check: From the finished conversation, ask to work on an item that is already wanted and ready; after the starting ratings, its planner should open directly without a second item approval.
- Simple work: the continuation proof observes one fresh planner at the item's yes and refusal of a write from the original session.
  To check: Approve an item marked simple and say to proceed; its planner should start at that yes without a separate ask to approve a plan.
- Work done in place: the continuation proof observes no planner launch, blocks unrelated work while the intake session owns the change, and completes an edit made in the temporary worktree.
  To check: Approve an eligible in-place edit; the same conversation should keep the work, open no separate planner, and make the edit in the temporary change folder.
- The session that handed the change on: lifecycle and continuation proofs show the refusal while a fresh planner is present; the existing planner-holds lookup still lifts it when the host confirms the planner is gone or closed. This guard is separate from refusing unrelated requests by the fresh planner itself.
- A host that cannot start a session: the continuation proof uses no launcher and demonstrates that the old caller keeps ownership and can still work on the matching change.

## What could be improved
none

## Findings
- [corrected] The project check fails before testing stale-item refusal: the fixture leaves its first locally owned change active and uses the same session ID to start the second plan. Preserve the stale-item assertion with a genuinely distinct session or valid end of the first ownership, without weakening the guard. · evidence: project check above; tests/govkit/open.test.mjs:424–449; tests/govkit/fixtures.mjs:94 · touches: delivery · why: Planned isolated failing regressions, fixture repair, and launcher and withdrawal guard corrections.
- [corrected] A separately launched planner can start unrelated intake by running from primary. Only same-session continuations acquire a session-keyed claim; the primary decision does not compare the current session against an active planner's recorded ref or verified host origin. Test a fresh planner using its unchanged session ID from primary as well as from the change folder. · evidence: govkit/bin/lib/action.mjs:378–415; govkit/bin/lib/git-store.mjs:511–524; govkit/bin/lib/hand.mjs:1033–1034; tests/govkit/hand-end.test.mjs active refusal loop · touches: delivery · why: Planned isolated failing regressions, fixture repair, and launcher and withdrawal guard corrections.
- [corrected] A planner in its withdrawn change's retained folder cannot start new intake even when a committed withdrawal establishes closure. The origin decision sees a retained branch as active or requires acceptance for a removed branch; matching withdrawal only releases a local continuation claim, after which the physical-origin decision still rejects the withdrawn folder. · evidence: govkit/bin/lib/action.mjs:378–415 and withdrawn route; govkit/bin/lib/git-store.mjs:511–524; plan's Caller eligibility decision · touches: delivery · why: Planned isolated failing regressions, fixture repair, and launcher and withdrawal guard corrections.
- [corrected] The kit-text placement table does not account for every changed sentence, including the new name-command and continuing-owner instructions in the always-on rule and the changed clarification instruction in the planning card. The byte-limit check does not prove placement. · evidence: Kit text proof table versus govkit/rules/always.md section 6 and govkit/cards/planning.md understand step; Kit text placement proof requirement · touches: tasks · why: Added sentence-level delivery reconciliation and an explicit test-only checkpoint for new regressions; the owner agreed to preserve previous commit history.
- [corrected] The planned regression tests and the code they prove were committed together, so the testing standard's committed test-before-code proof is missing. A test-first worker run without a commit is useful evidence but does not establish that order in history. · evidence: commits 4c0601d07, c8bc5e1bc and 6d9040e55; testing standard, The plan's tests and the executor's · touches: tasks · why: Added sentence-level delivery reconciliation and an explicit test-only checkpoint for new regressions; the owner agreed to preserve previous commit history.

---

entry: 12
kind: owner-answer
record: plan-ledger
plan: completed-session-starts-planning
action: planning
route: corrected
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: Yes
base: 0ac063499
summary: the owner's words on the route corrected, which needed none

## Rounds answered
- none: the route needed no owner, so no round is answered

---

entry: 13
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: fcc933d8c
summary: Isolated both ownership failures before the fix and separated the stale-item fixture's session identities.
task: 8
outcome: done
worker: tasks-20261211193541 · openai-codex/gpt-6.2-sol

## Done
- `tests/govkit/open.test.mjs`: uses a separate session for the second plan and leaves the original stale-item assertion intact.
- `tests/govkit/hand-end.test.mjs`: uses real Git and the fake host to launch a planner and exercise the same identity from both checkouts. Commits a legitimate retained withdrawal in the scratch repository, then recreates the same name and folder while leaving the old receipt on the records branch. The replacement planner can work on its own change and refuses unrelated intake.

## Proof observed
`node --test --test-name-pattern='delivery ownership correction' tests/govkit/hand-end.test.mjs` exited 1, with exactly two expected failures in 7.6 s. The launched planner could work on its own change from both checkouts and was refused unrelated intake from the change folder, but primary admitted it (status 0). The recorded withdrawal kept the folder, and the reused place still refused unrelated intake; the legitimately withdrawn planner was incorrectly refused `active-change` from the retained folder (status 1). Pre-fix proof that exposes both gaps: passed

## Differs from the task
No worker commit, as instructed. The planner must commit the two test files alone before starting the ownership and withdrawal fix. Earlier commits were not rewritten; disclose the earlier test ordering gap in delivery. The stale-item case is left for its named verification in the implementation task; it was not run here.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: 3ea3d882e
summary: Guard launched planner ownership from primary and allow verified withdrawal to reopen intake.
task: 9
outcome: done
worker: tasks-20261211193809 · openai-codex/gpt-6.2-sol

## Done
- `govkit/bin/lib/hand.mjs`: Bind planning launches to the current place; resolve the latest confirmed planning hand in each registered change worktree independently of the caller's directory.
- `govkit/bin/lib/action.mjs`: Match the host's session ID to the current hand. Record the withdrawing hand and place with the route, require matching terminal evidence before releasing intake, and check active ownership before using old receipts. For a retained branch require the terminal branch tip as well as the records receipt.
- `govkit/bin/lib/git-store.mjs`: Require the caller's checkout and registration to agree and let the intake decision recognize a verified withdrawal without admitting a reused or ambiguous folder.
- `govkit/bin/govkit.mjs`: Keep the shared ownership decision ahead of checkout redirection and automatic dispatch for guarded commands, including naming.

## Proof observed
- `node --test --test-name-pattern='delivery ownership correction' tests/govkit/hand-end.test.mjs` — both cases passed after tightening launch-record matching (2 tests, 0 failures); passed
- `node --test --test-name-pattern='open and plan written refuse items whose requirement changes cannot all be applied; an add of a name now live makes an item stale' tests/govkit/open.test.mjs` — the corrected fixture reached the stale-item refusal (1 test, 0 failures); passed

## Differs from the task
No. The stale-item fixture was already corrected in the handed base and was verified without editing it.

## Actions that needed a yes
None.

## What could be improved
None.

## Findings
None.

---

entry: 15
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: d4160bb92
summary: Ownership regressions pass; project check still fails on a second reused-session fixture.
reviewer: same context · gpt-6.2-sol

## Proofs run
- task 8 · `node --test --test-name-pattern='delivery ownership correction' tests/govkit/hand-end.test.mjs` · exit 0 · 9.8 s
    # Subtest: delivery ownership correction: a recorded withdrawal frees its retained folder but not a reused place
    ok 2 - delivery ownership correction: a recorded withdrawal frees its retained folder but not a reused place
      ---
      duration_ms: 5681.906585
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9766.99789
- task 9 · `node --test --test-name-pattern='delivery ownership correction' tests/govkit/hand-end.test.mjs` · exit 0 · 9.7 s
    # Subtest: delivery ownership correction: a recorded withdrawal frees its retained folder but not a reused place
    ok 2 - delivery ownership correction: a recorded withdrawal frees its retained folder but not a reused place
      ---
      duration_ms: 5138.924086
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9620.475616

## Mechanical check
- Reused: the code is unchanged since the check at 578f6dd7e; not run again: the proofs of tasks 8, 9 and the project's check (--fresh runs everything again).
- Size: 24 files changed, +990 -176 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 8 (entry 13): No worker commit, as instructed. The planner must commit the two test files alone before starting the ownership and withdrawal fix. Earlier commits were not rewritten; disclose the earlier test ordering gap in delivery. The stale-item case is left for its named verification in the implementation task; it was not run here., task 9 (entry 14): No. The stale-item fixture was already corrected in the handed base and was verified without editing it.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 257.8 s
    test at tests/govkit/open.test.mjs:247:1
    ✖ plan written: the plan keeps the items it was opened for; its check; an item another plan holds is not ready (2193.218982ms)
      Refusal: active-change (stop): this session owns active change p1 and cannot take unrelated intake Nothing was written.
          at refuse (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/refusal.mjs:6:70)
          at ownershipFor (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:428:9)
          at checkIntakeCaller (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:440:49)
          at startRun (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:574:3)
          at file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:570:48
          at inCommand (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/git-store.mjs:29:16)
          at start (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/govkit/bin/lib/action.mjs:570:32)
          at file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/tests/govkit/open.test.mjs:267:3
          at inRepo (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/tests/govkit/fixtures.mjs:34:32)
          at TestContext.<anonymous> (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/completed-session-starts-planning/tests/govkit/open.test.mjs:247:124) {
        exit: 1
      }
- Proof lines: task 8 c864934daba5; task 9 948894633600
- Checked on: code d96a16280a4af98e852dbb21ddd6bc029f429857 · default branch d4160bb922373e9479245cb9d9d82e13f91a8b8a · project check failed
flags: differs from the task, task 8; differs from the task, task 9; project check failed

## What was read and what the check flagged?

Reviewed the correction plan, evidence, changed-file list and mechanical results. Both ownership cases pass; the full project check rejects the second intake in another open.test.mjs fixture.

## Is each task delivered as planned?

The new regression files were committed before the behavior fix. The worker evidence flags describe the planner-owned test commit and the fixture being already present, not omitted work. The earlier test commit-order gap is disclosed and history preserved as authorized.

## Did anything unplanned change?

No extra paths in the correction diff; the six changed code and test files are named by the correction tasks.

## Was every action taken covered by an approval?

No special actions were reported or approved for the correction tasks.

## Were the planned tests and documents made?

Both new ownership cases passed in mechanical verification and were committed separately before their fixes. The supplemental guidance accounting is in the plan; no additional guidance files changed in the correction.

## Is each scenario shown by evidence?

The two corrected ownership cases have passing focused evidence. The full stale/held-item verification remains blocked by the reused-session fixture and project verification has not passed.

## What could be improved

none

## Findings

- [corrected] In the held-item readiness fixture, use a different session for the second plan so it reaches the item-held refusal rather than the unrelated-intake ownership guard; keep the asserted item readiness behavior. Confirm whether the project check reports any other failures before resubmission. · evidence: project check at 578f6dd7e, tests/govkit/open.test.mjs:247–267 · touches: tasks (the reviewer said delivery) · why: Add a fixture-only task preserving the original held-item assertion.

---

entry: 16
kind: owner-answer
record: plan-ledger
plan: completed-session-starts-planning
action: planning
route: corrected
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: Yes
base: bd5c0d93a
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 3
- entry 11
- entry 15

---

entry: 17
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: 8224750fb
summary: Restored the held-item readiness fixture with a distinct second session.
task: 10
outcome: done
worker: tasks-20261211200406 · openai-codex/gpt-6.1-terra

## Done
Changed `tests/govkit/open.test.mjs` to start and open the second plan using session `s2`, preserving the held-item assertion and ownership guards.

## Proof observed
`node --test --test-name-pattern='plan written: the plan keeps the items it was opened for' tests/govkit/open.test.mjs`: one test passed, including the held-item assertion; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 18
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: 32b483110
summary: Held-item fixture passes; uncertain-launch fixture still checks obsolete output.
reviewer: same context · gpt-6.2-sol


## What was corrected

The held-item fixture uses a distinguishable second session and the original assertion passes, addressing the previous delivery finding.

## Checked against

Checked the fixture correction and evidence at 32b483110; the focused proof passed. The full check still fails in an uncertain-launch fixture that expects outdated output.

## Findings

Read the current mechanical check, task evidence and retained failure output; the held-item proof passed and the project check failed.

- [corrected] Update the uncertain-planner fixture to verify the current uncertainty receipt and refusal to retry or continue locally rather than the obsolete phrase recorded as unknown. Do not weaken launch uncertainty handling. · evidence: retained project failure at 32b483110 and tests/govkit/hand-packets.test.mjs:672–684 · touches: tasks · why: Added a narrow fixture-only correction that checks current durable uncertainty and preserves the guard.

---

entry: 19
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: 6edae2f95
summary: Corrected the uncertain-launch fixture to check durable state and safety guidance.
task: 11
outcome: done
worker: tasks-20261211201207 · openai-codex/gpt-6.1-terra

## Done
Updated `tests/govkit/hand-packets.test.mjs` to check the retained worktree and branch, recorded unknown state and hand-over identifier, and prohibition on retrying or continuing locally while unverified. No production code changed.

## Proof observed
`node --test --test-name-pattern='planner: a failed or uncertain start leaves the place' tests/govkit/hand-packets.test.mjs`: 1 test passed, 0 failed; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: 838c92a86
summary: Uncertain launch proof passes; the diverged-clone fixture conflicts with session ownership.
reviewer: same context · gpt-6.2-sol


## What was corrected

The uncertain-launch fixture now checks the durable receipt and guard rather than stale text, as planned.

## Checked against

The named proof passed at 838c92a86. The project failure retained in the mechanical check comes from the diverged-clone fixture, which starts p3 while p2 is active with the same test session.

## Findings

- [corrected] Give the p3 intake in the diverged-clone test a separate session while preserving both default-diverged assertions and pull recovery. Inspect whether any ownership ambiguity remains after separating the callers; do not weaken guards. · evidence: project check at 838c92a86, tests/govkit/complete-clones-and-checks.test.mjs:136–165 · touches: tasks · why: Add a fixture-only task that preserves divergence and recovery assertions.

---

entry: 21
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: findings
date: 2026-12-11
session: 01a26348-b17a-77d0-af2d-808ae800db0c
authority: none needed
base: 19226803a
summary: Assigned a distinct session to the third intake; focused proof exposed an ownership refusal.
task: 12
outcome: partly done
worker: tasks-20261211202443 · openai-codex/gpt-6.1-terra

## Done
Changed `tests/govkit/complete-clones-and-checks.test.mjs` to use session s3 consistently for the third plan's intake and recovery. Both divergence refusal assertions and pull recovery remain unchanged. No production code was changed.

## Proof observed
`node --test --test-name-pattern='in a clone whose local and remote default diverged' tests/govkit/complete-clones-and-checks.test.mjs` failed: `ambiguous-origin` at `readyCompletion(wt2, 'p2')`, before the second divergence refusal and recovery could execute. not verified

## Differs from the task
The requested proof does not pass; the ownership refusal needs investigation outside this fixture-only task.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] The focused divergence fixture encounters an unexpected ownership refusal when starting completion for the second plan after the third intake starts, preventing verification of the second refusal and pull recovery; this may indicate an implementation defect. · evidence: `tests/govkit/complete-clones-and-checks.test.mjs:159` and `govkit/bin/lib/action.mjs:426`, focused proof failure · touches: tasks (the reviewer said delivery) · why: Add a bounded diagnostic task to distinguish fixture ownership from a code defect and restore the two divergence assertions and pull recovery without weakening ownership.

---

entry: 22
kind: owner-answer
record: plan-ledger
plan: completed-session-starts-planning
action: planning
route: corrected
date: 2026-12-11
session: 01a266c9-bc11-7591-9f07-eb0e0ff011d8
authority: yes
base: 343ed7834
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 18
- entry 20
- entry 21

---

entry: 23
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: findings
date: 2026-12-11
session: 01a266c9-bc11-7591-9f07-eb0e0ff011d8
authority: none needed
base: 9cd5721cf
summary: Diagnosed a production ownership defect exposed by the diverged-clone proof
task: 13
outcome: partly done
worker: tasks-20261211203549 · openai-codex/gpt-6.1-terra

## Done
Inspected the caller, worktree and session-claim paths. The completion caller is ctx(wt2), on active change/p2, with fixture session s1. The fixture's no-launcher helpers also used s1 for p1 and p2; s1 retains continuation claims for both. After p1 is accepted locally, its claim is normally ignored because its acceptance is on local main. Once origin/main diverges, defaultOrHead selects origin/main, which lacks that acceptance. ownershipFor searches base..origin/main and wrongly treats the accepted p1 claim as active alongside p2, yielding ambiguous-origin. p3 uses separate session s3 and is not the conflicting claim. No fixture change made: separate callers would conceal the production defect.

## Proof observed
`node --test --test-name-pattern='in a clone whose local and remote default diverged' tests/govkit/complete-clones-and-checks.test.mjs` failed at readyCompletion(wt2, 'p2') with ambiguous-origin, before the acceptance divergence and pull-recovery assertions; 0 passed, 1 failed. not verified

## Differs from the task
Production cause found instead of a fixture-only cause; proposed regression and defect returned rather than changing production or masking it in the fixture.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] A locally accepted change's session claim becomes active again when local and remote defaults diverge, blocking the session's current change; add a focused regression that accepts a first change locally, starts a second in the same session, diverges the remote, and verifies the first claim remains retired while the second is admitted, without weakening the divergence refusal · evidence: tests/govkit/complete-clones-and-checks.test.mjs:136-164; govkit/bin/lib/action.mjs:397-426; govkit/bin/lib/inputs.mjs:64-72; govkit/bin/lib/session.mjs:17-27 · touches: tasks (the reviewer said delivery) · why: The failed divergence proof identifies a stale local continuation claim. Add a narrow correction to terminal acceptance lookup and keep the existing proof and guard checks.

---

entry: 24
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-11
session: 01a266c9-bc11-7591-9f07-eb0e0ff011d8
authority: none needed
base: 477bf52d2
summary: Retire continuation ownership using accepted receipts on either default branch
task: 14
outcome: done
worker: tasks-20261211203724 · openai-codex/gpt-6.1-terra

## Done
In govkit/bin/lib/action.mjs, continuation ownership checks accepted completion after the claim base on the selected default and the local default, applying the existing worktree and branch ancestry guard to each receipt. General default selection, divergence refusals and unrelated intake checks are unchanged.

## Proof observed
node --test --test-name-pattern='in a clone whose local and remote default diverged|delivery ownership correction' tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/hand-end.test.mjs — 3 tests passed, including divergence refusals and pull recovery; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 25
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: findings
date: 2026-12-11
session: 01a266c9-bc11-7591-9f07-eb0e0ff011d8
authority: none needed
base: 0a396285f
summary: The ownership correction passes; the project check found a conflicting approval fixture.
reviewer: same context · gpt-6.2-sol


## What was corrected
The divergence fixture now reaches both divergence refusals and confirms recovery after pulling. The follow-up diagnostics in the diverged-clone fixture correction and diagnosis tasks did not pass initially; the production ownership correction resolves the recorded deviation without weakening the ownership guard.

## Checked against
Read the ownership finding, the correction evidence at 0a396285f, and the retained mechanical check. All three named delivery proofs passed. The project check failed in the approval draft comparison test: the test reuses the first active plan's session for the second intake, so the expected ownership guard prevents reaching the draft comparison and withdrawal assertions.

## Findings
- [accepted] Restore the approval draft comparison fixture without weakening the ownership guard: avoid starting the second plan with the first plan still owned by the same session, and preserve the comparisons and withdrawal assertion. · evidence: project check at 0a396285f; `tests/govkit/check-route.test.mjs:186–210` · touches: tasks · why: Add a fixture-only correction that keeps both comparison cases and uses valid ownership.

---

entry: 26
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-11
session: 01a266c9-bc11-7591-9f07-eb0e0ff011d8
authority: none needed
base: 575de2f7c
summary: Restored the owner-route comparison fixture
task: 15
outcome: done
worker: tasks-20261211204522 · openai-codex/gpt-6-luna

## Done
Gave the second plan in the owner-route comparison test a distinct session (`s2`), so the first plan's still-owned session does not block its intake. Preserved the first-plan, draft-comparison, and withdrawal assertions. No production code changed.

## Proof observed
`node --test --test-name-pattern='an owner route records unchanged drafts' tests/govkit/check-route.test.mjs` passed (1 test, 0 failures). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 27
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: findings
date: 2026-12-11
session: 01a266c9-bc11-7591-9f07-eb0e0ff011d8
authority: none needed
base: fa1a4193c
summary: Approval fixture passes; item-readiness fixture still conflicts with session ownership.
reviewer: same context · gpt-6.2-sol


## What was corrected
The second plan in the approval-comparison fixture now uses a distinct session. Draft comparison and withdrawal checks were preserved and the named proof passed.

## Checked against
Read the named proof and the mechanical check at fa1a4193c. The project check still fails: the item-readiness fixture reuses the session that owns the active holding plan, causing an ownership refusal before the item-readiness assertion.

## Findings
- [accepted] Restore the item-readiness fixture so the caller testing a held item is distinct from its active owner. Preserve the refusal for delivered, dropped and held items and the no-write checks. Inspect the remaining suite for the same fixture pattern before another project check. · evidence: project check at fa1a4193c; `tests/govkit/action-intent.test.mjs:489–497` · touches: tasks · why: Group the confirmed item-readiness failure and audited ownership conflicts into a fixture-only correction with focused proofs before delivery.

---

entry: 28
kind: owner-answer
record: plan-ledger
plan: completed-session-starts-planning
action: planning
route: corrected
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: Please audit the situation and update the plan. Use researcher as needed with Terra medium
base: 9bfd798e6
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 23
- entry 25
- entry 27

---

entry: 29
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: 1b6914d6a
summary: Separated independent fixture owners while preserving the existing assertions.
task: 16
outcome: done
worker: tasks-20261212012618 · openai-codex/gpt-6.1-terra

## Done
- `tests/govkit/action-intent.test.mjs`: gave the held-item plan its own session in both the draft and direct-route cases.
- `tests/govkit/action-corrections.test.mjs`: gave the second plan and the independent follow-up holder separate, consistent sessions.
- `tests/govkit/check-route.test.mjs`: aligned the second plan's three direct routes with the session used to open it.

## Proof observed
`node --test --test-name-pattern="draft: a delivered, dropped or elsewhere-in-progress item|an item delivered, dropped or in progress is not drafted over|plan written with --unchanged|the planning start lists, under its own heading|an owner route records unchanged drafts" tests/govkit/{action-intent,action-corrections,check-route}.test.mjs`: all five named cases ran, 5 passed, 0 failed, 0 skipped; original assertions retained. passed

## Differs from the task
No. Shared defaults, production code, intentional refusals, and post-acceptance reuse were not changed; only calls representing the independent owners needed edits. No guard defect was observed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 30
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: findings
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: 0855489ae
summary: Independent callers verified; the active-branch refusal now precedes a checkout expectation.
reviewer: same context · gpt-6.3-astra


## What was corrected
Finding 27.1: separated holders and second callers in five cases. The evidence flag describes compliance, not a deviation.

## Checked against
Task 16, entry 29 and 0855489ae: only the three planned test files changed besides the ledger, no special actions, original assertions retained and all five passed. Project check failed before the old checkout assertion, so delivery is not cleared.

## Findings
- [accepted] Distinguish active-change refusal on change/other from ordinary wrong-checkout refusal and preserve no-write coverage for both. · evidence: project check at 0855489ae, tests/govkit/action-intent.test.mjs:148-150 · touches: tasks · why: Pin both distinct refusal paths rather than weakening the old checkout assertion.

---

entry: 31
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: findings
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: b7b72ad44
summary: Distinguished active-change refusal from the open-change checkout guard; the requested no-open-change guard does not apply to ordinary branches.
task: 17
outcome: partly done
worker: tasks-20261212013254 · openai-codex/gpt-6.1-terra

## Done
Updated tests/govkit/action-intent.test.mjs to assert the active-change refusal naming other, and separately the wrong-checkout refusal for an open change from an ordinary branch, checking absence of .govkit after each. Earlier assertions remain.

## Proof observed
node --test --test-name-pattern="start refuses what is not allowed" tests/govkit/action-intent.test.mjs: one named case passed. An earlier run failed because the no-open-change guard did not reject an ordinary branch; the test changed before the second run. passed

## Differs from the task
The original precise wrong-checkout assertion covers a target with no open change, but checkout only rejects change/* branches for that case. The ordinary branch assertion instead covers an open target; it cannot retain the original no-open-change protection.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] The requested no-open-change wrong-checkout refusal cannot be exercised from an ordinary branch: checkout permits it, so the original precise protection was not retained · evidence: govkit/bin/lib/target.mjs checkout; tests/govkit/action-intent.test.mjs named case and initial proof failure · touches: tasks · why: The intent-stage checkout condition requires a change branch. Exercise checkout directly there because start correctly rejects the caller earlier.

---

entry: 32
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: 5b158a4d5
summary: Retained the intent checkout refusal at its direct boundary.
task: 18
outcome: done
worker: tasks-20261212013424 · openai-codex/gpt-6.1-terra

## Done
Added a direct checkout assertion using target p2 and the inferred intent stage on change/other in tests/govkit/action-intent.test.mjs. Retained both start refusals and their no-write checks; added a no-write check for checkout. No production changes.

## Proof observed
node --test --test-name-pattern="start refuses what is not allowed" tests/govkit/action-intent.test.mjs: one test passed, zero failed; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 33
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: findings
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: d360aa578
summary: Ownership and checkout protections verified separately; all 885 tests passed.
reviewer: same context · gpt-6.3-astra


## What was corrected
Findings 30.1 and 31.1: the start call refuses unrelated active intake before checkout. Task 17 proves that and the open-plan wrong checkout; task 18 restores the original intent refusal directly on change/other with inferred stage. All three verify no draft writes.

## Checked against
Compared the corrections since independent review 11 with the plan through task 18 and check at d360aa578. Launched identities, token-bound withdrawal and reuse, and local acceptance across divergence now have lifecycle coverage. Independent test callers preserve the intended item, approval and branch assertions. The flagged task 17 deviation is resolved by task 18; both proofs and project check passed. No unplanned files or special actions. Timing: 287.3 seconds against 180; four changed files over 60 seconds, no timing exceptions assumed.

## Findings
- [accepted] tests/govkit/action-corrections.test.mjs took 69.7 s against the 60 s file limit; trim or obtain explicit owner allowance. · evidence: project check at d360aa578 · touches: delivery · why: Yes
- [accepted] tests/govkit/action-intent.test.mjs took 65.4 s against the 60 s file limit; trim or obtain explicit owner allowance. · evidence: project check at d360aa578 · touches: delivery · why: Yes
- [accepted] tests/govkit/complete-merge.test.mjs took 124.8 s against the 60 s file limit; trim or obtain explicit owner allowance. · evidence: project check at d360aa578 · touches: delivery · why: Yes
- [accepted] tests/govkit/hand-packets.test.mjs took 68.4 s against the 60 s file limit; trim or obtain explicit owner allowance. · evidence: project check at d360aa578 · touches: delivery · why: Yes

---

entry: 34
kind: owner-answer
record: plan-ledger
plan: completed-session-starts-planning
action: planning
route: corrected
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: Yes
base: bda2cf282
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 30
- entry 31
- entry 33

---

entry: 35
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: 33c1ec260
summary: Verified the existing caller-origin guard and its focused regressions.
task: 1
outcome: done
worker: tasks-20261212020150 · openai-codex/gpt-6.2-sol

## Done
`tests/govkit/git-store.test.mjs` already covers primary, retired, same-name reuse, active own-change and unrelated calls, and ambiguous origins. `govkit/bin/lib/complete.mjs` shares a read-only acceptance receipt lookup with completion. `govkit/bin/lib/git-store.mjs` distinguishes the actual retired child from the enclosing primary Git top. `govkit/bin/govkit.mjs` checks the caller before named mutation dispatch and retains the real cwd; `govkit/bin/lib/action.mjs` uses the validated caller context for naming and planning.

## Proof observed
`node --test --test-name-pattern='intake caller origin' tests/govkit/git-store.test.mjs`: 2 tests ran, 2 passed, 0 failed (1.11 s total); active unrelated and conflicting origins were rejected: passed

## Differs from the task
The implementation and tests were already present at the packet base; reverified without edits or commits. The earlier test-before-code history deviation is recorded and settled in the plan ledger.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 36
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: passed
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: 3996ced3b
summary: Caller guard reverified on unchanged code; full check passed within the four allowances.
reviewer: same context · gpt-6.3-astra


## What was corrected
The owner allowed the four measured overruns in entry 33 for this change only. No limits or code changed. Entry 35 reverified the caller guard without reimplementation; the earlier test ordering gap remains disclosed.

## Checked against
Review 33 and 3996ced3b have the same checked code f8486d94d. All prior scenario, scope, action and documentation checks stand. Both origin tests passed, including unrelated and conflicting caller rejection. All 885 tests passed in 287.1 s; all four file times were below the respective approved measurements. No new actions or deviations.

## Findings
none

---

entry: 37
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: 0142cef76
summary: Restored the sessions requirements to the merge base for completion to apply the approved item once.
task: 19
outcome: done
worker: tasks-20261212020953 · openai-codex/gpt-6.1-terra

## Done
Before restoration, verified the diff against merge base de8ab76575f1bdcacd9868770c8c8f302730a6d1 contained exactly nine changed lines: the main-session and finished-change scenarios (two), research placement scenario (two), ownership requirement (one), approval-and-continue scenario (two), and already-wanted-item scenario (two). Restored only capabilities/sessions.md to that base; approved item blocks were untouched.

## Proof observed
`git diff --exit-code main -- capabilities/sessions.md` exited 0 with no output: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 38
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: findings
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: 3645a1979
summary: Direct requirement duplication removed; suite passed with two timing exceptions outside the measured approval.
reviewer: same context · gpt-6.3-astra


## What was corrected
Completion refused direct edits from step 3.4. Task 19 restored only the nine duplicates so the approved item remains the sole source for automatic application.

## Checked against
Compared delivery review e66bf1686 to 3645a1979: only the sessions requirement file changed outside the records. Its zero diff against main is the intended proof, not missing work. No extra actions, changes to tests or production, or changes to scenario evidence. All 885 tests passed in 269.8 s. Three files remained within their measured allowances.

## Findings
- [accepted] tests/govkit/complete-clones-and-checks.test.mjs took 63.1 s against the 60 s limit and was not among the four approved files. · evidence: project check at 3645a1979 · touches: delivery · why: Yes
- [accepted] tests/govkit/hand-packets.test.mjs took 71 s against the 60 s limit, above the previously approved 68.4 s measurement. · evidence: project check at 3645a1979 · touches: delivery · why: Yes
- [accepted] the test file `tests/govkit/action-corrections.test.mjs` is changed and took 64.1 s in the run, over its 60 s limit: trim it, or let it stand and the owner allows it at acceptance · evidence: the project check in the mechanical check · touches: delivery · why: Yes
- [accepted] the test file `tests/govkit/action-intent.test.mjs` is changed and took 62.2 s in the run, over its 60 s limit: trim it, or let it stand and the owner allows it at acceptance · evidence: the project check in the mechanical check · touches: delivery · why: Yes
- [accepted] the test file `tests/govkit/complete-merge.test.mjs` is changed and took 103.7 s in the run, over its 60 s limit: trim it, or let it stand and the owner allows it at acceptance · evidence: the project check in the mechanical check · touches: delivery · why: Yes

---

entry: 39
kind: owner-answer
record: plan-ledger
plan: completed-session-starts-planning
action: planning
route: corrected
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: Yes
base: f7cc8bce7
summary: the owner's words on the route corrected, which needed none

## Rounds answered
- none: the route needed no owner, so no round is answered

---

entry: 40
kind: evidence
record: plan-ledger
plan: completed-session-starts-planning
action: execute
route: delivered
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: ca78840bb
summary: Existing caller-origin guard verified; no source changes required.
task: 1
outcome: done
worker: tasks-20261212022752 · openai-codex/gpt-6.2-sol

## Done
Verified the committed implementation: `tests/govkit/git-store.test.mjs` pins caller decisions; `govkit/bin/lib/complete.mjs` shares the read-only acceptance receipt predicate; `govkit/bin/lib/git-store.mjs` classifies the actual caller; `govkit/bin/govkit.mjs` checks eligibility before dispatch and redirection; `govkit/bin/lib/action.mjs` uses the validated context for naming and planning. No source files were changed.

## Proof observed
`node --test --test-name-pattern='intake caller origin' tests/govkit/git-store.test.mjs` — both tests passed, including active, reused and ambiguous origin refusals — passed

## Differs from the task
The assigned implementation and tests were already committed at the packet base, so this hand-over verified them rather than duplicating edits.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 41
kind: delivery-review
record: plan-ledger
plan: completed-session-starts-planning
action: delivery-review
route: passed
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: none needed
base: c86cc56de
summary: Caller guard reverified; full check passed with only approved timing exceptions.
reviewer: same context · gpt-6.3-astra


## What was corrected
The owner allowed timing variation on the five files in entry 38 for this change only. No limits or source files changed. Entry 40 verified existing work rather than duplicating it.

## Checked against
Review 38 and c86cc56de check identical code cfbe79dc. The intentional restoration in task 19 stands. Both caller-origin tests and the 885-test project check passed in the delivery check; all four files over 60 seconds are covered by the five allowances. Prior scope, scenarios, documentation and action checks stand, with no new actions.

## Findings
none

---

entry: 42
kind: completion
record: plan-ledger
plan: completed-session-starts-planning
action: completion
route: accepted
date: 2026-12-12
session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
authority: Yes
base: 89ada5587
summary: accepted: After accepting a change, use the same conversation to start planning the next one and see its title follow the new topic.
outcome: accepted

## Scenarios
- completed-session-starts-planning · A session is named by its role and what it works on · A main session: confirmed by owner · observed: not observed: Yes
- completed-session-starts-planning · A session is named by its role and what it works on · A session of a change: confirmed by proof · accepted on the proof: `node --test --test-name-pattern='intake caller origin' tests/govkit/git-store.test.mjs` passes; active and conflicting callers are rejected.
- completed-session-starts-planning · A session is named by its role and what it works on · A finished change: confirmed by owner · observed: not observed: Yes
- completed-session-starts-planning · A session is named by its role and what it works on · A host without session names: confirmed by proof · accepted on the proof: `node --test --test-name-pattern='intake caller origin' tests/govkit/git-store.test.mjs` passes; active and conflicting callers are rejected.
- completed-session-starts-planning · A change's sessions sit in the change's own workspace · The planner of a change: confirmed by owner · observed: not observed: Yes
- completed-session-starts-planning · A change's sessions sit in the change's own workspace · A worker of a change: confirmed by proof · accepted on the proof: `node --test --test-name-pattern='Phase 1 research placement' tests/govkit/launch.test.mjs` passes for both start paths, missing cwd and unsafe placement.
- completed-session-starts-planning · A change's sessions sit in the change's own workspace · Research before the change exists: confirmed by owner · observed: not observed: Yes
- completed-session-starts-planning · A change's sessions sit in the change's own workspace · A host without workspaces: confirmed by proof · accepted on the proof: `node --test --test-name-pattern='Phase 1 research placement' tests/govkit/launch.test.mjs` passes for both start paths, missing cwd and unsafe placement.
- completed-session-starts-planning · One session owns a piece of work at a time · The owner approves what is wanted and says to plan now: confirmed by owner · observed: not observed: Yes
- completed-session-starts-planning · One session owns a piece of work at a time · The owner approves and stops: confirmed by owner · observed: not observed: Yes
- completed-session-starts-planning · One session owns a piece of work at a time · An item that is already wanted: confirmed by owner · observed: not observed: Yes
- completed-session-starts-planning · One session owns a piece of work at a time · Simple work: confirmed by owner · observed: not observed: Yes
- completed-session-starts-planning · One session owns a piece of work at a time · Work done in place: confirmed by owner · observed: not observed: Yes
- completed-session-starts-planning · One session owns a piece of work at a time · The session that handed the change on: confirmed by proof · accepted on the proof: `node --test --test-name-pattern='intake caller origin' tests/govkit/git-store.test.mjs` passes; active and conflicting callers are rejected.
- completed-session-starts-planning · One session owns a piece of work at a time · A host that cannot start a session: confirmed by proof · accepted on the proof: `node --test --test-name-pattern='intake caller origin' tests/govkit/git-store.test.mjs` passes; active and conflicting callers are rejected.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: 89ada5587 (change/completed-session-starts-planning) into main
- sessions: changed R7 · A session is named by its role and what it works on
- sessions: changed R8 · A change's sessions sit in the change's own workspace
- sessions: changed R9 · One session owns a piece of work at a time
- Items delivered: completed-session-starts-planning
