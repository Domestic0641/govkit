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
- [open] Specify how current ownership overrides a retired origin after in-place or no-launcher continuation, and when it ends; the old acceptance receipt and cwd do not change when the same session takes ownership of a new change. Define how a known owner using the primary shell and a caller with ambiguous evidence are treated without blocking their own change. · evidence: plan Caller eligibility and tasks 1/3; action.mjs makePlace and intent-approved continuation keep the same session; launch.mjs ownSession returns only an ID; hand.mjs plannerHolds only identifies the handing session for a named plan · touches: meaning
- [open] Enumerate the intake mutations and how the guard treats implicit writes, rather than leaving coverage to the target-name/write maps; protect valid own-change checks and retired research returns. · evidence: govkit.mjs named/writes maps and pre-dispatch doCheck; hand.mjs handCheck can file results or set wake-ups on next, status and other named verbs, and already-wanted and brief handoff enter through hand independently of start · touches: tasks
- [open] Require primary research placement for every eligible Phase 1 caller that might otherwise inherit a different workspace, and specify how placement is established or refused when the host provides no cwd or cannot select a primary workspace. Preserve unsupported-host fallback and do not make a workspace for the new change. · evidence: approved item’s Research before the change exists scenario; plan What changes where and task 2.3 limit explicit placement to retired callers; hand.mjs handRun passes a null workspace before open; launch.mjs startWorker only compares cwd when returned · touches: meaning
- [open] Include the binding and user guidance that currently defines a main session by its physical workspace and promises caller-workspace research; list the files/readers/purpose, matching generated copies and text-size implications. The existing primary-launcher advice can stay. · evidence: govkit/rules/always.md rule 6, generated AGENTS.md, govkit/cards/planning.md intake, and govkit/docs/hand-over.md roles, workspace and naming sections contradict or omit the new route; plan Parts affected, Documentation and Kit text proof omit them · touches: tasks
- [open] Name short runnable proofs and identify the existing cases being reused for unaffected paths; the single lifecycle proof as stated does not cover approve-and-stop, already-wanted and simple launches, no-launcher/in-place ownership, or worker result return from the retired caller. Put each new regression before the code it proves, say which check shows no side effects on refusal, and mechanically verify temporary-resource cleanup on failure as well as success. · evidence: plan Tests and tasks 1–3; hand-end.test.mjs acceptance tests exercise cleanup and done naming through direct helpers rather than retired-cwd CLI dispatch; shared fake uses after(cleanup); testing standard · touches: tasks
