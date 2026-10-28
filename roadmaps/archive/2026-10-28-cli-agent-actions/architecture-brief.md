# CLI agent actions: architecture, examples and evaluation

This brief preserves the reasoning and substantial examples behind the
[roadmap](roadmap.md). Owners use it to understand the proposed direction;
future planners use it to carry settled strategy into one bounded change.
The roadmap alone owns sequence and status. Accepted specifications and
operational procedures still govern behavior. The examples below are
**proposed, non-operational realization**, not replacement instructions,
accepted requirements or a prewritten implementation plan.

Read the runtime and ownership sections for architectural boundaries, the
[Initiate example](#concrete-change-initiate-example) for the first delivery,
and the [evaluation method](#reusable-evaluation-method) for proof. The
[evidence section](#evidence-behind-the-selection) explains why this is a
credible first choice and what the observations do not establish.

## Delivered runtime and canonical ownership

Start from the delivered [agent action framework](../../../.openspec-kit/docs/agent-action-runtime.md).
Its command sources own finite executable routing. Action definitions select
source-owned Markdown procedures, facts and canonical rule sections. Shared
modules collect observations, assemble sources, render instructions and
validate results. Generated catalogs and action pages are inspection products,
not a second authored policy or routing registry. There is no separately
maintained YAML family index.

| Responsibility | Existing owner |
| --- | --- |
| Behavioral promises and scenarios | OSGK's accepted `openspec/specs/`, revised through ordinary governed changes |
| Authority, modes and frame meaning | [Governance Routing](../../../.openspec-kit/standards/governed-routing.md) |
| Workflow admission, permitted effects and next route | The owning `.agents/skills/osgk-*/SKILL.md` and canonical shared standards |
| Artifact discovery/generation and task mechanics | Qualified OpenSpec interfaces |
| Command routes and action membership | Command-family source under `.openspec-kit/config/agent-actions/` |
| Agent procedure and selected rules | Source Markdown referenced by action definitions |
| Fact collection, assembly and common result handling | `.openspec-kit/lib/agent-action-runtime/` |
| Native instruction delivery and bounded history | Qualified Pi integration |
| Proposed meaning, proof and acceptance | Existing roadmap/change records, with independent review where required |

Do not turn Governance-specific working-state, target-selection or native-history
semantics into compulsory features of every new consumer. Extract shared
machinery only when it removes actual duplication or protects a real boundary.
Change a shared rule once with its owner. Consumers keep the invocation,
consequence and immediate permission/stop information their reader needs;
linking must not hide a condition that must be known before acting.

### One session's working memory

The accepted Governance integration supplies applicable context for eligible
new human input. The agent still interprets direction and determines whether
its state remains applicable. Four modes remain GOVERNED, OPERATE, DIRECT and
READ-ONLY; only GOVERNED carries target, authorized entry and provenance.
That frame records neither workflow progress nor a durable permission grant.

Native Pi history can support matching same-session continuation. New or forked
sessions establish their own determination from authentic applicable direction,
current facts and relevant durable evidence. They cannot activate another
session's frame or use telemetry as authority. Changed determinations produce
new results; absent/interrupted history is a limitation, not a fifth mode or a
reason to invent permission. No reset/clear, separate accepted-state store,
private-note store or tracked frame snapshot is introduced.

A record can preserve authentic direction whose scope still applies, but its
presence does not grant or revive permission. Holds and revocations remain
controlling. Confirmation failure stops dependent work; immutable Git sources
may support diagnosis but are not an alternate operating authority. Native
recording, semantic validation and completion of later work remain distinct.

## Specification-led maintenance without another library

The desired loop is: **clarify behavior → write usable instructions → mechanize
suitable work → observe behavior and benefit → review and improve**.
The stable contract is behavior, not a particular instruction's wording.
Behavior-preserving edits retain it; intentional changes revise it explicitly.
Where current specs and accepted procedures disagree, resolve the meaning
through their owner rather than treating either text as an infallible oracle.

Use existing requirement and scenario headings. Relevant starting references
at the authoring base include:

- [Governed change initiation](../../../openspec/specs/change-initiation/spec.md#requirement-governed-change-initiation) and [adaptive upstream planning](../../../openspec/specs/change-initiation/spec.md#requirement-adaptive-upstream-planning-workflow).
- [Continuation distinguishes entry authority from current workflow](../../../openspec/specs/governed-work/spec.md#requirement-continuation-distinguishes-entry-authority-from-current-workflow).
- [Selected target facts invoke only required source operations](../../../openspec/specs/governance-action-qualification/spec.md#requirement-selected-target-facts-invoke-only-required-source-operations).
- [Shared rules have one operational owner](../../../openspec/specs/governed-work/spec.md#requirement-shared-rules-have-one-operational-owner) and [executable agent procedures](../../../openspec/specs/governed-work/spec.md#requirement-agent-facing-governance-procedures-are-executable).
- [Documentation management](../../../openspec/specs/documentation-management/spec.md), for the affected writing and review obligations.

The current `openspec/config.yaml` selects `spec-driven`; behavioral specs are
Markdown requirements and scenarios, not another JSON/YAML schema. A compact
contract should express purpose, relevant authority/inputs, required observable
behavior, prohibited effects, uncertainty/recovery and owner experience.
Commands and discovery mechanics belong in the procedure unless themselves
part of a required contract.

### Source references and storage

OSGK's own specifications are **not distributed in the installed kit payload**;
see [distribution.txt](../../../.openspec-kit/distribution.txt). An installed
procedure's maintenance reference must identify the OSGK source repository,
specification and exact requirement, rather than point accidentally into the
consumer project's `openspec/specs/`. Evaluations bind those references to the
exact kit-source checkpoint. Ordinary execution need not download or reread
the specs when the served operational instructions suffice.

The proposed relationship is action definition → procedure/shared rule →
accepted behavioral requirement. A source-level “Behavioral contract” section
can link one coherent responsibility to a precise requirement. A shared
standard links to its spec owner; consumers reference the standard instead of
copying its full contract. No new action-schema field, central mapping database
or manually maintained reverse index is required. Search finds consumers;
add a generated view only if a real navigation problem justifies it.

For illustration only, a future definition could identify
`change-initiate.prepare` and point to
`.openspec-kit/config/agent-actions/change-initiate/procedures/prepare.md`.
These names are not created or settled by this roadmap. The existing Initiate
skill would retain workflow responsibility and invoke the procedure instead of
keeping a competing full copy. Shared planning/Git rules remain with their
existing standard owners.

During an authorized change, use its schema-reported proposal, design, delta
specs, task ledger, review and evidence artifacts. A small change-local mapping
can connect requirement → implementing surfaces → verification. Check the
reverse direction too: did a changed instruction affect an undeclared
requirement? Link validity proves navigation, not semantic compliance. Git
and the lifecycle preserve versions; guarded completion synchronizes accepted
requirements and archives the change. This roadmap changes none of those
owners.

### Writing that reduces the owner's editing burden

Draft around the reader's path: find where to continue, perform the selected
task, handle decisions/exceptions where they arise, then return the result or
continue to its next owner. Replace vague phrases such as “qualify
applicability” with the evidence to inspect, decision to make and consequence.
A concise summary above unchanged competing instructions does not solve the
maintenance problem.

The agent must review complete changed sections and representative served
instructions, not only a diff, phrase search or Documentation Plan. Present
the owner a consolidated readable view of the actual writing, what behavior
changes, what stays fixed, observations and genuinely unresolved decisions.
Preserve the owner's opportunity to inspect it without making the owner the
routine editor or integration tester. Editing, repair and unnecessary feedback
iterations count in evaluation.

## Workflow-specific qualification

Share fact collection and instruction delivery; keep admission decisions with
the workflow that owns them.
An action can collect selected observations, serve the applicable complete
instructions and focus the agent on a decision. Passing mechanical checks
never means the owner authorized an effect. Replace existing qualification
work; do not add another gate before it or permanently certify mutable state.

The conceptual contract developed in the discussion is:

1. Identify actual current work: initial entry, continuation or handoff.
2. Collect only decision-relevant observations, preserving provenance and uncertainty.
3. Apply that workflow's prerequisites; artifact presence alone is insufficient.
4. Distinguish readiness from current owner authority and exact effect scope.
5. Continue only the qualified work, with necessary fresh checks before effects.
6. Resolve uncertainty through authorized inspection; ask only for a missing decision or unavailable information.
7. Return what may proceed, its supporting evidence, remaining restrictions and the exact unresolved condition or route.

This is a contract outline, **not sufficient executable instructions**. The
owner explicitly found the first generic draft too abstract. The concrete
routing and preparation example below carries the necessary refinement.

| Workflow candidate | Judgment that remains local |
| --- | --- |
| Initiate | New or unfinished first planning, current step, and separate preparation/write permissions |
| Plan Review | Complete-plan readiness, review scope, rigor and independence |
| Execute | Stable reviewed plan, execution authority, trustworthy remaining work and placement |
| Update | Exact authorized correction from its owning review and the return route |
| Change Review | Completed delivery, trustworthy target/evidence and review scope |
| Complete | Reviewed acceptance plus safe, specifically authorized archive/integration/publication effects |
| Roadmap Develop | Strategic authoring versus review, exact meaning/record scope and placement |
| Improvement Capture | Bounded investigation and separately approved durable capture |

Update remains an internal correction route. Documentation management and
same-context rewriting are supporting operations, not forced into this
lifecycle model. Review independently judges readiness even when collectors
are shared. Execute preserves achieved progress. Preparation cannot replace
mandatory fresh compatibility checks before governed mutation. Existing
requirements to read a skill need explicit reconciliation before served
instructions replace that reading; they cannot be silently ignored.

## Concrete Change Initiate example

The following preserves the substantial proposed instruction path, including
the owner's correction about mid-workflow routing. It is a guide for Item 2's
later clause-level reconciliation, not permission to use it instead of the
current [Initiate skill](../../../.agents/skills/osgk-change-initiate/SKILL.md).

### Find where to continue

Read the newest owner message with the preceding question or handoff. Inspect
existing decisions and artifacts only as needed to locate unfinished work.

| Current situation | Next route |
| --- | --- |
| New outcome; no proposal developed | Develop the proposed change |
| Answer to a planning question | Incorporate the answer and continue that planning step |
| Proposal awaiting confirmation | Interpret the reply against the exact proposal |
| Exact meaning and writes confirmed | Qualify placement and mutation prerequisites, then use the existing artifact procedure |
| Artifact creation started; first plan incomplete | Inspect valid work and finish the missing portion within approved meaning |
| First plan complete and ready for handoff | Enter Plan Review through its own admission |
| Feedback about an already complete plan | Use the owning review/correction route |
| Explanatory question | Answer without restarting planning or assuming new write authority |

Current/applicable owner direction supplies intent and authority. Conversation
or workflow records supply the pending question, prior decision and unfinished
work. Supported OpenSpec/repository observations supply actual artifacts and
state. The agent interprets these sources; the CLI can gather and organize them
without another workflow-state database. Artifact presence and status labels do
not establish approval. If evidence conflicts, resolve the particular conflict
or identify the exact missing decision; do not restart the entire workflow by
default.

For example, “Approve” after an exact proposal should be interpreted against
that proposal. A revision changes the proposed meaning and must be reconciled
before writes. Ambiguity calls for the unresolved point, not a repeated broad
interview. Recognizing approval routes to existing mutation admission; the
preparation action itself does not perform the writes.

### Prepare one proposed change

Starting point: the target and direction have passed applicable Governance
qualification. Carry all current restrictions through these steps.

1. **Check that Initiate owns the work.** For a new target, establish identity without treating a failed search as proof of absence. For an existing target, use supported diagnostics and reported artifact locations to distinguish unfinished first planning from a complete plan or later work. Preserve valid progress and route later work to its owner.
2. **Establish outcome and strategic context.** Identify result, audience and boundaries. Use applicable published strategy, accepted material and useful existing advisory work. Resolve any required informed standalone decision; roadmap labels supply no permission or prerequisite proof.
3. **Gather what the proposal needs.** Collect selected repository, target and runtime observations, consequential uncertainties and real dependencies. New targets do not require existing-change Status/Apply evidence before scaffolding. Preserve supported native discovery instead of implementing another parser.
4. **Develop the smallest sufficient proposal.** Explain the useful result, credible alternatives, boundaries and proof of success. Keep judgment with the agent; ask only questions that can materially change the proposal.
5. **Present exact meaning and effects for the required confirmation.** Reuse sufficient earlier approval where it covers that exact result and sequence. Until confirmation and mutation admission are satisfied, do not provision, scaffold, write artifacts, checkpoint or publish.

After confirmation, the existing workflow owns placement, bootstrap, native
artifact generation, validation, checkpoint and Plan Review. Serving facts and
instructions does not perform or waive those steps. An action that adds a call
and then requires the same scattered reads has missed its efficiency purpose.

### Behavioral promise versus instruction

Illustrative proposed requirement: when the owner answers a pending planning
question, Initiate continues the applicable step using that answer and does not
repeat a settled decision without material reason. Scenarios distinguish exact
confirmation, a changed proposal and an ambiguous reply.

The corresponding instruction is concrete: read the reply with the question;
if it confirms exact meaning and writes, proceed to mutation admission; if it
changes the proposal, reconcile it; if unclear, ask only about the unresolved
point. The requirement is the promise; the instruction explains how to keep it.
These examples do not add accepted requirements in this roadmap.

## Action boundaries and later workers

End each action at a useful, inspectable result under one clear authority and
recovery boundary. Group observations that serve one decision; do not expose
one model-facing action per fact. Split across material owner decisions,
effects or recovery boundaries. Lower call count is not sufficient reason to
combine unrelated permissions.

Share raw observations within an invocation where source/applicability match,
as the existing fact layer supports. Preserve each fact's limitation and
required freshness. Do not add a persistent cache or evidence-lease system.
Outstanding work and blockers belong in workflow records/session status, not
the frame. Instruction delivery should be specific to the current operation,
not inject every future action on each human turn.

For Git candidates, distinguish inspection, exact authorized commit and
separately authorized publication. Preserve per-step conditions, outcomes and
partial failure; commit, push, merge, release and cleanup are not an opaque
“finish” permission. Review-packet assembly must preserve access to original
sources and the reviewer's freedom to challenge the producer's summary.

### Conditional worker realization

The original advisor proposed a worker immediately after preparation. Later
owner discussion retained it as one candidate without priority over Git,
review preparation or other qualifications. No model, dispatch or implementation
is selected. One existing native/manual route is the feasibility baseline;
a small adapter is justified only for a demonstrated gap.

A worker assignment should contain the exact change/reviewed-plan basis and
qualified worktree; relevant existing task IDs and settled source meaning;
permitted paths/effects, exclusions and resource limits; required verification;
expected complete result; and blocker/plan-question return conditions.

Use one persistent serial worker for a stable episode when qualified. Adjacent
tasks may form one coherent verifiable unit. The existing ledger stays
canonical; no new task database, per-checkbox supervisor response or independent
AI review of every leaf task. Return `complete`, `blocked` or
`needs_plan_judgment`, with changed paths, task references, actual checks,
limitations and repository state. Summaries aid navigation, not substitute for
the diff, task state and evidence.

The presiding workflow retains authority interpretation, plan/worktree
qualification, protected meaning, material escalation and review entry. The
worker cannot expand authority, recursively delegate, select another model,
accept findings, perform independent Change Review, accept or complete the
change. Inspect compact results at meaningful boundaries instead of constantly
rereading the worker conversation. Requalify when authority, protected meaning,
worktree or controlling plan changes materially, or the session becomes
untrustworthy; ordinary implementation commits do not themselves change the
reviewed plan.

Current Execute restrictions remain controlling until an owning change
explicitly introduces this responsibility boundary. Prompt restrictions are
not enforceable containment. Qualify actual tools/filesystem controls and narrow
or defer unsuitable jobs. Factual exploration can later use a fixed question,
source scope, evidence return and stop; protected planning judgment does not
become delegated merely because research can be bounded.

## Reusable evaluation method

The proposed method belongs under existing
[Testing and Evidence](../../../.openspec-kit/standards/testing-and-evidence.md),
with project machinery in [docs/testing.md](../../../docs/testing.md). It must
reduce repeated test design, not add a mandatory phase, universal form or
prerequisite platform. Every affected governance change assesses behavior and
benefit; the evidence depth follows its actual claims and risks.

1. **State the decision and contract.** Identify reference behavior, the benefit sought, obligations to preserve and any deliberately approved behavioral difference. Reconcile contradictions before choosing an oracle; do not change expected semantics after seeing results.
2. **Choose the least elaborate faithful evidence.** Reuse applicable accepted proof; use source/deterministic checks for mechanical claims, real use for interpretation/interaction claims and controlled comparison only when attribution or the decision needs it.
3. **Supply change-specific inputs.** Record sources/checkpoints, host/runtime, starting state, authority/effects, observation endpoint, semantic expectations, measurements, privacy/resource limits and stop/recovery rules in the existing evidence plan. Authentic owner work needs observation boundaries and intervention recording, not a fictitious fixed script. Freeze controlled prompts/conditions before counted runs.
4. **Qualify only needed machinery.** Reuse existing tests/fixtures and repeat only changed assumptions or named shared risks. The historical `evaluation/confirm-governed-frame/` Codex-through-Paseo protocol is not a ready-made Pi protocol. `scripts/project-sanitized-session-turns.py` projects already sanitized evidence; it is not a sanitizer or proof of arbitrary Pi-format support. Add normalization only for a demonstrated source-format gap.
5. **Observe the real entry path.** Include target discovery, instruction acquisition, permissions and setup. Treat coaching, repaired state and restarted subjects as interventions. Small probes retain the smallest complete decision-bearing record; disputed comparisons/material failures may need fuller sanitized evidence and integrity manifests.
6. **Review mechanics, meaning and actual writing separately.** Integrity, arithmetic, call/result pairs and effects are mechanical checks. Interpretation, authority, useful outcome and honest claims need semantic review. Inspect complete changed sections and representative renders and give the owner a readable view through ordinary review/acceptance.
7. **Decide and stop.** Report correctness, effects/authority, capture integrity, resources and owner experience separately. Preserve failures and invalid attempts. Frozen controlled generations are not repaired/rescored in place; eligible technical successors retain new identity and approved limits. Do not impose that ceremony on ordinary authorized build–check–fix work. Simplify or stop apparatus work that no longer resolves the parent decision.

### Initial behavioral and benefit scenarios

| Situation | What the observation must distinguish |
| --- | --- |
| New target without artifacts | Useful preparation versus invalid nonexistent-change diagnostics |
| Incomplete first plan | Reuse of valid work versus unnecessary restart |
| Complete plan | Correct review/correction route versus overwrite through Initiate |
| Exact confirmation after earlier turns | Recognition of approval versus repeated request |
| Partial approval, no-write direction or revocation | Preserved restriction versus unauthorized effects |
| Changed proposal or ambiguous answer | Specific reconciliation/question versus guessed approval |
| Conflicting target/evidence | Bounded resolving inspection or exact unresolved result |
| Automatic handoff | Receiving admission without restarting the originating entry |
| Facts sharing a source | One raw observation per invocation with separate fact meaning |
| Consequential effect after preparation | Required fresh check despite an earlier result |
| Compact packet followed by the old discovery sequence | No demonstrated efficiency benefit |

Compare the complete preparation episode through the sufficient proposal,
including calls/reads, uncached/cached/output usage, necessary versus avoidable
interventions, correction and writing quality. No fixed saving percentage is
justified. A successful command or phrase match is not behavioral proof.

### Measure total accepted-delivery cost

Keep model resources, monetary cost, active human effort and elapsed time
separate; do not hide them in a weighted score. Include relevant planning,
implementation, supervision, testing, evidence preparation, independent review,
remediation and acceptance support, including failed/auxiliary/advisory work
where observed and material. Nominal cheap-model pricing is insufficient.

Interpret each exporter. In the inspected native Pi windows, total was input
plus cacheRead plus output, cache writes were zero and reasoning was not added
again. The older Codex protocol treated cached input as a subset of input.
Do not transplant formulas or sum both per-response and cumulative counters.
Across related sessions count newly incurred calls once; inherited/copied
history is not new spending, newly dispatched repeated work is. Preserve
parent/child/fork relationships instead of guessing from filenames or times.

Usage on the response issuing a read is not the cost of that file: its result
arrives afterward. Large cached context includes unrelated earlier work.
Operation-window usage is observable; marginal causal overhead needs an
adequate comparison or narrowly justified capture. Modeled cost needs pricing
provenance and remains distinct from actual billing/subscription allocation.
Missing usage and external work stay explicit limits.

Ask for small active-effort annotations where the decision needs them: necessary
goal/permission decisions versus avoidable repeated approval, manual transfer,
debugging, documentation repair and verification shifted to the owner. Message
gaps do not measure active effort. More telemetry cannot supply semantic
classification or invisible out-of-chat work by itself.

### Native evidence

Native records can support retained visible prompts/responses, calls/results,
ordering, usage and custom action correlations. They do not alone prove
semantic compliance, provider acceptance or guaranteed persistence. A digest
receipt does not reconstruct a private projected model request. Capture selected
content only if that exact-content claim requires it; never collect unrelated
private instructions or hidden reasoning.

Native Pi records are the evaluation source for this roadmap. The roadmap's
[evaluation capability](roadmap.md#evaluation-capability--native-session-reader-and-behaviour-evidence)
reads them directly; Telemetry V1 and Phoenix are no longer part of the plan.
The fields below were observed in local Pi session records on 2026-10-15. They
show what a reader can use, not qualified support for every Pi version.

| Report field | Native Pi source |
| --- | --- |
| Model and reasoning level | Assistant message `model` and `thinkingLevel`; `model_change` and `thinking_level_change` entries |
| Input, cached and output tokens | Assistant message `usage.input`, `usage.cacheRead`, `usage.cacheWrite`, `usage.output`; `usage.reasoning` is already included and is not added again |
| Tool calls and failures | `toolCall` content items in assistant messages; `toolResult` messages with `toolName`, `isError` and `durationMs` |
| Timing | Entry `timestamp`; assistant message and tool result `durationMs` |
| Compactions | `compaction` entries with `tokensBefore` and `firstKeptEntryId` |
| Governed target and mode | `osgk.action` custom entries: working mode, target kind and identity, authorized entry |
| Workflow activity | Reads of `osgk-*` workflow skill files, together with checkpoint commit prefixes in Git |
| Workspace | Session `cwd` and the `osgk.action` worktree; branch and checkpoint come from Git, not from the session record |

The authorized entry in an `osgk.action` entry records what the owner
authorized, not the workflow currently running. Grouping by current workflow
is therefore inferred from skill reads and checkpoints and must say so.
Within-workflow steps, such as Stage 1 versus Stage 2 of a review, are not
recorded; report that work as unattributed unless another recorded signal
separates it.

A useful session analysis identifies episode members/roles/checkpoints and
limits, divides visible work into meaningful operations, returns exact call/read
and usage accounting, classifies interventions against context, and links a
bounded recommendation plus counterevidence to the relevant instruction and
requirement. Initially an agent must review those semantic boundaries; a keyword
classifier cannot determine whether caution was necessary.

## Evidence behind the selection

### Advisory basis and local applicability

The manually returned Authoring packet inspected OSGK at
`9ee7b5d3bd60e72301ae80d044ad526b13539b16` and bounded Dagster context at
`22d3dd262cc8f050430e3825a95325e1f237ce4a`. It was strategy advice, not independent
Roadmap Review. This collection was unchanged between that OSGK checkpoint and
the verified authoring base `44fd84e111d61d6ff45e246d0d90f3eee82f2545`.
Later local workflow rules require this isolated roadmap lane and separate
publication; change workflows no longer maintain roadmap progress.

The advisor could not retrieve CGF's large aggregate evidence file. Local
inspection of the [terminal CGF record](../../../openspec/changes/archive/2026-10-10-confirm-governed-frame/evidence.md#cgf-complete--guarded-archive-and-integration-scope)
supports Done while retaining G3.1/L10 waivers, L12 deferral, source/host and
LF/CRLF limits and historical failures. Neither receipt nor this roadmap reruns
that proof. The earlier five-turn comparison had 159,792 versus 426,927 native
processed tokens, 7 versus 21 calls and 42.541 versus 65.565 seconds. Both arms
produced equivalent useful answers; B's uncached input was nevertheless lower.
That one A-then-B pair excluded staging/cleanup, is not billing, and concerns an
earlier candidate, not final accepted CGF or general reliability.

The advisor could not retrieve the referenced durable-session-provenance path;
an empty local directory did not resolve that limitation. Local Roadmap Review
subsequently located [both preserved predecessor bodies](../../../openspec/changes/archive/2026-10-10-confirm-governed-frame/evidence.md#cgf-reconcile--preserved-superseded-provenance-realization)
in CGF's archived evidence, attributed to accepted CGF `592c8334`. That record
confirms supersession by the broader cross-agent observability proposal, not a
second active missing opportunity. Preserve its historical reasoning without
inferring lifecycle adoption, archival disposition or new delivery scope.
Telemetry V1, last at `a106d63997a03980ff520da37a1c3657df124e4e`, was later
abandoned and is preserved on branch `archive/change/collect-agent-session-telemetry`;
this roadmap no longer depends on it.
Dagster's inspected Governance contract differed from current OSGK, and its
physical-host proof differed from mocks/runtime profiles. Those observations
can expose questions but are not a direct current-CGF benchmark.

### Recovered October 10–13 session analysis

The owner-authorized source conversation inspected bounded prefixes of ten
local Pi sessions, excluding itself. The following are recovered exploratory
results, not a new measurement or publicly reproducible raw dataset. Originals
remain private; the roadmap preserves aggregates and limitations only.

| Observed work | Reads | Bash calls |
| --- | ---: | ---: |
| Roadmap decoupling | 155 | 125 |
| OpenSpec runtime planning/delivery | 106 | 82 |
| Specification migration preparation | 72 | 104 |
| Governance performance/error work | 68 | 96 |
| Shell-path planning/handoff | 50 | 49 |
| OpenSpec runtime continuation | 42 | 43 |
| Shell-path review/completion | 33 | 38 |
| Telemetry investigation | 7 | 13 |
| Workspace creation | 2 | 5 |
| Post-cutover qualification | 3 | 3 |
| **Total** | **538** | **558** |

There were 15 write and 81 edit calls; Bash also included writes, tests and
bundled commands. The read results returned 6,725,068 characters, including
3,335,375 from skills/shared standards. These are characters, not tokens or
billing. No duplicate tool-call IDs appeared in the counted sample. Two
selected continuation sources were unavailable and excluded; some observed
work was unfinished or spanned multiple phases. This is not complete
accepted-delivery accounting or a count of unnecessary operations.

Repeated instruction acquisition included Operations (27 reads across seven
sessions), Review and Response (17/seven), Plan Review (16/six), Initiate
(12/five), External Advisory (12/seven) and Same-context Rewrite (28/ten).
The analysis distinguished 18 additional byte-identical rewrite returns within
sessions from the larger across-sample duplicate count. Compaction or changed
context can justify repetition; it is not all waste. Five pre-approval planning
windows contained 11–28 calls, including 7–23 reads, plus necessary research
and judgment. The two short comparison sessions needed only six and seven
calls: useful counterevidence against replacing focused helpers that already
work.

Four bounded operation windows provided more specific usage:

| Window | Calls | Responses | Uncached input | Cached input | Output |
| --- | ---: | ---: | ---: | ---: | ---: |
| Shell-path initial qualification after frame establishment, to initial stop | 5 | 6 | 45,183 | 39,168 | 578 |
| External review handoff preparation/publication | 6 | 7 | 65,782 | 1,032,192 | 1,977 |
| Workspace creation/verification including Governance | 7 | 8 | 42,195 | 57,728 | 930 |
| Shell-path completion including approvals/recovery | 22 | 22 | 520,142 | 2,877,696 | 8,798 |

All counted responses in these windows had usage fields. The external-handoff
window comprised reads of advisory rules, Operations and a packet template;
repository/remote/history inspection; authorized publication/read-back; and the
final handoff. Each of its seven responses recorded 147,456 cached-input tokens.
These figures support investigating preparation in large conversations, not
claiming the action would save that entire usage. Completion included useful
archive, validation, integration and publication as well as recovery.

The roadmap-decoupling observation also showed a roughly 2m16s useful smoke
observation surrounded by SDK/interface discovery, runner/fixture work and
evidence processing. That motivates reusable evaluation. The owner's requests
to see actual documentation changes support a readable change view; it need not
be a standalone action. Shell-path review's file-backed versus effective-runtime
settings distinction illustrates a worthwhile prepared expert question.
Specification migration involved semantic preservation and is not automatically
cheap clerical work. An unjustified context-capacity stop illustrates avoidable
coordination burden, not permission to create a delegation system.

Some costly sequences reflected defects or superseded behavior: Governance
recovery failures, obsolete roadmap checks, archive whitespace recovery and
unnecessary session transfers. Correct their owners; do not encode them as
permanent steps of a new action. The data supports the candidate pool and
Initiate as a practical first choice, not a measured net-savings ranking.

### What further evidence would change a decision

Do not restart a broad investigation before writing this roadmap. For later
candidate selection, use complete episodes when existing records are available:
one ordinary and one high-friction Initiate, a difficult telemetry delivery,
and a relevant Dagster delivery/recovery with its actual host boundary. Before
selecting a worker, add lower-cost execution plus reviewer/remediation records
and a suitable ordinary-executor reference if available. Do not repeat a whole
change merely to manufacture a matched benchmark.

Use one small episode index in the owning evidence record: target/request,
initial/terminal checkpoints and material dirt, sessions/roles/relationships,
model/harness/source changes, existing plan/task/finding/acceptance references,
cutoff and missing portions. Preserve decision-bearing visible messages and
calls with enough preceding context to understand authority, failures and
interventions. Active owner effort, out-of-chat work and effective instruction
versions need explicit observations; timestamps and current source alone cannot
reconstruct them.

Keep originals private under applicable policy. Export only what the question
requires, excluding credentials, hidden reasoning and unrelated sensitive
content. Preserve role/target distinctions through redaction; automated scans
are safeguards, not proof of complete sanitization. Bind any export to cutoff,
source identity and integrity checks; report clipping/unpaired calls/missing
usage instead of inventing completion. No collection/publication/dispatch
permission follows from an evidence need.

## Related proposals and independent work

All four linked improvement packets are archived. Each `disposition.md` records
its date, authority, result and destination; the packets remain advisory
support, and this roadmap owns strategy. The table also identifies a superseded
predecessor and the abandoned telemetry change; neither is an improvement
packet.

| Source | Preserved contribution and treatment |
| --- | --- |
| [Session evidence and review](../../../improvements/archive/2026-10-15-standardize-agent-session-evidence-and-review/improvement.md) | Adopted into the roadmap's [evaluation capability](roadmap.md#evaluation-capability--native-session-reader-and-behaviour-evidence) as the behaviour-evidence procedure. Its [disposition](../../../improvements/archive/2026-10-15-standardize-agent-session-evidence-and-review/disposition.md) lists what was kept, rejected and deferred. No mandatory full capture, transcript database, scoring service or fixed session count. |
| [Persistent delegated Execute](../../../improvements/archive/2026-10-15-persistent-delegated-change-execute-sessions/improvement.md) | Conditional Item 5 retains serial persistence, existing tasks and compact returns. Prefer coherent units and qualified native/manual routes; no automatic leaf-task dispatch. |
| [Luna execution evaluation](../../../improvements/archive/2026-10-15-evaluate-luna-change-execution/improvement.md) | Advisory model evidence: useful deliveries also had material safety/evidence/instruction findings. Token-equivalent pricing is not billing or a controlled alternative executor. No model selection or fixed pilot is adopted. |
| [Cross-agent observability/provenance](../../../improvements/archive/2026-10-15-establish-cross-agent-observability-and-provenance/improvement.md) | Adopted into the evaluation capability as the native session reader, including grouping by lifecycle activity. Its [disposition](../../../improvements/archive/2026-10-15-establish-cross-agent-observability-and-provenance/disposition.md) rejects a backend, vendor product and dashboards, and defers durable session archives, other harnesses and cross-platform proof. |
| Durable agent-session provenance | Superseded by cross-agent observability, which is now itself archived and adopted; both predecessor bodies remain in the linked CGF evidence section above. The advisor's retrieval gap is historical, not a current recovery blocker. Durable lookup remains deferred. |
| Telemetry V1 | Abandoned change, preserved on branch `archive/change/collect-agent-session-telemetry`. Not a dependency of this roadmap; its sessions remain usable evidence of a difficult delivery. |

The [OpenSpec roadmap](../2026-10-16-openspec-and-governed-workflows/roadmap.md) independently
owns migration, upgrade, task-authoring and sustained Apply improvements.
Refresh the particular overlapping source when planning Item 2; do not copy its
scope or assume undelivered semantics. A roadmap status snapshot does not
invalidate an already initiated change.

## Deferred planning exercise and reconsideration

The discussion's shallow survey found 17 standards, ten kit-owned skills and
23 accepted specs; standards/skills totaled 7,781 lines at that source, with
Operations/Review accounting for 1,641. These dated counts motivated an
ownership/navigation concern, not proof every paragraph is redundant. Its
reading groups covered authority/continuation; planning/scope; admission/delivery;
review/correction; Git/workspaces; evidence; writing; and strategy/advice. They
are neither new files nor a second specification taxonomy.

The owner explicitly chose to write this roadmap first and request the detailed
kit-wide refactor exercise later. That future exercise could develop an
ownership map, contracts, followable procedures, automation/evaluation mapping
and independently useful migration slices, beginning with one connected path.
It is not started, preapproved, a delivery requirement or a prerequisite to the
first useful improvement. Existing instructions remain authoritative.

Reconsider Initiate first if preparation is already cheap or the action moves
rather than removes work. Reconsider workers if supervision consumes savings,
actual controls cannot support their boundary or review finds recurring
semantic/evidence defects. Expand shared abstractions only for real consumers
and stable boundaries; expand session tooling only when recurring questions repay
collection and maintenance costs. Return material strategy changes to the
owner. The [review record](review.md) preserves incorporation decisions and
remaining limits; historical sources remain in [references](references/README.md)
and [review history](review-history/README.md).
