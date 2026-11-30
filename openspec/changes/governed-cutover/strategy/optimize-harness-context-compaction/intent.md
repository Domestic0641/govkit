<!-- Draft (change governed-cutover, task 7.1, 2026-11-30), on openspec-kit2/templates/idea/intent.md; left at its intent. Not yet a record: after the owner approves it (task 7.5) and after cutover, v2's own commands write it to the `ideas` branch (design D8); the fields marked "set when written" are filled then. Sources: improvements/archive/2026-11-30-optimize-harness-context-compaction/improvement.md, support-brief.md and disposition.md; openspec/changes/governed-cutover/proposal.md (packet scan); roadmaps/action-framework/evidence-review-2026-11-30.md (E5, E31). -->

version: 1
kind: intent
record: idea
idea: optimize-harness-context-compaction
action: idea.intent
route: left for now
date: set when written (drafted 2026-11-30)
session: set when written
source: the packet `optimize-harness-context-compaction`, archived at `improvements/archive/2026-11-30-optimize-harness-context-compaction/`
purpose: keep the packet as a v2 idea at its intent
authority: owner, 2026-11-30: kept the packet (every packet cut except domain-packs, guard-bulk-rewrite-commands and optimize-harness-context-compaction); the confirmed meaning of change `governed-cutover`, "Appprve"
base: set when written (drafted at d20d4ff7b)
summary: Keep long OSGK agent sessions well below unnecessarily large active contexts by using each harness's native compaction, starting with an experimental 150,000-token trigger set through Codex's project configuration and Pi's per-model compaction settings, so the same allowance supports more governed work without losing continuity or adding a governance subsystem. Concerns harness configuration for qualified OSGK sessions (Codex `.codex/config.toml`, Pi `.pi/settings.json`), with the kit's Pi extension as a fallback. Left at its intent.

## Objective
In the packet's words: "Keep ordinary OSGK agent sessions materially below unnecessarily large active contexts by using each harness's native compaction mechanism, so the same allowance supports more useful governed work without materially degrading continuity or creating another governance subsystem." It is for the owner, whose usage allowance long governed sessions consume.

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

Assumption: the savings ranges are hypotheses from a sensitivity model, not measurements.

## Definition of done
1. Done 1 (must-have): for qualified sessions on supported OpenAI Codex models, Codex compacts at 150,000 total active tokens through native project configuration, with an existing compatible lower threshold accepted and conflicts stopped with an exact diagnostic — observed by: check
2. Done 2 (must-have): Pi compacts at 150,000 tokens for each qualified `openai-codex` model through native `compaction.modelOverrides` settings alone: no proactive compaction at 149,999 estimated tokens and one at 150,000 or above; other models and contained Stage 1 children unchanged — observed by: check
3. Done 3 (must-have): a deterministic continuity canary (completed and unfinished work, a rejected alternative, a tentative finding, a blocker, owner direction and a prohibited next action) survives compaction, including across a long planning session — observed by: check
4. Done 4 (must-have): three to five representative paired 250,000-versus-150,000 runs record input, cached input, output, compactions, elapsed time, correctness, lost or restored state, owner correction, and whether any request exceeded 272,000 input tokens — observed by: owner
5. Done 5 (nice-to-have): native compaction is compared with `pi-blackhole` at the same trigger, memory workers disabled first — observed by: owner

## Measures of success
1. Success 1: total consumption falls materially without a material increase in lost state, repeated work or failed delivery; otherwise the threshold is raised, or the harness defaults return — confirmed: in real use

## Open questions
1. Question 1: does the larger Pi reserve degrade compaction summaries enough to need the fallback, triggering compaction from the kit's Pi extension instead? — now
2. Question 2: should the threshold differ by role, for example for long planning sessions? — now

## Evidence at hand
The archived packet and its support brief, `improvements/archive/2026-11-30-optimize-harness-context-compaction/improvement.md` and `support-brief.md`: OpenAI's usage and model facts, Codex's and Pi's native controls, the sensitivity model behind 150,000, the validation matrix and the reconsideration criteria.

The owner's own measurement on this setup: "Cost follows turns × context size, not the model". Two models did the same sitting for 5.85M and 5.86M weighted tokens, because the cheaper-per-turn model took twice the turns; Fable under a 400k limit used 0.032M weighted per turn against 0.046M before (`roadmaps/archive/2026-11-30-action-framework-conversion/evidence/2026-11-09-s2-model-comparison.md`). The 150,000 threshold otherwise rests on outside documentation.

## Owner answers
none

## Self-check
Checked: the list "A sound objective".
- (a) The outcome and audience are stated.
- (b) Boundaries, constraints and the assumption are stated.
- (c) Each done item is observable, with its observer and must-have or nice-to-have. They follow the packet's recommendation and minimum validation, and Done 5 its optional comparison.
- (d) The smallest complete objective: native settings, no kit code unless the fallback is needed.
- (e) Overlap: the action-framework idea's O2 sends rules on demand and leaves reprinting rules after compaction unproven; the evidence review of 2026-11-30 placed this packet beside it ("packet stays"), not inside it. None with the other two ideas.
- (f) The evidence and its limits are stated.
- (g) The open questions are the packet's two conditional choices.
- (h) Readable without the kit.

Uncertain:
- The packet refers to the cut owner-configured models roadmap's persona principle, one long-lived planning session per change. v2 keeps one planner session per target, so the long-session proof still applies.
- The packet's prices and model facts are as of its writing.

Differs from the approval: not yet approved. The owner approves this draft at task 7.5.
