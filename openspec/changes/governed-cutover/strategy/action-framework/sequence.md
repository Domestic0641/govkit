<!-- Draft (change governed-cutover, task 7.1, 2026-11-30), on openspec-kit2/templates/idea/sequence.md. Not yet a record: after the owner approves it (task 7.5) and after cutover, v2's own commands write it to the `ideas` branch (design D8); the fields marked "set when written" are filled then. Sources, all read for this draft: roadmaps/action-framework/roadmap.md, owner-direction.md, review.md, placement-decision.md, procedures-outline.md, weight-assessment.md, b1-design-inputs.md and evidence-review-2026-11-30.md; openspec/changes/governed-cutover/proposal.md and design.md (D7, D8); discovery/approach.md and approach-review.md (finding 10); openspec-kit2/bin/lib/state.mjs (itemStatus). -->

version: 1
kind: sequence
record: idea
idea: action-framework
action: idea.propose-sequence
route: sequence written
date: set when written (drafted 2026-11-30)
session: set when written
source: the roadmap `action-framework` (archived at `roadmaps/archive/2026-11-30-action-framework/`) and the approved intent of this idea
purpose: carry the roadmap's remaining items over as v2's first sequence, in the roadmap's order, so that they start through v2's governed workflow
authority: owner, 2026-11-30: "one objective and then one sequence"; the order L, O1, O2, H, V, O3 after C7b (owner, 2026-11-25, 2026-11-27 and 2026-11-30), approved with "Appprve"
base: set when written (drafted at d20d4ff7b)
summary: seven items: C7b (delivered by change `governed-cutover` at its merge), then L, O1, O2, H, V and O3; L starts first after the owner's go; O3 waits until O1 and O2 report

## Roadmap objective
For the kit's owner and the agents who do the work: v2 replaces v1 in this repository. After the owner's go, v2 is used to make live testing reliable and cheap. It then lowers v2's cost while holding quality, moves the projects that use v1, and releases v2. Out: the items dropped with the owner-configured models roadmap, the three packets kept as ideas of their own, and Windows support (see the intent's Boundaries).

## Evidence and constraints
**Delivered before cutover, under v1.** Each item has its archived change, linked from the archived roadmap:
- B1, B1b and B3;
- C1, P, W1, W2, C2, C3a, C3b and Sa;
- W3, M1, M2 and M3;
- Sb, C4, R2a, C5, C6, R2b and C9;
- K1, C7a, K2 and K3.

Two letters left the plan before delivery: R2 was split into R2a and R2b, and K4 was merged into K3.

Item E was merged into C4 and C5 on 2026-11-21. The conversion's handoff item 44 was divided among these items. Its part (f) is open:
- AD278 was settled in C5;
- AD124 was dropped with the owner-configured models roadmap;
- AD125 is the intent's question 3.

**The owner's cutover decision** (2026-11-29, K3's Human Acceptance) replaced the scored v1-versus-v2 comparison, which the owner withdrew. No cost premium was measured or accepted. The decision has three conditions:
- the cross-project planner count is fixed in C7b;
- one real change runs on v2 with the real model roles;
- a quality read against K2's reasons for "do not promote" follows that change.

On 2026-11-30 the owner moved the last two to just after C7b's merge.

**K3's proof has limits** ("As delivered"):
- fixes 2, 3 and 8 rest on no-model cases only;
- for T1, T2, T3 and T5 the old kit never showed the original failure;
- T2 had no exercised run on the final kit;
- round 1's six runs stand unscored;
- round 1's stand-in owner made the bare approvals that K2's reasons name, on both kits, and the delivered change was two characters. So round 1 cannot separate the kit from the stand-in on that reason, and the quality read after the merge leans on the real change (evidence review, A13).

**Evidence review of 2026-11-30:**
- K3's records show 33 distinct live-test pitfalls;
- 41 of 100 focused runs did not reach the situation under test;
- the first "before" runs installed the wrong kit;
- the stand-in owner's 37 replies were matched by keywords;
- one run was marked stalled while a real owner question waited in another session.

The review leaves some points unsettled:
- some of the readers' raw-run questions and status checks were not run;
- the 108-run count against 100 plus 6 is not reconciled;
- the records disagree on T2 on the final kit.

**Constraints:**
- every card stays within W1's size budget. `idea.intent` is at 39,998 of 40,000 bytes at K3's end;
- the trace to the original kit stays whole;
- the owner approves each live batch;
- a change to v2 is proven under the owner's reading rule of 2026-11-29.

**Placement** (owner, 2026-11-17, option 3): ideas stay on the orphan `ideas` branch, and each change gets its own branch and worktree from meaning approval.

**Earlier inputs:**
- the procedures outline of 2026-11-20 was M2's and M3's starting evidence;
- the weight assessment of 2026-11-18 was W1's and W2's;
- the B1 design inputs went to conversion A3, A4a and A6 and to R2a.

All three are in the archived roadmap folder.

## Simpler alternative considered
Six items, one per roadmap letter (L, O1, O2, H, V, O3), with C7b left out. This sequence keeps C7b as item 1 so that the roadmap's cutover item is accounted for, and marks it delivered by change `governed-cutover` at its merge.

A simpler alternative would split each letter now into the changes it may need. The roadmap names no such changes, so splitting them would invent content. The approach review (finding 10) also found that `sequence-status` marks an item delivered after its first change. So each item whose changes are not yet known is one item with an open question.

Folding L into O1 was rejected: one change would build the test apparatus and be judged by it, as happened in K3.

## Items

### 1. C7b: governed cutover, one clean break
result: this repository is governed by v2 alone. v1 is removed in the same change, and v2 is renamed from `openspec-kit2/` to `.openspec-kit/`. The way back is reverting the change's merge on `main`.
scope: in:
- the fixes carried from K3: the cross-project planner count, the stale "Edit in the browser" line, and the closed packet `persist-isolated-review-results`;
- the kit governs its own changes from the main checkout, with a check and a method page;
- v1 removed and v2 in its place;
- the repository's specs, documentation, tests, scripts and release payload moved to v2;
- the strategy converted and approved by the owner;
- work in flight listed for the owner.

Out: moving other projects (item 5), cutting a release (item 6) and Windows.
real-use-scenario: after the merge, the packet `guard-bulk-rewrite-commands` runs as one real change on v2 from `main`, with the real model roles and the owner as the real owner. A quality read against K2's reasons for "do not promote" follows, on that change together with K3's round 1 runs. The owner then gives the go or no-go; on a no-go the merge is reverted. The change integrates through v2's `integrate`, which publishes to this repository's GitHub remote, so it runs the publishing path that K3 never ran live.
depends-on: C7a, K2, K3 and the owner's cutover decision of 2026-11-29. It comes first because every later item runs on v2.
key-research-findings: K3's "As delivered" note and the owner's cutover decision with its three conditions (archived roadmap, the cutover line). Approach review finding 10 explains why an item reads "delivered" after its first change.
decisions: one clean break (owner, 2026-11-30: "Isn't it better to just have a clean break?"; "We can just revert to V1 if V2 doesn't work"). This replaces the split at the switch into C7b and C7c. Delivered by change `governed-cutover` at its merge (design D7). That change ran under v1, so no v2 origin entry names this item.
open-questions: none.

### 2. L: live-test rules and tooling
result: live tests of agent behaviour run efficiently and repeatably. They give the best evidence for the least money and time, and they prevent the mistakes recorded in K3. The rules:
- no simulated owner: a written behaviour script is applied with judgment, and a question it does not cover is escalated to the test's planner;
- scripts report facts and readers write verdicts, with a second reader for each failure and results as n of m;
- a run starts at the stop under test;
- preflight refuses a wrong kit commit, a wrong commit order, an open name, or a wrong provider, model or balance;
- each run has one record;
- counts and cost are stated per run and batch, and each batch is approved by the owner;
- raw data stays outside Git;
- no run is set aside by a rule: a reader may flag one only with a reason and a quote, and it stays listed (owner, 2026-11-29).

The finer rules (answers that record their question, idle time never ending a run, fixture building, run ids, the raw-data store and so on) are in the evidence review's parts L-a to L-h.
scope: in: the rules in v2's testing rules and the run command, which stays in this repository, outside the release payload, until a second project needs it. L states how it meets or replaces the interim test-run budget in `docs/testing.md`, including its rule against "best of N". The packet `live-check-design-lessons`, folded in here, is used in full: landing its 34 lessons is part of L (`improvements/archive/2026-11-30-live-check-design-lessons/`). Its lessons on proportion and the spend ladder, on choosing each batch's limits and stop rule, on a reset with an independent review after two runs that do not decide, and on a clean environment and cleanup for each run are part of L's design. Out: any kit action or owner stop change, and v1.
real-use-scenario: a no-model case fails before and passes after for each preflight refusal (kit commit, commit order, open name), for the escalation of a question the behaviour script does not cover (including one asked in another session), and for the facts-only report. One dry run and one small focused live test on v2 run the command end to end, with a two-reader verdict sheet and a cost line, reported beside K3's counts (not exercised 41 of 100; stalled 3 of 6).
depends-on: item 1 and the owner's go. It comes before O1 because O1 and O2 each end in a quality read that needs this method.
key-research-findings:
- the evidence review of 2026-11-30, item L parts L-a to L-h, and the pitfalls P1 to P33 each part prevents;
- the interim budget has numbers because wording alone failed: "Qualitative proportionality rules already existed and did not prevent this, so the rules here have numbers and automatic checks" (`roadmaps/archive/2026-11-30-test-suite-standards/roadmap.md`);
- executors missed carried duties (evidence review, E24); L adds a focused test if it recurs;
- "the executor" in the owner's direction is read as the session that runs the test; the owner can correct this reading (roadmap review record).
decisions: no simulated owner (owner, 2026-11-30). A rules-only L was rejected, because preflight refusals, run records and escalation are code.
open-questions:
- the exact file for the rules, fixed at its propose step;
- how L meets or replaces the interim test-run budget;
- whether L is one change. If its propose step finds several, the sequence is updated to one item per change first;
- for the owner: the packet records a run spoiled by its setup as "invalid (setup)", but the owner's rule says no run is set aside by a rule. They can be reconciled (a reader flags the run invalid, with a quote, and it stays listed), but L must say which holds;
- heavy runs from different checkouts on this 4-CPU host failed by timeout when they overlapped. Does a live batch need a one-at-a-time rule for heavy runs, or a load check in preflight, and which runs take it?
- L's raw-data store depends on an off-host backup, which is host work awaiting the owner (evidence review, E21).

### 3. O1: mechanical command and card ergonomics
result: steps that always run the same way leave the model's tool calls. The action graph, the owner's stops and the archive format do not change. The work:
- one command for `change.complete`'s mechanical steps;
- one command that creates a change's branch, worktree, folder and first records;
- smaller ledger entries;
- commands that detect a rule's condition and print the rule;
- the rest of C6's recurring patterns and R2b's deferred list;
- the local checkout follows what is published;
- one command for a review's mechanics, with the collector reading the adapter's last reply;
- the hardening carried from K2 (the former O4);
- `idea.intent` kept within its size budget;
- trial candidate 4 from M2's findings: route checks through Self-check, and the `write-meaning` bookkeeping.
scope: in: commands, usage lines and card wording. Out: any change to an action boundary, an owner stop, the review isolation rule or the archive format. Built before cutover in C7a, so out here: `record-header` knowing the session, `change.execute --done` and a card in one part.
real-use-scenario:
- `check-records`, `check-actions`, `check-execute` and `check-complete` cover each command;
- a live replay of an R2b single-session brief shows fewer calls in bootstrap and `change.complete` than C7a's v2 run;
- no-model cases cover the local checkout and each hardening fix;
- one live run on a remote that is not on GitHub shows the grant question as the kit wrote it;
- O1's quality read under L is reported to the owner.
depends-on: items 1 and 2, and R2b's final deferred list less what C7a fixed. It comes before O2 because it carries little design risk and lowers cost at once.
key-research-findings:
- in C6's run (e), about 85 to 90% of the executor's output tokens went on bookkeeping;
- in K2's `u-l2` run, the planner made 146 of 301 requests;
- the completion worker took 24 requests;
- after K2's publication, `integrate` kept the main checkout one merge behind.
decisions: the former O4 is folded in (owner, 2026-11-30). A saving that lowers quality does not ship, and the owner decides whether a saving ships.
open-questions:
- which of R2b's deferred list still apply, confirmed at its start (evidence review);
- whether O1 is one change. If its propose step finds several, the sequence is updated to one item per change first.

### 4. O2: outcome-driven planning and single-action execution
result: planning is two actions, `plan.shape` and then `change.write`. Execution is one action, with optional workers the agent calls when they help. The design:
- tools on demand, and records written only at commitments;
- one owner stop for a clear single change;
- rework goes back to the right action;
- the trace is kept;
- rules are sent only when needed. Rules on the owner's authority and on taking meaning only from the owner's words stay on every card that needs them;
- old records stay readable.
scope: in: the planning and execution actions and their cards. Out: principles 10, 14 and 15 hold, `review.isolation` and `tasksDoneCheck` stay, and `change.write` is not merged into `plan.shape`.
real-use-scenario:
- `check-framework`, `check-actions`, `check-execute` and `trace.mjs check` pass within W1's card budget;
- a clear single change reaches completion with one owner stop before writing, at or below W1's v1 baseline;
- an idea with several questions starts `research.execute` workers and records sequence approval;
- `change.execute` completes direct tasks in one `--done` call each and still starts and verifies a fresh worker cleanly;
- O2's quality read under L is reported to the owner.
depends-on: items 1 and 3. It uses O1's bootstrap command and C7a's `--done` and `record-header`, and is measured against C7a's and O1's results.
key-research-findings:
- R2b's ceremony measurements: the planning actions and the per-task bookkeeping still took a large share of a run's calls (owner direction, 2026-11-25);
- an external review proposed moving about ten pasted rules off the planning cards.
decisions: one owner stop for a clear single change, with no approval skipped (owner, 2026-11-25). `plan.shape` replaces the open design idea of 2026-11-21 (decide "single change or sequence" in `change.propose`).
open-questions:
- K3's removed-task limit (K3 finding 3), settled in the rewritten planning actions;
- whether O2 is one change. If its propose step finds several, the sequence is updated to one item per change first.

### 5. H: move projects that use v1 onto v2
result: each project with v1 installed has a stated way to move to v2. It is a written procedure and a command. The command refuses while the project has a change in flight; otherwise it removes v1, installs v2, and lists the project's packets, roadmaps and open sessions for its owner. A project that adapts the framework for its domain moves through its domain pack (the `domain-packs` idea): dagster-etl's controller, skills, spec and routing become its pilot pack, and its move is that idea's pilot (owner, 2026-11-30).
scope: in: the procedure and the command, for projects that use the kit as installed. Out: dagster-etl's adaptations, which the `domain-packs` idea carries. Out: Windows, which waits for its own work. Each project moves only on its owner's yes.
real-use-scenario: one real project moves, and its next governed work runs on v2.
depends-on: item 1. The roadmap places it after O2; the owner may move it earlier.
key-research-findings: the roadmap's item H names dagster-etl's uses of v1's session launcher. The packet `title-close-and-resume-job-workers` was closed at C7b, and its substance belongs here.
decisions: moving other projects is not part of the cutover (owner, 2026-11-30).
open-questions: whether H is one change, or a procedure-and-command change followed by each project's move. If several, the sequence is updated to one item per change first. Also: the closed packet `title-close-and-resume-job-workers` (`improvements/archive/2026-11-30-title-close-and-resume-job-workers/`) asks for sessions titled by role, a replaced worker closed only when its labels prove it belongs to the work identity, and resume only when the plan basis, worker pair and context size are unchanged. dagster-etl's stopgap uses `paseo stop` and `paseo archive` outside the kit's session rules, with the owner's interim approval; whether that use conflicts with the rules is unanswered. H decides what it carries.

### 6. V: the first v2 release
result: the v2 payload that C7b made is released through the existing release step, with the owner's yes. Projects can take it up through H's procedure.
scope: in: the release of the v2 payload. Out: cutting the release, which stays the owner's step.
real-use-scenario: a project installs the released v2.
depends-on: items 1 and 5. It needs H's procedure to exist. The owner may move it earlier.
key-research-findings: C7b makes the release payload v2 and cuts no release (the roadmap's item C7b).
decisions: no release is cut in the cutover (owner, 2026-11-30).
open-questions: none.

### 7. O3: choosing the model and reasoning level
result: a framework the agent uses to assess a work unit in any action by its stakes, ambiguity, complexity and scale. It chooses both the model and the reasoning level from a preset list of profiles, with escalation pathways.
scope: in: the framework and its profiles. Until it is delivered, AD278's starting position holds:
- the planner marks no level per task;
- the executor and workers use the role default (Sonnet 5.5 medium);
- Haiku is used only when the owner or an agreed orchestration names it, as a fresh-context worker, never in place of the executor.
real-use-scenario: live delegated units across low- and high-stakes tasks choose configured profiles and escalate on bounded triggers, without unapproved jumps in tier.
depends-on: items 1, 3 and 4. It starts after O2 only if the owner then confirms it.
key-research-findings:
- C5's Haiku B5 run finished every task of a small, fully settled plan, and its misses were gaps in the plan;
- what counts as an escalation trigger, in the owner's words (2026-10-16): "Escalation should only occur when the same issue comes up and is not resolved multiple times. Not for each new issue that comes up. The assessment should be situational.";
- cost follows turns times context size, not the model: in the conversion, Opus 5.5 high was not cheaper than Fable 5.1 high on the same work (low confidence, one run each; `roadmaps/archive/2026-11-30-action-framework-conversion/evidence/2026-11-09-s2-model-comparison.md`).
decisions: it replaces the cut owner-configured models roadmap, whose escalation ladder excluded automatic difficulty detection (owner, 2026-11-30: "It's replaced with choosing the model and reasoning level"). v2 has no parked state, so the item stays here with a deferred question (design D8).
open-questions: is the item pursued? Deferred: reopen when O1 and O2 report.

## Decisions and rejected paths
**Decisions** (the owner's words and dates are in the archived roadmap and owner direction):
- One clean break, with reverting the merge as the way back. It replaced the split at the switch (option "A", 2026-11-30). Why: two kits side by side would need a release compatible with both and rules for which one governs.
- One idea per roadmap, with one objective and one sequence (2026-11-30).
- The owner's cutover decision of 2026-11-29 replaced the promotion rule's scored comparison. The cost part of that rule had changed on 2026-11-18: no worse than v1's, or a stated premium the owner accepts for a named benefit. Correctness and authority were still to be no worse than v1's.
- The reading rule of 2026-11-29: scripts report facts, readers write verdicts with quotes, a second reader confirms each failure, and results are n of m.
- No simulated owner (2026-11-30).
- L first after cutover. O4 folded into O1. O3 deferred until O1 and O2 report. H and V after cutover (2026-11-30).
- Ideas on `ideas`, and changes on their own branch from meaning approval (option 3, 2026-11-17).
- Paseo is the orchestration engine, with Pi as the harness under it, behind one harness-neutral session interface (2026-11-16). No rule or command text names a harness.
- The simplest design (2026-11-15):
  - no per-message hook and no stored session index;
  - one planner session per target;
  - the related-ideas rules *primary idea first* and *close with a trace*.
- The owner's stops are the objective, any sequence, each change's protected meaning and completion (owner direction, 2026-11-20). The owner is otherwise brought in only for a possible change to what they approved, or for a problem that keeps coming back.
- When a test shows behaviour the owner does not want, trace it back to the converted kit and the original kit, and restore what is needed (2026-11-20).
- The Pi SDK orchestrator question waits until after cutover (2026-11-20). It is the intent's question 2.
- Windows after cutover (2026-11-25).
- One item per known change. An item whose changes are not known is one item with an open question (design D8; approach review finding 10).

**Rejected:**
- a selector between v1 and v2 (2026-10-28);
- cutting over the planning half first;
- placement options 1, 2 and 4;
- folding L into O1;
- L as rules only;
- a keyword-matched stand-in owner with a judge-model fallback;
- raising the 32 and 64 MB Git output limits, and a spec-impact allowance for older designs (dropped 2026-11-30);
- K3's scored comparison and its second round (withdrawn, round 20).

## Revision triggers
- A no-go after C7b's real change: the merge is reverted, and the owner decides what is fixed.
- A quality read under L shows that a saving lowers quality. The saving does not ship.
- O1 and O2 report: O3's question reopens.
- A run shows behaviour the owner does not want: trace back to the original kit before writing anything new.
- An item's propose step finds that it needs more than one change.
- A card reaches W1's budget.
- A second project needs L's run command.
- Revisit placement option 1 if creating a worktree or adapter workspace at meaning approval proves costly, or if the read helper cannot reliably see change branches across hosts.

## Owner approval
Not yet approved: the owner approves this draft at task 7.5 of change `governed-cutover`. The roadmap revision of 2026-11-30, approved with "Appprve", set the order C7b, then L, O1, O2, H, V and O3, with L to start first after the owner's go.

## Self-check
Checked: the list "A sound sequence".
- (a) Every item has a result, a scope, a real-use scenario, its dependencies and at least one key research finding.
- (b) The order follows the roadmap's dependencies.
- (c) The simpler alternative is stated.
- (d) The proposed ideas that align are named in the intent with how their overlap is managed. `live-check-design-lessons` is folded into L.
- (e) The roadmap's history is linked, not copied.

Uncertain:
- Item 1 has no v2 origin entry, so `sequence-status` may show it as not started.
- The changes for L, O1, O2 and H are not known. Each carries an open question.

Differs from the approval: not yet approved.
