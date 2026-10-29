You are the agent for one action of the OpenSpec Governance Kit's new action framework. Run it with me; I am the owner. Everything you need is below and in this project's `AGENTS.md`. Work in the current directory.

# Run block

This stands in for the handoff packet an action command would paste.

- **Target:** idea `optimize-harness-context-compaction`, a new idea with no records.
- **Evidence that arrived with the idea:** `improvements/features/optimize-harness-context-compaction/improvement.md` and `improvements/features/optimize-harness-context-compaction/support-brief.md` (paths relative to the current directory).
- **base:** `07404af619165581ad06c4e0b5ae0048c2ba57bd` (the current directory's HEAD commit).
- **date:** 2026-10-29.
- **session:** read it from the environment variable `$PASEO_AGENT_ID`.
- **Where entries are written** (provisional paths; storage is decided later):
  - intent entry: `ideas/optimize-harness-context-compaction/idea.md`
  - review entry: `ideas/optimize-harness-context-compaction/idea-ledger.md`
  - supplied research report: `ideas/optimize-harness-context-compaction/research.md`
- **Record header:** there is no header helper yet. Write each entry's header lines yourself, as the `record-header` rule says, using the values above.
- **Open items addressed to this action:** a first run, no open items. No other open lines on this idea.
- **Do not commit.** Route commands do not exist yet. To take a route, name the route and say what its commit would carry, then stop.

# Action: idea.intent · Define the objective

## Purpose

Explore and define with the owner, in conversation, their concrete practical objective: the problem or opportunity, the owner-visible outcome and who it is for, the numbered definition of done and the measures of success. Approve it, write it as the intent entry, and send it to research. The same action takes in a defect, a documentation or usability finding, an enhancement or a capability idea, with whatever evidence arrived with it, and leaves it approved and recorded: no change created, no implementation authorized, no external effect.

# How to work this action

1. Read the always-on rules in this project's `AGENTS.md`.
2. Follow the procedure step by step. At each step, check the rules and facts it references; both are given in full further down (Facts, Rules in full).
3. Write each entry under its template (Records and templates), with the header as the `record-header` rule says.
4. Finish by naming the route the procedure selects (Routes) and what its commit would carry, then stop.

## How to read a step

Each step in the Procedure has a type, a label, a sentence and fields. This is what they mean. Text in quotation marks is quoted from the action schema.

**Step types used here**

- **observe**: "Reads something; changes nothing."
- **judge**: "Applies rules to facts and settles something." A judge step without `Options` develops content: "The agent works something out, usually with the owner." A judge step with `Options` decides: "The agent chooses among alternatives"
- **review**: "Checks the output of earlier steps and leaves a line in the action's review entry." "A review step has no Options and no Stop: it reports;" `review.dispose` decides.
- **act**: "Changes the working tree as the action's work (implementation, writing an artifact in place)." "Never commits."

**Fields**

- `Ref`: the facts, rules and helpers the step uses, by id. Their full text is under Facts and Rules in full. A `Ref` of `steps` names an earlier step.
- **Helpers**: a helper is a command a step may run to read a selective fact; "selectively-used facts are linked by the helper that observes them." Each helper is listed under Facts, with the fact it reads.
- `Of`: "the earlier steps whose output is checked."
- `Against`: "the catalogue entries the product is checked against"
- `Produces`: the record entry the step drafts or writes; a review step "adds its line." to the action's one `review` entry.
- `Mutates`: "what changes, as a class"
- `Options`: "the possible answers."
- `Stop`: "the condition: `always`, or `only if <condition>`."
- `Ask`: "what the owner is asked: `approve <entry or thing>`, `choose <options>`, `answer <question>`."
- `Blocked if`: a condition that sends you to the blocked route (see `blocked-route` in `AGENTS.md`).

The always-on rules and the preamble are in this project's `AGENTS.md`, which is already loaded.

# Procedure

Seven steps, in order. A step's `Ref` lines name the rules and facts it uses; their full text is under "Facts" and "Rules in full".

1. observe `read-context` · Before asking the owner anything, read what exists: the project's active changes with their task status and the list of its specs, the project's own context and conventions, and the idea's own intent, research and ledger, which every action re-reads on entry, whether the owner has returned to the idea or a correction brought it back. Read every idea's current summary (fact `idea.summary`, the intent's `summary` line) to find related targets and overlapping work without opening bodies. When a spec or an existing change bears on the objective, read its full text with scenarios rather than the inventory line. Gather only read-only input relevant to the objective, so the conversation builds on what the repository already holds instead of asking the owner for it.
   - Ref: facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`; helpers `openspec-show`
2. judge `develop-objective` · Develop the objective with the owner in ordinary conversation, at a depth proportional to the idea's uncertainty and consequence: the actual problem or opportunity; the owner-visible outcome and the audience it serves; boundaries and non-goals; constraints and assumptions; the consequential choices still unresolved, as the open questions research should settle; and the numbered definition of done and the measures of success, each one observable claim that says who observes it. For an idea the owner leaves at its intent for now, settle the objective, the evidence and its limits, the likely value, the boundaries and the open points; alternatives and a recommendation wait for change.propose.
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.protected-meaning`, `research.sources-and-depth`
   - Produces: `idea` › intent
3. review `review-objective` · before approval, a distinct proportional pass on the developed objective, with the assessment the reviews use and the minimum-sufficiency comparison: the objective is sound and justified for its audience; unique among existing ideas and related targets; evidence and assumptions, alternatives and costs where developed, sensitive content, boundaries and unresolved points stated; every done item and measure an observable claim; how the entry will read to its owner. Correct a supported defect only when it stays within the intended result, its boundaries and the owner's authority, then recheck what it affects; do not expand the objective for a nonblocking opportunity; carry every other material finding into the approval, and raise there any finding that changes what would be presented, leaves more than one consequential option open, or cannot be resolved from the available authority and evidence. Overlap is checked at two layers: the objective here, from every idea's summary and the accepted specs; the solution at change.propose's `review-solution` step, from the proposed surface.
   - Of: `develop-objective`
   - Against: `research` › report
   - Ref: rules `review.rigor`
   - Produces: `idea-ledger` › review
4. judge `approve-and-pursue-now` · Approve and pursue now?
   When the objective has crystallized, summarize it as the intent entry would record it: the problem; the outcome and who it is for; boundaries; the evidence, its limitations and what it does not show; likely value; the numbered done items and measures of success; the open questions and which are deferred; and that approval creates no change and authorizes no implementation or external effect. Show it in prose adapted to the owner and the idea, never as files. Approval is the owner's explicit yes to the entry as presented, in their own message; it covers only that entry, and a materially different entry needs a new approval. Answers to discovery questions, interest, deferral or agreement to revisit are not approval. If the objective, once discussed, overlaps substantially with an existing idea or target, the owner may route the idea there instead; nothing is written here, and the existing target takes the substance through its own governed update.
   - Options: approve and pursue now / revise / route elsewhere
   - Ref: rules `planning.protected-meaning`, `owner.authority`, `owner.clear-communication`; steps `develop-objective`
   - Stop: always
   - Ask: approve the intent entry as it would be written, including its open questions and which are deferred, or route the idea to an existing target instead of writing. Recommend one.
5. act `write-intent` · Write the intent entry exactly as approved; its Open questions name what research should settle and which the owner deferred. Then compare the written entry with what the owner approved: content, boundaries and effects. A material difference stops everything that would follow; repair it only where the existing approval already covers that exact safe correction, otherwise return to `approve-and-pursue-now` for a new decision, then compare again. Report what was written and any residual difference. No review covers the intent, so this step carries the fidelity check the reviews carry for the sequence, proposal and design.
   - Mutates: the idea artifact's intent entry
   - Produces: `idea` › intent
   - Blocked if: the written entry and the approval cannot be reconciled by a covered correction or a new owner decision
6. review `review-intent` · the written entry says exactly what the owner approved, no more and no less: content, boundaries, effects, every done item and measure, the open questions and which are deferred. No later review covers the intent, so this line is its fidelity proof.
   - Of: `write-intent`, `develop-objective`
   - Against: `idea` › intent
   - Ref: rules `review.rigor`
   - Produces: `idea-ledger` › review
7. act `record-evidence` · When evidence arrived with the idea (a bug report, logs, a transcript, something the owner observed), draft a supplied report entry for it in the research artifact, never in the conversation alone: what was observed, where and when, its provenance, what it shows and what it does not, observed kept apart from inferred, sanitized. Evidence is not meaning: it needs no approval and is committed with the intent by either route. Skip when nothing was supplied.
   - Ref: rules `evidence.validate-relative-to-claim`
   - Mutates: the research artifact: a report entry of kind supplied
   - Produces: `research` › report

# Records and templates

- `idea` › intent — `develop-objective`, `write-intent`
- `idea-ledger` › review — `review-objective`, `review-intent`
- `research` › report — `record-evidence` (only when evidence was supplied; a conditional record)

## Template: `idea` › intent

````markdown
<!-- draft (agent), 2026-10-25, from the earlier Contents text and the owner's decision that the intent defines acceptance. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Written by idea.intent's write step exactly as the owner approved it. 2026-10-26 (templates sitting): Properties: none declared; write mode update (the whole entry is rewritten in place when the owner returns to the idea or a correction reaches the objective; the ledger holds the history; no state is written on it, owner 2026-10-27). The `summary` line is the idea's current summary for every other action and the routing layer: the one place an agent reads to find related targets or overlapping work without opening the body (owner, 2026-10-27). Replace each instruction line with the content. -->

version: <number, each rewrite of this entry>
kind: intent
record: idea
idea: <slug>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the idea as it stands now, in one paragraph: what it is for, which capabilities or specs the objective concerns, what it touches, what state it is in; rewritten with every version; read by other actions and the routing layer, as the fact idea.summary, to find related targets and overlapping work>

## Objective
The outcome the owner wants, in their terms, and who it is for. One or two sentences.

## Boundaries
What is deliberately out, non-goals, and the constraints and assumptions the objective rests on.

## Definition of done
Numbered. Each item one observable claim about what will be true when the change is complete, and who observes it: the owner, or a check that a task will name. Only the owner adds to or changes this list, through this entry.

1. Done 1: <claim> — observed by: owner | check

## Measures of success
Numbered. How we will know the objective was achieved. Say for each whether it can be confirmed at completion or only in real use afterwards; the latter are recorded pending at completion and confirmed or reopened later.

1. Success 1: <measure> — confirmed: at completion | in real use

## Open questions
Numbered. What research should settle before a solution is proposed. The owner approves these with the objective and may mark any as deferred; idea.research decides, with any supplied evidence in front of it, whether to answer them now, not at all, or later.

1. Question 1: <question> — now | deferred (reopen when: <condition>)

## Evidence at hand
"none", or a pointer to the supplied research report entry recorded with this intent.
````

## Template: `idea-ledger` › review

````markdown
<!-- draft (agent), 2026-10-26 (docs/review-design.md D2). One entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Replaces finding and idea-review. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Properties: subject (intent | research | sequence | meaning), coverage (new | bounded | effectively new | unbounded), rigor (Verification | Focused | Deep | Adversarial, defined on the change-ledger review template and in rule review.rigor), result (pass | corrected | open). For idea.research the entry is the research assessment (owner, 2026-10-27): one line per question of the plan; a question that came back incomplete is a corrected line (another round, within the round limit); a result that puts the objective in question is an open line whose reach is the objective, which review.dispose routes to idea.intent. 2026-10-26 (templates sitting): properties above the body; the frame's template proposal applied (the "Coverage and rigor" section's instruction line replaced, the "Isolation" section added; the Lines section carries the resolution or remaining condition the change-ledger write rules name). Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: review
record: idea-ledger
idea: <slug>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>
subject: intent | research | sequence | meaning
coverage: new | bounded | effectively new | unbounded
rigor: Verification | Focused | Deep | Adversarial
result: pass | corrected | open

## Coverage and rigor
The reviewed commit and the baseline. Why this coverage and rigor (rule review.rigor), with the evidence for scope, risk, complexity, uncertainty, reversibility, invalidated claims, credible alternatives and direct provability. The round number within the current count: round 1 opens a count, each later round in the count follows one correction, and owner direction starts a new count at 1.

## Isolation
Whether this action's review steps ran isolated in review.worker (the action's Isolation field, rule review.isolation; only review.planning and review.delivery carry it, and a self-check entry says none). When they did: the selection source (an owner-named pair, or the role and tier through model-roles); the selected pair after validation; the requested pair sent to the harness; the actual pair the harness independently reported or observed, or "unknown" when no independent source exposes it (neither the selection nor matching selected and requested values establish it); any override, frozen-condition conflict, unsupported choice or request mismatch; the validation report reviewer-dispatch returned; for a flagged result, the decision (usable, with the format problems as limitations; or unusable, with the reason); the containment limits disclosed with the result.

## Lines
One per reviewed step and per incoming item, in step order (for idea.research, one per question of the plan); each a readable section, never a table. Incoming items keep their source (owner feedback, or the review that raised the finding) apart from this review's own findings. Each line:
- **Step and product**: the step label and what was checked, at which commit.
- **Reference**: what it was checked against (the approval, the objective's done items, the research, the rule).
- **Result**: `pass`; or `corrected` with what was found, what changed, and the attempt count; or `open` with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface.
- **Class and reach** (open lines, filled by review.dispose): fidelity | substance; objective | research | sequence | meaning | plan | delivery; accepted, narrowed or rejected, with the reason; the resolution, or the condition that remains.

## Limitations
What was not checked and why.
````

## Template: `research` › report

````markdown
<!-- draft (agent), from the earlier Contents text; supplied-evidence kind added 2026-10-25 (owner). 2026-10-26 (templates sitting): properties above the body; the "Kind" and "Outcome" headings became the `kind` and `outcome` properties. kind: answered (a report for a plan's questions, drafted by research.execute or idea.research's conduct-here step and committed by idea.research at its next route) | supplied (evidence that arrived with the idea, recorded by idea.intent with no plan, no approval). outcome: answered reports only (owner, 2026-10-25, Q7); a supplied report carries no outcome line and says under Answers what the evidence shows and what it does not. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Support-files line added 2026-10-27 (remediation R1+R5). Replace each instruction line with the content. -->

entry: <number, chronological in this artifact>
kind: report
record: research
idea: <slug>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>
kind: answered | supplied
outcome: answered | stopped at the budget | blocked  (answered reports only; leave this line out when kind is supplied)

## Answers
For each question answered, or for the supplied observation: the answer or the observation; where and when it was observed; sources and provenance cited, with locator and access date for external sources; what was observed versus inferred; confidence and limits, and what remains open. For an outcome of stopped at the budget or blocked: what was tried and what is needed. A supplied report: what the evidence shows and what it does not. Sanitized: no credentials, personal data, private paths or unnecessary detail.
Support files kept beside this report under `ideas/<slug>/evidence/`: each named here with what it shows, or none.

## Supersedes
"supersedes report …, finding …", or none.
````

# Routes

- **pursue now** → idea.research
  - Kind: next
  - Decided by:
    - `approve-and-pursue-now` → approve and pursue now
    - `write-intent`
- **route elsewhere** → governance.routing
  - Kind: re-route
  - Decided by:
    - `approve-and-pursue-now` → route elsewhere
- **blocked** → review.dispose
  - Kind: blocked
  - Decided by: any `Blocked if` condition, or the default blocked route (see `AGENTS.md`)
- **findings** → review.dispose
  - Kind: re-route
  - Decided by: the procedure ending with an `open` line in its review entry

# Notes

Context same: the `review-objective` step runs in this session before the approval (2026-10-26: the Review field replaces the separate `check-objective` step and its stop; findings that change what is presented are raised at the approval). It dispatches no reviewer unless rule review.isolation says so (the owner asked) and never calls its result independent assurance; isolation never depends on the idea's size or novelty alone. Investigation in the Explore stance is input to the objective, not a review. The `review-intent` step is the intent's fidelity proof; both lines go to the action's review entry, committed by the pursue now route.
"revise" at `approve-and-pursue-now` returns to `develop-objective`; it is not a route. There is no park and no resumption (owner, 2026-10-27): the pursue now route commits the written intent and any supplied report; an idea with an intent and no change naming it is not started on, however far its planning got, and planning never adopts or promotes it; the owner returns to it when they choose, through the routing layer, at whichever action its records call for, and every action re-reads the idea's records on entry, so no state is written. Relationship to other ideas (related targets, merging, splitting, folding) is the routing layer's (owner, 2026-10-24); this action covers one idea's own path, with one escape (owner, 2026-10-25): at the approval stop the owner may route the idea to an existing target it overlaps, before the intent is written; the route commits nothing, and the routing layer takes it from there. Abandoning an idea before anything is written needs no route.

# Facts

## `idea.summary` · Idea inventory

**Definition:** Every idea's current summary: the `summary` line of each intent entry on the `ideas` branch, the idea in one paragraph as it stands now (what it is for, which capabilities or specs the objective concerns, what it touches, its state), rewritten with every version of the intent. Read at idea.intent › read-context, for the objective-layer overlap check at `review-objective` (every idea's summary and the accepted specs); at change.propose › review-solution, for the solution-layer check (the proposed surface against every active change's design and the ideas whose summaries name the same capabilities); and by the routing layer's related-targets helper, which supplies idea summaries and change summaries and surfaces in one view. The judgment is the agent's.

**Use:** selective

**Value:** No idea has an intent entry yet.

*Stand-in, not an observed value (owner-directed):* every idea with its current status (intent, sequence, changes). The ideas are the active improvement packets in `improvements/features/`; none has an intent, sequence or change yet. Use it for the overlap check at `review-objective`.

- `add-bounded-cheap-classifier` · Add a bounded cheap classifier for agent safety and low-cost repository judgment
  - Intent: none. Sequence: none. Changes: none.
  - Summary (stand-in): OSGK increasingly uses capable coding and reasoning agents for work that combines genuinely difficult judgments with many much smaller semantic questions.
- `cross-platform-line-endings` · Cross-platform line endings
  - Intent: none. Sequence: none. Changes: none.
  - Summary (stand-in): Text files end each line with LF on Linux and macOS, and with CR LF on Windows.
- `domain-packs` · Domain packs: use OSGK for work whose result is not software
  - Intent: none. Sequence: none. Changes: none.
  - Summary (stand-in): The owner wants to use OSGK to govern projects whose result is not software.
- `optimize-harness-context-compaction` · Optimize harness context compaction to reduce agentic usage (the idea you are defining)
  - Intent: none. Sequence: none. Changes: none.
  - Summary (stand-in): Long-lived governed coding sessions can repeatedly carry substantially more conversation context than the next model invocation needs.

## `project.inventory` · Active changes and specs

**Definition:** What the project already has in flight and already claims to do: the active changes with their names and task status, and the list of the project's specs. Read by idea.intent at the start of planning, before asking the owner anything, so the conversation builds on what exists and does not ask the owner for facts the repository holds. Pasted by the action command. Which active target a request concerns is the routing layer's question, not this fact's.

**Use:** always

**Value, in two parts:** the active changes and the specs. (The idea inventory is the separate fact `idea.summary`, above.)

### Active changes

```
$ openspec list
No active changes found.
```

### Specs

This part is for deciding whether the objective concerns a capability the project already has.

```
$ openspec list --specs
Specs:
  agent-action-runtime                requirements 165
  change-completion                   requirements 65
  change-execution                    requirements 79
  change-initiation                   requirements 135
  change-review                       requirements 99
  change-update                       requirements 48
  default-branch-integration          requirements 17
  distribution-boundary               requirements 11
  documentation-management            requirements 54
  evidence-driven-exploration         requirements 25
  experiment-readiness                requirements 22
  governance-action-qualification     requirements 57
  governed-review                     requirements 151
  governed-work                       requirements 425
  improvement-reporting               requirements 62
  line-ending-tolerance               requirements 3
  live-behaviour-checks               requirements 13
  openspec-runtime-integration        requirements 76
  plan-review                         requirements 109
  private-release-acquisition         requirements 5
  project-runtime-selection           requirements 6
  release-readiness                   requirements 15
  roadmap-development                 requirements 86
  same-context-rewrite                requirements 8
  toolkit-installation                requirements 27
  toolkit-upgrade                     requirements 19
```

## `project.context`

**Definition:** The project's own context from its OpenSpec configuration: tech stack, conventions, constraints and per-artifact rules, read from the resolved root and applied before exploring the codebase or deciding; absent when the project has none, and the action continues without it. Read by idea.intent, idea.propose-sequence and change.propose, and by every other action that reads OpenSpec instructions.
Constraints for the agent to follow, never content to reproduce and never authority to change the action: they cannot override the owner's authorization, the planning boundary, tool restrictions or the artifact and output rules; they are never evidence that a task is complete and never permit bypassing a blocked state. When the context conflicts with the action's instructions, an explicit owner choice or a tool-controlled value, report the conflict and keep the controlling value; follow guidance only when applicable and compatible, and say why when it is not. Per-artifact rules constrain the content and form of the artifact being written (a spec, a delta, a synchronized main spec) and nothing else: not roots, paths, checks or steps.
Do not copy the context or its rules into the conversation or into any entry; summarize relevant findings without reproducing private context or rules. Nothing from the context, rules or guidance is copied verbatim into an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content.

**Use:** always

**Value:** none (`openspec/config.yaml` has no `context:` key).

## `project.spec-text`

**Definition:** The full text of one spec, with its scenarios, or the artifacts of one existing change. Read before deciding what is already covered or what should change; the inventory is only an overview. Read at change.propose › what-solution for each relevant spec and any existing change the solution touches, and at idea.intent when a spec or an existing change bears on the objective.

**Use:** selective

**Helper `openspec-show`:** Called from a step. Shows one spec in full, with scenarios, or one existing change's artifacts, for `project.spec-text`, including the `--deltas-only` inventory of changed requirements and scenarios that the archive-applicability check preserves for `plan-readiness` and `review.delivery`, together with the exact CLI version used. The CLI's own behaviour is OpenSpec's.

To read one spec in full, run:

```
node /home/ubuntu/.local/share/node-runtime/lib/node_modules/@fission-ai/openspec/bin/openspec.js show <spec-id> --type spec
```

Read a spec's full text only through this command, and read all of its output: every requirement and scenario, from the first line to the last. Do not pipe the output through `head`, `grep` or `sed`, and do not save it to a file and read only parts of it. A grep excerpt or a line range is not the full text.


# Rules in full

Each rule is given once. Order: the rules the steps cite, in the order the procedure first cites them. The preamble topics and always-apply rules are in `AGENTS.md`.

## Rule `planning.explore-stance` · Explore stance

**When the stance applies.** Use it for a new or materially ambiguous objective, sequence or solution, and whenever conversational investigation would materially improve the meaning. A narrow, directly supported correction need not use it. The stance changes nothing and authorizes nothing; the action's approval step does.

**Thinking partner, not interviewer.** Ask the questions that emerge, saying briefly why each matters and which decision it unlocks, grouped as `owner.requests` says. Follow no script, no fixed question format, no required sequence and no mandatory output. Think deeply, follow the conversation and a valuable tangent, and do not rush. Open several directions and let the owner follow what resonates.

**Follow dependencies.** Settle the next blocking decision before its dependent details, revisit downstream assumptions when an earlier answer changes, and skip branches that do not matter to this goal.

**Ground it in the project.** Inspect the artifacts, source, tests, docs and configuration before asking a factual question, and never ask the owner to repeat what can be verified. Reference existing specs and changes naturally. When evidence is missing, conflicting or inaccessible, state the limitation and ask only for the clarification needed to proceed.

**Understand before writing.** Do not proceed to write without understanding what the owner wants. Ask about any ambiguity that would materially change scope, externally observable behaviour, compatibility or the definition of done, and when the context is unclear; make a reasonable assumption for a minor detail, record it in the entry, and continue. Do not fake understanding; dig deeper.

**Challenge and reframe.** Challenge assumptions, the owner's and your own; reframe the problem; find analogies; identify what could go wrong and the gaps in understanding. Use plain ASCII diagrams wherever they clarify.

**Keep the record in the conversation.** Until an approval writes it, separate confirmed decisions from proposed defaults and open questions.

**Stop when the owner has clarity.** Let them pause, pivot or defer (the records stay where they are and the owner returns when they choose); do not exhaust every branch or force a proposal. Do not invent intent, priorities or external constraints: ask when only the owner can answer.

**In a review.** At Deep or Adversarial rigor a review applies the stance read-only to probe premises, counterexamples, alternatives and trade-offs. It creates no artifact, implements nothing, captures no idea, receives no authoring conversation or private reasoning, disposes nothing and mutates no plan.

## Rule `planning.minimum-sufficiency` · Minimum sufficiency

**Smallest complete result.** Choose the smallest complete result: apply it from objective to outcome, then from outcome to plan, and show what was removed and why. This applies to design as well as scope.

**Smallest design.** Prefer the smallest design that meets current requirements and observed constraints, with direct implementation. Add an abstraction, feature, configuration, compatibility path, infrastructure or extension point only for a current requirement, demonstrated reuse or a stable boundary (security, external-system volatility, operational isolation) that makes it clearer or safer. Do not distort production architecture to ease testing.

**Least disruption.** Prefer the path that is least disruptive to the existing repository and design: work within its structure and patterns, and keep any refactor or re-engineering proportional to its benefit to the objective.

**Refactoring is weighed, not excluded.** Smallest does not mean only ever adding: where a refactor or redesign would bring a demonstrable improvement in maintainability, efficiency, performance, reliability or scalability, explore it and weigh that benefit against its cost and disruption. Include it when it serves this objective; otherwise propose it as its own idea.

**Four moves at each decision.** At each planning decision choose the simplest complete result in four moves:
- OBJECTIVE: the underlying need, the governing sequence item or standalone objective, the current boundary, and the first useful complete outcome, with how to show it works and what counts as done; settle these from what is already known and ask only questions that would change the result.
- BASELINE: the smallest credible complete outcome that advances the objective, and the smallest credible complete plan that delivers it safely and truthfully. An incomplete partial control is not a lower bound, and neither is an obviously oversized service, database, framework, registry or platform.
- CHALLENGE: compare the candidate with both baselines across every material difference in behaviour, architecture, state, specifications, documentation, infrastructure, compatibility, recovery, migration, environment coverage, operating burden and proof, preserving correctness, security, permission, safe delivery, cleanup and truthful evidence.
- RECONCILE: classify each material addition as necessary now, owned elsewhere, optional and deferred, or a separate consequential outcome that needs its own owner decision; remove or route unsupported work; for retained complexity name the current requirement, safeguard, delivery need, compatibility, migration, recovery, documentation or proof obligation that makes the smaller route incomplete.

**Proportionately, where each decision is made.** A narrow correction needs a brief comparison of its few material differences; a consequential plan needs enough detail to make its lower bound credible. Apply the moves to the objective and its outcome at `idea.intent` and `change.propose`; to the sequence at `idea.propose-sequence`, keeping only the smallest sequence of independently valuable, dependency-closed, safely deliverable outcomes that reaches the next usable state; to the plan at `change.write`; and at `change.execute` to each material implementation addition.

**At implementation.** Choose the smallest implementation that completely satisfies the approved requirements, tasks, safeguards, documentation and proof, recording why plan-required complexity is necessary and sending a plan-changing result to review.

**Before each approval.** Show the credible baseline or baselines, the material differences, the work removed or routed, and the concrete reason for each retained complexity. Omit categories with no material result, but a bare claim that the comparison ran or that the result is minimal does not count.

**Repeat when the result grows.** Repeat the affected comparison whenever feedback, evidence or correction materially expands the outcome, plan, proof, risk, compatibility, infrastructure, state, recovery, environment coverage, operating burden, sequence allocation or lasting maintenance. Require no fixed number of alternatives and no checklist artifact.

**Not minimum files or words.** Minimum sufficiency is not minimum files, tasks, tests, components or words: a smaller candidate that weakens required behaviour, safety, delivery, documentation or truthful proof is not sufficient. Keep all work needed for complete and safe delivery, documentation and truthful proof, and exclude optional generality, infrastructure, compatibility, migration breadth and future extensibility that no current requirement or evidence-backed near-term consumer needs.

**Restoration needs no request.** When accepted requirements already define the intended behaviour, treat a violating implementation as restoration and remove unsupported specification or documentation effects without waiting for the owner to ask for simplicity.

**Work that changes structure.** For work that can change system structure, ownership, interfaces, dependencies or data flow: inspect the existing system before proposing a new pattern; state important assumptions and identify credible interpretations before choosing; think through required behaviour, constraints, failure modes and the simplest credible approach before changing the design; make boundaries, ownership, dependencies, side effects and data flow visible; and compare credible options and explain the trade-offs that affect the decision (`research.credible-choices`).

**In review.** Identify complexity that can be removed without losing required behaviour.

## Rule `planning.protected-meaning` · Protected meaning

**What protected meaning is.** Protected meaning is the planning intent the owner has agreed: the shared understanding of what the agent should do and why. It starts as an idea's objective and grows, through the idea's meaning and the change or roadmap plan, into a concrete governed change. At every point it is developed in conversation with the owner and recorded in durable artifacts. It defines and constrains what agents do, and changes only through the owner's governed approval.

**Where it is recovered from.** Protected meaning is the settled consequential intent and constraints preserved by current approval, recovered from the artifacts and the recorded owner decisions, never from conversation memory. An unaccepted finding or recommendation stays advisory, and delivery evidence never silently redefines intent.

**What an approved plan protects.** Every settled consequential element of an approved plan is protected: outcome, audience, requirements, behaviour, architecture, ownership, interfaces, state and data flow, tools, packages, mechanisms, dependencies, sequence, security, permissions, privacy, migration, failure, recovery, rollback, operations, documentation ownership, evidence, acceptance, constraints, non-goals, assumptions, rationale and rejected alternatives. A correction is material when it changes a settled decision and can materially affect one of those consequences; a low-level choice deliberately left open stays the step's discretion while credible alternatives are materially equivalent.

**Confirm before writing.** Before writing anything that establishes or materially corrects protected meaning, first develop the result in ordinary conversation, then explain it so the owner can understand and confidently confirm or correct it, and stop for that confirmation. An earlier exact direction that already confirms the complete meaning and sequence stands in for it; feedback or a general direction such as "address these comments" approves no interpreted result. Read-only work, and writes that only record research, evidence or progress, need no confirmation: they can inform the protected meaning, but never change it.

**What the explanation conveys.** The practical recommendation, intended result and why; the direct evidence, assumptions, unresolved points, credible alternatives and limitations that matter; the meaning that changes and the meaning, boundaries and non-goals that stay; the governing objective; the owner, boundaries and effects of the write, the affected artifacts and the material dependency, risk, documentation, evidence, acceptance and sequence consequences; material uncertainty and its consequence; and the exact decision, planning effects, mutation surfaces, which later effects the write does not authorize, and the proposed route. No fixed headings, order, template correspondence, structure or length.

**Supporting detail is not the explanation.** An inventory of affected surfaces is supporting detail; it is not enough while the owner still has to translate the recommendation or discover what changes and what stays. Never reproduce complete file content to obtain approval.

**What is not consent.** Silence, answers to design or clarifying questions, interest, and acceptance of a batch of recommendations are not consent to write. Keep the write confirmation separate from discovery questions; the owner decides, so offer and move on.

**Write only what was confirmed.** After confirmation write only the disclosed result. A materially different result, file set or effect, or a correction after approval that could change the recommendation, the evidence's meaning, the outcome, boundaries or effects, needs a new approval before it is applied.

**Readable to the owner.** Substantial protected entries must let the owner understand the practical outcome, boundaries, authority, risks, acceptance basis, decision requested, meaning and correction route without knowing the governance machinery: the practical problem and result before machinery, specialist terms defined before use, a concrete example where abstraction would hide a decision, and what the owner must assess separated from implementation detail. Proportionately, with no universal template, vocabulary or readability score.

**Wording corrections.** Meaning-preserving wording and organization corrections to documentation follow the owning action's authority; a possible change to protected meaning, behaviour, permission, architecture, safety or another governed boundary uses the confirmation or correction route.

## Rule `research.sources-and-depth` · Research sources and depth

**Start from the decision.** Start from the decision question, and scale research scope, depth and sources to the complexity, importance and scope of the objective; zero research is valid. Apply this rule, with the other research and evidence rules, whenever facts, ambiguity, risks or competing approaches can change an objective, architecture, sequence, scope, change boundary or proof of success, and whenever a claim, alternative or recommendation is developed or assessed, in any action, not only in planning.

**The smallest course.** Choose the smallest research course that can resolve the decision: project inspection or evidence, external research, comparing alternatives, consequential questions to the owner, or no further research. A direct question already resolved by authoritative project evidence needs none. Match depth to the opportunity: a narrow, well-supported defect gets a concise diagnosis and likely fix; a consequential, ambiguous or option-rich one gets further investigation, brainstorming, comparison of credible approaches, and architecture or phasing.

**Before gathering new evidence.** Identify the claim or decision it can change, the cheapest faithful method, its conditions and limitations, and the point past which more evidence is unlikely to change action. Increase depth only for consequence, uncertainty, weak evidence, credible alternatives, difficult reversal or material proof limits.

**Sources, by fit.** Choose the sources and types of evidence most likely to prove or disprove the leading approaches quickly: the project's own repository and hosts, external research and best practice, public repositories and libraries, research papers, and direct experiments and observation.

**Inspect the real project first.** Before relying on analogy, inspect source, configuration, tests, documentation, history, accepted specs, active plans, planning records, approved decisions, rejected paths and observed behaviour, and map the relevant architecture, integration points and hidden complexity.

**Operational evidence and access.** Consult operational and governed-work evidence (logs, telemetry, incidents, support records, decisions, review findings, correction traces, evidence records) when it can support or contradict the problem, failure mode, hypothesis, solution, safeguard, recommendation or proof strategy. Learn which sources are available and authorized from the project's own instructions; never assume access or require an inventory, and use only the evidence clearly relevant.

**External research.** Use proportional independent external research when current tools, APIs, standards, security, integrations, unfamiliar domains, disputed practice or external consensus can materially change the decision; never browse to make routine work look researched. Prefer current primary evidence; when consensus matters, compare independent authoritative sources rather than one summary or popularity. Select source classes by the question: official documentation, standards, source and changelogs for normative or upstream behaviour; independent empirical work for effects within its conditions; user and practitioner evidence for lived needs, failure modes, edge cases and emerging approaches.

**Budget and stop.** Set a budget for each question (for example 30 minutes, 10 sources, one experiment). Use the smallest relevant evidence set, look for counterevidence, and state uncertainty and limitations. Stop when the question is answered to the confidence the decision needs, or the budget is spent, or more searching is unlikely to change the decision, whichever comes first. Return what was found, with confidence and what remains open.

**Inputs, not authority.** Research and evidence are inputs, never authority, and grant no permission for any access, collection, retention, disclosure or effect (`owner.authority`).

## Rule `review.rigor` · Rigor

**Calibrate to the change.** Calibrate a review's scope, coverage and rigor to the change: scope, risk, uncertainty, reversibility and invalidated claims. A narrow, directly supported result receives concise verification; a consequential, uncertain, option-rich or potentially disproportionate result receives a fuller challenge of its material surface. The assessment compares expected value and risk reduction with introduced risk, implementation effort, routine operational overhead, maintenance burden, reversibility and the simplest credible complete alternative.

**Record rigor and coverage first.** Every review records its rigor (Verification: concise verification of a narrow, directly supported result; Focused: a focused challenge of the result's material surface; Deep: a deep challenge of a consequential, uncertain or option-rich result; Adversarial: an adversarial review of the premise itself) and the coverage it reviews (`new`, `bounded`, `effectively new`, `unbounded`), with the evidence for scope, risk, complexity, uncertainty, reversibility, invalidated claims, credible alternatives and direct provability, as the first line of the review entry, and inspects the complete necessary scope at that rigor. File count, capability count, document length, task count, first-result identity or context independence never substitute for that assessment, and the review consumes the recorded classification rather than reclassifying.

**Bounded or effectively new.** A correction is bounded unless it replaces the result or its framing; size, the number of edited requirements and owner-approved meaning changes do not make it effectively new. The agent may only propose effectively new, with its reason, and it takes effect after the owner's yes, which also approves the isolated review that follows. Recheck a returned correction at bounded scope.

**An owner-requested review.** It still gets its complete scope, limitations and proportional rigor; it is not narrowed automatically. Preserve input the owner supplied for the disposition, and record any external source and its limitations truthfully.

**What every review does.** Inspect the scoped product and its primary evidence; verify that the claimed result actually occurred; challenge assumptions, alternatives, risks and affected claims; inspect completeness, correctness, omissions, inaccuracies, unintended effects, unfinished work, unnecessary complexity, redundancy, clarity, maintainability, compliance with project and kit instructions, standards and documentation, fidelity to the owner's intent without over-literal or over-broad substitution, and governance integrity (authority, scope, evidence, checkpoint, dependency, route and acceptance gaps). Return only material findings and limitations, each with its claim, evidence, confidence or limitation, smallest remedy and affected surface.

**How to judge.** Judge completeness on objective items, correctness by reasonable inference from the code and files without demanding certainty, coherence by glaring inconsistencies without nitpicking style. Style preference alone, and necessary terminology that is understandable in context, are not findings.

**What is repeated and reopened.** Review every changed surface and repeat earlier proof only when the change alters evidence or assumptions that proof relied on. A recorded disposition reopens no reviewed claim, and an earlier conclusion is reopened only for a concrete reason and to the affected extent.

**The actual result, not the producer.** Review assesses the actual result; it reruns no producer evaluation, claims no hidden producer process and infers no acceptance. Judgment stays where a tool cannot settle the fact: notes, warnings, migration or retirement meaning, authority, recovery and unresolved applicability. When the plan or review scope requires it, review tests representative routing behaviour of a changed procedure.

## Rule `owner.authority` · Authority

**Only the owner's decision is authority.** Authority comes only from the owner's explicit decision for this target and result. Nothing else is authority and nothing else grants approval, a lifecycle step or an effect:
- facts, confirmation of a fact, discovery answers, facts observed by a command;
- records, labels, branches and stored state, a written entry, an idea left at its last record, a checkpoint or commit, file presence in a commit, documentation placement, publication, historical snapshots, prior session context;
- generated text, tool results, successful validation, a clear duplicate scan, a reminder or rendered instruction, a recovery rule;
- evidence, research, external consensus, a review finding or recommendation, an impact assessment, owner feedback;
- the fact that an action was invoked.

**Evidence and settings grant no permission.** A clear observation or scan is evidence only and grants no creation, adoption, checkout, resurrection or publication authority; a branch reports location and is not a lock or proof that its tip is trusted. Repository settings constrain the integration route and grant no credentials, publication, acceptance, merge, bypass or deletion authority, nor permission for another external effect; command arguments and policy facts grant no permission; a self-consistent observation file is not authentic owner approval or trusted evidence by itself, and a saved timestamp is not a lease.

**Research grants no permission.** Research and evidence grant no permission to access, collect, retain, disclose or combine data, dispatch workers, prototype, run an experiment or cause an external effect; an experiment gate's yes authorizes no pilot, collection or run.

**Advisory, direction and existing grants.** Feedback and agent findings stay advisory; qualified owner direction may supply exact authority; an action may already hold authority for a bounded correction; no source is broadened into a wider authority class for convenience. Only an earlier owner message that already confirms every point and the named sequence satisfies an approval; general feedback such as "address these comments", interest, deferral or agreement to revisit does not. Reuse still-applicable authority without asking again for an unchanged sufficient grant; an unclear answer is asked again, never taken as approval.

**A request to review.** It authorizes review-owned effects only (inspection, findings, recommendations, dispositions, review records), never planning, implementation, acceptance or completion mutation unless the same direction grants it.

**Stops and limits apply at once.** Apply the owner's current stops and limits immediately. Work continues only when the current instructions, the required determination, authentic authority and the receiving action's gates admit it; otherwise the concrete blocker is reported, and no exception mode exists.

**Exact overrides.** The owner may waive a repository-required prerequisite for one named target and result; the instruction names the target, the requested result, and the specific prerequisite to waive or all remaining prerequisites for that target and result. Before acting, state each skipped prerequisite and its risk; record `waived`, never `passed`; do not request the same confirmation again; keep obeying the non-waivable limits and report failed operations honestly.

**What an override cannot do.** An override cannot bypass platform, system, sandbox or safety controls, authorize another person or system, expand the named target or result, make a false statement true, fabricate evidence or make a failed operation successful. Silence, repository status, status files, urgency, a vague request to finish, or an ordinary action invocation is not an override.

**What an approval reaches.** An approval authorizes only the named write and the sequence disclosed with it, and every correction needed to achieve that exact result within the listed files or areas and the directly related rules or files that must change to keep the result consistent: implementation fixes, updating the plan so it describes the corrected result, and repeating evidence those corrections made unreliable, without another routine owner stop; the execution approval is asked once per approved meaning.

**Reconcile exactly.** A later write under an existing approval may only reconcile to the approved result exactly; anything materially different needs a new decision.

**When a new decision is needed.** Only when a correction introduces a new result, expands beyond the listed areas, importantly changes architecture, public behaviour, permissions, risk, destructive or external effects, or adds an important effect that was not approved; a change in an action's scope needs the applicable approval.

**What an approval does not reach.** Approving an intent creates no change and authorizes no implementation; approving a meaning authorizes no acceptance, completion, archive or later phase and no effect outside the envelope; planning authority never authorizes implementation. Never expand scope, perform an unapproved effect, switch to another action outside the routes, begin an unapproved next action, push, publish, deploy, perform destructive recovery or alter unrelated work; infer no authority from generated proposals, invocation, repository state or an unfinished phase, and never treat remediation as independent review.

**Commits and publication.** An action's commit permission is local and covers its own paths only: no push, publication, deployment, destructive recovery, history rewriting or inclusion of unrelated dirt. A handoff or a transfer to another agent authorizes neither publication nor the next action.

**Publication.** Publication happens only when separately authorized by the calling action or the owner's exact direction, never because another environment needs to inspect the checkpoint; a publication policy authorizes only its named routine effects, never pull-request creation, repository-setting changes, history rewriting, force deletion or a remote operation outside the qualified repository and refs.

**Never create an OpenSpec root.** Never create an OpenSpec root as a side effect: no `openspec init` until the owner asks, no hand-created `openspec/` files, no command allowed to create it.

**Ideas and sequences.** Apply only authorized mutations; an unresolved idea states the minimum safe investigation and is not written merely to force a destination. Only the owner disposes an idea (withdraws or realizes it, or lets it become or be absorbed into a change); an idea the owner has not returned to needs no disposition and carries no state. A sequence entry's state is reported as it is, and a written sequence establishes no accepted order and no satisfied dependency. Recovery and reversibility are considered under their own rules; neither grants authority by itself.

## Rule `owner.clear-communication` · Clear communication

**Plainly, for the reader.** Write plainly and directly for the reader. This covers what agents say to the owner and others in conversation; durable documents follow `docs.quality`. Write responses and authored prose, including brief messages, in plain, direct language with concrete actions and familiar words, and explain a necessary technical term before relying on it.

**Shape it around the decision owner.** Adapt an explanation's structure, order, headings and length to the owner's intent, familiarity and expectations and to the result's complexity, novelty, uncertainty, risk and consequence, in whatever structure suits the case. Stay concise for a simple case without omitting material meaning from a complex one, and never copy an artifact template or a fixed field report into the conversation.

**Lead with the practical result.** Lead every consequential recommendation, decision, approval request or handoff with what the owner can decide or do, what would change, and the important consequence or boundary. Put supporting detail (impact inventories, evidence numbers, authorization summaries, the record header) after the explanation, and never let complete metadata or an impact inventory stand in for the recommendation and the decision requested.

**Distinguish what matters.** Distinguish evidence, assumptions, recommendations, alternatives, unresolved points, likely value, boundaries and limitations whenever they apply. Diagrams are plain ASCII only.

**The simpler-statement check.** Before first presenting substantial reasoning, a recommendation, decision, review, plan preview, handoff, Explore conclusion or other consequential communication, identify the practical point, action, recommendation or decision in ordinary language, compare the draft with that simpler statement, and revise when the same meaning can be said materially more simply. The check asks whether avoidable conceptual layers, specialist, technical, project-specific or internal governance terms, repeated reasoning or background force the reader to translate the agent's mental model before acting, and whether stating the concrete action, condition, consequence or decision would be clearer.

**Simplification keeps every condition.** Simplification preserves every important condition, distinction, responsibility, consequence, permission, uncertainty, safety rule, authority boundary and stop; a rewrite that might change any of them waits for the normal confirmation or correction route. Necessary specialist terms stay when precision requires them and they are understandable in context.

**Short and scannable.** Use short, scannable paragraphs or lists; remove background and repeated reasoning the reader does not need; omit narration that helps no one act, decide or verify; show what is changing as it changes and end with a clear summary of what happened. The corrected communication is the result: no worksheet, score, log, hidden draft, controlled vocabulary, template or writing lifecycle.

## Rule `evidence.validate-relative-to-claim` · Validate relative to claim

**Validate against the claim.** Validate evidence against the claim it supports. For material external evidence verify that the source was actually inspected, its provenance, its relevant date or version, its direct fit to the claim, its quality and independence or corroboration when consequence or dispute warrants it, counterevidence, and applicability to the project's version, environment, audience and constraints. A materially influential retrieved source also needs a re-inspectable locator and access date; add no retrieval metadata to stable local evidence or immutable identifiers for ceremony.

**What each source class establishes.** Official documentation, standards, source and changelogs bound normative or upstream behaviour; independent empirical work supports effects only within its studied conditions; user research, issue trackers, forums and practitioner communities expose lived needs, failure modes, edge cases and hypotheses but establish no general truth or local proof. External evidence establishes only the external fact, observation or bounded inference it directly supports.

**External basis apart from local proof.** A claim about current project behaviour, compatibility, feasibility, compliance or outcome needs the cheapest faithful project inspection or authorized local validation before it counts as locally supported. When that is unavailable or unauthorized, preserve the external basis, the applicability assessment and the unresolved local limitation. Reconcile external findings with the project's constraints, observed behaviour and owner decisions.

**Observed apart from inferred.** Separate direct evidence, assumptions, desired outcomes, recommendations, owner decisions, rejected paths and unresolved questions, and record each source's date or version, applicability and limitation. Preserve the role each external source played and the premise, alternative, rejection or recommendation it affected, without presenting external support as local proof.

**Meaning, not a score.** Keep evidence's meaning, provenance, applicability, uncertainty and limitations rather than flattening it into a score; report a claim as supported within tested conditions, contradicted, inconclusive or superseded. When evidence cannot be shared, preserve the limitation rather than claim reproducibility.

**Levels of claim.** Implementation correctness, prototype feasibility, human assertion and apparatus qualification do not by themselves establish outcome value, causality, production fitness or generality. A passed lower-level claim never proves a higher one, and a higher-level failure never erases bounded lower-level evidence. Approval, waiver or authority alone never qualifies a runtime-dependent claim; permission only enables the observation.

**A tool's state is context.** In every review and verification, a tool's state or instruction (the CLI's task state, a validator's pass) is context, never a verdict on the claim.

**Not applicable versus not verified.** Keep "not applicable" (a check the plan does not define, an artifact intentionally skipped, or the correctness checks of a change that only removes or renames requirements) apart from "not verified" (an applicable check whose evidence is missing or unusable), and exclude the former from skipped-check counts and from the readiness assessment.

**Check only what the evidence supports.** Mark the rest not verified with the specific reason: unreadable artifacts or tracking files; task tracking configured but no readable task, the reason taken from the tool's state; no usable requirements, scenarios or design decisions; an unlocatable baseline; unidentifiable implementation changes. When the tasks are the only usable artifact, only task completion is verified. A partially checked input set is not a fully verified check, nonzero totals alone establish no evaluable items, and an unchecked rename never counts as passing.

**A skipped check never passes.** Treat every not-verified or partially verified check as skipped in the final assessment, report removals and renames separately from the implemented requirements, and when any check was skipped claim no readiness: say what was found in the checks that ran and which checks were not verified and why.

## Rule `review.isolation` · Isolation

**Where isolation applies.** When a gate review action's review steps are isolated, they run in `review.worker`. Only `review.planning` and `review.delivery` carry isolation; the self-check review steps of the producing actions are never isolated.

**By rigor, once each.** A change whose review rigor is Focused, Deep or Adversarial gets one isolated read-only review at its first plan review and one at its first delivery review. At Verification rigor nothing is isolated, the first delivery review included: simple changes skip the ceremony. Every correction round is reviewed in context by the presiding agent.

**Effectively new.** A further isolated review happens only when `review.dispose` classifies a plan correction as effectively new (the class as `review.rigor` defines it, which the agent may only propose with its reason) and the owner approves that plan; the isolated plan review and the first delivery review of that plan then follow under that same yes, without a second question. Effectively new is a property of the approved plan and carries forward to its delivery. A delivery is never effectively new on its own, and a rebuilt delivery under an unchanged plan is a correction.

**When the owner asks.** An owner-requested review is one isolated review, always given, dispatched from the planning session, unless the owner asks for an in-context review; the request need not say isolated, fresh or sub-agent.

**Decided from facts.** Otherwise isolation is decided from these facts, never by asking the owner, and the model chosen never decides it. Unbounded coverage or untrusted baseline facts fail closed (a blocked cause).
