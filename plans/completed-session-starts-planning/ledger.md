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
