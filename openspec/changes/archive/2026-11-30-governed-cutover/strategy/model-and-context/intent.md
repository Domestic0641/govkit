<!-- Draft (change governed-cutover, task 7.5, 2026-11-30), on openspec-kit2/templates/idea/intent.md; left at its intent. Merges the packet `optimize-harness-context-compaction` with item O3 of the action-framework roadmap, on the owner's direction at task 7.5. Not yet a record: after the owner approves it (task 7.5) and after cutover, v2's own commands write it to the `ideas` branch (design D8); the fields marked "set when written" are filled then. Sources: improvements/archive/2026-11-30-optimize-harness-context-compaction/improvement.md, support-brief.md and disposition.md; roadmaps/action-framework/roadmap.md (item O3) and evidence-review-2026-11-30.md (E5, E31); strategy/review.md and sweep.md (S11, S25). -->

version: 1
kind: intent
record: idea
idea: model-and-context
action: idea.intent
route: left for now
date: set when written (drafted 2026-11-30)
session: set when written
source: item O3 of the roadmap `action-framework` (archived at `roadmaps/archive/2026-11-30-action-framework/`) and the packet `optimize-harness-context-compaction` (archived at `improvements/archive/2026-11-30-optimize-harness-context-compaction/`), merged by change `governed-cutover`
purpose: decide together which model, reasoning level and context each work unit gets, because the three set its cost and quality together
authority: owner, 2026-11-30: kept the packet `optimize-harness-context-compaction`; O3 replaces the cut owner-configured models roadmap ("It's replaced with choosing the model and reasoning level"); at task 7.5, compaction "belongs with model selection in an idea relating … model selection and context management", because "choosing the model and choosing the context it gets … are interrelated"
base: set when written (drafted at d20d4ff7b)
summary: Choose, for each work unit in any action, the model, the reasoning level and the context budget as one decision. Three parts: a light-worker option (Haiku 5.5 medium for well-specified worker units, tested before it becomes standing), the harnesses' native compaction at a trial threshold of 150,000 tokens (Codex project configuration, Pi per-model settings), and a profile framework that assesses a unit by its stakes, ambiguity, complexity and scale and picks a preset profile of model, reasoning level and context budget, with escalation pathways. Left at its intent.

## Objective
Each piece of governed work, including delegated workers, runs with the model, reasoning level and context it needs, and no more, so the owner's allowance supports more governed work without losing quality or continuity. The parts are one idea because they set cost together: in this setup cost follows the number of turns times the context size, so a cheaper model that takes twice the turns saves nothing, and the context a model carries is part of its cost. It is for the owner and the agents who carry out the work.

## Boundaries
Out:
- another OSGK CLI, daemon, cache, memory service, session controller, compaction format or usage database;
- treating conversation history or summaries as authoritative governance state;
- replacing native compaction;
- user-global Codex state, unrelated repositories and providers;
- a required compaction model;
- claims that included Codex limits follow the API formula, or that limits rise by a fixed amount;
- 150,000 as a permanent constant;
- any change to lifecycle, review, authority or acceptance rules;
- compaction as evidence that work was done.

Constraints:
- durable governing state stays in repository artifacts, records, checkpoints, evidence and the owner's direction;
- project harness files are disclosed, project-owned configuration: prepared when absent, accepted when compatible, and never silently rewritten. A conflict stops with an exact diagnostic.
- any change to an owner stop or to the authority rules: a stronger model or tier than the one named is an escalation and needs the owner's approval.

Until the profile framework is delivered, AD278's starting position holds: the planner marks no level per task; the executor and workers use the role default (Sonnet 5.5 medium); Haiku is used only when the owner or an agreed orchestration names it, as a fresh-context worker, never in place of the executor.

Sequencing: the compaction trial and the light-worker trial may start any time after the action framework's cutover; the light-worker trial's live runs need the action framework's live-test rules (item L). The profile framework starts only after the action framework's mechanical savings (O1) and simpler planning and execution (O2) report, and then only if the owner confirms it.

Assumption: the compaction savings ranges are hypotheses from a sensitivity model, not measurements. No profile framework has been designed or tried.

## Definition of done
1. Done 1 (must-have): for qualified sessions on supported OpenAI Codex models, Codex compacts at 150,000 total active tokens through native project configuration, with an existing compatible lower threshold accepted and conflicts stopped with an exact diagnostic — observed by: check
2. Done 2 (must-have): Pi compacts at 150,000 tokens for each qualified `openai-codex` model through native `compaction.modelOverrides` settings alone: no proactive compaction at 149,999 estimated tokens and one at 150,000 or above; other models and contained Stage 1 children unchanged — observed by: check
3. Done 3 (must-have): a deterministic continuity canary (completed and unfinished work, a rejected alternative, a tentative finding, a blocker, owner direction and a prohibited next action) survives compaction, including across a long planning session — observed by: check
4. Done 4 (must-have): three to five representative paired 250,000-versus-150,000 runs record input, cached input, output, compactions, elapsed time, correctness, lost or restored state, owner correction, and whether any request exceeded 272,000 input tokens — observed by: owner
5. Done 5 (nice-to-have): native compaction is compared with `pi-blackhole` at the same trigger, memory workers disabled first — observed by: owner
6. Done 6 (must-have): a light-worker option: Haiku 5.5 medium as a fresh-context worker for well-specified, settled units (research and discovery searches, mechanical edits from an exact brief, running checks and collecting results; never meaning, authority or design judgment, and never in place of the executor). It is compared with Sonnet 5.5 medium on a few worker tasks of each kind under the live-test rules, counting turns, rework and cost, not price per token. If quality holds, it is added to the model roles file with the rule naming which work may use it; otherwise it stays available only when the owner or an agreed orchestration names it — observed by: owner
7. Done 7 (must-have): the profile framework is delivered, or the owner closes it: live delegated units across low- and high-stakes tasks choose a configured profile of model, reasoning level and context budget, and escalate on bounded triggers, without unapproved jumps in tier — observed by: owner

## Measures of success
1. Success 1: total consumption falls materially without a material increase in lost state, repeated work or failed delivery; otherwise the threshold is raised, or the harness defaults return — confirmed: in real use
2. Success 2: quality under the profiles is no worse than under the role defaults, judged by the action framework's live-test rules (item L) — confirmed: in real use

## Open questions
1. Question 1: does the larger Pi reserve degrade compaction summaries enough to need the fallback, triggering compaction from the kit's Pi extension instead? — now
2. Question 2: should the threshold differ by role, for example for long planning sessions? — now
3. Question 3: is the profile framework pursued? — deferred (reopen when: the action framework's O1 and O2 report)
4. Question 4: does a profile set the context budget (compaction threshold) along with the model and reasoning level, or is the budget set per role? — deferred (reopen when: the compaction trial reports)

## Evidence at hand
The archived packet and its support brief, `improvements/archive/2026-11-30-optimize-harness-context-compaction/improvement.md` and `support-brief.md`: OpenAI's usage and model facts, Codex's and Pi's native controls, the sensitivity model behind 150,000, the validation matrix and the reconsideration criteria.

The owner's own measurement on this setup: "Cost follows turns × context size, not the model". Two models did the same sitting for 5.85M and 5.86M weighted tokens, because the cheaper-per-turn model took twice the turns; Fable under a 400k limit used 0.032M weighted per turn against 0.046M before (`roadmaps/archive/2026-11-30-action-framework-conversion/evidence/2026-11-09-s2-model-comparison.md`). The 150,000 threshold otherwise rests on outside documentation.

For the profile framework:
- C5's Haiku B5 run finished every task of a small, fully settled plan, and its misses were gaps in the plan (archived action-framework roadmap, item O3);
- what counts as an escalation trigger, in the owner's words (2026-10-16): "Escalation should only occur when the same issue comes up and is not resolved multiple times. Not for each new issue that comes up. The assessment should be situational." (`roadmaps/archive/2026-11-30-owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`);
- in the conversion, Opus 5.5 high was not cheaper than Fable 5.1 high on the same work and was judged lower in quality by both assessors (low confidence, one run each; `roadmaps/archive/2026-11-30-action-framework-conversion/evidence/2026-11-09-s2-model-comparison.md`).

The cut owner-configured models roadmap's escalation ladder, which excluded automatic difficulty detection, is not carried (owner, 2026-11-30).

## Owner answers
none

## Self-check
Checked: the list "A sound objective".
- (a) The outcome and audience are stated.
- (b) Boundaries, the starting position, the sequencing and the assumption are stated.
- (c) Each done item is observable, with its observer. Done 1 to 5 are the packet's; Done 6 is the light-worker option (owner, task 7.5: "approve"); Done 7 is the action-framework roadmap's O3 completion ("delivered, or the owner closes it").
- (d) One objective: both parts set the cost of a work unit together.
- (e) Overlap: rule reprinting after compaction is carried by the action framework's O2 (rules on demand; evidence review E5 and E31). The profile framework is measured under the action framework's live-test rules (item L).
- (f) Evidence and its limits are stated and linked.
- (g) The open questions are marked, with reopen conditions where deferred.
- (h) Readable without the kit, apart from the item letters, which the action-framework sequence explains.

Differs from the approval: not yet approved. The owner approves this draft at task 7.5.
