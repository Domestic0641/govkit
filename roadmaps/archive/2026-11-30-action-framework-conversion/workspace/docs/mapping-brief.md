# Mapping brief: kit text → action schema

Version 2 of `docs/conversion-brief.md` (kept as reference). Written by the
distiller on 2026-10-25 from the owner's direction of 2026-10-24/25. Every
sitting of this work, whichever model runs it, reads this whole brief before
starting and follows it exactly. When something here is unclear, make the
narrowest reasonable assumption, record it in the workflow's `for-owner.md`
under **Assumptions**, and continue. Corrections the owner makes go into §13
(errata) so the next sitting inherits them.

## 1. What this work is

The OpenSpec Governance Kit (the "kit") holds the project's accumulated
reasoning about how an agent does governed work, spread over skills,
standards, specs, frame rules, a fact catalogue, helpers and model roles. The
owner is redesigning the kit as a graph of **actions** in the shape of
`schema/action-schema.md`. This work maps every element of the kit that
informs or drives agent behaviour to exactly one element of that schema, and
distils the result into the most essential expression that still drives the
intended behaviour.

The output is a reference for the owner, who will author the action
definitions in `framework.md` from it. Nothing written here is accepted
design. The drafts are drafts; the ledger is the evidence behind them.

Three properties make the result trustworthy:

- **Coverage.** Every statement in the source set has one destination. Every
  element in a draft traces to a statement or a numbered owner decision.
- **Fidelity.** Every condition, exception and limit in the kit survives, or
  its drop is recorded with a reason.
- **Economy.** One duty is stated once, in the one place the schema gives it.

## 2. Roles and models

Two roles. The brief says which passes belong to which; a sitting records its
role in the workflow's `progress.md`.

| Role | Model | Does |
|---|---|---|
| **converter** | Claude Opus 5.5 | Rule-bound, high-volume work that is checkable afterwards: inventory, plain classification, catalogue entries whose content is settled, audits and counts. Never designs, never invents ids, never resolves a conflict. |
| **distiller** | Claude Fable 5.1 | Judgment that propagates: the register and this brief, classification where the choice is not obvious, distillation, action drafts and their reasoning, conflicts and recommendations. |

The converter marks anything it is not sure of with a `review:` destination
(§7) and moves on. The distiller works through the marked rows and a random
sample of the unmarked ones; that sample is the quality gauge for the split.

## 3. How sittings keep context

Every sitting is a fresh session. The files are the whole context; a
transcript is never needed. If something can only be explained from a
conversation, that is a defect: write it down.

A sitting, in order:

1. Read `STATUS.md` (plan of record and decision log), then this brief, then
   `schema/action-schema.md`, then `docs/principles.md`.
2. Read `conversion/<workflow>/progress.md`: which pass is next, and the
   handoff notes of the previous sitting.
3. Do one pass (or the part of one pass the handoff notes name).
4. Run `node bin/check-mapping.mjs <workflow>` until it reports 0 problems
   (pass 4 and later: `--strict`).
5. Update `progress.md`: pass status, counts, a handoff note if the next
   sitting needs anything the files do not say.
6. Commit the workflow's files only, with the message
   `mapping(<workflow>): pass <n> <role>` and one line on what was done.

Never modify the kit, `framework.md`, `schema/`, `bin/` or another
workflow's folder. Tool defects go in `for-owner.md` under **Tooling**.

## 4. The schema in one page

Read `schema/action-schema.md` in full; this is the map for classifying.

An **action** has: Purpose; Context and Profile (fixed or contingent on a
record entry property); a **Procedure** of labelled steps, each of one type;
**Records** it must leave drafted; **Routes** that leave it; Notes. Stops,
rules, facts and commands are derived from the steps.

| Step type | Does | Fields |
|---|---|---|
| `observe` | reads, changes nothing | Ref (facts, helpers), Produces |
| `judge` developing | works content out, usually with the owner; no Options | Ref, Produces, Stop and Ask |
| `judge` deciding | chooses among Options; selects a route, needs the owner, or commits protected meaning | Options, Ref, Stop and Ask, Produces |
| `act` | changes the working tree as the work; never commits | Ref, Mutates, Blocked if |
| `delegate` | hands a bounded task to a worker action and waits | Invokes, Passes, Expects, Then, Blocked if |
| `review` | checks earlier steps' output against named entries and leaves a line in the review entry; isolated when `review.isolation` says | Of, Against, Ref, Isolation, Produces, Blocked if |

A judge step is **deciding** (has Options) only if at least one holds: it
selects a route; the owner may need to weigh in; it commits protected meaning
by choosing among alternatives. Otherwise it is a developing step or text
inside a step.

Routes: `next`, `re-route`, `end`, `return`, `blocked`. Each is decided by
steps; route information is `writes`, `sets`, `passes` or `drafts`. Every
transition is one commit by the route's command; `git log` is the routing log.

Four **catalogues**: Rules (Applies `always` | `pasted` | `linked`),
Information (what actions write: artifacts and records with entries), Facts
(what actions read: observed by a helper or an entry property; Use `always` |
`selective`), Commands (action | route | helper). Profiles are a fifth.

Stated once in the **preamble**, never per action: the default `blocked`
route, the context rules that hold for every action, the batching rule for
owner asks, the record header every entry carries.

## 5. The actions and their sources

The thirteen actions of `framework.md`, grouped by workflow: five planning
actions, `change.write`, `change.execute`, `execute.worker`, `change.complete`,
and the four review actions. One sitting series per workflow, in this order.
The routing layer (`governance.routing`, `feedback.routing`, and the four
`routing.*` rules `framework.md`'s catalogue holds for it) is a separate schema
and is not drafted here; rows that belong there go `routing-layer:` (M8).
(Amended 2026-10-27, remediation R1+R5: this section counted seventeen actions,
counted `routing.owner-messages` as an action, and the review row named
`review.plan`.)

| Workflow | Actions | Kit sources (`conversion/<workflow>/sources.txt`) |
|---|---|---|
| **planning** | `idea.intent`, `idea.research`, `research.execute`, `idea.propose-sequence`, `change.propose` | skills change-initiate, roadmap-develop, improvement-capture, openspec-explore; standards research-and-decisions, planning-and-exploration, change-boundaries, roadmaps, improvement-proposals; specs change-initiation, roadmap-development, improvement-reporting, evidence-driven-exploration, experiment-readiness |
| **frame** (cross-cutting) | preamble, catalogues, profiles | agents-block template; governed-work and governed-review specs; facts.yaml, effects.yaml, governance action definitions and procedures; `.openspec-kit/bin/` helpers; model-roles.yaml, session-admission.yaml; standards workflow-rules, harness-workspaces, isolated-agent-profiles, governed-routing, recovery, operations-and-handoffs, documentation, documentation-map, architecture-and-design, coding; the remaining upstream openspec skills (M12) |
| **change** | `change.write` | skill change-update; specs change-update, plan-review (planner side); standards testing-and-evidence, documentation (planning parts); the authoring half of change-initiate |
| **review** | `review.planning`, `review.delivery`, `review.worker`, `review.dispose`, and the self-check review steps of the producing actions (amended 2026-10-26, evening: gate reviews are actions; earlier eight review actions; `review.plan` renamed `review.planning` 2026-10-27) | skills plan-review, change-review; specs plan-review, change-review, governed-review; standard review-and-response |
| **execute** | `change.execute`, `execute.worker` | skill change-execute; spec change-execution; standards testing-and-evidence, recovery, coding |
| **complete** | `change.complete` | skill change-complete; specs change-completion, default-branch-integration, live-behaviour-checks; standard operations-and-handoffs (publication) |

A statement is assigned to the action **where the work it describes
happens**, not to the workflow whose skill it came from. The planning half
of change-initiate goes to the planning actions; its authoring half to
`change.write`. A source may appear in two workflows' source sets; the second
workflow's skeleton carries the first workflow's rows in its Notes, and the
converter reuses them rather than re-deriving.

Out of the source set, by decision: the mechanics specs (`agent-action-runtime`,
`governance-action-qualification`, `openspec-runtime-integration`,
`toolkit-*`, `release-readiness`, `private-release-acquisition`,
`distribution-boundary`, `project-runtime-selection`), the standard
`external-advisory` (M7), the skills `osgk-manage-documentation` and
`osgk-same-context-rewrite` and their specs (M7).

Use accepted kit text at the commit named in `STATUS.md` only. Active or
paused kit changes, roadmaps and other projects' changes are prior art.

## 6. Decision register

Owner decisions that override today's kit. When kit text conflicts with one
of these, the decision wins: classify the row `superseded:M<n>` and do not
raise it as a conflict. Raise a conflict only when a decision leaves the
kit's intent genuinely unresolved, or when two kit statements conflict with
each other. Sources: `STATUS.md` decision log, `docs/principles.md`,
`schema/action-schema.md`, `docs/upcoming-tasks.md`, `framework.md` preamble.

- **M1. Meaning is made in conversation, approved, then written, then
  reviewed** (principle 14; owner 2026-10-19/20/25). Every protected entry
  follows one pattern: developed in conversation, approved at a stop in the
  proposing action, written by an act step of that action after the stop,
  then reviewed as a written artifact against the approval, the objective and
  the research. The objective is developed at `idea.intent` and written as
  `idea › intent`, which carries the numbered definition of done and measures
  of success. The solution is developed at `change.propose`, where the target
  name is fixed, and written whole as the change's OpenSpec proposal and
  design in the change folder created then; there is no separate meaning
  entry. The design's effect envelope is part of the approved meaning.
  `change.write` then writes specs, tasks and the drafted documentation from
  the frozen proposal and design and makes no new decisions; execution is
  approved separately at the last step of `review.planning` once the plan
  passes (execute now, or hold; `hold` is an end route). The kit's single pre-write confirmation, its preview rewrite,
  its post-write fidelity checks and its item-by-item artifact cadence are
  replaced by these approvals and the reviews' fidelity findings. Approval
  entries name the entry they approve (schema §4). (Amended 2026-10-27,
  remediation R1+R5: the execution approval was placed at
  `review.plan.dispose`, a retired action.)
- **M2. One planning workflow for every kind of work** (owner 2026-10-20/22;
  `docs/roadmap-as-idea.md`). `idea.intent` → `idea.research` ↔
  `research.execute` → `idea.propose-sequence` → `change.propose` (renamed
  from `idea.propose`, owner 2026-10-25 after the planning 5a audit; the name
  only). A roadmap is
  an idea with a sequence entry; each sequence item becomes an idea with its
  own meaning. When the work is one change, `idea.propose-sequence` writes a
  planning-ledger `sequencing decision` entry (single change, and why; no
  approval) and no sequence entry: `idea › sequence` is a conditional record
  (owner 2026-10-25, after the 5a audit). An improvement is an idea whose
  intent is written at `idea.intent` and that no change names yet. The kit's
  improvement packets, roadmap artifact and Roadmap Develop and Improvement
  Capture workflows are not carried as such; their duties map to the planning
  actions, the `idea` and `research` artifacts and the `idea-ledger`
  (`planning-ledger` until 2026-10-27).
  Records never move; when an idea becomes a change, the ledger says so and
  the change links back. **Amended 2026-10-27 (owner; STATUS decision log):
  no parked state and no resumption.** The kit has no parked disposition and
  no resume; neither is carried. The park routes of the four planning actions
  and the "approve and park" options are gone; an action's terminal route
  commits its records and the owner returns to the idea when they choose,
  through the routing layer, every action re-reading the idea's records on
  entry. An idea's state is derived from its records (an idea with an intent
  and no change naming it is not started on, however far its planning got);
  no state property, no `resumed` entry, no `outcome: parked`. The disposition
  keeps withdrawn, became, absorbed, realized. Nothing tracks the owner's
  priorities among ideas. Rows that fed the park routes and the parked
  disposition go `superseded:M2`.
- **M3. Context and Profile are the action's own settings** (schema §6a;
  owner 2026-10-24). Fixed or contingent on an entry property an earlier
  action committed; routes carry neither. Fresh-context review criteria stay
  the kit's (coverage and rigor; owner 2026-10-19). The gate
  reviews run in context by default and are isolated only under those
  criteria (owner 2026-10-23): `review.planning` and `review.delivery` run in
  the planner's session and run their review steps in `review.worker` when
  rule `review.isolation` says so. Owner 2026-10-25 (frame C1): a change whose
  review rigor is Focused, Deep or Adversarial gets one isolated review at its
  first `review.planning` and one at its first `review.delivery`; every
  correction round is reviewed in context; a further isolated review happens
  only when `review.dispose` sets a correction's coverage to `effectively
  new`, the owner approves that plan, and the isolated review follows that
  approval without a second question. (Amended 2026-10-27, remediation
  R1+R5: "Stage 1" and "a dispose action" named the retired per-gate review
  and dispose actions.) Rows stating these criteria go `rule:review.isolation`.
  The kit's per-transition session-launch rules become Context
  values or contingencies, or go to the session command (`command:`).
- **M4. Artifacts, records and the one commit** (schema §1, §5, §7, §8a;
  owner 2026-10-21/22/24/25). `idea` (intent, sequence), `research` and
  `change` (proposal, design, specs, tasks) are artifacts (protected meaning,
  rewritten in place through the governed path); `planning-ledger` and
  `change-ledger` are records (append-only history). Entries are properties
  plus body. Steps change only the working tree; the route's command makes
  the one commit with trailers. The kit's support records (plan-review.md,
  findings.md, evidence.md, footers, state declarations, receipts) map to
  ledger entries, entry properties, the record header, or the command. The
  kit's Evidence and Acceptance Plan and Documentation Plan sections dissolve
  (owner 2026-10-25): Human Acceptance is the intent's definition of done,
  Automated Evidence is each task's proof, the Documentation Plan is the
  drafted documents and the tasks that apply them; the proposal is pure
  OpenSpec. A sequence item's status is derived from the records, never
  written (owner 2026-10-25, after the 5a audit): not started (no change
  names the item), underway (a change's origin entry names it and it has no
  completion entry), delivered (that change has a completion entry), dropped
  (sequence content, changed only through `idea.propose-sequence`). No
  action writes item status; the sequence entry has no status field. Rows
  that give a status write to an action go `superseded:M4`, or to
  `rule:roadmap.relationship` when they state that statuses neither qualify
  nor block. **Amended 2026-10-27 (owner; STATUS decision log).** The idea's
  ledger is `idea-ledger` (renamed from `planning-ledger`: the plan review's
  entry is the change's and lives in the change ledger). Every ledger entry is
  numbered chronologically within its ledger (artifact entries by version) and
  opens with the record header as a front-matter block of `key: value` lines
  (entry or version, kind, record, idea or change, action, route, date,
  session, source, purpose, authority, base, summary, then the declared
  properties); the heading names the number, the kind, the action and the
  route; sequence items carry their fields as `key: value` lines. The intent
  carries the idea's current `summary` (fact `idea.summary`), read across all
  ideas for related targets and overlapping work. Corrections are review lines
  whose disposition names the layer they reach (objective, research, sequence,
  meaning, plan, delivery): `re-scope` and `meaning reconfirmed` are not entry
  kinds, and the research assessment is `idea.research`'s review step's lines,
  not an entry. The change-ledger review's `subject` names the records
  reviewed (intent, research, proposal and design, specs and tasks,
  implementation); rigor is Verification, Focused, Deep or Adversarial.
- **M5. Mechanics are not judgment** (old brief D11; principle 3). Frame
  observation, admission, OpenSpec diagnostics, path resolution, validation,
  checkpoints, branch and worktree creation, session launch, delivery of
  instructions and anything else a command or helper does goes to
  `command:<id>` or `tool:<invariant>`. A step names a helper only where the
  agent calls it. A duty the schema's tool invariants (§9) or the one-commit
  invariant already guarantee goes to `tool:`. The derived item status is a
  kit helper, `sequence-status` (owner 2026-10-25, after the 5a audit;
  `docs/infrastructure-requirements.md` 3.9): it reads the active and
  archived changes and shows each sequence's items with their latest derived
  status and the change behind each; the dependency check and
  the realization question at `change.complete`'s acceptance stop read it
  (amended 2026-10-27, remediation R1+R5: it named
  `review.delivery.dispose`'s `sequence-realized`, a retired step). Without the
  helper the derivation is not accepted.
- **M6. Roles are separate** (principle 10). The planner never implements;
  the executor never changes the plan and records any difference for review;
  reviewers and researchers change nothing. Duties that exist only to
  police this at runtime go to `command:` or `tool:`; the judgment stays in
  rules.
- **M7. Dropped workflows** (old brief D7, D8; owner 2026-10-18/22).
  External Advisory is dropped. Manage Documentation and same-context rewrite
  are not actions: documentation duties go to the `change.write`
  documentation decision and the tasks template (`docs/upcoming-tasks.md`
  D1, D2); execution applies drafted documentation; review compares it with
  the plan. Statements whose only duty is invoking the rewrite go
  `superseded:M7`.
- **M8. The routing layer is a separate schema** (owner 2026-10-24).
  Working mode, target selection, entry action, owner messages, related
  targets, and every merge, split or fold of ideas into other targets go
  `routing-layer:<topic>` and are held, not drafted. The framework describes
  a single idea's pathway. `planning.unique-meaning` stays in the catalogue
  for that layer.
- **M9. Minimize owner interaction** (owner 2026-10-21, wording 2026-10-25
  after the planning 5a audit; schema §4). Owner stops only where authority
  is reserved or cost or effects warrant one. Group every owner question or
  decision that can be asked at the same point into a single request; ask
  separately only when an earlier answer could change or reframe a later
  question, or when the owner asks to go step by step. This governs
  discovery questions in conversation as well as stops: the Explore stance
  keeps no "one question at a time" of its own. The owner's reply returns
  to the step that asked; a stop is not a route. The rule `owner.requests`
  applies always.
- **M10. Isolate only where work can collide** (principle 15; owner
  2026-10-19/21/25). Planning writes only its own folder on the `ideas`
  branch. The change folder is created on the default branch at
  `change.propose`, after the name and meaning are approved; the change branch
  and worktree are created at execution. The kit's "worktree at Initiate" and
  its early lineage duties move accordingly.
- **M11. Specs lead and stay specs** (principle 7; owner 2026-10-25). The
  specs remain OpenSpec specs. A requirement maps to the element that
  implements it; the ledger is also the test matrix. A requirement that
  describes runtime machinery goes to `command:` or `left-to:kit-mechanics`.
- **M12. OpenSpec stays for artifacts and specs; its workflow skills are
  dropped** (owner 2026-10-22; `docs/upcoming-tasks.md` D11). The CLI's own
  behaviour goes `left-to:openspec`. Duties in the `openspec-*` skills are
  mapped like any other source: the Explore stance to a rule, write
  confirmations to Stops, handoffs to routes, task ticking to `tick` entries.
- **M13. What is a decision** (owner 2026-10-21/24; `framework.md` preamble).
  Options only where the step selects a route, may need the owner, or commits
  protected meaning by choosing among alternatives. Developed content is a
  Record and the decision is the owner's approval of it.
- **M14. Shape of the later workflows** (owner 2026-10-18 restructuring,
  2026-10-21/23/25/26/27; `docs/review-design.md`; rewritten in place
  2026-10-27, remediation R1+R5, amendment history at the end). Thirteen
  actions. **Review is a step type** (`review`: Of, Against, Ref, Produces; no
  Options, no Stop). A producing action carries self-check review steps after
  the steps they check, never isolated (`review-plan-fidelity` on
  `change.write`, `verify-units` on `change.execute`, the planning actions'
  own reviews); the research assessment is `idea.research`'s review step, one
  line per question. The two independent gate reviews are actions, each
  `Context: same`, `Profile: planner` and `Isolation: by review.isolation`,
  their review steps running in `review.worker` when the rule says (M3):
  `review.planning`, a series of judgments across the full shape of the plan,
  each reading whatever records it needs, one review step and one entry line
  per judgment (`objective-sound`, `research-settled`, `solution-follows`,
  `done-items-reached`, `plan-faithful`, `envelope-and-sequence`), re-reading
  rather than repeating `change.write`'s fidelity review, then the execution
  approval (execute now, or hold; `hold` an end route); and
  `review.delivery`. Consecutive review steps are one batch, and an open line
  stops the procedure at the next non-review step.
  **Findings.** A terminal route needs every review line `pass` or
  `corrected`. A finding is local when its remedy stays within the action's
  own Records and is corrected there within `recovery.bounded`; otherwise it
  stays open and the default `findings` route takes the action to
  `review.dispose`, the one Stage 2. It verifies each finding against the
  whole change, accepts, narrows or rejects it, sets the entry, class
  (fidelity or substance), the layer it reaches (objective, research,
  sequence, meaning, plan, delivery) and coverage, and routes each correction
  to the earliest action it reaches. It holds no owner stop on a finding's
  disposition: the owner approved before the write, and a substance
  correction is approved again in the proposing action. **The round limit is
  its one stop:** two correction rounds run unattended; on the third it
  routes nothing and stops for the owner, who continues another round or
  decides the open findings themselves (rounds counted across sessions;
  owner direction resets the count). Every `blocked` route and owner feedback
  (through `feedback.routing`) also go to `review.dispose`. "Objective in
  question" from research is an open line whose reach is the objective,
  routed to `idea.intent`. `review.worker` is the one isolated reviewer:
  fresh, read-only, generic, criteria passed by the calling step, returning
  findings as drafts and deciding nothing.
  **Corrections re-enter as findings.** Every command pastes the open items
  addressed to its action, including inputs changed since its records were
  written, and the action runs its whole procedure from the first step on
  every entry, each step confirming the record the items do not touch or
  remaking the one they do; an approval stop is not re-asked when what was
  approved is unchanged.
  **Execute and complete.** Execute is one supervised loop that decides
  do-or-delegate per unit; `execute.worker` returns through a `return` route
  and never talks to the owner; Execute observes `plan.progress` through
  `openspec instructions apply --json` and composes no skill (C3); a plan
  that cannot be executed as written is a blocked cause. Complete is one
  action under the acceptance-and-completion approval; acceptance reads the
  intent's done items, the realized question joins its acceptance stop, and
  "not accepted" is owner feedback to `review.dispose`.
  **Rows.** The eight review cards of `framework.md` are retired; rows that
  fed them go to the review step that checks the work
  (`action:<id>/step:<label>`), to `review.dispose`, to `review.worker`, or to
  the `review` entry. Mapping rows written before 2026-10-26 keep their old
  destinations until the frame pass 2c re-points them.
  **Amendment history.** Rewritten 2026-10-26 (morning): review was a field
  on steps (`Review`, with isolation `none` or `by review.isolation`), and the
  plan review and the execution approval sat at the end of `change.write`,
  once per approved meaning (C2). Amended 2026-10-26, evening: review is a
  step type and the gate reviews are actions (`review.plan`,
  `review.delivery`). Amended 2026-10-27 (owner): `review.plan` renamed
  `review.planning` and made the six judgments; the research assessment
  absorbed into `idea.research`'s review step (revises the Q1 and Q2
  decisions of 2026-10-25: "objective in question" no longer travels forward
  to `change.propose`, and there is no unproductive stop); the start step
  "fidelity at the act step, substance at the first judge step" retired for
  the whole-action re-entry. Amended 2026-10-27 (owner decision B,
  remediation R1+R5): `review.dispose`'s round-limit stop; M14 said it "holds
  no owner stop" and set "the round limit of three" on the local corrections.
- **M15. Checkpoint and status** (owner 2026-10-25). The kit is read at the
  commit named in `STATUS.md`; this workspace is non-normative and nothing in
  it is accepted design.
- **M16. Publication policy is an install-time setting** (owner 2026-10-25).
  The repository publication policy is set when the kit is installed and
  managed mechanically; actions that publish read it, and no action asks for
  it. Rows about asking or explaining it go `left-to:kit-mechanics`.

## 7. Destination vocabulary

One destination per row, in backticks. The checker enforces the grammar and
that every id resolves.

| Destination | Use for |
|---|---|
| `action:<id>/purpose` | what the action achieves |
| `action:<id>/context`, `action:<id>/profile` | the session or profile setting, or a contingency |
| `action:<id>/step:<label>` | a step; add `/options`, `/stop`, `/ask`, `/mutates`, `/blocked`, `/passes`, `/expects`, `/then`, `/produces`, `/ref` when the row feeds one field |
| `action:<id>/step:*` | a step of this action whose label is not yet assigned (converter only; the distiller replaces `*`) |
| `action:<id>/record:<record>.<entry>` | the action must leave this entry drafted |
| `action:<id>/route:<slug>` or `/route:*` | a route: its kind, what decides it, what it writes, sets or passes |
| `action:<id>/notes` | a caveat worth keeping on the card |
| `rule:<id>` | a judgment principle applied in two or more actions |
| `fact:<id>` | something actions read: observed by a helper or an entry property |
| `information:<record>` or `information:<record>.<entry>` | a record or artifact, its write rules, template or properties |
| `command:<id>` | an action command, route command or helper does it |
| `profile:<id>` | a profile's definition or model |
| `preamble:<topic>` | stated once for every action (`blocked-route`, `context-rules`, `batching`, `record-header`, …) |
| `tool:<topic>` | guaranteed by a schema invariant or the one-commit rule; no agent text needed |
| `routing-layer:<topic>` | belongs to the routing layer (M8); held |
| `superseded:M<n>` | replaced by a register decision |
| `left-to:openspec`, `left-to:project`, `left-to:kit-mechanics` | the CLI's own behaviour; project guidance; runtime machinery outside the actions |
| `out-of-scope:<reason>` | no duty (heading, navigation, example), or outside the action design; say why in a few words |
| `dropped:<reason>` | a duty deliberately not carried; the owner sees these in `for-owner.md` |
| `conflict:C<n>` | needs the owner; described in `for-owner.md` |
| `review:<destination>` | the converter's best guess, to be confirmed by the distiller |

Ids: actions are the ids in `framework.md`; catalogue ids are those in
`framework.md` or declared in the workflow's `catalogue-additions.md` under a
heading `## rule:<id>`, `## fact:<id>`, `## information:<id>`,
`## command:<id>`, `## profile:<id>` or `## action:<id>`. Only the distiller
declares additions. Step labels are short slugs (`develop-objective`); route
slugs are the route name slugged (`pursue-now`).

## 8. Dedup rules

Applied in pass 3 and recorded per group in `distillation.md`. The surviving
expression is chosen by rule, not taste:

1. **One place per duty.** A duty stated in a skill, a standard and a spec
   lives in one element: judgment in a rule or step text; mechanics in a
   command; state in an entry property.
2. **Two actions make a rule.** A duty applied by two or more actions is a
   rule, cited by the steps that use it. A duty applied by one action is text
   on that step. A rule that every action follows is `Applies: always` and is
   cited by no step.
3. **Enforced is not stated.** Anything the tool invariants, the route
   command or the record header guarantee leaves the agent-facing text.
4. **Conditions survive, prose does not.** Keep every condition, exception,
   limit and the reason that guides judgment. Cut narration, restatement,
   motivation the owner does not need, and references to kit file names.
5. **Specs are the test, not the text.** A requirement's scenarios inform the
   wording; the requirement itself is not copied into an action.
6. **Say who.** A surviving statement names what the agent observes, judges,
   does or asks; never "the workflow ensures".

Each group records: id `G<n>`, destination, the surviving statement, the rows
absorbed, what was cut and why, and any departure from the kit flagged
`departure:` with its reason.

## 9. Passes

Each pass works over the whole workflow before the next starts. The role in
brackets runs it.

### Pass 1. Inventory [converter]

Start from the skeleton `node bin/skeleton.mjs <workflow>` wrote: one row per
heading, with the requirement text prefilled for specs, and one prefilled row
per paragraph or bullet under every other heading. Then:

- Cut each statement to the duty it carries: something the agent must do,
  must not do, must check, or a condition or exception that changes what it
  does. Keep the kit's own words; shorten only by cutting. Keep every
  condition, exception and limit.
- A row with no duty (heading, navigation, example, link) keeps its text and
  is classified `out-of-scope:no duty` in pass 2a.
- A paragraph holding separate duties going to different destinations is
  split: keep the row, add `R<n>a`, `R<n>b`, … directly after it with the
  parts, and mark the parent "split into R<n>a, R<n>b" in its Note with its
  own destination `out-of-scope:split`.
- Never delete or renumber a row. Append new rows at the end only for text the
  skeleton missed, with a full locator.
- The Note's `carry:` pointers name earlier ledgers' rows for the same
  source. Read them; reuse the earlier reading when it still fits the new
  vocabulary, and say so in the Note.

### Pass 2a. Classify what is plain [converter]

Give every row a destination. Decide by what goes wrong for the owner if the
agent ignores the statement. Plain cases:

- structural headings and no-duty rows → `out-of-scope:…`;
- a pointer to a standard section whose substance has its own rows →
  `out-of-scope:pointer`;
- register decisions → `superseded:M<n>`;
- runtime machinery → `command:<id>` when the helper exists in the Commands
  catalogue or additions, otherwise `review:command:<proposed-id>`;
- routing, mode, target and related-target duties → `routing-layer:<topic>`;
- an existing rule in the catalogue that states the same judgment →
  `rule:<id>`;
- a duty clearly belonging to one action → `action:<id>/step:*` (or a
  labelled step when `framework.md` already has one that fits).

Everything else is `review:<best guess>`. Do not create ids, labels, rules or
conflicts. When two rows seem to contradict each other, mark both
`review:conflict` and say so in the Note.

### Pass 2b. Classify the rest [distiller]

Resolve every `review:` row. Replace `*` placeholders with labels. Declare
new rules, facts, entries, commands and profiles in `catalogue-additions.md`
(id, one-paragraph definition, the rows it comes from). Raise conflicts
`C<n>` in `for-owner.md` with the kit text in brief, the options and a
recommendation. Read a random sample of about one row in twenty of the
converter's unmarked rows against the source; record the sample size and the
corrections in `progress.md`.

### Pass 3. Distil [distiller]

Group the rows by destination and write `distillation.md` under §8. Every row
with an action, rule, fact, information, command, profile or preamble
destination is in exactly one group. The surviving statement is the text the
draft will carry.

### Pass 4a. Catalogue drafts [converter]

From the distillation groups whose destination is `fact:`, `command:`,
`information:` or `profile:`, write catalogue items in `framework.md`'s
catalogue format into `drafts/<workflow>.md` under the catalogue headings:
every field filled, `Kit source` naming the groups. Do not touch rules or
actions.

### Pass 4b. Action drafts [distiller]

Write each action of the workflow in `drafts/<workflow>.md` in `framework.md`'s
action format (schema §10 is the worked example), and the Rules items the
groups call for. Then write `drafts/<workflow>.mapping.md`: for each action, a
table from every step, field, record and route to its groups and rows; every
departure from the kit with its reason; open questions. The checker in
`--strict` mode must pass: schema invariants on the drafts, every element
traced, no placeholders.

### Pass 5a. Audit [converter, fresh session]

Changes nothing. Checks and reports in `audit.md`: coverage both ways (sample
one row in ten against its source; every draft element to its rows); the
dedup table against rule 4 of §8 (conditions lost); a replay of one real
request through the drafted chain, naming where the drafts would have
behaved differently from the kit; counts from the checker.

### Pass 5b. For the owner [distiller]

`for-owner.md`, at most about one page: conflicts with recommendations;
material drops and superseded rows the owner might want back; departures;
assumptions; tooling defects; counts. Mark the workflow ready for owner
review in `progress.md`.

### Owner review

The owner reads the drafts and the for-owner sheet and corrects. Corrections
that change method go into §13; corrections to content go into the ledger
and drafts by the next sitting.

### The compressed shape (review, execute, complete)

The review, execute and complete workflows run the passes above in three
sittings each. Every pass keeps its content and its own commit; only the
sittings are fewer.

1. **Passes 0 to 2a** [converter]: the workflow's pass 0 where it has one,
   the inventory and the plain classification, with carried readings applied
   by script.
2. **Passes 2b, 3, 4a and 4b** [distiller], one commit per pass.
3. **Audit and sheet** [converter, fresh session]: pass 5a and the 5b
   for-owner sheet, with a remediation list; this sitting fixes nothing
   itself.

Four adjustments hold for every compressed run:

- The 2b–4b prompt lists, by group and row, every group the earlier
  distillations hold for the workflow's actions and items. Pass 3 cites or
  absorbs each one, and says which.
- Pass 4b checks each departure from the card against the schema rules it
  touches (§6b's re-entry, §5's records) and records the knock-on.
- Pass 3 or 4b places every statement that adds to another workflow's item:
  as an addendum where the owner's leave exists, or as a named held item in
  the mapping. It does not claim that Notes carry it.
- The audit sitting keeps the cross-ledger check.

Remediation of the audit's material findings comes before the owner review
of the drafts. (Added 2026-10-27, remediation R1+R5: the owner's decision of
that day on the compressed-pass trial and the trial's verdict, "keep, with
named adjustments", `conversion/change/audit.md`; until then this section
described only the separate passes.)

### Checkpoint move

When the kit moves on, the ledgers move to a new checkpoint `T` without being
redone. This method was first used for `fdc4dc43` → `64424a6f` in roadmap
item A0.

1. **Hunks.** For each ledger, list
   `git diff -U0 <old> T -- <paths in sources.txt>`, with `#heading` suffixes
   stripped to their file. Give every hunk an id and record the list.
2. **Align.** Extract each source's items at both commits. Pair them per
   heading by exact text, then by word overlap. Class each item as same,
   moved, modified, added or removed.
3. **Rows.** Never delete or renumber a row. Each added, modified or moved
   item gets a new row with the next number, its `T` locator and statement,
   and a Note that begins `T=<sha> <hunk> (L<range>)`. A moved item cites the
   hunks that renumbered it and keeps its old destination. The replaced row
   keeps its destination, and its Note gains `superseded by R<n> (T=<sha>)`.
   A changed split item gets a new parent and lettered pieces. Each piece runs
   from its opening words to the next piece's, so together they cover the
   statement. A row with no clear precedent goes to `review:`. Do not guess.
4. **Cite every hunk.** Each hunk names its new rows or a carry-forward
   reason, such as a code refactor under an unchanged usage line or a
   scenario-only addition.
5. **Drift register.** `conversion/drift/register.md` lists every change
   archived in the range. Each gets one disposition: absorbed into a ledger;
   held for A1a, A1b or A1c; held for A6; for the runtime roadmap; or no
   agent-behaviour content, with the reason. Attribute hunks with
   `git blame --first-parent T` and the change's delta-spec headings.
6. **Drafts.** Do not rewrite draft text. Add a named held item to the
   mapping file of each draft item whose rows were replaced or newly feed it.
7. **Sittings.** The converter does steps 1 to 6 in one sitting at Opus 5.5
   medium. A classifier sitting at Opus 5.5 high resolves the `review:` rows
   and runs only if some remain. An auditor in a fresh session samples the
   register and rows against the raw diffs and fixes nothing. A remediation
   sitting runs only if the audit has findings.
8. **Checks.** The checker returns to its counts from before the move, or
   each difference is explained by a new row. Update the STATUS.md checkpoint
   line and the `sources.txt` headers. Add a STATUS entry for the move.

## 10. Outputs

All under `~/Dev/osgk-design`.

| File | Written by | Holds |
|---|---|---|
| `conversion/<workflow>/sources.txt` | distiller (pass 0) | the source set |
| `conversion/<workflow>/ledger.md` | skeleton, then both roles | `\| Row \| Source \| Statement \| Destination \| Note \|` |
| `conversion/<workflow>/progress.md` | every sitting | pass status, counts, handoff notes |
| `conversion/<workflow>/catalogue-additions.md` | distiller | new ids with definitions and rows |
| `conversion/<workflow>/distillation.md` | distiller | groups `G<n>` under §8 |
| `conversion/<workflow>/for-owner.md` | distiller | conflicts, drops, departures, assumptions, tooling, counts |
| `conversion/<workflow>/audit.md` | converter | pass 5a report |
| `drafts/<workflow>.md` | both roles | actions and catalogue items in `framework.md` format |
| `drafts/<workflow>.mapping.md` | distiller | element → groups → rows; departures; open questions |

## 11. Checks

`node bin/check-mapping.mjs <workflow>` must report 0 problems at the end of
every sitting; `--strict` from pass 4b on. It checks: rows contiguous and
never deleted; every statement and destination present; the vocabulary; every
id resolves to the catalogue, the drafts or the additions; register decisions
and conflicts exist; every heading, yaml id and helper of the source set has
a row; distillation groups name real rows; the drafts pass the schema's
invariants and every element has a row. Warnings are advice; read them.

It cannot check judgment. Pass 5a and the owner's spot-reads do that.

## 12. Do not

- Modify the kit, `framework.md`, `schema/`, `bin/`, `docs/` (except §13 of
  this brief, distiller only) or another workflow's folder.
- Read or reuse `drafts.md`, `sketch.md`, `actions/*.md` or `reference.md` as
  sources. They are earlier stages; the owner considers them unreliable.
- Add requirements, steps, rules or ids without a row or a register decision.
- Resolve a conflict yourself. Recommend; the owner decides.
- Launch other agents, start services, or publish anything.

## 13. Errata and owner corrections

(Newest last. Each entry: date, who, what changed in the method.)

- **2026-10-25, distiller, after the planning converter run.** Locators for
  text outside a section: `<path>#(frontmatter) <key>` for a frontmatter
  field and `<path>#(intro) ¶<n>` for a paragraph between the title and the
  first section heading. The skeleton now writes both; the checker recognises
  them. Headings at level 1 after the title are sections like any other.
- **2026-10-25, distiller.** Translation of the retired vocabulary found in
  `carry:` notes from `conversion/change-initiate/` (its brief's D1 to D12
  and card destinations), so a converter need not work it out:

  | Retired | Now |
  |---|---|
  | `card:<action>/procedure`, `/spec` | `action:<id>/step:…` of the action where the work happens, or `rule:` when two or more actions apply it |
  | `card:<action>/facts` | `fact:<id>` |
  | `card:<action>/input`, `/dispositions` | `action:<id>/route:…` of the route that passes or writes it |
  | `card:<action>/on-invocation` | `command:<id>` |
  | `rule:rule.<old>` | the id in the translation tables at the end of `provenance/rules-ledger.md` |
  | `mechanics:invocation` | `command:` or `preamble:` |
  | `mechanics:helper` | `command:<helper>` |
  | `mechanics:record` | `information:` or `preamble:record-header` |
  | `superseded:D1` | `superseded:M1` |
  | `superseded:D2` (one shape; Explore stance) | `superseded:M2`, or the Explore stance rule once it has an id |
  | `superseded:D3` (frame is the authority) | `routing-layer:frame` or `preamble:context-rules` |
  | `superseded:D4` (approvals are steps) | `action:<id>/step:…/stop` under M9 and M13 |
  | `superseded:D5` (invoking action decides context) | `superseded:M3` |
  | `superseded:D6` (sequences to Roadmap Develop) | `superseded:M2` |
  | `superseded:D7`, `D8` | `superseded:M7` |
  | `superseded:D9` (worktree at start) | `superseded:M10` |
  | `superseded:D10` (specs lead) | `superseded:M11` |
  | `superseded:D11` (mechanics) | `superseded:M5` |
  | `superseded:D12` (roles) | `superseded:M6` |
  | `change-initiate.frame-objective` | `idea.intent` |
  | `research.plan`, `research.run` | `idea.research`, `research.execute` |
  | `change-initiate.propose-meaning` | `change.propose` (and `idea.propose-sequence` for the single-change-or-sequence question) |
  | `change-initiate.author` | `change.write` |
  | `plan-review.preflight`, `plan-review.review` | `review.plan`, `review.plan.dispose` (and the `review.meaning` pair for the meaning) |

- **2026-10-25, owner, after the planning pass 2b conflicts.** M1, M4, M10
  and M14 amended and M16 added as above (decision log in `STATUS.md`, same
  date). Method consequences: the approving action writes the artifact by an
  act step after its stop, so rows about writing an approved entry go to that
  step, not to the approval step's Produces; the kit's approved-to-written
  fidelity duties go to the Stage 1 review of the written artifact (a
  fidelity finding), except for the intent, which no review covers and whose
  write step carries them; Stage 2 owner-approval rows go to the proposing
  action's approve step; Evidence and Acceptance Plan rows go to the intent
  (Human Acceptance) or to `change › tasks` (Automated Evidence); Documentation
  Plan rows go to `change › tasks`; publication-policy rows go
  `left-to:kit-mechanics` (M16); the design's effect envelope rows go to
  `change.propose`'s approve step and execution-approval rows to
  `review.plan.dispose`'s execute-now-or-hold step. The distiller may edit
  `framework.md`, the schema, `STATUS.md` and the templates only to record a
  decision the owner has made in the sitting, dated and with agent wording
  marked draft; the brief's §12 holds otherwise.
- **2026-10-25, owner, evidence at the intent.** Evidence supplied with an
  idea is recorded at `idea.intent` as a research report entry without a
  plan; rows about preserving supplied evidence at capture go to
  `action:idea.intent/step:record-evidence`. Rows about deciding that no
  further research is needed, or deferring questions, go to
  `idea.research`'s first step. No register change: M4 already makes
  research evidence, not meaning.
- **2026-10-25, owner, answering the planning for-owner sheet (Q1–Q9;
  decision log in `STATUS.md`).** Method consequences: a planning action
  has no backward route of its own; a research result that puts the
  objective in question is recorded in the assessment and travels forward,
  and the Stage 2 of the next review routes it back as far as it reaches
  (M14), so rows about "send the idea back to the objective" from research
  go to the assessment step, not to a route. A record is conditional when
  its producing step may not run; a terminal route commits the records
  whose producing step ran (schema §5); `change › proposal` and `design`
  are conditional on "start now". Experiment-plan rows stay
  `information:change` and name the entry (design for meaning, tasks for
  readiness) in the Note. A report's `outcome` applies to answered reports
  only. Every planning action can park.
- **2026-10-25, owner, escape routes** (decision log in `STATUS.md`). At the
  approval stop of `idea.intent` and `change.propose` the owner may abort
  before anything is written: route elsewhere (overlap with an existing
  target; a re-route to the routing layer, M8) and, at `change.propose`,
  withdraw (a withdrawn disposition, no change folder). Method consequences:
  rows about aborting or redirecting an idea on the owner's word at the
  approval moment go to `action:<id>/route:route-elsewhere` or
  `/route:withdraw`; rows about detecting the overlap stay
  `routing-layer:related-targets`; schema §5 says a route commits only what
  a producing step has written to the working tree.
- **2026-10-25, owner, answering the frame pass 2b conflicts C1 and C2**
  (decision log in `STATUS.md`). M3 and M14 amended as above. Method
  consequences: rows that state when a review is isolated go to
  `rule:review.isolation` (declared in the frame additions), cited by the
  four Stage 1 actions; the review workflow drafts isolation as a delegate
  step to the `reviewer` profile through `reviewer-dispatch`, reading the
  coverage and rigor the previous dispose or the Stage 1's own first step
  recorded, and the Stage 1 actions keep `Context: same` (distiller's
  recommended shape; the owner decided the criteria, not the shape). Rows
  about one approval covering corrections for the same result go to
  `rule:owner.authority`; the execution stop's condition is `only if no
  execution approval is recorded for this meaning`. C3 (whether Execute
  wraps Apply) stays open; its rows stay `conflict:C3`.
- **2026-10-26, owner, review as a step type** (`docs/review-design.md`;
  schema §3 `review`). Review became a step type the same day it was drafted
  as a field: a `review` step follows the steps whose output it checks, with
  `Of` (steps), `Against` (catalogue entries), `Isolation` and a required
  `review` entry line. Method consequences: rows that state a review's
  criteria go to `action:<id>/step:<review-label>` (labels in `framework.md`:
  `review-objective`, `review-intent`, `review-research`, `review-sequence`,
  `review-solution`, `review-meaning`, `review-plan`, `review-delivery`).
  Rows already written as `action:<id>/step:<host>/review` are read as the
  review step that follows `<host>` and are re-pointed mechanically once the
  frame pass 3 sitting has committed; the checker accepts both forms until
  then.
- **2026-10-26, owner, gate reviews are actions.** `review.plan` (the whole
  chain, then the execution approval) and `review.delivery` return as actions
  with action-level `Isolation: by review.isolation`; the producing actions
  keep self-check review steps (`review-plan-fidelity` in `change.write`,
  `verify-units` in `change.execute`) that are never isolated. Method
  consequences: rows about the independent plan review and the execution
  approval go to `review.plan` (`read-plan`, `review-chain`, `review-plan`,
  `execute-now-or-hold`, routes `plan-passed` and `hold`); rows about the
  independent delivery review go to `review.delivery` (`read-delivery`,
  `review-delivery`, route `delivery-passed`); rows about the writer checking
  its own plan or the supervisor verifying a unit go to the self-check steps.
  Rows written this morning as `change.write/step:execute-now-or-hold`,
  `change.write/route:plan-written` (meaning plan passed), `change.write/step:
  does-the-written-plan/review` and `change.execute/step:are-the-tasks-done/
  review` are re-pointed mechanically; the frame ledger's after its pass 3
  sitting commits. Consecutive review steps are one batch; an open line stops
  the procedure at the first non-review step after it.
- **2026-10-25, owner, closing the frame pass 2b conflicts.** C1 confirmed
  as stated by the owner: the first delivery review is isolated only at
  Focused, Deep or Adversarial rigor (simple changes skip the ceremony; a
  departure from the kit's "every first delivery"), and an owner-requested
  isolated review is always given, dispatched from the planning session
  (the kit's "from the current session" reflected the owner opening a new
  session; planning now continues in one session). C3 decided as M14 now
  reads: R1158 `left-to:openspec` (the command's observation), R1247
  `fact:plan.progress`. No `conflict:` rows remain in the frame ledger.
- **2026-10-26, owner, copy-paste handoffs.** Every sitting ends by writing
  the next sitting's launch prompt as
  `conversion/<workflow>/launch-prompt-<role>-<pass>.md` (model and
  reasoning level at the top, then the paste text) and by putting the full
  paste text in its reply, in one fenced block, so the owner can copy it
  without opening the file. The handoff note in `progress.md` stays the
  source the prompt is built from. A sitting that ends early still writes
  the prompt for its own continuation.
- **2026-10-26, owner, reasoning level per sitting.** §2's models stand; the
  launch prompt names the level. Fable 5.1 **high**: design sessions with
  the owner, and distiller passes 2b, 3 and 4b (judgment that propagates).
  Fable 5.1 **medium**: pass 0, re-pointing passes after an owner decision
  (such as frame 4c), and 5b. Opus 5.5 **medium**: converter passes 1, 2a
  and 4a (rule-bound, checked afterwards by the 2b sample and the audit).
  Opus 5.5 **high**: pass 5a, the audit (fresh, bounded, independent).
- **2026-10-26, owner, route commands on any route** (STATUS decision log;
  schema §11, wording pending). Method consequences: a row stating a
  mechanism effect that one transition causes (as opposed to the target
  action's entry, or a step's helper call) goes to `command:<id>`, with the
  route named in the Note (`on <action>/route:<name>`), until the schema
  wording and the checker give routes a `Command` field; then the drafting
  workflow puts the command on the route. No route gets free-text effects.
  The live-execution stop on `review.dispose`'s correction routes is
  `command:execution-stop` (proposed id, to build; declared by the review
  workflow). Rows already classified elsewhere for this duty keep their
  destination until that workflow's pass 2b.
- **2026-10-26, owner, name the model before the handoff prompt.** Every
  launch prompt file, and every reply that pastes one, states the model id
  and reasoning level in one line directly before the paste text (for
  example "Run in a fresh session: Claude Opus 5.5, `claude-opus-5-5`,
  **high** reasoning."), so the owner never has to look it up. The §2 table
  and the reasoning-level entry above say which; this entry says where.
- **2026-10-26, owner, answering the frame for-owner sheet Q1–Q4** (decision
  log in `STATUS.md`). Method consequences: rows about an isolated reviewer's
  failure stay `command:reviewer-dispatch` and are read by failure mode (a
  moved repository reuses the report in context; a technical failure takes
  bounded recovery, one retry, then an owner choice); rows about an
  "effectively new" delivery go to `rule:review.isolation` as the carried-
  forward property of the approved plan, never a class of its own; rows
  about reading task progress at the delivery review go to
  `fact:plan.progress` with `review.delivery` as a reader; rows about
  reconciling delivered work with a revised plan go to `change.execute`'s
  re-entry step (execute workflow); rows about unwinding delivered work go
  to `change.write`'s tasks writing (the task ledger only moves forward,
  owner 2026-10-26: a plan revision adds the undo tasks, execution never
  corrects earlier steps on its own).
- **2026-10-26, owner, after the frame owner review: no codes in draft
  statements; addenda checked for duplication.** (1) The `Statement`,
  `Definition` and `Effects` fields of a drafts file carry agent-facing
  text only: no schema section or invariant numbers, group ids, row ids,
  owner dates, pass numbers or Q, O, A ids (principle 2; §8 rule 4).
  Provenance goes in `Kit source` and the mapping file. (2) An addendum
  item ("adds to planning G<n>") carries only sentences the planning
  draft's Statement does not already state; before the workflow is marked
  ready for owner review, the distiller reads each addendum beside the
  planning Statement and cuts any restated condition, recording the cut in
  the mapping. The frame drafts predate both rules; the next frame sitting
  applies them (frame `for-owner.md`, O7 and O8).
- **2026-10-26, owner, rules carry an Intent.** Every Rules item has an
  `Intent` field before its Statement: one sentence, "Encourage: … Prevent:
  …", stating the agent behaviour the rule is for and the behaviour it is
  against, as an observable outcome and without the Statement's conditions
  (schema §8). Pass 4b writes it from the group's surviving statement; the
  5a audit checks that each Statement's conditions serve the Intent and
  nothing in the Intent is absent from the Statement. The planning and frame
  drafts predate this; the next sitting of each workflow adds it (frame
  `for-owner.md` O9).
- **2026-10-26, owner, Statement style.** Rule Statements (and Definitions
  longer than one paragraph) are written in paragraphs of one idea each, at
  most about 80 words or four sentences, every paragraph opening with a
  bold lead phrase of two to five words naming its idea (schema §8, with an
  example). Splitting and leads change no condition; the 5a audit's
  conditions-lost check covers the restyling as it covers any rewording.
  Pass 4b writes in this style; the planning and frame drafts are restyled
  by their next sitting (frame `for-owner.md` O10).
- **2026-10-26, owner, whole rules, no addenda.** The addendum form
  ("adds to planning G<n>") is retired. Every rule is drafted once,
  complete, in `drafts/rules.md`, shared by all workflows (location the
  distiller's recommendation, pending the owner's veto). A workflow whose
  sources add to an existing rule edits the shared item: it merges the
  sentences in place, in the Statement style, names its groups in the
  item's Kit source, and records the merge in its mapping file. The owner
  reviews rules only there. The frame cleanup sitting creates the file from
  the planning rules and the frame addenda and complete items, writing each
  rule's Intent and style as it goes; `drafts/planning.md` and
  `drafts/frame.md` keep no Rules section after that. The checker loads
  every drafts file, so ids still resolve.
- **2026-10-27, owner, after the templates review (nine decisions; STATUS
  decision log; M2, M4 and M14 amended above; propagated by the distiller the
  same day).** Method consequences: rows about parking, resuming or an idea's
  state go `superseded:M2`; rows about a re-scope or a reconfirmation go to
  the review line and `review.dispose`'s reach (`rule:review.correction-routing`
  or the review step that raises the line), never to an entry kind of their
  own; rows about judging a research round go to
  `action:idea.research/step:review-research`; rows about the independent plan
  review go to the `review.planning` judgment that makes them
  (`objective-sound`, `research-settled`, `solution-follows`,
  `done-items-reached`, `plan-faithful`, `envelope-and-sequence`), the
  execution approval to `execute-now-or-hold`; `information:planning-ledger`
  reads as `information:idea-ledger` everywhere, and `review.plan` as
  `review.planning` (the §5 table and earlier errata keep the old names as
  history; `review.plan.dispose` is a retired name and stays as written). A
  propagation sitting after an owner review edits every file the decisions
  reach (framework, schema, drafts, ledgers, distillations, templates, this
  register) and marks each row it changes `prop:` in the Note. Pending the
  owner: the support-material wording, front matter on `proposal.md`, and
  whether the intent summary must name capabilities (assumed yes).
- **2026-10-27, owner, after the change remediation A (STATUS decision
  log, same date).** Method consequences: rows about where a correction
  re-enters an action go to `preamble:open-items` and read as "the whole
  procedure runs, confirming untouched records", never as a start step
  (M14's "fidelity at the act step, substance at the first judge step" is
  retired; schema §6b wording is the owner's to rewrite); rows about editing
  or removing a not-yet-delivered task go to `information:change` (tasks
  entry: unticked tasks are the writer's, ticked tasks are frozen); rows
  about `skip_specs` or the no-delta rationale go to `information:change`
  (design entry, planning G77), and the writer's check of it to
  `action:change.write/step:does-the-approved-meaning`; rows about a
  change's origin, idea, item or summary go to `information:change-ledger`
  (origin entry), not to the proposal. A short distiller sitting applies
  these to the change drafts, the preamble topic and, with the leave given
  in the same decision, the planning and frame drafts. Same entry, later:
  rows about disposing several findings at once go to
  `action:review.dispose/route:*` read as one route per run to the earliest
  action reached, the other lines waiting in the review entry; rows about a
  finding made moot by an upstream revision go to
  `information:change-ledger` (the review line's resolution, value
  `overtaken`); the pasted open-items block ends with the other open lines
  on the change and their addressed actions (`preamble:open-items`).
- **2026-10-27, owner, remediation R1+R5 of the propagation audit (STATUS
  decision log, same date).** §5 and the register are rewritten in place to
  the current design (thirteen actions; `review.planning` holds the execution
  approval; M14 restated whole), each keeping a dated amendment note; the
  reading rule above for retired names still holds for this section and for
  mapping rows. §9 gains the compressed shape for review, execute and
  complete. Method consequences: rows about the review round limit go to
  `rule:review.correction-routing` (two unattended rounds; the third stops
  `review.dispose` for the owner) and its stop to
  `action:review.dispose/step:correction-reach/stop`; rows about a plan that
  cannot be executed as written go to
  `action:change.execute/step:plan-executable/blocked` (an observe step, no
  Options); rows about files kept beside a report or an evidence entry go to
  `information:research` or `information:change` (Write rules) and their
  sanitizing to `rule:records.privacy`.
