## MODIFIED Requirements

### Requirement: Preflight establishes the review baseline, mode, rigor, and packet

Before Stage 1, the owning review workflow SHALL run **Preflight — scope the
review**. Preflight SHALL record the exact target and checkpoint; entry
provenance as `automatic` or `human`; its target-specific **review baseline**
and consequential claims covered by prior isolated review; changed and
preserved coverage; context-integrated or isolated Stage 1 selection; rigor;
semantic profile when isolated; exact packet; limitations; and any unresolved
uncertainty.

Automatic entry SHALL require the exact frozen handoff from a completed
Roadmap Develop Authoring, Change Initiate, Change Update, or Change Execute
mutation. Human entry SHALL include eligible Feedback, Direction, comments, or
direct review invocation. Repository state, target freshness, prior commits,
review-record writes, or mutation earlier in the conversation SHALL NOT
convert human entry into automatic entry. Missing or conflicting provenance
SHALL stop for Governance requalification without dispatching an isolated
reviewer.

For automatic entry, the mutation workflow SHALL return facts rather than
select review mode: its run base and working commit, exact changed paths and
direct effects, affected claims, evidence and assumptions, limitations, and
unresolved uncertainty. Preflight alone SHALL compare those facts with the
review baseline and record one proportional classification. That
classification SHALL state the evidence for scope, risk, complexity,
uncertainty, reversibility, invalidated claims, credible alternatives, and
direct provability; classify coverage as `new`, `bounded`, `effectively new`,
or `unbounded`; and select Verification, Focused, Deep, or Adversarial rigor.
File count, capability count, document length, or first-result identity SHALL
NOT substitute for this factor assessment. Stage 1 mode selection SHALL
consume the recorded classification rather than independently reclassifying
the target.

Every human entry SHALL use context-integrated Stage 1 in the presiding
context and SHALL NOT dispatch an isolated reviewer, even when coverage is
`new` or `effectively new` and even when the invocation asks for isolated,
fresh, or sub-agent review. Preflight SHALL still establish the complete
inspection scope, limitations, and proportional rigor required for the
target. Human entry SHALL NOT be represented as independent or reduced
automatically to a narrow review. If the owner wants a fresh context, the
workflow SHALL instruct the owner to open a fresh session manually and invoke
the eligible review workflow there; the fresh session becomes the presiding
context and SHALL NOT redispatch Stage 1.

For automatic Roadmap or Plan Review, a `new` or `effectively new` roadmap or
complete plan SHALL use context-integrated Stage 1 when the recorded
classification selects Verification because the result is simple, low risk,
low complexity, reversible, low uncertainty, and directly provable. It SHALL
use one isolated read-only Stage 1 only when `new` or `effectively new`
coverage combines with recorded Focused, Deep, or Adversarial rigor. A later
automatic Roadmap or Plan Review SHALL use context-integrated Stage 1 unless
the recorded classification establishes effectively-new coverage and rigor
above Verification.

Automatic Change Review SHALL use one isolated read-only Stage 1 when the
recorded coverage is `new` or `effectively new` and SHALL use
context-integrated Stage 1 for a reliably `bounded` execution correction or
revision. `Unbounded` coverage SHALL stop for requalification. Roadmap, plan,
and delivery SHALL be distinct targets. Missing, stale, conflicting, or
untrusted baseline or packet facts SHALL fail closed to requalification.

Only after automatic Preflight selects isolated Stage 1 SHALL the presiding
workflow resolve its current harness, model, and reasoning for reviewer
selection. Because automatic entry is immediate continuation from the
completed mutation in the same presiding workflow, that current configuration
SHALL be treated operationally as the Producer of the immediately preceding
mutation handoff. Preflight SHALL resolve it immediately before applying the
shared profile mapping and freezing the packet. Human entry and every
context-integrated Stage 1 SHALL NOT perform this Producer lookup for reviewer
selection. Missing, unsupported, or internally ambiguous current
configuration SHALL stop automatic dispatch and require one owner decision:
the exact supported model and reasoning row to use. The workflow SHALL record
that answer as owner-provided, selected-only, and non-actual, and SHALL resume
mapping only after receiving one unambiguous supported row. An earlier
configuration transition in the same thread MAY be retained as diagnostic
evidence but SHALL NOT replace an unambiguous current value or create a
mixed-producer row.

The packet for an isolated Stage 1 SHALL contain current normative artifacts,
the diff from the prior baseline when one exists, an invalidated/preserved
claim map, material risks, and an evidence index. It SHALL exclude
conversations, superseded support records, full history, unrelated deltas, and
repeated validation output unless a reviewed claim depends on them. The
workflow SHALL validate the one-shot packet before dispatch. For a bounded
correction it SHALL also establish the exact correction scope, retained
accepted findings, and evidence that remains reusable.

One governed run SHALL dispatch at most one isolated Stage 1 for the same
target and review baseline. A finding SHALL NOT start another reviewer. Any
internal isolated-review key needed to enforce that invariant SHALL exist only
in the operational record contract and SHALL NOT be exposed as a user-facing
budget concept.

The standard SHALL define `review target`, `review baseline`, and `protected
meaning` before Stage 2 relies on them. Protected meaning SHALL mean the
settled consequential intent and constraints preserved by current approval and
recovered from the authoritative roadmap, stable complete plan, accepted
specifications, and recorded owner decisions or accepted dispositions. An
unaccepted finding or recommendation SHALL remain advisory, and delivery
evidence SHALL NOT silently redefine intent.

#### Scenario: Complete delivery reaches Change Review

- **WHEN** a complete or effectively new delivery reaches Change Review
- **THEN** preflight freezes the reviewer packet and routes Stage 1 to one
  isolated reviewer under the shared isolated-review rules

#### Scenario: Simple verification plan reaches Plan Review

- **WHEN** a complete plan qualifies for context-integrated verification under
  the accepted Plan Review rigor rules
- **THEN** preflight records `new` coverage and runs Stage 1 in the
  presiding context

#### Scenario: Correction is exactly bounded

- **WHEN** a reviewed result returns with an exact correction scope and a
  reliable retained baseline
- **THEN** Stage 1 rechecks only that scope in the presiding workflow context
  and does not dispatch an isolated reviewer

#### Scenario: Owner requests independence for a bounded review

- **WHEN** the owner asks the active bounded-review session to use an
  independent reviewer
- **THEN** the workflow does not dispatch one and explains that the owner can
  open a fresh session and invoke the eligible review workflow there

#### Scenario: Owner invokes review in a fresh session

- **WHEN** the owner opens a fresh session and invokes an eligible review for
  an existing bounded correction
- **THEN** that session qualifies coverage separately and performs
  context-integrated Stage 1 in its own presiding context without dispatch

#### Scenario: Bounded coverage is unreliable

- **WHEN** the correction scope or retained prior baseline cannot be established
  reliably
- **THEN** the workflow stops or requalifies the pass as `new` or `effectively
  new` rather than
  using isolated review as a bounded-review escape hatch

#### Scenario: Simple first planning result reaches review automatically

- **WHEN** a first Roadmap or Plan result is automatically handed off and the
  accepted rigor rule classifies it as verification-dominant
- **THEN** Stage 1 runs context-integrated with `new` coverage recorded

#### Scenario: Higher-rigor first planning result reaches review automatically

- **WHEN** a first Roadmap or Plan result is automatically handed off and its
  rigor requires independent judgment
- **THEN** Stage 1 uses one isolated reviewer

#### Scenario: Delivery reaches review automatically

- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** Change Review uses one isolated Stage 1 reviewer

#### Scenario: Bounded delivery correction reaches review automatically

- **WHEN** a reliable bounded delivery correction returns automatically
- **THEN** Stage 1 remains context-integrated and rechecks only the correction

#### Scenario: Human entry targets a first result

- **WHEN** a human directly invokes review for an existing first result
- **THEN** coverage remains `new` while Stage 1 runs in that presiding context

#### Scenario: Human entry targets an effectively new result

- **WHEN** a human directly invokes review for an existing effectively new
  result
- **THEN** coverage remains `effectively new` while Stage 1 runs in that
  presiding context; unreliable provenance stops

#### Scenario: Human invocation explicitly requests isolated review

- **WHEN** a human asks the active bounded-review session to isolate Stage 1
- **THEN** it refuses internal dispatch and explains the manual fresh-session
  route

#### Scenario: Reliable bounded planning correction returns automatically

- **WHEN** a reliable bounded Roadmap or Plan correction returns automatically
- **THEN** Stage 1 runs in the presiding context against the retained baseline

#### Scenario: Later automatic planning target is effectively new

- **WHEN** an automatic Roadmap or Plan target is no longer bounded to the
  retained baseline
- **THEN** it is classified complete/effectively new and proportional
  complete-pass routing applies

#### Scenario: Entry provenance is unreliable

- **WHEN** preflight cannot establish whether entry is automatic, human, new,
  or bounded
- **THEN** it stops before Stage 1 rather than guessing a dispatch mode

#### Scenario: Reviewer finding warrants broad correction

- **WHEN** a Stage 1 finding would require correction beyond the frozen bounded
  scope
- **THEN** Stage 2 routes requalification or Change Update rather than silently
  broadening the bounded recheck

#### Scenario: First result reaches review

- **WHEN** a complete first result reaches an eligible review workflow
- **THEN** preflight records `new` coverage and applies that workflow's
  proportional complete-pass rule

#### Scenario: Reliable bounded correction returns

- **WHEN** an exact correction returns against a reliable accepted baseline
- **THEN** the recheck is context-integrated and limited to that scope

#### Scenario: Later target is effectively new

- **WHEN** a later target cannot honestly reuse the prior bounded baseline
- **THEN** preflight classifies it effectively new and applies complete-pass
  routing

### Requirement: Isolated review roles use one harness-extensible profile interface

Every applicable workflow SHALL select a stable semantic profile from one
declarative configuration surface when it runs isolated lifecycle Stage 1 or
when a separate documentation workflow launches a fresh reader, rather than
embed a harness-specific selector. The common profile contract SHALL define
role, purpose, minimum capability, isolation and context-inheritance rule,
role-scoped write and mutation boundary, packet boundary, escalation
conditions, fallback, and the requested-versus-actual configuration record.

The initial configuration SHALL define `stage-1-reviewer` and the neutral
`fresh-reader` mapping. The latter SHALL NOT make documentation fresh reading
a lifecycle review stage. Harness mappings SHALL be additive so a future Pi
Agent or other harness can resolve the same semantic profiles without changing
review mode, rigor, workflow authority, packets, or disposition behavior. This
change SHALL provide and claim support only for a Codex mapping. The
`stage-1-reviewer` permission identifier SHALL remain exactly `read-only`
across configuration, validation, and consumers. Its meaning forbids
reviewed-result, review-record, disposition, route, and checkpoint writes.

All automatic isolated review SHALL be selected and dispatched through that
shared interface. It SHALL have one authoritative human-readable
producer/reviewer/reader mapping per supported harness rather than a second
selector algorithm in workflow prose or data.

When automatic Preflight selects isolated Stage 1, it MUST resolve the current
presiding configuration compactly by harness, model, and reasoning level and
freeze that Producer value in the reviewer packet. Reviewer selection MUST
obtain Producer only through this conditional Preflight procedure and MUST NOT
depend on a universal mutation declaration. For selection and evidence:

- `selected` is the mapping decision;
- `requested` is the exact configuration sent to the harness; and
- `actual` is the configuration the harness reports it used.

For Codex, the isolated-agent instructions SHALL provide one read-only helper
that resolves the active thread's unambiguous current effective model and
reasoning from allowlisted `turn_context` fields. The helper MAY return earlier
effective transitions as diagnostic facts, but selection SHALL consume the
current value. It SHALL NOT emit the thread identifier, source path, prompt or
response content, reasoning content, credentials, token counts, or unrelated
event metadata. Missing thread identity, no unique record, malformed input,
missing fields, conflicting latest context, or an unsupported shape SHALL
produce a structured failure without inferred or silent static-configuration
fallback. After that failure, Review MUST ask the owner which exact supported
model and reasoning row to use. An owner-supplied fallback MUST be explicitly
identified as owner-provided, selected-only, and non-actual.

An automatic isolated reviewer MUST be an internal subagent of the active
harness. The workflow MUST NOT launch another harness, a CLI agent process, or
an external session to perform automatic independent review. When the active
harness cannot create an internal subagent, the workflow MUST stop before
Stage 1 and provide the exact frozen reviewer packet for the owner to paste
into a fresh session. The presiding workflow MAY continue only after it
receives a response satisfying that packet's identity and output contract.
Profile selection SHALL grant no mutation authority. When a requested
configuration cannot be honored, the workflow SHALL NOT silently substitute a
different selector: it SHALL record selected, requested, and actual values when
known plus the fallback, limitation, and confidence effect, then use only the
role-owned manual packet path or another explicitly configured compliant
internal fallback.

For Codex, the following table MUST be the sole model/reasoning selection
authority for an independent reviewer and fresh documentation reader:

| Producer model | Independent reviewer | Fresh reader |
|---|---|---|
| Luna low | Luna medium | Terra low |
| Luna medium | Luna high | Terra low |
| Luna high | Luna xhigh | Terra low |
| Luna xhigh | Luna xhigh | Terra low |
| Terra low | Terra medium | Terra low |
| Terra medium | Terra high | Terra low |
| Terra high | Terra xhigh | Terra low |
| Terra xhigh | Terra xhigh | Terra low |
| Sol low | Sol medium | Terra low |
| Sol medium | Sol high | Terra low |
| Sol high | Sol xhigh | Terra low |
| Sol xhigh | Sol xhigh | Terra low |

The selector MUST NOT request `max` reasoning and MUST NOT automatically move
between model families. A harness without a complete authoritative mapping
MUST stop with a configuration gap rather than infer one. Fresh-reader
selection is fixed independently of producer intelligence; it is not a
relative downgrade rule.

#### Scenario: Internal subagents are available

- **WHEN** a complete review requires isolated Stage 1 and the active harness
  supports internal subagents
- **THEN** Preflight resolves the current presiding configuration, selects its
  table row, and dispatches exactly one internal subagent with the frozen packet

#### Scenario: Internal subagents are unavailable

- **WHEN** isolated Stage 1 is required but the active harness cannot dispatch
  an internal subagent
- **THEN** the workflow stops and returns the frozen reviewer packet for the
  owner to use manually in a fresh session

#### Scenario: Another CLI agent could be launched

- **WHEN** the active harness could launch another harness or agent CLI process
  to obtain independent review
- **THEN** it does not do so because that process is not an internal subagent

#### Scenario: Producer configuration selects a reviewer

- **WHEN** automatic isolated Preflight resolves the current presiding Codex
  configuration as `Terra medium`
- **THEN** the selected independent reviewer is `Terra high` and the selected
  fresh reader is `Terra low`

#### Scenario: Producer already uses xhigh

- **WHEN** isolated Preflight resolves Luna, Terra, or Sol at `xhigh` as the
  current presiding configuration
- **THEN** the independent reviewer keeps the same model at `xhigh` and never
  requests `max`

#### Scenario: Requested and actual configurations differ

- **WHEN** the harness reports an actual reviewer configuration different from
  the selected or requested configuration
- **THEN** the evidence records all three values and the presiding workflow
  applies the declared mismatch rule rather than silently claiming compliance

#### Scenario: Independent review launches in Codex

- **WHEN** Codex requires isolated Stage 1 and has internal subagents
- **THEN** it resolves the current presiding configuration through the shared
  helper, applies the producer row, and launches one internal reviewer with the
  selected configuration

#### Scenario: Context-integrated review needs no Producer lookup

- **WHEN** human entry or proportional routing selects context-integrated Stage 1
- **THEN** the workflow does not invoke current-configuration discovery for
  reviewer selection and does not add Producer to the governed declaration

#### Scenario: Earlier thread transition is diagnostic

- **WHEN** the Codex helper returns one unambiguous current configuration plus
  an earlier effective transition in the same thread
- **THEN** isolated Preflight selects from the current configuration and may
  retain the transition as diagnostic evidence without creating a mixed row

#### Scenario: Current presiding configuration is unavailable

- **WHEN** automatic Preflight selects isolated Stage 1 but the helper cannot
  establish one supported current configuration
- **THEN** automatic reviewer selection stops with a structured configuration
  gap, asks the owner for an exact supported model and reasoning row, records
  the answer as owner-provided selected-only and non-actual, and resumes only
  after one unambiguous supported answer without emitting session content or
  an inferred static value

#### Scenario: Profile permission is validated

- **WHEN** an isolated semantic profile is selected
- **THEN** the presiding workflow validates its read-only permissions and
  response contract before dispatch

#### Scenario: Separate fresh-reader work launches in Codex

- **WHEN** Codex dispatches a separate documentation fresh reader
- **THEN** it requests Terra/low through the shared profile interface

#### Scenario: Requested selector is unavailable

- **WHEN** the harness cannot satisfy the selected reviewer configuration
- **THEN** it records the gap and stops or uses the declared manual packet path
  rather than silently substituting another selector

#### Scenario: Another harness is configured later

- **WHEN** another harness gains automated isolated-review support
- **THEN** it adds one complete authoritative table while reusing the semantic
  role and evidence contract

#### Scenario: Harness has no mapping

- **WHEN** the active harness has no complete authoritative mapping
- **THEN** automatic selector inference stops with a configuration gap
