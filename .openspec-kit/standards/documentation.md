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
- Prefer headings and lists to Markdown tables. Use a table only when readers
  need to compare the same small set of short values across several items and
  a grid materially improves that comparison. Do not use tables for
  instructions, findings, evidence, decisions, long explanations, or content
  whose entries will be revised independently.
- Distinguish facts, assumptions, recommendations, decisions, rejected paths,
  and unresolved items.

For example:

- Instead of “load context according to the context-bounded contract,” write
  “read the documentation plan, the document being changed, and pages that
  link to it; search more broadly only if ownership or links are unclear.”
- Instead of “route a reusable-kit correction outside the execution write
  set,” write “leave the installed kit files unchanged and report that the kit
  must be corrected in its source repository.”

### Make agent-facing procedures executable

An agent-facing normative procedure must provide enough information for a
fresh agent to perform its decisions without relying on hidden context.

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

### Decide when to check the writing as a new reader

For substantial documentation work, first perform a **same-context editorial
pass** while the governing context is available. Correct observable clarity,
organization, terminology, audience-fit, and relationship problems without
changing approved meaning. Use the compact rubric below for that pass.

After the editorial pass, make and record a Fresh Reader dispatch decision.
Dispatch one context-isolated Fresh Reader only when the stable documentation
packet contains at least one of these conditions:

- materially new or rewritten owner guidance whose intended meaning must be
  usable without the authoring context;
- route- or permission-heavy agent instructions where misunderstanding could
  select the wrong action, authority, or stop;
- cross-document navigation whose links and relationships must lead a reader
  through more than one surface; or
- unresolved high-risk density, meaning that consequential safety, permission,
  prerequisite, scope, or stop rules remain concentrated enough that the
  governing agent cannot establish reader usability confidently from the
  editorial pass.

An adjacent passage that is merely new, contains ordinary procedural steps,
links only for optional detail, or is dense but has no unresolved consequential
risk does not trigger a reader by that fact alone. Record the dispatch or
no-dispatch reason before recommendations or execution evidence are finalized.

When dispatched, run the reader only after the packet is stable: the intended
passages, task, directly necessary links, and governing constraints are no
longer expected to change during the current writing pass. Repeat the check
only when a later edit materially changes the reader task, routing or
authority, safety or stops, document relationships, or a substantial passage.
Formatting, typo, link-label, or other immaterial corrections preserve the
earlier observation and require a recorded no-rerun reason rather than another
reader call.

Both the governing editorial pass and any dispatched reader apply this
compact rubric. The isolated use is the **fresh-reader check**:

- The reader can identify the purpose, actor, action, object, and next step.
- Approval, permission, safety, prerequisite, scope, and stop boundaries are
  explicit where the reader needs them.
- Necessary technical terms are defined before use. The passage avoids
  unexplained jargon, unnecessary technical terms, coined compound words,
  compressed labels, long noun chains, and ambiguous references.
- Headings name practical questions or actions, and examples clarify rules
  that a reader could reasonably misread.
- Detail and tone fit the intended audience.
- Purpose and essential constraints appear before supporting detail.
- Required actions and safety, permission, prerequisite, scope, or stop rules
  are not hidden behind a link.
- Link text states what the destination provides. When a destination is
  included in the reader packet, it contains the promised information.
- For an agent-facing procedure with routing risk, the reader can reconstruct
  the decision state and correctly classify representative compatible and
  incompatible requests, including the resulting route or stop.

Provide only the intended audience, reader task, actual passage and directly
necessary links, explicit owner scope constraints, and this rubric. Exclude
planning and implementation rationale, evidence, and unrelated repository
context. Ask the reader to report comprehension, editorial findings, specific
recommendations, and limitations without editing.

For an agent-facing procedure with routing risk, include one representative
compatible request and one incompatible request in the restricted packet. Ask
the reader to report the state it reconstructed, any missing or stale value,
the criterion it applied, and the resulting route or stop.

When an owning skill requires a reader observation, select the semantic
`fresh-reader` profile through the shared
[isolated-agent profile interface](isolated-agent-profiles.md).
Use one read-only subagent with no inherited conversation. The shared profile
owns exact harness selection and fallback; this standard does not restate or
escalate that mapping based on the producer or passage complexity. If the
selected reader cannot assess a consequential concern reliably, route the
concern to its governed owner rather than escalating the reader. This standard
retains the reader rubric, restricted packet, trigger, advisory boundary, and
comment handling.

If an isolated reader is unavailable, the governing agent may reread only the
supplied packet from the intended reader's perspective. Label that result a
simulated-reader self-check, record the requested and actual configuration
when known plus the fallback and limitation, and do not claim that it is fresh
or independent.

A fresh reader can judge only the supplied surface. The governing agent remains
responsible for repository-wide discoverability, missing inbound links,
canonical ownership, complete hierarchy, factual accuracy outside the packet,
and contradictions that require broader context.

The reader is advisory. A reader finding is material only when it identifies
an observable comprehension failure in the supplied passage or a violation of
this writing standard. The governing agent may apply a comment only when it
preserves the approved intent, requirements, behavior, permissions,
architecture, workflow, and other governed boundaries. Reject a comment that
does not, or route it through the correction and approval workflow that owns
the proposed change. Never change governed intent merely because the reader
recommended it.

Record the passage, intended reader, editorial-pass result, dispatch or
no-dispatch reason, stable-packet basis, semantic profile and harness when
dispatched, requested and actual model and reasoning when known, elapsed effort
when available, escalation or override, fallback, findings, accepted and
rejected recommendations, overlap with other review, resulting action, any
rerun or no-rerun reason, final result, and limitations in the location
required by the owning skill.
Automated spelling or style tools may find mechanical issues, but they do not
replace reader judgment.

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
