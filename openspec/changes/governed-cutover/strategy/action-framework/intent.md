<!-- Draft (change governed-cutover, task 7.1, 2026-11-30), on openspec-kit2/templates/idea/intent.md. Not yet a record: after the owner approves it (task 7.5) and after cutover, v2's own commands write it to the `ideas` branch (design D8); the fields marked "set when written" are filled then. Sources, all read for this draft: roadmaps/action-framework/roadmap.md, owner-direction.md, review.md, placement-decision.md, procedures-outline.md, weight-assessment.md, b1-design-inputs.md and evidence-review-2026-11-30.md; openspec/changes/governed-cutover/proposal.md and design.md (D7, D8); discovery/approach.md and approach-review.md (finding 10). The roadmap's history stays in its archived folder, roadmaps/archive/2026-11-30-action-framework/ (task 7.6). -->

version: 1
kind: intent
record: idea
idea: action-framework
action: idea.intent
route: pursue now
date: set when written (drafted 2026-11-30)
session: set when written
source: the roadmap `action-framework` and its supporting files (archived at `roadmaps/archive/2026-11-30-action-framework/`), converted by change `governed-cutover`
purpose: carry the action-framework roadmap over as one v2 idea with one objective and one sequence, so that its remaining items run on v2 after cutover
authority: owner, 2026-11-30: "one idea per roadmap", "one objective and then one sequence", with an in-depth review and the owner's approval of the conversion; the revision approved with "Appprve"
base: set when written (drafted at d20d4ff7b)
summary: Replace OSGK's v1 workflow layer with the action framework (v2), the thirteen actions run by action commands with records in ledgers, and then improve v2 with v2 itself. Concerns the whole kit: `framework.md`, the action commands, cards, rules, ledgers, the session interface and its Paseo adapter, the testing rules, the installer and the release payload. Cutover (C7b) is delivered by change `governed-cutover` at its merge; what remains runs on v2 as one sequence: live-test rules and tooling (L), mechanical command and card savings (O1), outcome-driven planning and one execution action (O2), moving projects that use v1 (H), the first v2 release (V), and choosing the model and reasoning level (O3, deferred until O1 and O2 report).

## Objective
OSGK's workflow layer is the action framework (v2) in place of v1: thirteen actions run by action commands, with records in ledgers, built from the adopted `framework.md`, proven, and adopted first in this repository and then in the projects that use v1. The owner wants "to get this working so that I can start using v2 to self-improve itself" (2026-11-30). It is for the kit's owner and the agents who carry out the work.

## Boundaries
Out:
- the items dropped with the cut owner-configured models roadmap (2026-11-30): the escalation ladder and the inbox; whether isolated review is worth its cost (the draft's B4); the Paseo panel spike (B6); the session graph, control panel and inbox (C8); the Pi adapter as a harness of its own, a working `branch` operation and a Claude Code adapter; moving an active change under a new sequence (register entry AD124). A dropped item comes back only as a new idea;
- the packets kept as ideas of their own (`guard-bulk-rewrite-commands`, `domain-packs`, `optimize-harness-context-compaction`);
- Windows support, which waits for its own work (owner, 2026-11-25).

Constraints:
- each project moves to v2 only on its owner's yes;
- cutting a release stays the owner's step;
- every live session runs only on the owner's yes. The owner approves each batch with its count, model, cost cap and stop rule;
- no action boundary, owner stop, review isolation rule or archive format changes, except where O2 states one;
- every card stays within W1's size budget;
- the front end stays read-only and does not ship to projects, and `framework.md` changes only through a governed change;
- the trace from every action, rule, fact and always-on text to the original kit stays whole.

The principles that still hold after cutover:
- the agent does the thinking;
- the action sets the boundary and the agent works freely inside it;
- prose is the last resort;
- keep the trace to the original kit;
- the simplest design first, with no governance in harness extensions;
- move things upstream;
- weight is measured and bounded;
- enforce the existing protected-meaning rule;
- build only from adopted `framework.md` text; a design change is adopted there first;
- reuse or extend existing kit commands rather than rebuild them;
- the front end stays working: a change that moves something the server reads updates the server, and `check-server.mjs` passes.

Ended at cutover: the v2 test environment, experiments before the builds they test, and tracking v1 until cutover. Each ends by its own wording.

A change to v2 is proven under the owner's reading rule of 2026-11-29: scripts report facts, readers write verdicts with quotes, a second reader confirms each failure, and results are stated as n of m.

Assumption: the owner's go follows one real change on v2 and a quality read after C7b's merge. On a no-go the merge is reverted and the owner decides what is fixed.

## Definition of done
1. Done 1 (must-have): this repository is governed by v2 alone. The next real governed work starts on v2 from `main`, no path runs v1's skills, the specs describe the action framework, and reverting the merge restores v1. After one real change on v2 and a quality read against K2's reasons for "do not promote", the owner gives the go — observed by: owner
2. Done 2 (must-have): live tests of agent behaviour follow item L's rules and run through its tooling. A no-model case fails before and passes after for each preflight refusal, for the escalation of a question the behaviour script does not cover, and for the facts-only report. One dry run and one small focused live test on v2 report plain counts beside K3's — observed by: check and owner
3. Done 3 (must-have): steps that always run the same way leave the model's tool calls (O1). Bootstrap and `change.complete` take fewer calls than in C7a's v2 run, measured by W1's method, and quality holds under L — observed by: check and owner
4. Done 4 (must-have): planning is two actions (`plan.shape`, then `change.write`) and execution is one action with optional workers (O2). A clear single change reaches completion with one owner stop before writing, at or below W1's v1 baseline in requests and tokens, and quality holds under L — observed by: check and owner
5. Done 5 (must-have): one real project that uses v1 moves to v2 through a written procedure and a command, and its next governed work runs on v2 (H) — observed by: owner
6. Done 6 (must-have): the v2 payload is released through the existing release step, and a project installs it (V) — observed by: owner
7. Done 7 (must-have): the model and reasoning-level framework (O3) is delivered, or the owner closes it — observed by: owner

## Measures of success
1. Success 1: the owner uses v2 to improve v2, and the next governed work after C7b's merge runs on v2 from `main` — confirmed: in real use
2. Success 2: correctness and authority handling are no worse than v1's. The quality read after C7b's real change, and those that end O1 and O2, find no regression against K2's reasons for "do not promote" — confirmed: in real use
3. Success 3: v2 costs less after O1 and O2 than in C7a's v2 run, by W1's method. No saving that lowers quality ships — confirmed: at completion

## Open questions
1. Question 1: is the model and reasoning-level framework (O3) pursued? — deferred (reopen when: O1 and O2 report)
2. Question 2: should code hold more of the boundary: a Pi SDK orchestrator for the planning stages, or a write check in the kit's Pi extension for a session with no label? It would reopen the principle "no governance in harness extensions" and the cutover line's "focus without a hook" — deferred (reopen when: the build-out's runs after cutover show their costs)
3. Question 3: register entry AD125 is to be offered to the owner as a follow-up for the ledgers' owners. No item builds it — deferred (reopen when: the owner takes it up as a follow-up)

## Evidence at hand
The roadmap's records are linked, not copied. They are in `roadmaps/archive/2026-11-30-action-framework/`:
- the roadmap;
- its review record and review history;
- the owner's direction;
- the evidence review of 2026-11-30;
- the placement decision;
- the weight assessment;
- the procedures outline;
- the B1 design inputs.

The idea's research report links to them. It also records the results of the completion and cutover commands (design D8).

Unsupported projections are kept as evidence, not targets:
- a cost of about 2.5 million tokens for the test task. M2 missed it, and M3 no longer holds it as a bar;
- an external review's projection (2026-11-27) that O1 and O2 could bring v2 to about two to two and a half times v1's work per dollar. No run supports it.

## Owner answers
none

## Self-check
Checked: the list "A sound objective".
- (a) The objective states the outcome and the audience.
- (b) Boundaries, constraints and the assumption are stated.
- (c) Each done item is one observable claim with its observer, marked must-have. They follow the roadmap's Completion section: C7b accepted, then L, O1, O2, H and V done, and O3 done or closed by the owner.
- (d) Only the items still to run are carried. The finished items stay in the archived roadmap.
- (e) Overlap with the three other ideas:
  - `guard-bulk-rewrite-commands` is the real change run after C7b's merge. It is that idea's own work, not an item here;
  - `optimize-harness-context-compaction` touches rule reprinting after compaction, which O2's rules on demand carry. The packet stays separate (evidence review, E5 and E31);
  - `domain-packs` starts after cutover and builds on the core this idea delivers.
- (f) Evidence and its limits are linked.
- (g) The open questions are marked deferred, with the roadmap's reopen conditions.
- (h) Readable without the kit, apart from the item letters, which the sequence explains.

Uncertain:
- Done 1 is delivered by a change governed by v1. No origin entry on `ideas` names it, so `sequence-status` may show item 1 as not started. The sequence records "delivered by change `governed-cutover` at its merge".
- The roadmap's measures were per item. Measures 1 to 3 gather them and add nothing new.

Differs from the approval: not yet approved. The owner approves this draft at task 7.5.
