# Documentation

Use this standard to make project documentation clear, complete, accurate,
current, effective, concise, well organized, and free of unnecessary
repetition.

## Govern documentation work

Classify the target before applying the rest of this standard:

- **Project documentation** helps people or agents use, understand, operate,
  support, or safely change one project. Governed changes normally update it as
  part of delivery. `osgk-manage-documentation` may improve it separately when the
  result preserves established behavior and governed decisions.
- **Kit documentation** is project documentation produced by the Governance
  Kit source repository for people and agents who use the kit. Change it only
  through governed kit-source work.
- **OpenSpec and roadmap records** capture accepted requirements, change plans,
  evidence, acceptance, and multi-change strategy. Always create and revise
  these records through the applicable change skill or `osgk-roadmap-develop`.

A project using the kit owns its README, `docs/`, project instructions,
code-facing reference, and any project-owned skills. It does not own installed
`.openspec-kit/` content or the kit-delivered skills named in the installed
[kit README](../README.md). Leave those kit-owned files unchanged during
ordinary project work. Project-owned skills may also live under
`.agents/skills/`; do not treat the entire parent directory as read-only.

Kit-owned files may change when governed work explicitly develops the kit in
its source repository. A separately authorized installation or upgrade may
copy an exact approved kit version into a project. If project work reveals a
needed kit correction, report it for kit-source work rather than editing the
installed copy.

A documented location never grants permission to edit it.

### Plan documentation during a governed change

Every governed change has one documentation plan. In a `spec-driven` change,
put it in `design.md`. If another schema has no design artifact, use one
existing planning artifact. Use one linked support file inside the change only
when the complete plan would make that artifact hard to use.

For each changed behavior, interface, workflow, decision, or removal, record:

- **Scope element:** What is changing. A removal means a behavior, interface,
  workflow, or document will no longer exist.
- **Audience and lasting need:** Who will need this knowledge later and what
  they need to accomplish or understand.
- **Document and location:** Where the complete explanation belongs.
- **Action:** `ADD`, `UPDATE`, `MOVE`, `DELETE`, `SPLIT`, or `NONE`.
- **References to update:** Entry points, links, mirrors, or generated copies
  that must remain accurate.
- **Proof:** The focused check or human observation that will establish the
  result.

When materially changed reusable content has directly affected consumers,
also name its one complete canonical owner, the directly affected consumers,
and the intended treatment of each consumer. Closely related consumers may be
grouped only when their treatment is genuinely identical. Choose the treatment
the audience and task require: canonical reference only; local action and
consequence; a necessary pre-action invariant; audience-specific orientation;
a deliberately synchronized or self-contained copy with an observable reason
and maintenance mechanism; or removal of unnecessary copied content. A link
does not justify repeating most of the complete shared rule.

Keep safety, permission, prerequisite, scope, timing, recovery, stop,
navigation, local action, and necessary audience orientation visible where the
reader needs them before following a reference. Put every resulting non-`NONE`
owner or consumer action and its proof in the delivery task ledger. Do not turn
a small local edit with no shared-content relationship into a consumer sweep.

Use `NONE` only with a short reason why no enduring knowledge changes. Closely
related scope elements may share an entry when every field is the same. A
deferral records the reason, remaining risk, and follow-up owner.

Put every non-`NONE` action and its proof in the delivery task ledger. The plan
records why the task exists and which result it must produce; the task ledger
is the sequence execution follows. Keep review, acceptance, completion, and
archive out of that ledger. Do not turn the plan into a list of every file in
the repository.

## Decide what knowledge should be documented

Create or update enduring documentation when it helps someone:

- **use the project to achieve an outcome**, such as installing it, calling an
  API, running a migration, or completing a common workflow;
- **understand how the project works**, such as its functional components,
  public behavior, data flow, constraints, and important design decisions;
- **operate and support it**, such as deploying, monitoring, recovering, or
  troubleshooting it; or
- **change it safely**, such as preserving a non-obvious invariant, extension
  point, compatibility promise, or maintenance convention.

Examples:

- A person needs a short guide showing how to configure and run a local
  backfill successfully.
- An agent needs an architecture explanation showing which component owns job
  retries and which constraints a code change must preserve.
- Both need a troubleshooting page that connects a visible symptom to useful
  checks and a safe recovery action.

Do not create enduring documentation for line-by-line code mechanics,
generated or bulky local artifacts, or notes with no likely future reader.
Public code surfaces should explain how callers use them. Inline comments
should explain why non-obvious logic exists rather than narrating the code.

A decision, plan, or test result may still need a durable record without
becoming project documentation. Accepted requirements belong in OpenSpec
specifications, active work and evidence belong in the change, and
multi-change strategy belongs in a roadmap.

## Identify who needs the documentation and why

Name the human or agent audiences and what each needs to understand or
accomplish. Do not assume their needs are interchangeable.

Human readers often need learning context, rationale, examples, and
scanning-friendly orientation. Agents often need direct actions, constraints,
sources of truth, and the minimum context required before acting. Both should
rely on the same accurate project knowledge, with different entry points or
summaries only when their tasks require them.

If a document serves several audiences, confirm that its purpose and structure
work for all of them. For every project, split and link when distinct
audiences, tasks, responsibilities, independently useful detail, or poor
cohesion make one document hard to use. Size is a prompt to review cohesion,
not a universal quota.

## Keep documentation complete, accurate, and current

Assess accuracy against the applicable project reality: current behavior,
accepted specifications, public interfaces, configuration, operational
practice, or an owner-approved decision. Identify missing knowledge,
unsupported claims, outdated instructions, misleading omissions, and
contradictions.

Update documentation in the same change that alters what it explains. When
moving or deleting a document, find and update affected inbound and outbound
repository-local links, summaries, and intentional copies. Preserve each
affected link's intended target rather than assuming its existing relative
path still works from the new location. When a focused check reveals a wider
contradiction, expand only far enough to reconcile the affected documents.

Summarize logs, screenshots, generated data, or bulky evidence instead of
committing sensitive or low-value artifacts. Project-specific language,
docstring, API-reference, generator, and formatting rules belong in
project-owned guidance.

## Decide where knowledge should be documented

Use the [documentation map](documentation-map.md) for default locations and
local-map criteria. A project may add useful subfolders under a default
location without listing them in a map.

Choose the document that should contain the complete explanation. Place
focused detail close to the task or interface when that is clearest. A
documentation map records placement and organization rules; it is not an
inventory and does not grant edit authority.

A documentation index serves a different purpose: it catalogs important
durable documents and tells readers where to begin. A small project may use
its root README as the index. A larger project may use `docs/README.md` or
another project-owned index. Keep the index curated and update it with the
documents it helps readers discover.

## Organize documentation for progressive disclosure

Progressive discovery helps people find the knowledge they need efficiently
and helps agents identify the smallest relevant document set. Progressive
disclosure presents essential orientation first and introduces focused detail
when useful, so people are not overloaded and agents do not spend context on
unrelated material.

A typical path is:

1. `AGENTS.md` or `README.md` gives essential orientation, constraints, and
   the next useful link.
2. A documentation index catalogs important documents by purpose and audience.
3. An overview or focused guide explains the normal model or workflow.
4. Detailed procedures and references provide complete rules, edge cases, and
   examples.

An entry point may link directly to an important detailed document. Never hide
safety, permission, prerequisite, scope, or stop rules behind a link when the
reader needs them before acting.

The root README is the human front door, not the complete manual. `AGENTS.md`
is the agent front door and should contain concise routing, constraints, safety
instructions, and a link to the project documentation index when one exists.
Do not assume a person or agent will discover an unlinked file.

For kit-owned surfaces, 25 lines for the managed `AGENTS.md` block, 200 lines
for a README or shared standard, and 500 lines for a skill or focused guide are
project-specific prompts to review cohesion, not hard limits.

## Make related documents work together

### Assess documentation through three lenses

Planning, standalone documentation assessment, execution, and independent
review assess the same related-document set through all three lenses unless
the owner explicitly narrows the work:

1. **Completeness and correctness:** apply
   [Keep documentation complete, accurate, and current](#keep-documentation-complete-accurate-and-current).
2. **Writing quality and audience effectiveness:** apply
   [Identify who needs the documentation and why](#identify-who-needs-the-documentation-and-why)
   and [Write clearly and effectively](#write-clearly-and-effectively).
3. **Organization and document relationships:** apply
   [Decide where knowledge should be documented](#decide-where-knowledge-should-be-documented),
   [Organize documentation for progressive disclosure](#organize-documentation-for-progressive-disclosure),
   and [Inspect the documentation neighborhood](#inspect-the-documentation-neighborhood).

Stopping after recommendations does not change what the assessment considers.
Report any material safety, permission, or factual defect noticed outside an
explicit narrow scope without expanding the authorized work.

For materially changed reusable content, Plan Review checks whether the plan
identifies the complete owner, the directly affected consumers, each intended
treatment, and every resulting non-`NONE` delivery task. Change Review inspects
the delivered relationship. Copied shared content is a documentation-
architecture defect when deleting it and retaining the canonical reference
plus justified local duty would lose no necessary audience-specific action,
safety information, prerequisite, permission, scope, recovery, stop, or
understanding.

### Inspect the documentation neighborhood

For the selected document, topic, feature, or bounded documentation area,
assess the complete explanation and the paths by which people and agents reach
and use it:

- the behavior or decision used to assess accuracy;
- the document containing the complete explanation;
- human and agent entry points;
- related guides, procedures, references, and examples;
- inbound and outbound links; and
- intentional summaries, mirrors, or generated copies.

Start with the named target and these direct relationships. Search more broadly
only when ownership is unclear, a move has unknown inbound links, or focused
evidence shows a wider gap.

Use tutorial, how-to, reference, and explanation distinctions to diagnose
mixed content when helpful. Do not impose those categories as a mandatory
folder structure.

## Write clearly and effectively

Apply the [governance communication rules](../GOVERNANCE.md#clear-communication).

- Start with what the reader can accomplish or understand.
- Name the actor, action, object, and next step directly.
- Use ordinary words. Define a necessary specialized term at first use and
  give a concrete example.
- Avoid compressed policy phrases, newly coined compound adjectives, and long
  chains of abstract nouns.
- Use headings that name a practical question or action.
- Organize instructions in the order readers need them. Keep each decision
  with its criteria, action, and outcome.
- Prefer headings and lists to Markdown tables. Use a table only when readers
  need to compare the same small set of short values across several items and
  a grid materially improves that comparison. Do not use tables for
  instructions, findings, evidence, decisions, long explanations, or content
  whose entries will be revised independently.
- Distinguish facts, assumptions, recommendations, decisions, rejected paths,
  and unresolved items.
- Keep each reusable rule complete with one clear owner. In other documents,
  state the local action and link to that owner. Repeat only a pre-action
  safety, permission, prerequisite, scope, or stop constraint that the reader
  must know before following the link.
- Do not substitute a fixed template, controlled vocabulary, readability
  score, banned-word list, automatic rewrite, or mechanical scoring for reader
  effectiveness. Apply the method proportionately; a small clear document
  needs only a small check.
- Make link text state what the destination provides. When evaluating a
  supplied destination, verify that it contains the information the link
  promises.

### Make every new or materially revised document understandable

Apply this prospective contract whenever work creates a durable document,
materially changes its meaning, organization, or guidance, or must correct a
directly related comprehension defect to deliver the approved result. Covered
documents include project and Kit guidance, agent instructions, OpenSpec
planning, review, findings, and evidence records, and roadmaps. The contract
does not require an audit or rewrite of unrelated existing documentation.

Before first presenting a covered document as ready for use, decision, review,
handoff, or acceptance, the producing workflow must apply the in-context
evaluation below and correct observable problems. A later owner correction,
review, or conditional Fresh Reader may reveal a miss, but none replaces this
producer check.

The reader must be able to identify the document's practical purpose, relevant
result, important boundaries, and next action or decision without undisclosed
author context. Apply [Write clearly and effectively](#write-clearly-and-effectively),
the applicable audience rules, [Make agent-facing procedures
executable](#make-agent-facing-procedures-executable), and [Evaluating and
correcting writing](#evaluating-and-correcting-writing) for the complete method.
Apply the contract proportionately. It does not create a repository-wide
documentation audit.

For example:

- Instead of “load context according to the context-bounded contract,” write
  “read the documentation plan, the document being changed, and pages that
  link to it; search more broadly only if ownership or links are unclear.”
- Instead of “route a reusable-kit correction outside the execution write
  set,” write “leave the installed kit files unchanged and report that the kit
  must be corrected in its source repository.”

### Make planning artifacts understandable to their owner

A substantial planning artifact must let its intended owner understand the
practical problem, intended result, important boundaries, authority, material
risks, acceptance approach, and next decision. Give that practical framing
before internal machinery when starting with the machinery would hide what the
plan means.

Define a necessary specialist term before relying on it. Add a concrete example
when an abstraction would otherwise hide an important result, boundary, or
decision. Make owner decisions visibly different from implementation detail.
When several planning artifacts need the same safeguard, keep its complete rule
with one canonical owner and give each other artifact only the local action and
a useful reference.

Apply this rule proportionately. A small edit that is already clear needs only
the smallest useful clarity check. Necessary technical language is acceptable
when it is defined, connected to the owner's decision, and illustrated when
needed. Do not impose a universal template or vocabulary, use a readability
score or banned-word list as proof of comprehension, rewrite prose
automatically, remove technical language merely because it is technical, or
expand minor work with ceremonial explanation.

Clearer wording must preserve protected planning meaning: the approved
consequential decisions and boundaries. Correct wording in context when that
meaning remains unchanged. If a proposed clarification might change it, return
through the governing confirmation or Change Update route instead of silently
rewriting the plan.

### Make agent-facing procedures executable

An agent-facing normative procedure must provide enough information for a
fresh agent to perform its decisions without relying on hidden context. It must
also be understandable to the human maintainer who needs to inspect or change
it. Preserve necessary technical language, define it when needed, and connect
it to the reader's practical action or decision.

When the procedure relies on a named state, frame, classification, or record,
define every field that affects a decision. State:

- what the field means;
- its normal authoritative source;
- which source takes precedence when sources can conflict;
- how to reconstruct or requalify it; and
- what to do when its value is missing, conflicting, or stale.

Write the procedure as an ordered decision path. For every decision that
routes, permits, rejects, or stops work, state the input, criterion, possible
outcomes, next route or stop, and any condition that requires
requalification. When the procedure selects a workflow or skill, name only the
compatibility dimensions it actually compares and the outcomes that establish
clear incompatibility. Leave exact domain qualification with its canonical
owner.

Keep this rule proportional. Documentation that does not define normative
state or route, permit, reject, or stop work uses the ordinary writing rubric
without gaining procedural machinery. Do not require a fixed template, table,
diagram, formal state machine, or copied domain-specific field list.

### Evaluating and correcting writing

Use this procedure for substantial documentation writing or assessment and
for every document covered by the prospective contract above. The producing
workflow performs Step 1 before first presentation; the later Fresh Reader
decision is separate and conditional.

#### Step 1: Evaluate and correct in context

First apply Governance's
[simpler-faithful communication rule](../GOVERNANCE.md#clear-communication):
ask whether the material can be rewritten in simpler language without losing
necessary meaning, compare it with its practical point in ordinary language,
and correct avoidable difficulty. Apply [Write clearly and
effectively](#write-clearly-and-effectively), the applicable audience rules,
and the related-document method while the governing context is available.
Separately check that reusable content remains with one complete canonical
owner and that consumers keep only justified local material and useful
references. Correct observable writing and organization problems without
changing approved meaning.

#### Step 2: Decide whether independent reading is necessary

Use the result of Step 1. Dispatch one context-isolated Fresh Reader only when
the stable packet still contains at least one of these conditions:

- materially new or rewritten owner guidance whose meaning must be usable
  without the authoring context;
- route- or permission-heavy agent instructions where misunderstanding could
  select the wrong action, authority, or stop;
- a bounded journey through supplied passages and links where following that
  journey is itself the comprehension risk; or
- unresolved high-risk density: consequential safety, permission,
  prerequisite, scope, or stop rules remain concentrated enough that usability
  is still uncertain after the in-context correction.

New text, ordinary procedural steps, optional links, or density without
unresolved consequential risk do not trigger independent reading by
themselves. Record the dispatch or skip reason.

#### Step 3: Run the Fresh Reader or record the skip

When selected, wait until the intended passages, task, necessary links, and
scope constraints are stable. Give the reader:

- the intended audience and reader task;
- risk-specific comprehension questions prepared by the governing agent;
- the actual passages and only directly necessary links;
- explicit scope constraints; and
- references to the applicable writing rules plus any reader-specific test.

For route-heavy instructions, include representative compatible and
incompatible requests and ask for the reconstructed state, criterion, route,
or stop. For shared rules, ask whether the reader can identify the canonical
owner and the action required at each consumer. For substantial communication
or shared-document journeys, first ask whether the passage could be rewritten
more simply without losing necessary meaning; whether the reader can state its
central practical point, action, or decision in ordinary language; whether
important distinctions, consequences, and stops remain clear; whether each
specialist, technical, domain, project-specific, or internal governance term
is necessary and understandable; and what is owned elsewhere versus what
local action remains.

Exclude planning rationale, implementation rationale, evidence, and unrelated
repository context. Select `fresh-reader` through the
[isolated-agent profile interface](isolated-agent-profiles.md) and use one
read-only subagent with no inherited conversation. The profile standard owns
the exact harness selection; this standard does not restate or escalate that
mapping. If the reader cannot reliably assess a consequential concern, route
the concern to its governed owner rather than escalating the reader. If no
suitable isolated reader is available, record the skipped independent check
and limitation. Do not substitute another same-context reread as Fresh Reader
evidence.

A Fresh Reader can judge only the supplied surface. Repository-wide
discoverability, missing inbound links, canonical architecture and hierarchy,
facts outside the packet, and governed meaning remain with the governing agent.

#### Step 4: Disposition findings through the governing workflow

A finding is material only when it demonstrates an observable comprehension
failure or violation of an applicable writing rule. Accept a recommendation
only when it preserves approved intent, requirements, behavior, permissions,
architecture, workflow, and other governed boundaries. Reject it or route it
through the owning correction and approval workflow otherwise.

Repeat independent reading only after a material change to the reader task,
routing or authority, safety or stops, document relationships, or a substantial
passage. Preserve the earlier observation and record no rerun for formatting,
typo, link-label, or other immaterial corrections.

Record the passage and audience, in-context result, dispatch or skip reason,
stable-packet basis, risk-specific questions, profile and harness when used,
requested and actual settings when known, elapsed effort when available,
findings and dispositions, overlap, resulting action, rerun decision, final
result, and limitations. Automated tools may find mechanical issues but do not
replace writing judgment.

If the owner later demonstrates that the same presented passage was materially
difficult to understand, invalidate the earlier usability result for that
passage and assess the counterevidence through the owning workflow. Feedback
authorizes assessment only. Correct wording and repeat affected evidence only
after existing authority checks qualify that Direction. Preserve unrelated
technical, routing, architecture, and evidence results unless their
dependencies changed; a style preference without a practical comprehension
failure is not counterevidence.

## Avoid unnecessary repetition and conflicting guidance

When several documents need the same rule or explanation, choose one document
to explain it fully. In other documents, include only what that audience needs
at that point and link to the complete explanation.

Short audience-specific orientation is useful repetition. Copying a complete
rule merely to make every page self-contained is not.

When a shared explanation changes:

1. update the document containing the complete explanation;
2. find entry points, links, summaries, mirrors, and generated copies that
   depend on it;
3. remove obsolete or contradictory restatements; and
4. verify that any intentional synchronized copies still match.
