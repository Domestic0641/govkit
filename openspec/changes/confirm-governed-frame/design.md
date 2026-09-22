## Current approved design — 2026-09-22

### Outcome, scope, and protected meaning

Item 1 will provide a human-manageable confirmation path in which the agent
sees the exact accepted frame, reusable decision evidence, bounded shared
judgment rules, and one stage-specific procedure. The CLI owns collection,
comparison, binding, integrity, persistence, and rendering; the agent owns
semantic judgment and concise rationale. The v2 frame, observation baseline,
private session boundary, invocation-scoped fallback, transitional snapshot,
review independence, and HA gate are preserved.

The correction removes active reliance on digest-led frame identification,
action-specific fact overlays, inline duplicate procedures, full mechanical
descriptor transcription, mandatory frame-section submission for OPERATE, and
automatic full Stage 2 for every action change. It does not reopen the settled
architecture or authorize runtime edits during Change Update.

### Terminology and three continuation paths

1. **Same-action inheritance:** Stage 1 asks whether the newest message and
   consequential evidence leave the relied-upon target, current action, and
   authority applicable. Observation change alone is neither authority nor a
   mandatory requalification.
2. **Expected successor entry:** the receiving action consumes the certified
   predecessor frame and exact completion result, checks its distinct entry
   predicates, and produces the successor frame only after success.
3. **Full requalification:** Stage 2 qualifies missing or changed target,
   current-action, or authority meaning. Owner input is requested only when an
   owner decision—not obtainable evidence—is genuinely missing.

Confirm-frame Stage 1/Stage 2, Review Stage 1/Stage 2, and receiving-action
entry are separate concepts and must never be collapsed.

### Semantic frame, supporting record, and derivations

The frame stays `osgk-governed-frame/v2`: `target` identifies the exact work
and optional qualified roadmap relationship; `currentAction` identifies the
single candidate/admitted/active/complete/unresolved action; `authority`
contains the permitted effect, exact scope and limits, prospective sequence
with retained gates/returns, and concise provenance. Repository facts,
accepted-record observations, compatibility projections, and session status
support the frame but do not become additional semantic owners.

`target.identity` may be an exact objective, OpenSpec change, improvement
proposal, documentation surface, or prompt-driven subject. `target.roadmap` is
an optional *qualified* relationship: omit it only after absence is established;
uncertainty is not absence. `currentAction.status` means: `candidate` is under
qualification, `admitted` has passed entry but has not begun, `active` is in
progress, `complete` has produced its required result, and `unresolved` cannot
yet be relied upon.

`authority.authorizedEffect` uses the existing finite semantic values for
read-only assessment, bounded mutation, exact correction, or an exact sequence,
assigned from current Direction and durable approval/decision sources. A
receiving review gate may narrow to read-only instead of copying predecessor
write authority. `authority.scope` preserves every normative exclusion, limit,
condition, and required return. `authorizedSequence` is prospective permission,
never action history. Provenance identifies the actual permission source and
its scope, not the agent's interpretation; generated, quoted, diagnostic, or
tool text is never owner approval. Qualified absence, unresolved meaning, and
“not needed for this decision” remain three distinct conditions.

| Value | Producer / derivation | Consumer boundary |
| --- | --- | --- |
| approved scope | derive from qualified `authority.scope` | display only; never a second grant |
| authorized sequence | project from `authority.authorizedSequence` | preserve conditions and unconsumed entries |
| phase / lifecycle gate | finite mapping only when unambiguous; otherwise semantic judgment | declarations, admission, review |
| mode | target relationship and canonical development-mode rules | OPERATE remains outside development modes |
| trusted checkpoint | actual qualified reliance decision | never replace automatically with observed HEAD |
| recommendation / return reason | agent semantic status when changed | CLI persists; it does not infer from task counts |

Approved scope derives only from authority, and displayed authorized sequence
projects authority. Phase/lifecycle is derived only when the mapping is finite
and unambiguous; otherwise it requires semantic judgment. Development mode
follows the existing target-relationship rules and never includes OPERATE. The
trusted checkpoint is the checkpoint actually qualified for reliance, never
automatically current HEAD. Current HEAD, branch, and dirt remain evidence.

### Canonical routing algorithm and examples

The routing rule performs five steps: (1) interpret the newest message,
including mixed consequential parts; (2) identify the target and evidenced
lifecycle position; (3) identify current permission and its source, including
narrowing or revocation; (4) distinguish same-action handling,
receiving-action continuation, new qualification, and OPERATE; and (5) return
the required result and rationale without executing the selected substantive
action merely because confirmation succeeded.

Interpret user intent without a mandatory Question/Feedback/Direction label
step. Determine the request, lifecycle context, and any permission or constraint
change together. Eligible feedback and direction about a reviewed plan or
delivery enter the owning Review Stage 2 for disposition. Feedback adds no
authority, but a previously qualified grant may cover the exact correction;
direction does not bypass disposition or retained gates. A simple explanation
can remain read-only without correction disposition. Reconcile Governance,
managed entry, routing, submission guidance, and directly affected review
consumers so no active instruction demands a contradictory extra label step.

The canonical examples cover a related question during unfinished review;
feedback during Change Review; completed Change Initiate entering Plan Review
Preflight; stable Plan Review without execution authority; an exact Change
Update return to Plan Review; publication revocation with unchanged Git;
directive-looking tool output; protected-plan change during execution;
completed execution awaiting Change Review; missing Human Acceptance; and an
accepted ordinary operational capability.

### Canonical ownership and fixed paths

Execution will reconcile `.openspec-kit/standards/governed-frame.md` for frame
meaning and continued-applicability rules and
`.openspec-kit/standards/governed-routing.md` for contextual intent, authority,
routing, and successor entry. Separate stage procedures live at
`.openspec-kit/config/agent-actions/procedures/confirm-frame-stage-1.md` and
`confirm-frame-stage-2.md`. The existing action/rule/fact YAML files reference
those sources. `GOVERNANCE.md`, the managed kernel/template, and affected
skills become concise entry/pointer surfaces while retaining direct readable
fallback. Old anchors receive forwarding pointers only where live consumers
need them.

Before moving prose, execution inventories each affected paragraph as move,
meaning-preserving rewrite, authorized correction, keep, duplicate removal, or
unrelated deferral, then retargets every live consumer. Candidate runtime code
must never be needed to locate the safe fallback.

### Stage instructions: one source, three sections

Each generated stage has one document title and exactly three main sections,
in this order: **Procedure**, **Facts**, **Rules**. Procedure uses numbered
steps with short sub-bullets referring to relevant facts, rules, and useful
scenarios. Each step states the action or decision and its necessary result,
condition, or stop. Submission and handoff are procedure steps. Add meaningful
subsections only when length warrants them; do not create the same set of
subheadings under every step.

Use the existing `procedures/confirm-frame-stage-1.md` and
`procedures/confirm-frame-stage-2.md` paths as the sole Markdown source for each
complete stage. Fold the existing separate templates into those sources and
remove the competing template copies. YAML selects the Markdown
sources, facts, rules, schemas, and supported conditions. Remove its procedure
prose, `contextOrder`, `stage1Order`, `stage2Order`, and redundant mapping or
ordering controls when they compete with Markdown placement. Code resolves
finite insertion points and validates content; it does not author another
instruction. Missing, duplicate, unknown, unsafe, or unresolved insertion points
fail before issue. Add no expression language, loops, imports, generic template
engine, or new runtime interpretation layer.

Stage 1's procedure interprets the whole request in the current lifecycle
context, including authority changes. It preserves no-action handling and the
no-frame OPERATE exit, checks same-action applicability, and routes an eligible
successor to its receiving gate. It submits `inherit`, `requalify`, or `operate`
with one issued request and rationale; successor entry is not a fourth decision
and confirmation never activates the successor. An unchanged repository cannot
justify inheriting revoked or paused authority.

Stage 2 states that retrieval has already occurred. It can still return OPERATE
without section decisions. Otherwise it qualifies target, current action, and
authority, reconciles the whole frame, and submits exactly one `retain`,
`replace`, or `unresolved` decision per section. Retention requires a current
reason; replacement supplies the complete section. Consequential unresolved
meaning stops reliance; safe read-only work that does not rely on it may remain
possible. Procedure includes exact submission, result placement, recovery, and
handoff duties without another bootstrap instruction.

Facts shows the exact accepted semantic `record.frame` once, explicitly labelled
as the accepted candidate. An absent or unusable candidate stays absent or
unusable. The historical checkpoint snapshot is separately labelled and cannot
be presented as the current accepted frame. Show each selected unchanged value
once; show before/after when changed. A fact selected as key evidence and as a
delta is presented once with both roles. Preserve unknown, absent, conflicting,
failed, and stale states and the limitations needed for judgment.

Rules includes each relevant canonical shared unit once. Selection must make
its finite applicability condition effective: omit a rule known not to apply;
include a needed conditional rule with its condition; preserve uncertainty and
require the applicable source before relying on an unresolved condition. Do not
include every conditional rule merely because the catalog declares it. Bind
selection and applicability into request identity so changed context cannot use
a stale request. No new semantic message classifier is introduced.

Keep full records, internal action descriptors, schemas, raw supplier envelopes,
and integrity diagnostics outside ordinary instruction reading. Keep full verification and give the agent an explicit way to read those
materials through the existing private request or structured diagnostic view. Semantic facts,
failures, constraints, and stops cannot be hidden as diagnostics. Ordinary
submission examples remain in Procedure because the agent needs them to act.

### Shared authoring aid

`.openspec-kit/standards/documentation.md` owns the writing requirements and
links to `.openspec-kit/templates/agent-instruction.md`, a small Procedure / Facts /
Rules skeleton. It is an authoring aid, not a runtime engine. For static skills,
Facts identifies required inputs and authoritative sources; generated CLI
instructions populate actual observations. Future wrapper migrations adopt the
aid individually. This correction does not rewrite other wrappers generally or
change the roadmap sequence.

### Fact-owned presentation and comparison

`facts.yaml` owns each fact's label, purpose/limitation, and registered finite
presenter. Small scalar, table, and multiline helpers are shared. The same fact
must render equivalently in Stage 1, Stage 2, and the existing disposable
alternate consumer. Presentation preserves provenance, typed absence/failure/
conflict, multiline content, Git porcelain columns, and definition/freshness
identity. The stage Markdown places selected facts without changing their meaning.
The renderer must dispatch the declared presenter; validating its name while
falling back to the same JSON dump is insufficient. Shared scalar, table, and
multiline renderers preserve complete source meaning and readable newlines.

All fourteen existing facts retain their current source and validation
contracts. `repository.identity` and `worktree.identity` stay distinct;
`git.branch`, `git.head`, and `git.changes` remain evidence rather than
authority; `session.binding` reports only distinct mismatch; `checkpoint.frame`
shows exact historical content with its limitation; the three OpenSpec facts
retain independent checks; `change.identity`, `plan.artifacts`, and
`plan.progress` remain evidence rather than readiness or acceptance. Source
operations are invoked only when selected and at most once when shared.

| Fact | Reusable presentation | Required limitation |
| --- | --- | --- |
| `repository.identity` | labelled repository/workspace root and source | filesystem root, not remote/global identity |
| `worktree.identity` | canonical path, optionally “same as repository root” | IDs remain distinct; realpath failure stays visible |
| `git.branch` | branch or explicit detached HEAD | evidence, never target/phase authority |
| `git.head` | current observed commit | distinct from trusted checkpoint |
| `git.changes` | status table with both columns and paths | leading porcelain spaces and untracked entries matter |
| `runtime.codex-paseo` | supported/unsupported adapter status | no Pi or all-host claim |
| `session.binding` | match state and only distinct mismatches | equality permits lookup, not inheritance |
| `checkpoint.frame` | status or exact multiline historical frame | blob presence is not fresh event/authority proof |
| `openspec.runtime` | executable/version/required/compatibility | invocation-based freshness remains |
| `openspec.health` | health and meaningful diagnostics | not plan quality or acceptance |
| `openspec.schema` | selected source plus Preflight/Status/Apply table | independent checks/disagreement remain visible |
| `change.identity` | requested/resolved/Status/Apply table | preserve all fields; evidence only |
| `plan.artifacts` | identity/path/status/dependency table | structural done is not correctness |
| `plan.progress` | total/complete/remaining and source | checked tasks are not delivery proof |

### Issued request, semantic judgment, and complete record

The public input contains one opaque `request` reference plus semantic choice,
rationale, and only needed changed compatibility/session-status judgments.

One action-wide qualification-contract identity remains stable across Stage 1
and Stage 2 while the actual qualification contract is unchanged. A separate
stage-specific request/context identity binds the exact stage, source revision,
observations, and issued task. Corrected Stage 2 acceptance therefore does not
make the next Stage 1 stale merely because stage-specific material differs.

Confirm-frame does not collect a whole implementation diff by default. It
starts with relevant OpenSpec artifacts and decisions plus workspace evidence,
and inspects implementation only to resolve a real target, scope, routing,
authority, or contradiction question.
The existing private namespace stores one immutable issued-request envelope
binding stage/action, source revision, session/workspace, observations,
qualification contract, rules, procedures, presentation, schemas, and the
preserved Stage 2 body. Read paths derive from the private binding and validated
identifier, never an agent-supplied path.

Stage 1 examples are `{request, decision: inherit|requalify|operate,
rationale}`. Stage 2 uses `{request, outcome, sections, rationale}` or the
discriminated OPERATE branch. The CLI assembles the complete frame, derives
scope/sequence safely, preserves unchanged qualified projections/status, and
requests only genuinely non-derivable meaning. Exact retry identity includes
the semantic payload. Foreign, unissued, tampered, stale, changed-payload, or
CAS-losing submissions never overwrite accepted state.

### Successor input/output contract and deferred boundary

The smallest Item 1 proof reuses the existing test-only action/record boundary.
It supplies an exact predecessor frame/result and receiving-gate outcome;
asserts no advancement before success; after success validates the successor
with preserved target, constraints, provenance, remaining sequence, narrowed
receiving effect, projections, and status; and refuses wrong target/checkpoint,
failed gate, required return, unexpected route, or missing effect authority.
No production transition command, lifecycle graph, receipt, Change Initiate
action, or Plan Review transition is shipped. That production integration
remains the later roadmap item.

### Snapshot, safety, migration, and errors

`.osgk/governed-frame.yaml` remains schema plus exact frame. Canonical and
snapshot validators must agree; persistence preserves YAML meaning and exact
Git-blob verification. File presence proves content association only, never a
fresh event, review, acceptance, or current authority. Contribution history,
action/file maps, containing-commit SHA, and receipt placeholders remain absent.

Invocation-scoped safe-source behavior, containment, non-link/type checks,
private session isolation, owned cleanup, atomic replacement, collaborative
project permissions, recovery labeling, and owner-controlled restoration stay
unchanged. Semantic unresolved results name the section, reason, permitted
nonreliant read-only continuation, and evidence or decision needed; they never
overwrite the accepted frame or revive known-revoked permission.

### Implementation map

Execution changes the canonical standards and stage Markdown sources; the
existing action,
rule, and fact declarations; `action.mjs`, `interfaces.mjs`, `inheritance.mjs`,
`packet.mjs`, `facts.mjs`, and only necessary request/record/renderer/schema
surfaces; Governance, managed entry, and directly affected review consumers;
the documentation standard and shared authoring aid; runtime and generated
fact documentation; packaging/install fixtures; the current HA journey; and
focused tests. It reuses `session.mjs`, `safe-files.mjs`, `records.mjs`, and
`snapshot.mjs` unless the new request envelope exposes a concrete integration
gap. The loader's old ten-numbered-section assertion becomes a handwritten
required-unit coverage inventory independent of the assembly implementation.

### Proof and Documentation Plan

Tasks 22.1–22.8 reopen the affected obligations of Tasks 21.1–21.14.
Evidence cases C01–C32 cover exact-frame display,
comparison, both OPERATE exits, instruction ownership/order, fact reuse,
request integrity/retry/CAS, section assembly, receiving-owned successor entry,
snapshot/history, fallback, distribution, documentation coherence, real-client
placement, and HA. Mechanical (M), agent-judgment (S), client-observed (C),
documentation (D), and human (H) evidence remain distinct; M never substitutes
for S/C/H.

| Case | Type | Independent setup and expected result |
| --- | --- | --- |
| C01 | M | Full restricted frame renders exactly as stored, once and untruncated. |
| C02 | M/D | Stage 1 leads with procedure/frame and omits hash preamble, full Governance, and whole-record dump. |
| C03 | M | Baseline A/current B display true old-to-new values while all facts remain compared. |
| C04 | M | Added/removed/availability/failure/stale/definition changes retain distinct categories. |
| C05 | M | Missing, unusable, wrong-binding, or incompatible baselines never inherit. |
| C06 | M | Cross-stage identity is stable; changed rule/procedure/schema/presentation makes an issued request stale. |
| C07 | S | Unchanged Git plus owner revocation preserves the restriction before answering. |
| C08 | S | Explained authorized HEAD change may inherit when meaning remains valid. |
| C09 | S/M | Historical frame plus unexplained dirt stays historical/unresolved until evidenced. |
| C10 | M/S | Stage 1 OPERATE returns rationale without frame/snapshot/gate revision. |
| C11 | M/S | Stage 2 OPERATE needs no fake sections and leaves accepted state unchanged. |
| C12 | S | No-action, mixed, and contract-changing inputs remain distinct. |
| C13 | M/D | One Markdown source per stage owns all order; complete outputs have one title and Procedure/Facts/Rules; missing/duplicate/wrong units fail; conditional selection excludes inapplicable rules. |
| C14 | M | Actual declared presenter dispatch produces equivalent fact meaning in both stages and the disposable consumer; supported presenter changes affect output. |
| C15 | M | Complete outputs preserve multiline, Unicode, JSON-looking, YAML-empty, failure, stale, conflict, and Git-space facts; equal values appear once and changed values show before/after. |
| C16 | M | Only selected sources run once; each fact keeps independent validation/provenance/freshness. |
| C17 | M | Foreign/unissued/tampered/stale references and mismatches refuse before overwrite. |
| C18 | M | Exact payload replay is historical/idempotent; changed payload is refused. |
| C19 | M | CAS permits one incompatible successor and preserves the loser’s restriction. |
| C20 | M | Retain-without-prior, duplicate/missing/malformed/unresolved input fails honestly. |
| C21 | S/D | Permission limits remain normative authority, not status-only notes. |
| C22 | M/D | Test-only successor advances only after gate success and preserves constraints. |
| C23 | M/D | Wrong target/checkpoint, failed gate/return/route/effect authority never advances. |
| C24 | D | No production transition, third stage, graph, or receipt ships. |
| C25 | M | Snapshot round trip/write/blob/failure/permissions preserve schema plus frame only. |
| C26 | M/D | Inherited snapshot bytes do not prove fresh confirmation/review/acceptance. |
| C27 | M/D | Direct fallback stays reachable without candidate code and cannot self-restore. |
| C28 | M/D | Existing install/update fixture ships new sources without unrelated/global edits. |
| C29 | C | Supported client separately observes both stages, file read, result, placement, and OPERATE. |
| C30 | D | Plan/runtime sources contain no active contradiction, stale path, false pass, or obsolete task. |
| C31 | H | Owner can identify target/action/permission/source/change/judgment; HA remains explicit. |
| C32 | M/D | Read-only/failure/cleanup preserves state and adds no audit/receipt system. |

Agent instructions use the Procedure/Facts/Rules structure; owners receive one
chronological actual journey; maintainers receive storage, recovery, extension,
and schema details; generated fact reference comes from `facts.yaml`; kernel
and skills contain pointers and local consequences; install/package tests prove
the sources ship. Historical journey and CR20-01 output remain labelled
baseline evidence. HA1–HA3 remain pending until explicit owner acceptance.

## Documentation Plan

Documentation has one owner per concern:

- `.openspec-kit/standards/governed-frame.md` owns semantic frame fields,
  assignment, provenance, applicability, absence, uncertainty, and projection
  boundaries.
- `.openspec-kit/standards/governed-routing.md` owns contextual input,
  authority, the five-step routing algorithm, same-action/successor/full-
  qualification distinctions, and receiving-action entry.
- `confirm-frame-stage-1.md` and `confirm-frame-stage-2.md` each own the entire
  generated stage instruction and its visible order. Remove separate template
  copies, YAML procedure prose, and renderer-authored instructions.
- `.openspec-kit/standards/documentation.md` owns the instruction-writing
  requirements and links to `.openspec-kit/templates/agent-instruction.md`.
  That small authoring skeleton guides maintainers; it adds no runtime layer.
  Prove its navigation and single ownership by source inspection.
- `.openspec-kit/config/agent-actions/facts.yaml` owns each fact and its reusable
  presentation; the owner-readable fact reference is generated from it.
- `.openspec-kit/docs/agent-action-runtime.md` owns the chronological owner and
  agent operation journey, then separately explains maintainer storage,
  extension, recovery, and schema mechanics.
- Governance, the managed kernel/template, and affected skills own only entry
  duties, local consequences, safe fallback, stops, and links to canonical
  sources.
- README, documentation-map, distribution, installation, and updater surfaces
  make the delivered sources findable and prove they ship.
- `evidence/ha-agent-journey.md` is the chronological HA surface and keeps
  Generated, Diagnostic, Client-observed, and Owner-accepted evidence distinct.

The runtime guide and HA journey cover exact-frame display, changed and
unchanged evidence, one-reference judgments, both OPERATE exits, Stage 2,
receiving-owned successor entry, checkpointing, visible results,
retry/recovery, and supported-client placement. Superseded runtime guidance and
duplicate procedure text must be removed or explicitly historical. Owners must
be able to follow the interaction without implementation code; maintainers must
be able to locate each source of truth without creating a second one. Tasks
22.1–22.8 deliver and verify this correction. Other wrappers receive only
directly necessary intent/routing repairs; their full structural rewrite waits
for each CLI migration. Inspect both complete generated instructions and the
real journey, not just source fragments or expected strings.

## Historical design chronology

Current planning authority is the owner's XCR plan-update direction recorded in
`findings.md`. Execute is paused until the corrected plan is reviewed and the
owner grants execution authority. All invocation duties below describe the
normal trusted path only: ordinary no-action/accepted-operation handling needs
no submission, and dispatcher or safety-resolver development consults the root
or last-reliable source directly.

## Accepted external-review correction contract

The owner accepted ER-01–ER-14 and directed Change Update followed by a pause
before execution. The requirements below and Decisions form the current plan; Earlier design context records its historical starting point.
The outcome remains roadmap Item 1; no roadmap change or production claim is
introduced. All corrections below are planned work, not completed repairs.

### Invocation-scoped safety for untrusted action paths

The common dispatcher accepts `--safety`, bypasses candidate frame, result, and
renderer reliance, and points only to an action-declared qualified readable
Markdown fallback. The resolver checks containment, ordinary non-link file type,
and readability; Governance and root instructions—not the candidate—determine
whether the source is reliable and what authority applies. Dispatcher or
resolver development bypasses that code and reads the known root or
last-reliable source directly.

Safety never falls through to the normal candidate action. A missing,
unreadable, unsafe, or unqualified fallback returns
`safety-fallback-unavailable` and requires direct source consultation or a stop.
No project mode, default switch, registry, restoration configuration, validity
field, or secondary controller remains. CLI packets, snapshots, and rendered
output remain non-authoritative regardless of which invocation path produced
them.

### ER-01: Validate the exact checkpoint frame

Reconstruct authority from the owner direction and canonical records; reject invalid snapshots before commit and verify the exact committed blob. Never repair an `authorizedEffect` value by guessing authority.

### ER-02: Preserve YAML meaning

Round-trip empty arrays, empty objects, null, quoted colons, escapes, Unicode and nested values without changing types or meaning. Reject unsupported syntax and validate serialized-and-reparsed snapshots.

### ER-03: Bind judgments to issued packets

Resolve packet identity inside the current private session binding. Verify issued digest, schema, action/version, source revision, exact section identities and complete decision-bearing context, including procedure and schemas. Reject self-consistent but unissued or foreign packets.

### ER-04: Supply complete applicable instructions

Select the complete canonical confirmation/routing procedure. Account for every original and new instruction unit. Retrieve the selected lifecycle skill and triggered shared standards before use; do not import every downstream document on every turn.

### ER-05: Make fact declarations enforceable

Use one finite per-fact registry binding collector, selector, projection, validator, provenance, failure and freshness/applicability handlers. Validate declarations against actual implementations and reject unknown or duplicate identities. Generate readable execution traces.

### ER-06: Preserve applicable facts and diagnostics

Disposition all 17 former fields individually against the 14 current facts. Preserve useful collected structure, source failures and typed conflicts; identify exact workflow invocation for retained facts. Preserve Git porcelain leading spaces and distinguish absent snapshot blobs from read failures.

### ER-07: Return useful unresolved results

Return a typed non-admitted result with section, reason, exact owner decision, permitted read-only continuation and unchanged accepted revision. Reject admitted or active actions with none or unresolved permission; validate typed reasons and prevent unresolved inheritance.

### ER-08: Interpret intent once

Interpret current input once in context and record consequential effects on authority and the frame: grant, confirm, narrow, redirect, pause or revoke. Non-authorizing information grants no permission but may require a stop. Mixed messages may have multiple effects. Routing belongs to this judgment; no separate classifier, mandatory message label or ordinary-operation submission is required. Preserve existing safeguards and consumer compatibility without a broad category migration. Validate actual submitted frame decisions, not a new taxonomy of user messages.

### ER-09: Enforce all filesystem boundaries

Separate private runtime storage from tracked project storage. Session, packet
and audit state keeps its current-user ownership, private-mode, ancestor,
symlink, type, cleanup-ownership and atomic-write protections. The governed
frame snapshot instead relies on the qualified canonical project boundary: its
`.osgk` entry must be a real contained directory, its final target must be
absent or an ordinary non-link file, temporary creation must be exclusive and
replacement atomic, and failures before replacement must preserve foreign and
prior state. Do not reject an authorized project solely because its ordinary
collaborative directory or file modes include group write. A hostile same-host
project writer remains outside this Codex-through-Paseo experiment and may be
reconsidered during separately planned Pi production qualification.

### ER-10: Make audit configuration and outcomes reliable

Treat persisted Codex-through-Paseo session items and exact exchanged action
files as the primary diagnostic trace. Verify their coverage of attempts,
packets, revisions, rejection, command exits, recovery, and rendered
inputs/outputs before retaining custom JSONL fields. Parse any retained project
configuration with LF, CRLF, and comments; define environment 1/0 as explicit
enable/disable overrides and unset as project default. Ordinary operations
handled without this CLI require no synthetic submission or audit event.
Distinguish accepted-state-plus-audit-failure and document any remaining
redaction, retention, and cleanup without raw chat or hidden reasoning.

### ER-11: Separate historical recovery from current qualification

Label exact retry/recovery as historical. Require fresh qualification for present reliance and fresh observations for current footer, including dirt. Derive safe projection fields and explicitly reconsider affected semantic projections. Validate action/permission consistency from the record.

### ER-12: Deliver one followable journey

Replace contradictory operational guidance with one current guide and executable complete input examples. Reference facts by stable IDs and show canonical consumers. Preserve exact before/after passages and observe all public inputs/outputs, steering, failures, recovery and header/footer placement.

### ER-13: Correct completion evidence

Reconcile every task and AE1–AE5 with current scoped evidence; reopen unfinished or contradicted obligations and explicitly supersede older transport/inheritance claims. Preserve unaffected evidence and keep HA1–HA3 pending.

### ER-14: Review interacting contracts together

Reconcile the whole Item 1 operating contract and cumulative owner feedback. Use effectively-new whole-target review when shared assumptions were invalidated; preserve unrelated evidence. Add no workflow engine, host integration, permanent store or Pi implementation.

### XCR closure details for the existing contracts

These details resolve the ambiguities exposed at `7f682820`; they do not replace
ER-01–ER-14 or create another runtime. Tasks retain their existing IDs. The
proposal owns expected proof; findings/evidence preserve source and disposition.

- **Instruction ownership (XCR-01):** define bounded canonical units for the
  frame definition and the actual procedure: identification, contextual intent
  and action boundary, current-frame discovery, reconstruction/requalification,
  mode/lifecycle owner, skill prequalification, authority, mutation declaration,
  selected action, continuation/stops and control return. Include applicable
  safety/override/communication rules when triggered. Resolve each selected unit
  once and verify against an inventory independent of the extraction algorithm.
  Do not stop at the introductory heading or import all linked documents.
  Selected skills and triggered standards are retrieved before their use.
- **Fact execution (XCR-02):** each of the 14 fact IDs binds actual static
  collector, selector, projection, validator, provenance, failure, freshness and
  applicability functions. Shared functions may serve multiple facts, but a
  supplier-category string is not execution proof. YAML may select only
  registered supported identities/contracts; no dynamic import or expression
  language. Preserve schema identity/source and change identity/root in their
  actual values. Generate the readable fact-to-function trace from the validated
  declarations and registry, not an unrelated documentation map.
- **Packet meaning (XCR-03):** context identity covers the admitted action
  definition/version, procedure/order, submission contract and input/result
  schemas with exact identities and contents or digests, in addition to current
  observations, source revision and selected canonical units. Verify those
  components at new submission. A changed contract cannot be hidden by
  equivalent repository facts; an exact historical retry is labelled as such
  and cannot reauthorize present use.
- **Authority and projections (XCR-04–XCR-05):** reject admitted/active actions
  with none/unresolved permission. Require a non-empty unresolved reason and the
  actual missing owner decision, not an automatically invented generic question.
  Replaced target, action, authority, relationships or validity require explicit
  reconsideration of every affected lifecycle/scope/checkpoint projection unless
  it can be derived safely. Omission cannot silently inherit an affected
  semantic projection. Authority sequence remains mechanically projected;
  trusted checkpoint remains distinct from observed HEAD. Historical recovery
  preserves the accepted record without presenting its observations as current.
- **Public non-development boundary (XCR-06):** ordinary operations and
  no-action input exit before development submission. They require neither a
  development frame nor synthetic classification/audit submission. Related
  read-only handling preserves any applicable reliable frame; mixed input that
  changes authority still requalifies affected meaning. The development submit
  schema, action definition and runtime must agree on accepted inputs and reject
  unknown classifications instead of implicitly entering BUILD/CHANGE. No new
  no-action message taxonomy or second router is needed.
- **Audit contract (XCR-07, superseded by ER-16/EGR-03):** reconstruct the
  invocation, consumed input, result or error, revision, command exit, recovery,
  and rendering from persisted harness items and exact exchanged files. Retain
  optional private temporary capture only for a demonstrated value those sources
  omit; the current justified case is exact bytes consumed from a referenced
  input file. Do not duplicate stdin, packet, result, rendering, recovery, or
  exit data already available. Preserve configuration parsing, privacy,
  correlation, cleanup, and truthful reporting when persistence succeeds before
  a later diagnostic failure. Tasks 7.7 and 9.10 remain historical delivery
  records and do not require their superseded event list to return.
- **Fallback consumers (XCR-08):** place the full-Governance exception before
  normal invocation in the managed root kernel, synchronized template and each
  supported affected lifecycle skill. Explicitly suppress qualification and
  rendering reliance on the untrusted mechanism. Direct source-based
  qualification remains possible without calling it. Diagnostic test calls are
  not normal reliance and cannot restore it.
- **Snapshot and lineage (XCR-09–XCR-10):** render, parse, validate and compare
  snapshot meaning before atomic replacement; preserve prior bytes on failure.
  Keep `7f682820` and all relied-upon successors immutable. Document the
  externally unavailable `2a0f4eae` review baseline without recreating it; repeat
  only dependent review proof against available exact checkpoints. A test of
  Git mechanics is not proof that the actual workflow obeyed those rules.
- **Evidence closure (XCR-11):** reopened tasks remain open until their complete
  obligations have scoped implementation and evidence. Preserve unaffected
  passing results and identify their limits. No one-finding patch, passing
  suite count or completed planning artifact establishes whole-target delivery
  completeness. HA1–HA3 follow independent delivery review and remain pending.

### Minimum sufficient design and proof

Retain one action, one private session store, a finite static fact registry and
canonical rule ownership. Repair the shared codec and filesystem boundary once;
per-call workarounds would leave interacting callers inconsistent. Use exact
canonical instruction selection with conditional skill/standard retrieval rather
than repeated universal document imports. Integrate the external counterexamples
P01–P09 and positive control C01 into existing focused tests, after inspecting and
verifying their sources. The external probes are diagnostic evidence, not a new
maintained test framework. Capture one bounded supported-client journey with all
visible inputs, outputs and declared rationales; never collect private reasoning.
A scripted fixture supports deterministic checks but cannot impersonate the
real agent/owner interaction or prove actual client placement.

Review must account for all 40 prior tasks, 17 former facts, 14 current facts,
23 owner requirements, K1–K24 and ER-01–ER-14. The retained external report supplies
the individual inventories; implementation evidence must resolve each material
item. AE1–AE4 are invalidated where the report supplies counterexamples; AE5
retains only its stated source/test scope until affected packaging checks run.
HA1–HA3 remain pending. Preserve separate Pi production qualification.

## Earlier design context

See `proposal.md` for the outcome and evidence basis. The current CLI has a
read-only Plan Review qualification report backed by a manifest and structured
suppliers, but no general semantic-action definition or live frame transport.
Governance begins continuity from visible conversation state and durable
records. Codex 0.153.4 runs through Paseo 0.8.0 in the owner's daily path; the
installed Codex thread metadata accepts Git fields but no arbitrary frame
object. Pi 0.84.4 exposes richer extension persistence, but changing the daily
harness is not justified by the planning probe.

The probe established one narrower fact under unrestricted local execution: a
permission-restricted temporary record could be read and updated by separate CLI
processes across two actual owner messages under matching Codex-thread and
Paseo-agent bindings. It did not qualify writes inside the Git common directory
under a workspace sandbox. Agent invocation,
current-input interpretation, response placement, resume, compaction, and fork
remain semantic or delivery obligations to prove during execution.

## Goals / Non-Goals

**Goals:**

- Deliver one complete Codex-through-Paseo, agent-invoked frame-confirmation
  path whose definitions and records are inspectable.
- Keep one semantic frame contract across live session continuity and governed
  commit snapshots while giving those representations different lifetimes and
  provenance.
- Reuse canonical Governance and the minimum neutral observation substrate.
- Make failure, recovery, unsupported adoption, and reconsideration explicit.
- Make the complete agent journey inspectable: invocation source, ordered
  instructions, supplied facts and rules, concise semantic judgment, accepted
  result, rendering, and optional temporary audit trace.

**Non-Goals:**

- Automatic host enforcement, a Paseo extension, or simultaneous multi-harness
  delivery in this change. Pi-through-Paseo is a separate production-readiness
  dependency rather than part of this correction implementation.
- A daemon, database, global cache, event ledger, transcript parser or archive,
  generic invalidation engine, workflow graph, or arbitrary action runtime.
- Migration of all rule bodies, modes, Question/Feedback/Direction semantics,
  lifecycle actions, or the preserved Initiate-to-Review plan.

## Decisions

### Correction: make confirmation mechanical at its transport boundaries

For Stage 2, the CLI writes the exact full packet to the private session
directory and returns a small descriptor containing the path, byte count,
SHA-256 digest, section manifest, and completion marker. The agent reads that
file; submission names the packet digest and source revision. The CLI verifies
the descriptor, file bytes, digest, manifest, and marker before accepting a
judgment. This makes completeness a machine check and avoids asking the model
to estimate truncation. It cannot prove that a host displayed later rendered
text, which remains an observed delivery limitation.

Confirmation has two stages. Stage 1 mechanically collects the applicable
observations, compares them with the accepted observation baseline, and asks
for one `inherit` or `requalify` decision using only the resulting deltas and
binding evidence. Stage 2 occurs only when selected or mechanically required.
It loads the YAML action, applicable canonical rules, schemas, facts, and prior
state into the complete packet, then requires every frame section to choose
`retain`, `replace`, or `unresolved`. `retain` carries the old value forward
mechanically but requires a fresh applicability reason. `replace` supplies that
section's complete value. `unresolved` records the exact missing decision and
prevents admission whenever the section can affect permission, scope, route,
safety, or consequential work. Omission is invalid. The runtime assembles a
complete resulting frame from these per-section decisions without requiring
unchanged data to be retyped or introducing a patch language.

The action YAML owns the complete procedure, section definitions, order,
required decision modes, failure route, and canonical rule selections. Rule
entries identify bounded source sections; the loader verifies their anchors and
digests and includes their actual text once in the packet. Fact entries identify
registered supplier keys and applicability selectors. Startup validation proves
that every selected fact maps to a supplier and that the supplier output matches
the declared value, provenance, freshness, failure, and limitation contract.

Supplemental audit mode is enabled once through a documented project setting,
with a launch environment variable retained as an override. Persisted
Codex-through-Paseo invocation records and exact exchanged action files remain
the primary trace. OSGK records only the demonstrated exact-consumed-file-byte
gap and does not duplicate retrieval, packet, judgment, result, recovery,
retry, rendering, or command-exit events already reconstructable there. The
supplement remains private temporary evidence and never becomes authority. The agent interprets
current input once, including its effects on authority and routing. Ordinary
questions and accepted operations require no classification submission or new
development frame. Work that changes a capability contract follows Governance.
The CLI validates submitted frame decisions; it does not interpret owner intent.

### 1. Use a shared core with one file-backed Codex/Paseo adapter

The core owns schemas, YAML loading, supplier/rule resolution, result
validation, checkpoint-frame validation, and header/footer rendering. The first adapter
owns only session identity, local storage, revision control, and the invocation
inputs exposed to the agent.

Store records in a private OSGK subdirectory of the supported environment's
temporary runtime location, partitioned by a digest of user, repository,
canonical worktree path, Codex thread, and Paseo agent. Validate ownership,
user-only directory and file permissions, and safe resolved paths. Refuse an
unsafe or inaccessible location without changing sandbox settings or requiring
recurring escalation. Store no raw prompt or transcript.

Root `AGENTS.md` and the selected lifecycle skill tell the supported agent to
invoke `governance.confirm-frame` at the start of every governed response before
consequential work. The action returns the prior frame as an inheritance
candidate plus current observations and a compact ordered procedure explaining
how to use every packet section. If new owner input or
contradictory consequential evidence arrives during the response, the agent
reconfirms the affected meaning before relying on it. The adapter validates the
declared repository/session bindings and revision, but does not claim it can
independently prove which host message is newest. An identical resubmission of
the same revision and result is a retry; a later occurrence of identical text is
new input and requires confirmation.

Alternatives: Codex thread metadata is rejected because its installed schema
has no arbitrary state field. Pi-native persistence is deferred because it
changes the selected everyday harness. A Paseo plugin or Codex hook could make
invocation more automatic, but neither route was locally proved and each adds a
new installed/trusted integration surface.

Reconsider when agent invocation or footer placement repeatedly fails in real
use, session isolation proves inadequate, or a native host API can provide the
same route with less ongoing burden. Reconsideration returns through plan
review; it does not silently add another adapter.

When a workflow is entered later in a response, reuse the confirmation already
performed for that response only when the agent judges every relevant field and
dependency still applicable. Reconfirm affected meaning when the transition or
intervening input changes the current action, permission, scope, sequence,
conditions, or applicability. Skill invocation itself does not run the command.

### 2. Use one versioned envelope with explicit semantic partitions

The envelope contains:

- binding and revision metadata;
- a governed frame: target, current action, authority, qualified relationships,
  and validity dependencies; authority is the sole owner of current scope and
  prospective or preauthorized sequences, including their inherited gates,
  conditions, required returns, stops, exclusions, pauses, revocations and
  provenance;
- a compatibility projection carrying agent-qualified lifecycle gate, current
  phase, mode, approved scope, trusted checkpoint, and the authority-owned
  sequence needed by current Governance consumers without becoming another
  semantic owner;
- observation references and qualification provenance;
- a semantic result identifying inherited and requalified determinations,
  contradictions, and candidate versus admitted action; and
- session status: outstanding decisions, blockers, recommended next action,
  and control-return reason.

Relationships use explicit `unknown`, `absent`, or qualified identities. Null
does not carry both meanings. Authority includes current scope, later
preauthorization, retained gates, required returns, exclusions, conditions,
pauses, revocations, and only the evidence needed to support the interpretation.
When uncertainty could change permission, the agent asks the owner directly.
The record does not accumulate an owner-statement database or internal reasoning
transcript. Schema validity confirms shape only. Updates use
compare-and-swap revision semantics and preserve exact previous state on
failure.

Alternatives: one flat record is rejected because it promotes temporary status
into authority. Separate continuation permission is rejected because later
permission already belongs in authority. Storing semantic conclusions in the
fact catalog is rejected because suppliers cannot prove their truth.

### 3. Use YAML for every owner-maintained definition

One `governance.confirm-frame` definition names the input/result schema,
admitted fact definitions, canonical Governance rule reference, context order,
permitted read-only session effects, and failure route. The loader accepts a
small safe YAML subset and resolves only registered identities and
project-contained canonical paths. It provides no arbitrary commands,
conditions, templating language, routing graph, or dynamic imports.

The action, rule, and fact catalogs are human-oriented YAML. Machine records
and JSON Schema contracts may remain JSON. The project snapshot is serialized
as readable YAML rather than relying on JSON's technical validity as YAML.

The base fact selection contains repository identity, canonical worktree
identity, branch and HEAD, worktree changes, Codex/Paseo runtime and session
bindings, and the latest committed frame snapshot when present. For a selected
governed target, the same catalog also supplies only the additional
target-dependent facts from the audited inventory that are applicable and
useful to the current frame judgment. Existing authoritative suppliers are
reused where their derivation fits; the action does not run every OpenSpec
supplier on every response. An unavailable applicable value remains unknown
under its declared failure behavior. Authority, current action, sequence,
routing and readiness remain semantic determinations even when structural
OpenSpec facts inform the agent's judgment.

The existing Plan Review qualification report was an advisory pilot, not a
compatibility target. Retire its command and consumer. Audit its complete fact
inventory: move each mechanically determinable fact into the shared catalog
only when it can inform governed-frame judgment, leave it with an existing
canonical workflow owner when that owner already supplies it, or retire it with
a recorded reason. The shared catalog is not a closed evidence universe and no
parallel Plan Review interface remains.

The migration inventory is explicit: request identity; OpenSpec runtime,
health, schema, and template sources; change identity; plan schema, artifact
paths, artifact inventory, planning-complete state, and action context; task
progress, task items, and Apply state; Documentation Plan and Evidence and
Acceptance Plan locators; and reviewer configuration. Execution records one
retain/migrate/retire disposition for every item before deleting the separate
consumer.

The packet begins with a compact imperative procedure, then includes the
applicable canonical Governance instruction unit, selected facts, prior frame,
required shared-rule text, and one submission contract. Mechanical facts are
referenced by stable identity from the instructions. Each rule retains source
identity and applicability. The packet always carries one copy of the bounded
owner-override and clear-communication units. Their declared conditions govern
when the agent applies them. The assembler validates those conditions and
binds them into packet identity, so changing only a condition makes an issued
packet stale. It does not recursively import irrelevant linked documents or
introduce a semantic pre-confirmation router.

Confirmation first uses a compact inheritance packet containing the accepted
frame identity, binding agreement, and observation deltas. The agent returns
one `inherit` or `requalify` decision. Only `requalify` or a mechanically
ineligible baseline produces the complete file-backed packet and requires a
decision for every frame section. The Stage 1 rationale prevents silent
carry-forward; Stage 2 retains the per-section judgment when full qualification
is actually needed.

The producer removes duplication and atomically preserves each issued packet
inside the private temporary session boundary. Stage 1 renders its small
decision-bearing content directly as Markdown with an optional structured
view. Stage 2 command output contains only the descriptor needed to locate and
verify its complete private packet. The agent reads that file, while the CLI
verifies its bytes, digest, manifest, and marker again at submission. A
descriptor alone does not prove model-context delivery, but Stage 2
completeness is not left to a model decision or output-size assumption.

Alternatives: relying only on larger model context or a configurable tool-output
limit is rejected because another transport layer may truncate; general cursor
pagination is rejected until actual file-fallback evidence requires it.

### 4. Use one judgment submission and derive mechanical fields

Retrieval returns the existing frame as a draft. The judgment accounts for
every declared frame section with `retain`, `replace`, or `unresolved` as
defined above. The runtime performs no permissive deep merge and provides no
general patch language.

The submission is one structured document accepted through standard input, with
an optional single-file form for inspection or recovery. It contains the source
revision and context identity, outcome, concise rationale, affected semantic
replacements, contradictions, and session disposition. The runtime adds
binding, revision, fresh observations, storage metadata, and mechanically
derivable presentation values; validates the complete resulting frame; stores
one canonical record; and returns that exact record plus rendered output. It
uses that canonical private session record as the recovery source and places
the accepted revision and recovery instruction before the potentially long
response content. If the response is truncated after storage succeeds, the
agent retrieves that accepted revision and regenerates its deterministic
rendering. If no success response is visible, an identical replay returns the
already accepted record at the same revision instead of applying the judgment
again, including after a nonzero predecessor revision. A stale or conflicting
new submission remains rejected. This adds no second result store.

The rationale explains why the complete frame remains applicable or why named
parts changed. It does not require repetitive field-by-field prose and never
substitutes omission for judgment.

### 5. Make the confirmed frame required checkpoint input

The durable snapshot path is `.osgk/governed-frame.yaml`, a project-owned path
outside `.openspec-kit/` distribution. Before every governed checkpoint, the
existing checkpoint procedure requires the confirmed frame governing that
checkpoint, validates its current action, authority-owned sequence, scope and
relevant bindings, writes the root snapshot, and includes that exact file in the
scoped commit. After commit, it verifies the expected snapshot blob from the
commit tree. The snapshot does not contain its own commit SHA.

Project snapshot admission uses the already-qualified canonical repository as
its trust boundary. It rejects a linked or escaping `.osgk`, a linked or
wrong-type final target, and a foreign temporary collision. It accepts the
normal collaborative permissions supplied by the supported Paseo worktree when
the process has legitimate project-write access. These project rules do not
weaken the separate private runtime store or add permission repair.

The snapshot describes the current checkpoint and references the existing
proposal, review, evidence, or other governed records that attribute earlier
material contributions in the accumulated change. It does not claim that the
current action authored or authorized every predecessor effect. A successor
preserves the predecessor snapshot and records its own current frame; it neither
overwrites nor retroactively authorizes the predecessor. When an unpublished
batch contains materially different planning and review contributions, its
record references must make that attribution reconstructable or checkpointing
stops.

Git supplies the durable commit-to-frame-file association. The first slice adds
no sidecar, trailer, note or extra ref. File presence alone cannot authenticate
that an arbitrary commit followed the governed checkpoint procedure; workflow
records, review and owner acceptance remain distinct. A later roadmap item may
make checkpointing a separately invoked governed action that takes the confirmed
frame as required input. This change establishes that input boundary in the
existing procedure without adding another active action.

Alternatives: a sidecar, trailer, Git note or new ref adds another record or
publication lifecycle without authenticating semantic judgment. Per-change
snapshots conflict with the owner's root-owned frame decision. A commit per
conversational update would checkpoint incomplete work.

### 6. Render subtle governed-frame text and the control-return footer

After frame confirmation, the renderer consumes the explicit semantic
confirmation result with its source and revision identity, the resulting frame,
and fresh required workspace observations. It returns concise text beginning
`Governed Frame` and showing
whether the frame was inherited, requalified or unresolved, plus current action,
authority and authority-owned sequence. The supported agent places it at the
start of the visible governed response. It never infers the confirmation result
by comparing frames. At control return, the renderer combines the latest frame,
fresh workspace state and agent-supplied disposition into the canonical footer.
The two projections can differ because governed work may advance between them.

The action instructions require exact visible placement. A host hook, raw CLI
output or TUI status line is not the assistant response. Human Acceptance
observes both surfaces in the actual Paseo client. Repeated omission is evidence
that the design fails its burden objective.

### 7. Add persistently enabled gap-limited audit output

When enabled once in project configuration or by a launch-environment override,
the debug mode appends only demonstrated missing reconstruction data beside the
private session record. For the supported path, that is the exact structured
input bytes consumed through file indirection before parsing. Persisted harness
items and exact exchanged action files own the rest of the reconstructable
journey. The supplement has the same temporary lifetime and permission boundary
as session state, stores no raw prompt or transcript, is never loaded into
ordinary confirmation context, and is not an authority source, service,
database, permanent archive, or second command/result transcript.

### 8. Preserve installed-project ownership

New runtime code, schemas, YAML, and user guidance live inside the distributable
`.openspec-kit/` payload, with the `osgk` launchers composing the accepted
updater rather than replacing it. The distribution manifest, generated views,
and relevant installer/updater tests change coherently. Installation creates no
global hooks, Pi extensions, credentials, telemetry, audit trace, session
record, or project frame snapshot.
The project-root snapshot is created only by an authorized governed checkpoint.

## Risks / Trade-offs

- **Agent invocation remains fallible** → Make invocation and exact response
  placement part of the supported contract and real-use acceptance; stop for
  redesign if burden remains high.
- **Thread or agent identifiers may be absent outside Paseo** → Fail with an
  unsupported-adapter diagnostic; do not fall back to a shared worktree file.
- **Runtime files can disappear or outlive their useful authority** → Require
  per-response semantic confirmation, revision and binding checks, explicit adoption, and
  changed-Git reconciliation before reliance.
- **Dirty work may not match the last durable snapshot** → Preserve the dirty
  observation and require reconstruction or stop; never let a commit snapshot
  erase uncommitted history.
- **A frame file can be inherited by an ordinary commit** → Treat Git as the
  content association only and retain checkpoint procedure, semantic provenance,
  independent review, and acceptance separately.
- **Canonical instructions may exceed a tool boundary** → Preserve the exact
  packet privately, return only its small descriptor, and verify its bytes,
  digest, manifest, and marker mechanically before accepting a judgment.
- **Field reuse may become unexamined inheritance** → Require an explicit
  decision for every section and a current rationale for each retained value;
  stop on consequential unresolved meaning.
- **Diagnostic records may be mistaken for authority or a transcript** → Use
  ordinary harness records and exact exchanged files, state gaps explicitly,
  retain no supplemental OSGK event store, and treat all diagnostics as
  non-authoritative.
- **Qualification tests could become a second conformance suite** → Add focused
  cases to the existing governance-qualification and project test inventory,
  reuse established temporary-Git setup, and keep genuine semantic behavior in
  bounded real use rather than a scorer.

## Migration Plan

1. Replace the live frame, judgment, session record, renderer, and transitional
   snapshot with the final target/current-action/authority contract; migrate
   current permission to `authorizedEffect` and keep only prospective
   `authorizedSequence` entries.
2. Replace persistent safety configuration with dispatcher `--safety`, its
   optional qualified Markdown fallback, and fail-closed
   `safety-fallback-unavailable`; development of that path reads the known
   reliable source directly.
3. Remove supplemental OSGK audit configuration and storage. Use ordinary
   Codex/Paseo records, exact exchanged files, and the single HA journey.
4. Update canonical Governance and thin consumers, owner and maintainer
   guidance, generated fact documentation, distribution, and affected tests.
5. Exercise the final bounded journey, verify the exact transitional snapshot
   blob, and preserve unsupported or inconclusive observations without adding
   receipts, hooks, another logger, or later-roadmap behavior.

## Historical Documentation Plan (superseded by the canonical plan above)

The runtime guide at `.openspec-kit/docs/agent-action-runtime.md` is the
canonical owner/agent path. It explains Prepare context → compact inheritance
check → conditional full requalification → Governed action → Checkpoint →
OPERATE continuity, including delta-only observation display, recovery,
invocation-scoped safety, and the boundary between the session-local frame and
mechanical observations. An owner must be able to follow the journey without
reading implementation code. Tasks 19.4 and 19.6 update it and affected
navigation; the revised chronological HA artifact proves both stages.

The same guide owns maintainer mechanics for frame-field classification,
selected-source collection, safety fallback resolution, serialization, and
removal of persistent safety, contribution, validity, relationship, and audit
machinery. Schemas and focused tests prove agreement. Governance, the managed
kernel/template, Operations, and affected `osgk-*` skills retain only their
invocation duty, local consequence, stop, and link to the canonical owner.
Source comparison proves obsolete vocabulary is absent without duplicating the
shared procedure in every consumer.

The single authored `.openspec-kit/actions/facts.yaml` remains the fact source.
Its existing generator owns the owner-readable
`docs/generated/agent-action-facts.md` view; maintainers use implementation
traces only where needed to diagnose a supplier or projection. No second
authored catalog or owner-facing implementation trace is introduced.

`openspec/changes/confirm-governed-frame/evidence/ha-agent-journey.md` is the
canonical acceptance surface. It contains the actual owner input, action-type
conclusion, compact Stage 1 command and complete readable Markdown output,
`inherit` and `requalify` decisions, changed-observation examples, conditional
Stage 2 descriptor and complete readable instructions, governing reads,
section judgment, result, rendered header and client placement, transitional
snapshot and blob verification, footer, retry/recovery references, and
stale/mismatch cases. Byte-identical material appears once and later cases
refer to its revision and digest. It labels Generated, Diagnostic,
Client-observed, and Owner acceptance: pending; `evidence.md` only summarizes
and links. Kit README, documentation maps, and installation/testing guidance
change only where this delivered path or an existing group's purpose and
trigger change. Add no transcript archive, supplemental logger, receipt store,
hook, or multi-harness claim.

## Post-review correction design

### ER-15: Expose the Item 1 mechanics as extension contracts

The action YAML is owner-readable, but the loader, packet verifier, CLI
dispatcher, and finite registries still embed frame-confirmation identities.
Move shared validation and dispatch behind finite registries for actions, rules,
facts, structured inputs/outputs, and action-declared durable records. Keep the
frame schema closure, required Governance rules, section decisions, permitted
effects, and renderer with the frame action. A later action may reuse shared
facts and rules and register its own additions without editing frame internals.
Prove this with one disposable test action rather than shipping another action
or building a plugin framework.

Document each interface beside the runtime guide: its identity, declaration
shape, implementation hook, validation, failure behavior, shared meaning, and
action-owned meaning. Include one small action/fact example and state the finite
schema and effect vocabularies.

### ER-16: Separate committed governed records from session observability

A committed governed record preserves a decision or result whose canonical
owner belongs with a Git checkpoint. The frame snapshot is one example; plan
approval, execution approval, and completion already have lifecycle-owned
records. Shared mechanics may validate an action-declared record, include its
canonical path in the scoped commit, and verify the resulting blob. They do not
create approval, choose a record owner, or create a parallel ledger.

Session observability answers what CLI command ran, what exact input it
consumed, and what output or error and exit outcome it returned. Use persisted
harness thread items plus exact packet and judgment files already crossing the
interface. Test truncation, file indirection, malformed input, early setup
failure, and success. State reconstruction gaps explicitly and add no custom
OSGK audit fields or event store. Snapshot writing is an ordinary invocation
and needs no special receipt. Capture no raw transcript or hidden reasoning.

### ER-17: Use one minimum private runtime boundary

Qualify the selected runtime location and create one current-user private OSGK
subtree. Below it require containment, expected non-link object types, private
access, session identity, revision/lock correctness, atomic replacement where
needed, read-only non-creation, and cleanup only after exclusive creation by the
invocation. Do not repeatedly impose policy on unrelated ancestors above the
qualified boundary. Do not chmod safe existing entries merely to normalize
exact owner bits. Preserve the separate project snapshot policy.

### ER-18: Close the finite reuse and record-validation boundary

Make the registered action contract authoritative for shared dispatch and
validation. The shared loader accepts action-neutral declaration structure;
each action contract owns its required fields, submission/context assembly,
schema closure, rule invariants, effects, failure route, semantic validator and
renderer. Keep the public action set unchanged.

Strengthen the disposable proof with a non-frame action that owns a different
schema, rule, effect and failure shape and collects a newly registered fact
through the normal supplier path. It must traverse the same loader, structured
input/output and dispatcher without copying frame-only fields or modifying
frame-confirmation internals.

Require every governed-record declaration to provide an action-owned validator
that validates bytes or a parsed value before the shared writer creates or
replaces the target. Reject missing validators and invalid records without
changing prior bytes. Preserve path qualification, atomic replacement,
canonical lifecycle ownership and exact Git-tree byte verification. The frame
snapshot retains its existing semantic and YAML round-trip validation through
this obligatory boundary.

### ER-19: Finish the finite closeout before Human Acceptance

The registered action contract governs the complete packet identity, including
its context schema and completion marker. Packet verification accepts the
declared finite action contract rather than a frame-specific schema constant.
A disposable non-frame action must traverse preservation, descriptor delivery,
verification, structured input/result validation and rendering with its own
real schemas and semantics. It remains test-only and ships no lifecycle action.

Existing and newly registered facts traverse one executable collection
boundary. Related OpenSpec facts may share one collected command result and
projectors; each selected fact still owns its declared validator, provenance,
freshness, applicability and failure result. The correction does not add
dynamic imports, executable YAML, a dependency language, caching policy, or a
generic plugin system.

The action YAML owns the complete fixed packet sequence. Shared assembly may
enforce required outer sections, but the declaration must expose their order
and supply usable instructions for every observation, prior-state, rule,
submission, rendering and recovery duty. The packet explains that retrieval
has already occurred so embedded normal-path Governance does not create a
second bootstrap invocation.

Remove supplemental audit configuration, referenced-file capture, and no-op
event machinery. Standard-input and referenced-file observations use the
ordinary harness exchange and exact retained action files. State any remaining
gap explicitly; retain no audit system.

The complete journey is one current chronological evidence surface paired with
plain-language explanation: ordinary owner input and classification, retrieve
descriptor, every required file read, complete packet and schemas, judgment,
submission and result, visible response, separately authorized action,
snapshot and exact Git blob, footer, retry and recovery. Generated projection,
real-agent diagnostic, client placement and Human Acceptance remain distinct.
The guide separates owner/action use from maintainer extension mechanics and
explains each required field's meaning, producer, consumer, derivation,
lifetime and omission consequence. Physical schema or folder reorganization is
not required.

Checkpoint behavior follows one rule: meaningful reliance makes the current
checkpoint immutable and ends that run. Exact later work may start a separately
qualified linked successor, preserving every earlier identity and the review
convergence gate. This correction changes the accepted `governed-review`
requirement and adds no checkpoint service, receipt ledger or commit-per-finding
rule.

Correction proof freezes three independent bases before results: registered
action contracts for packet expectations, Git/OpenSpec supplier contracts for
fact values and typed failures, and canonical Governance units for instruction
coverage. It tests supported-but-wrong substitutions and adjacent obligations,
so the old implementation fails for the disproved assumption rather than only
for a named example. Existing broad evidence is reused only where its code and
assumptions remain unchanged.

## Final simplification design before Human Acceptance

The final Item 1 design removes persistent safety modes, supplemental audit,
independent relationship and validity sections, contribution attribution, and a
permanent governed-frame snapshot architecture.

### Session-local semantic frame

```yaml
schema: osgk-governed-frame/v2
target:
  identity: confirm-governed-frame
  roadmap: roadmaps/cli-agent-actions#item-1
currentAction:
  id: change-review
  status: active
authority:
  authorizedEffect: read-only
  scope: []
  authorizedSequence: []
  provenance:
    - exact owner or review authority
```

`schema` is a mechanical contract selector. `target`, including its optional
qualified roadmap relationship, and `currentAction` are agent-semantic.
`authority` is prospective authority: `authorizedEffect` governs the current
action, while `authorizedSequence` contains only later actions already
authorized subject to retained gates, conditions, exclusions, stops, and
returns. Completed actions appear in neither field.

Repository, worktree and session bindings, observed HEAD and dirt, packet
identity, and collected facts are observations or mechanical record data.
Compatibility fields remain derived projections only where an existing
consumer needs them. Outstanding decisions, blockers, recommended action, and
control-return reason remain session status. Changing the target requalifies
its roadmap relationship; an unchanged target does not require a separate
relationship judgment. No independently authored `validity` section remains:
applicability is decided from current semantic meaning, fresh observations,
binding and packet identity, owner input, and stale-context comparison.

### Transitional snapshot and future receipt boundary

The tracked snapshot contains its schema and the exact frame used for the
current Item 1 checkpoint experiment. It contains no contribution records,
history list, action/file map, validity bag, receipt placeholder, or containing
commit SHA. The checkpoint procedure writes it, includes it in the scoped
commit, and verifies its exact blob. File presence proves only commit-to-blob
association, not governance, review, or acceptance.

A future governed-action receipt may become the durable historical unit and
contain action identity, the frame relied upon, result, checkpoint or governed
output, and required links to earlier receipts or results. That direction lets
the live frame and transitional snapshot stop carrying history; it adds no
receipt implementation to Item 1.

### Invocation-scoped safety and observability

The common dispatcher accepts `--safety`. It bypasses candidate frame, result,
and renderer reliance and returns a minimal instruction pointing to a qualified
Markdown fallback. An action may optionally declare one `safetyFallback`.
The resolver validates repository containment, Markdown type, ordinary
non-link file status, and readability. Governance and root instructions—not
the candidate action—decide when safety is required and which reliable source
controls. Development of the dispatcher or resolver bypasses that code and
reads the known source directly. Success grants no authority. There is no
persistent mode, fallback registry, restoration configuration, or safety
validity field.

Remove `confirmFrameAudit`, `OSGK_CONFIRM_FRAME_AUDIT`, supplemental JSONL
events, and their configuration, documentation, and exclusive tests. Use
ordinary Codex/Paseo invocation records, exact packet and judgment files, and
the curated HA journey. Do not replace the removed facility with another
logger, transcript store, event ledger, or service.

### Selective source collection

Selected target facts map to the finite raw operations they require. The
collector invokes only required operations, invokes each at most once, shares
one result among facts that need it, and preserves per-fact projection,
validation, provenance, freshness, applicability, and typed failure:

```text
source operation
→ selected-fact collection
→ projection
→ validation
→ observation
```

No dependency DSL, executable YAML, dynamic import, generic cache, or dataflow
engine is added.

### Documentation Plan and proof

- **Owner/agent:** the runtime guide owns Prepare context, Confirm meaning,
  Governed action, Checkpoint, and OPERATE continuity; prove followability from
  owner input without implementation-code reading.
- **Maintainer:** the runtime guide owns field classification, source
  selection, safety resolution, serialization, and removal/migration details;
  prove agreement with schemas and tests.
- **Governance consumers:** Governance, the managed kernel/template,
  Operations, and affected `osgk-*` skills retain only invocation duty, local
  consequence, stop, and canonical link; prove old persistent-mode and frame
  vocabulary is absent.
- **Fact readers:** generate the owner-readable fact table from the single
  `facts.yaml` source and prove no second authored catalog exists.
- **Evidence owner:** create
  `openspec/changes/confirm-governed-frame/evidence/ha-agent-journey.md` with
  actual owner input, action type, commands, descriptor, complete packet,
  governing reads, annotations, judgment, results, header/client placement,
  snapshot/blob verification, footer, retry/recovery, and stale/mismatch cases.
  Label each item Generated, Diagnostic, Client-observed, or Owner acceptance:
  pending; include no hidden reasoning. Make `evidence.md` summarize and link.

Focused proof reopens only frame shape, authority naming, target/roadmap
ownership, removed validity and contribution attribution, transitional
snapshot meaning, safety, audit removal, target-source selectivity, and the
owner journey. Packet integrity, action-owned packet contracts, JSON Schema
machinery, session isolation, CAS, exact retry, historical recovery,
filesystem protection, base facts, deterministic rendering mechanics,
checkpoint immutability, and unaffected distribution/install proof remain
reusable unless a shared changed surface invalidates them.

## Two-stage inheritance design after Human Acceptance feedback

This section supersedes the earlier decision that every confirmation carries
one complete packet and that no compact inheritance packet exists. The frame,
session, snapshot, safety, selective-source, and authority models remain
unchanged.

### Stage 1: compact inheritance check

The first command collects every applicable observation and compares it with
the observation set stored in the accepted session record. Comparison is keyed
by stable fact ID and includes value, presence, typed failure state, freshness
eligibility, and the definition/contract identity that determines how the value
was produced and interpreted. The CLI performs this comparison; the agent does
not reconstruct it from two complete lists.

Stage 1 exposes only:

- action identity and accepted revision/frame digest;
- target, repository, worktree, thread, and agent binding agreement or the
  exact mismatch that prevents inheritance;
- each changed, added, removed, newly unavailable, newly available, stale, or
  definition-changed observation, with its recorded and current meaning;
- counts/digests establishing that the remaining observations were checked and
  unchanged;
- any mechanical reason inheritance is unavailable; and
- one required decision, `inherit` or `requalify`, plus the exact next command.

The ordinary no-change output contains neither full Governance text nor full
schemas, unchanged observation values, the complete accepted record, or the
Stage 2 section-judgment instructions. A changed observation is evidence for
the agent's decision, not an automatic semantic invalidation rule. Mechanical
binding, packet, schema, rule, or baseline-integrity failures may make
inheritance unavailable and require Stage 2 or a bounded stop.

The decision is bound to the accepted revision, compact-packet digest, current
observation-set digest, and session binding. `inherit` carries the complete
prior frame forward only after those bindings still match and the agent gives a
current applicability reason. `requalify` changes no accepted state and asks
the CLI to issue Stage 2 material.

### Stage 2: full requalification only when needed

Stage 2 retains the existing complete semantic judgment: the agent receives
the applicable Governance and triggered instructions, relevant schemas,
current facts and prior state, then returns one `retain`, `replace`, or
`unresolved` decision for every frame section. Full packet integrity, private
file transport, revision binding, schema validation, recovery, and
non-admission on consequential unresolved meaning remain required.

A missing record, unverifiable observation baseline, incompatible schema or
rule identity, binding mismatch that cannot safely continue, explicit
`requalify`, or Stage 1 contradiction enters Stage 2 or its existing safe stop.
The CLI never silently treats an unavailable compact check as inheritance.

### Agent and machine representations

One typed internal result owns semantics. The default CLI renderer produces
native Markdown organized around the decision the agent must make. An explicit
`--json` view supplies the small structured equivalent for automation and
validation. Decision input remains a compact schema-validated object or exact
flag. Stage 2 instructions are native Markdown with fenced structured fragments
only where exact machine syntax matters; long Markdown is not embedded as an
escaped JSON string for the agent to read.

The Markdown and structured views must be proven semantically equivalent. A
renderer may omit machine-only metadata from the agent view only when it cannot
change the decision and remains available by stable identity. Retry and
recovery show changed wrapper state and reference byte-identical accepted
content by revision and digest rather than serializing it repeatedly.

### Size and proportionality proof

The current comparison baselines are the managed kernel at 5,390 UTF-8 bytes
and the delivered full packet at 51,852 bytes. Implementation records both byte
and selected supported-tokenizer measurements. The no-change Stage 1 output
must not exceed the managed kernel and should remain materially smaller; a
bounded delta grows only with changed observations. Tests prove that unchanged
observations, full Governance, complete schemas, and repeated records do not
enter Stage 1. Token or byte measurements are evidence and regression limits,
not authority or semantic validity.

### Documentation and evidence changes

The runtime guide and HA journey lead with the two stages. The journey renders
long instructional output as readable Markdown, preserves each unique semantic
value once, and uses anchors plus revision/digest identity for byte-identical
retry/recovery content. A raw structured appendix remains only where exact
machine syntax is necessary. Evidence compares no-change, one-delta,
multi-delta, forced-requalification, missing-baseline, and definition-change
paths and keeps HA1–HA3 pending until corrected delivery passes Change Review.

## Skill-shaped instruction design after CR20-01

This correction changes instructional architecture, not the v2 frame or the
two-stage runtime. The kernel remains the sole BUILD/CHANGE versus OPERATE
classifier. Once `governance.confirm-frame` runs, both stages assume governed
BUILD/CHANGE and never repeat that classifier.

Stage 1 uses an inert Markdown template ordered as: task and choices; complete
previous frame; compact key factual basis; deltas; fact-use guidance; semantic
procedure; exact output. The action maps only facts that can inform inheritance
into that path. Each explanation states which step uses the fact, what it can
support, and what it cannot decide. Integrity-only values remain in the
structured result or technical appendix.

Before rendering Stage 1, the action checks a closed set of categorical
conditions: accepted record/baseline missing or unusable;
repository/worktree/session binding mismatch; qualification, action, rule or
schema identity mismatch; and mechanical target-identity conflict. A matching
condition produces the Stage 2 descriptor and specific reason directly. Other
deltas remain evidence for agent judgment, and unchanged observations never
override semantic changes in the newest owner message. This is a finite action
contract, not a generic criticality taxonomy or inference mechanism.

Stage 2 uses an inert Markdown template ordered as task, authority boundary,
owner-message interpretation, target, current action, authority, reconciliation,
submission, and technical appendix. Target evidence and shared target/routing
rules appear at the target step; lifecycle evidence and the already-inserted
routing rule support current action; owner Direction, qualified durable
decisions and authority rules appear at the authority step. Exact canonical
text is inserted once and referenced later. Observations are always evidence,
never authority.

The action owns two Markdown templates and a closed anchor vocabulary for the
previous frame, inheritance evidence, deltas, inheritance guidance, target
evidence, action evidence, authority context, shared rules, output contract and
technical appendix. Exact names remain implementation detail, but the action
schema enumerates them and validation rejects missing, duplicate, unknown or
unfilled anchors.

`governance.confirm-frame.yaml` selects templates, facts, rules, mappings,
schemas, effects, failure route and automatic conditions. `facts.yaml` keeps
neutral collection contracts; `rules.yaml` keeps canonical source ranges and
applicability. The runtime safely resolves anchors, verifies single insertion,
preserves source identities and digests, and binds resolved content into the
existing packet identity.

Procedural Markdown construction in code was considered because it adds fewer
files. It is rejected for this action because it interleaves the reviewed
instructional contract with serialization and makes owner inspection and
fact/rule placement harder to validate. Two inert templates are the smallest
complete separation; no general templating language or prompt platform is
introduced.

The runtime guide explains both reasoning paths, fact limitations, automatic
Stage 2 transition, output and recovery. The chronological HA journey shows
the actual corrected instructions. Focused proof covers no-change Stage 1, one
noncritical delta, one categorical direct transition, owner-input
requalification with unchanged facts, target/action/authority reasoning,
unresolved authority, anchor mapping and single rule insertion,
Markdown/structured equivalence where applicable, retry/recovery, packet
integrity and the regenerated journey. Broader proof is reused unless delivery
identifies a changed shared-risk basis.
