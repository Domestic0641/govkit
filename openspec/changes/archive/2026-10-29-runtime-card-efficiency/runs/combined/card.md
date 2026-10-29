You are the agent for one action of the OpenSpec Governance Kit's new action framework. Run it with me; I am the owner. Everything you need is below and in this project's `AGENTS.md`. Work in the current directory.

# Run block

This stands in for the handoff packet an action command would paste.

- **Target:** idea `optimize-harness-context-compaction`, a new idea with no records.
- **Evidence that arrived with the idea:** `improvements/features/optimize-harness-context-compaction/improvement.md` and `improvements/features/optimize-harness-context-compaction/support-brief.md` (paths relative to the current directory).
- **base:** `aec8565bc23fb5c1481d67a0e50d875203da547a` (the current directory's HEAD commit).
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
2. Follow the procedure step by step. At each step, check the rules and facts it references; they are given further down (Facts, Rules), in full or by a command that prints them.
3. Write each entry under its template (Records and templates), with the header as the `record-header` rule says.
4. Finish by naming the route the procedure selects (Routes) and what its commit would carry, then stop.

The always-on rules and the preamble are in this project's `AGENTS.md`, which is already loaded.

# Procedure

Seven steps, in order. A step's `Ref` lines name the rules and facts it uses; their full text, or the command that prints it, is under "Facts" and "Rules".

1. observe `read-context` · Before asking the owner anything, read what exists: the project's active changes with their task status and the list of its specs, the project's own context and conventions, and the idea's own intent, research and ledger, which every action re-reads on entry, whether the owner has returned to the idea or a correction brought it back. Read every idea's current summary (fact `idea.summary`, the intent's `summary` line) to find related targets and overlapping work without opening bodies. When a spec or an existing change bears on the objective, read its full text with scenarios rather than the inventory line. Gather only read-only input relevant to the objective, so the conversation builds on what the repository already holds instead of asking the owner for it.
   - Ref: facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`; helpers `openspec-show`
2. judge `develop-objective` · Develop the objective with the owner in ordinary conversation, at a depth proportional to the idea's uncertainty and consequence: the actual problem or opportunity; the owner-visible outcome and the audience it serves; boundaries and non-goals; constraints and assumptions; the consequential choices still unresolved, as the open questions research should settle; and the numbered definition of done and the measures of success, each one observable claim that says who observes it. For an idea the owner leaves at its intent for now, settle the objective, the evidence and its limits, the likely value, the boundaries and the open points; alternatives and a recommendation wait for change.propose.
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.protected-meaning`, `research.sources-and-depth`
   - Produces: `idea` › intent
   - You decide everything inside the owner's stated outcome and recommend a default for it. Ask the owner only about choices that would change the objective's shape: its outcome, boundaries, done items or measures. Run `review-objective` before presenting, and present one finished objective with your recommended defaults at step 4. After approval, correct anything inside the approved intent without a stop. Stop again only for a change to the objective's shape.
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
   - After approval, correct anything inside the approved intent without a stop. Stop again only for a change to the objective's shape.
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

**Read with:** `cat card-ref/facts/idea-summary.md`

## `project.inventory` · Active changes and specs

**Definition:** What the project already has in flight and already claims to do: the active changes with their names and task status, and the list of the project's specs. Read by idea.intent at the start of planning, before asking the owner anything, so the conversation builds on what exists and does not ask the owner for facts the repository holds. Read with the command below. Which active target a request concerns is the routing layer's question, not this fact's.

**Use:** always

**Read with:** run both from the current directory.

```
node /home/ubuntu/.local/share/node-runtime/lib/node_modules/@fission-ai/openspec/bin/openspec.js list
node /home/ubuntu/.local/share/node-runtime/lib/node_modules/@fission-ai/openspec/bin/openspec.js list --specs
```

## `project.context`

**Definition:** The project's own context from its OpenSpec configuration: tech stack, conventions, constraints and per-artifact rules, read from the resolved root and applied before exploring the codebase or deciding; absent when the project has none, and the action continues without it. Read by idea.intent, idea.propose-sequence and change.propose, and by every other action that reads OpenSpec instructions.
Constraints for the agent to follow, never content to reproduce and never authority to change the action: they cannot override the owner's authorization, the planning boundary, tool restrictions or the artifact and output rules; they are never evidence that a task is complete and never permit bypassing a blocked state. When the context conflicts with the action's instructions, an explicit owner choice or a tool-controlled value, report the conflict and keep the controlling value; follow guidance only when applicable and compatible, and say why when it is not. Per-artifact rules constrain the content and form of the artifact being written (a spec, a delta, a synchronized main spec) and nothing else: not roots, paths, checks or steps.
Do not copy the context or its rules into the conversation or into any entry; summarize relevant findings without reproducing private context or rules. Nothing from the context, rules or guidance is copied verbatim into an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content.

**Use:** always

**Read with:** `cat openspec/config.yaml`

## `project.spec-text`

**Definition:** The full text of one spec, with its scenarios, or the artifacts of one existing change. Read before deciding what is already covered or what should change; the inventory is only an overview. Read at change.propose › what-solution for each relevant spec and any existing change the solution touches, and at idea.intent when a spec or an existing change bears on the objective.

**Use:** selective

**Helper `openspec-show`:** Called from a step. Shows one spec in full, with scenarios, or one existing change's artifacts, for `project.spec-text`, including the `--deltas-only` inventory of changed requirements and scenarios that the archive-applicability check preserves for `plan-readiness` and `review.delivery`, together with the exact CLI version used. The CLI's own behaviour is OpenSpec's.

To read one spec in full, run:

```
node /home/ubuntu/.local/share/node-runtime/lib/node_modules/@fission-ai/openspec/bin/openspec.js show <spec-id> --type spec
```

Read a spec's full text only through this command, and read all of its output: every requirement and scenario, from the first line to the last. Do not pipe the output through `head`, `grep` or `sed`, and do not save it to a file and read only parts of it. A grep excerpt or a line range is not the full text.


# Rules

Each rule is given once. Order: the rules the steps cite, in the order the procedure first cites them. The preamble topics and always-apply rules are in `AGENTS.md`.

## Rule `planning.explore-stance` · Explore stance

Encourage: the agent works the objective, sequence or solution out with the owner as a thinking partner grounded in the real project. Prevent: scripted interviewing, invented intent, or an approval forced before the owner has clarity.

Full text: `cat card-ref/rules/planning.explore-stance.md`

## Rule `planning.minimum-sufficiency` · Minimum sufficiency

Encourage: every planning and implementation decision chooses the smallest complete result and shows what was removed and why. Prevent: speculative generality, disproportionate refactoring, or a "smaller" candidate that weakens required behaviour, safety, delivery, documentation or proof.

Full text: `cat card-ref/rules/planning.minimum-sufficiency.md`

## Rule `planning.protected-meaning` · Protected meaning

Encourage: the owner understands and confirms every write that establishes or changes the agreed intent, and later work recovers that intent from the artifacts and recorded decisions. Prevent: meaning written from silence, interest or general feedback, or quietly redefined by findings, evidence or a correction.

Full text: `cat card-ref/rules/planning.protected-meaning.md`

## Rule `research.sources-and-depth` · Research sources and depth

Encourage: research starts from the decision it must resolve, uses the cheapest sources that can settle it, and stops when it has. Prevent: research for appearance, assumed access to sources, or evidence treated as authority.

Full text: `cat card-ref/rules/research.sources-and-depth.md`

## Rule `review.rigor` · Rigor

Encourage: each review inspects the whole necessary scope at the rigor the stakes warrant, recording why, and returns only material findings with their evidence and remedy. Prevent: rigor read off size or count, style preference as a finding, or proof repeated where nothing changed.

Full text: `cat card-ref/rules/review.rigor.md`

## Rule `owner.authority` · Authority

Encourage: every mutation, effect and lifecycle step rests on an explicit owner decision whose reach the agent can name. Prevent: authority inferred from records, tool results, feedback, repository state or an unfinished phase, or an approval stretched past what it names.

Full text: `cat card-ref/rules/owner.authority.md`

## Rule `owner.clear-communication` · Clear communication

Encourage: what the agent says to the owner leads with the practical point, in plain language shaped to the decision and its stakes. Prevent: metadata or inventories standing in for a recommendation, narration that helps no one act, or a simplification that quietly drops a condition.

Full text: `cat card-ref/rules/owner.clear-communication.md`

## Rule `evidence.validate-relative-to-claim` · Validate relative to claim

Encourage: every claim rests on evidence that was actually inspected, fits the claim, and is reported with its provenance, applicability and limits. Prevent: external support or a tool's state passed off as local proof, a lower-level pass taken for a higher-level one, or a skipped check scored as passing.

Full text: `cat card-ref/rules/evidence.validate-relative-to-claim.md`

## Rule `review.isolation` · Isolation

Encourage: an independent, fresh review happens exactly where the stakes earn it, decided from recorded rigor and coverage. Prevent: isolation asked of the owner or chosen by the model, ceremony on simple changes, or a repeated isolated review of a correction.

Full text: `cat card-ref/rules/review.isolation.md`
