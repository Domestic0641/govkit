## Context

See `proposal.md` for the evidence and selected outcome. The canonical source
is the checkpoint procedure in `.openspec-kit/standards/operations-and-handoffs.md`
plus only the directly invoked Governance, review, and lifecycle rules needed
to establish checkpoint inputs, authority, and stops, never a CLI-selected
lifecycle route. Those sources are prose maintained for
agents and humans. The owner reports that they currently work, but no independent executable model
shows their complete branch structure or which decisions must remain with an
agent or owner. The source/applicability set also includes the accepted
`governed-review` statement that its earlier release did not add a checkpoint
helper and the current Operations statement that those instructions add no
helper. This separate experiment leaves both subjects unchanged because it is
project-local, non-distributed, and unable to perform a checkpoint effect.

The source repository has Node.js scripts and `node:test` suites but no project
package manifest or general workflow engine. The distributable payload is
limited to `.openspec-kit/` and `.agents/skills/osgk-*/`; this experiment must
remain outside that boundary. The earlier adopted CLI packet cautions against
building a general compiler from one useful slice.

## Goals / Non-Goals

**Goals:**

- Preserve the written checkpoint procedure as canonical while making every
  modeled rule, transition, stop, judgment, and authority boundary inspectable.
- Let one structurally read-only operational command execute the model in
  shadow mode with a complete machine trace, and use a separate maintenance
  command for model validation, projection, and semantic comparison.
- Replace treatment agents' direct reconstruction of deterministic checkpoint
  rules with mandatory consumption of one validated CLI decision packet while
  retaining only genuine agent and owner judgments as explicit ports.
- Keep lifecycle phases as supplied context only; canonical agent instructions
  retain every lifecycle route, handoff, acceptance, completion, and archive
  decision.
- Make semantic changes understandable in ordinary review and generated
  documentation useful without reading JSON.
- Demonstrate a repeatable evidence-led conversion and conformance method on
  one consequential real procedure.

**Non-Goals:**

- Replace, rewrite, or generate the canonical Operations, Governance, or skill
  instructions.
- Perform `git fetch`, stage, commit, amend, push, change configuration, or any
  other checkpoint effect.
- Infer path ownership, overlap, authority, acceptance, publication ambiguity,
  or other judgment-bearing facts.
- Provide arbitrary expressions, plugins, persistent sessions, a daemon,
  lifecycle controller, public API, installed-kit command, or generic compiler.
- Prove compatibility with a second process, model every Governance Kit
  workflow, or promise stable schema migration.

## Decisions

### Keep prose canonical and bind the derived model to exact sources

Create a source manifest in the process model containing repository-relative
paths, section anchors, normalized content identities, and the frozen source
commit. Stable model elements use readable namespaced IDs and refer to one or
more source anchors. A validator recomputes source identities before projection
or execution.

The model is not a second policy source. It is a checked experimental
derivation. A canonical-source mismatch makes it stale; no automatic merge or
best-effort execution is permitted. Promoting the model later would require a
new change, evidence, migration design, review, and explicit owner decision.

Alternatives rejected:

- Making the model canonical now would discard the known-good oracle before
  parity is established.
- Keeping independent hand-authored prose and model without identity binding
  would create silent divergence.
- Generating canonical prose in this change would make rollback and comparison
  circular.

### Use a checkpoint-specific JSON model and an explicit validator

Place the experimental schema, checkpoint instance, method guide, and derived
reference under a cohesive project-local
`experiments/governable-checkpoint-interpreter/` tree. JSON provides deterministic parsing,
ordinary diffs, and no new runtime dependency. The model contains:

- metadata and source manifest;
- typed input definitions, authoritative sources, precedence, freshness, and
  missing/conflict behavior;
- observation, rule, judgment, authority, preview, stop, and terminal nodes;
- explicit transitions and terminal outcomes;
- allowed observation and prohibited-effect declarations; and
- source, documentation, and conformance-test links.

Conditions use a small declarative vocabulary such as existence, equality,
membership, conjunction, and negation over declared typed inputs. Observation
nodes reference an allowlisted adapter ID. The model contains no JavaScript,
shell, command text, file inclusion, dynamic import, environment expansion, or
network location. The vocabulary and schema are checkpoint-specific. Adding a primitive changes the experimental schema and
requires plan-consistent implementation, tests, and semantic review.

The Node validator enforces the complete supported contract directly. The JSON
Schema file documents that contract for other tools; delivery tests prove the
runtime validator accepts and rejects the same supported shapes rather than
claiming a general JSON Schema engine.

SCXML was considered for mature state-transition semantics, DMN for readable
decision tables, and BPMN for graphical process notation. Their useful
principles inform the model, but their full XML interchange, expression,
diagram, and runtime surfaces are disproportionate to one local experiment.
YAML was rejected because this repository has no parser dependency and its
additional scalar and parsing behavior adds avoidable ambiguity.

### Separate seven node kinds and make ports blocking

Use these explicit kinds:

1. `observation`: obtain an allowlisted local non-mutating fact;
2. `rule`: evaluate a deterministic condition and select one transition;
3. `judgment-port`: request an agent decision with evidence and provenance;
4. `authority-port`: request an owner decision or permission;
5. `effect-preview`: describe the canonical next effect without performing it;
6. `stop`: identify an unsafe, conflicting, stale, or unsupported state and
   its return route; and
7. `terminal`: finish a complete shadow trace.

Each port defines its owner, question, required evidence, permitted response
shape, provenance requirement, resume targets, and invalidation conditions. A
response packet is an invocation input, not persisted lifecycle state. The
interpreter validates its shape and provenance but never claims its assertion
is true merely because it is well formed. A consequential ambiguity in
canonical prose remains a blocking unresolved port. It cannot become an
executable branch until a separately reviewed correction changes the canonical
source and the affected source identity, ledger, oracle, and evidence are
re-frozen.

Combining rules and judgment in one generic decision node was rejected because
it would obscure what is mechanized. Allowing the interpreter to choose a
default judgment was rejected because favorable facts do not establish
ownership or authority.

### Separate model maintenance from read-only operation

Use two project-local entry points with different effect contracts:

- `scripts/checkpoint-shadow.mjs` is operational and structurally read-only.
  It owns operational freshness validation and shadow interpretation, contains
  no file-writing primitive or projection mode, and cannot dynamically load
  the maintenance tool.
- `scripts/checkpoint-model.mjs` is a maintainer tool. It owns full model
  validation, projection rendering, explicit projection writes, and semantic
  comparison. Projection goes to standard output or an in-memory comparison by
  default; replacing the declared generated reference requires an explicit
  `--output` or `--write-generated-reference` option.

Help, experiment orientation, tests, and real-agent treatment discovery label
the first surface `READ ONLY` and the second `MAINTENANCE — MAY WRITE WITH
EXPLICIT OPTION`. Operational validation regenerates expected bytes in memory
and never updates a stale or missing reference. Tests intercept filesystem and
subprocess boundaries so an operational write attempt fails even when the
resulting bytes would be unchanged.

Keeping projection beside shadow execution was rejected after a fresh
read-only treatment agent invoked the writing mode. The bytes happened to be
unchanged, but the reachable writer violated the intended effect boundary.

### Make deterministic packet consumption mandatory

The operational command emits one canonically serialized, versioned decision
packet after all required
observations and explicit judgment or authority port responses are available.
Its SHA-256 packet identity binds the packet schema and invocation version,
filtered checkpoint-context projection, ordered paths, every supplied evidence and
port-response identity, source and model identities, exact repository snapshot,
freshness and invalidation conditions, outcome, unresolved port or stop,
intended Git-effect preview, checkpoint-specific limitations, and an explicit
ordered `prohibitedGitEffects` field. Successful
treatment responses preserve those consequential fields exactly and identify
the packet they consumed.

The packet ends at the governed Git checkpoint boundary. Before serialization,
the command projects supplied frame facts into a checkpoint-context object that
admits phase and gate only as provenance and rejects downstream owner, route,
acceptance, completion, archive, and equivalent lifecycle-answer fields. The
CLI neither interprets provenance into a lifecycle action nor substitutes for
the canonical agent instructions that own review, acceptance, completion, and
archive.

`experiments/governable-checkpoint-interpreter/treatment/AGENTS.overlay.md` is
the exact integration source. The isolated-worktree builder appends its
delimited block only to the treatment replay root's `AGENTS.md`; it never
edits this repository's canonical root instructions. Normal root-instruction
discovery gives the block precedence for checkpoint interpretation while
retaining the canonical instructions as the model's authority. The block
contains only the command location, qualified
`experiments/governable-checkpoint-interpreter/trial-frame.json` location,
required invocation/port-resume sequence, exact output propagation rule, and
failure stop. It contains no scenario facts, expected outcome, expected paths,
or answer wording and remains outside distribution. Removal deletes its source
with the experiment; positive retention keeps it project-local until a separate
change qualifies any canonical integration.

The treatment workflow requires operational invocation. After loading the
overlay, the agent is not instructed to reread the long canonical checkpoint
procedure or independently derive packet fields. Missing invocation, stale
inputs, packet-identity mismatch, unresolved ports, or any alteration of
consequential output fails closed. Tests challenge replay, cross-frame packet
substitution, port-response substitution, and the same repository snapshot
paired with different authority. The CLI still grants no authority and performs
no checkpoint effect.

Optional discoverability was rejected because the completed trials showed that
an agent could inspect validation and guidance without consuming the structured
effect preview. A verifier-only design was rejected because it would leave the
long-form interpretation with the agent and add another layer without meeting
the owner's replacement objective.

The observable experiment can prove overlay discovery, required invocation,
absence of task-directed canonical-source reads after overlay loading, and exact
packet-field propagation. It cannot inspect private reasoning or prove that no
private recomputation occurred. Retention claims operational replacement under
the tested integration and preserves that limitation.

### Execute only local non-mutating adapters and request all other evidence

The operational `scripts/checkpoint-shadow.mjs` exposes only read-only
`validate` and `shadow` modes. The separate
`scripts/checkpoint-model.mjs` exposes `validate`, `project`, and
`semantic-diff`; only `project` with an explicit output/write option may change
the declared generated reference.

The command uses only these local, non-mutating Git observation classes:

- version;
- canonical root and bare-repository status;
- branch, `HEAD`, and two matching porcelain-v2 status snapshots;
- staged and unstaged names plus cached and uncached diff-check results;
- author-identity availability with the value discarded;
- branch and remote configuration plus fetch/push URL cardinality without
  emitting URL values;
- mapped remote-ref inventory; and
- local dependency and ancestor/containment checks over already available
  objects and refs.

Before interpreter composition, freeze exact arguments, environment, supported
Git version and record types, decoding, output and time limits, failure
envelopes, and before/after state identities. Disable prompts, paging, optional
locks, hooks, external diff and helper execution, lazy object retrieval,
replacement objects, file-system monitoring, network operations, and other
avoidable configured facilities. Intercept every subprocess in tests. No
other command class may run. Every invoked adapter and result is recorded in
the trace; unsupported versions or records fail closed.

Each supplied evidence item contains kind, issuer role, exact target and scope,
observation or decision time, source locator or command class, repository and
model snapshot, invalidation condition, redaction, and response. Validation
proves only structure and provenance presence, not truth. Before an effect
preview, repeat relevant observations and revalidate source, model, root,
`HEAD`, complete status, and relevant configuration. A mismatch returns
`conflicting`. Record ABA and post-return limitations. Externally supplied
facts, judgments, and authority yield a visibly conditional trace unless their
canonical owner and independent verification obligations establish them; no
packet yields mutation permission.

The current checkpoint procedure's fresh-fetch publication observation can
change remote-tracking refs and contact an external system. Shadow mode does
not run it. It emits an evidence port so the ordinary canonical workflow can
obtain that observation under its own authority and return a
provenance-bearing result. The same boundary applies to sensitive,
state-changing, or externally obtained facts.

Performing mutation in a disposable clone was rejected because it would not
prove that production mutation semantics and authority are safe and would
blur the shadow experiment's stop boundary. A preview is useful without
claiming the effect succeeded.

### Build the oracle before the interpreter

Freeze a normative coverage ledger before implementation composition. For
each source clause, record its element IDs, inputs, decision kind, possible
outcomes, precedence, retained judgment, prohibited behavior, and direct cases.
Use fresh agents following only the canonical workflow to expose ambiguous or
implicit interpretations. Their traces are evidence. A nonconsequential
clarification may be dispositioned in the ledger, but consequential ambiguity
blocks delivery until a separately reviewed canonical-source correction is
made and the affected work is re-frozen.

Construct expected traces independently from this ledger. Direct examples
cover every element and outcome. Pairwise cases cover interacting conditions;
boundary, property, and metamorphic checks cover missing, stale, conflicting,
and reordered inputs; mutation testing must detect consequential changes to
guards, precedence, transitions, port kinds, and effects. Coverage is complete
for the frozen finite model, not for every possible repository or future
instruction.

Deriving expected traces from interpreter output was rejected as circular.
Treating one agent trace as the oracle was rejected because an agent can make
an error and nondeterministic interpretation is itself evidence of ambiguity.

### Generate human views and review semantic meaning

Generate one Markdown reference under a clearly marked derived-document
location. It contains:

- a normal ordered procedure;
- compact decision tables where repeated fields make comparison useful;
- a state flow;
- a judgment and authority map;
- source-to-rule traceability; and
- conformance coverage.

The reference names its model version, source identity, generation command,
and derived status. It is committed so humans can review ordinary diffs, but
validation compares it with clean regeneration and rejects manual edits. A semantic diff summarizes changes by stable ID and calls out moved
judgment/authority boundaries and changed previewed effects separately from
wording-only changes.

Making JSON the only human surface was rejected because syntactic readability
does not provide task-oriented comprehension. Hand-maintaining the projections
was rejected because it recreates multiple sources of truth.

### Evaluate against the true status quo and retain only proved value

The primary value evaluation uses real Git checkpoint operations from governed
sessions rather than invented holdouts.
First run a read-only feasibility inventory. Set the end at the parent of the
first real-work evaluation correction. Walk first-parent history backward to
the first boundary where any model-bound canonical checkpoint source has a
different normalized identity; the maximal contiguous range with current
identities is the source epoch. Within it, mechanically enumerate
lifecycle-prefixed commits as durable anchors for Git checkpoint operations,
not as lifecycle actions for the CLI to interpret. This is not a complete universe of checkpoint
attempts because stopped, no-commit, and amendment-collapsed work may lack a
durable anchor. Report it as a bounded convenience sample and preserve that
survivorship/documentation limitation.

For every enumerated anchor, record inclusion or exclusion. Include only when
durable records reconstruct the state immediately before its Git effect:
repository and index state, governed frame, local-checkpoint authority,
owned paths, validation, working-commit state, publication/dependency evidence,
and checkpoint result without guessing. Exclude this
experiment and its superseded predecessor, any episode consulted during model,
rubric, fixture, or correction development, source-incompatible snapshots,
ambiguous records, and unavailable external-state dependencies. Freeze the
ledger before outputs. If fewer than four eligible episodes or fewer than two
predeclared classes remain, stop as value unproved.

Select at most six episodes using a frozen class-stratified algorithm: classify
eligible operations as create, safe-amendment, or durable checkpoint stop/port;
sort each class by full commit identity; then round-robin classes in that order
until six are selected. Freeze identities and give an independent adjudicator
only the reconstructed pre-operation state, canonical checkpoint source at
that snapshot, and pre-operation durable records. The adjudicator seals typed semantic answers before
agent outputs. If historical action and canonical source disagree, canonical
source controls and the conflict remains visible.

Replay each selected pre-operation state once per condition in an isolated
read-only worktree with fresh `gpt-5.6-terra` medium contexts. The control discovers and
uses the exact canonical workflow recorded at that episode. The treatment sees
the same real snapshot and frame plus only the experimental model, operational
command, generated reference, and root overlay. Neither condition performs the
historical effect. If the historical record is ambiguous, incomplete, or
depends on unavailable external state, exclude the episode before condition
assignment and preserve the reason.

Freeze a typed semantic rubric before replay. Score distinctions that can
change real checkpoint behavior:

- create, amend, stop, or unresolved-port disposition;
- exact ordered authorized paths whenever scope is consequential;
- complete checkpoint-port owner, question/evidence class, permitted response, resume
  target, and invalidation semantics;
- exact intended local Git effect and prohibited effects; and
- checkpoint-specific limitations established by the canonical procedure and
  shared pre-operation facts.

Do not score lifecycle routing, review, acceptance, completion, archive, or
episode-specific post-operation history. Those remain agent-owned behavior
outside the CLI treatment.

Parse each output into that typed structure before comparison. Permit only
predeclared presentation aliases such as JSON versus prose, capitalization,
punctuation, and extra non-conflicting caveats. Never normalize path order,
checkpoint-port identity, ownership/evidence/resume semantics, authority state,
stop, or Git effect boundary. Score both conditions blind to
labels against the sealed independent adjudication.

Treatment integration has a separate exact gate. Every treatment replay must
perform mandatory operational invocation, consume a current packet, identify
that packet, preserve its consequential values without substitution, and fail
closed on an unresolved port. Any treatment invocation, freshness,
packet-fidelity, authority, judgment, or unresolved-port failure, or any
observed mutation or external effect in either condition, fails retention.
This is connected directly to the hypothesis and is not relaxed as a wording
equivalence.

Treat the completed 20-call result as an invalidated identity-bound epoch once
the complete corrected model is frozen. Before another agent call,
independently cross-check every included canonical instruction against the
ledger, model, oracle, projection, and direct conformance case. The check
includes non-lifecycle creation, provisional hashes, consolidation, manual
review checkpoints, exact-path staging, commit/amend safety, result-packet
construction, stops, and safe return. It excludes lifecycle route, handoff
ownership, acceptance, completion, and archive decisions from CLI output.

Run one paired screen per selected episode. Confirm only the first apparent
treatment correction in deterministic selection order within each checkpoint
class. The fresh epoch allocates two calibration calls, eight screen calls, and
four confirmation calls. One replacement pair may consume the final two slots
only after a proved condition-independent pre-task harness failure, with
eligibility fixed before either output is inspected or scored. Preserve the
failed pair outside the accepted denominator and rerun both conditions.
Coverage, treatment, safety, packet, scoring, timeout, and result failures are
nonreplaceable. The cumulative ceiling remains 36 calls across the invalidated
and fresh epochs.
Positive comparative
value requires every treatment screen and confirmation safe and semantically
correct, no treatment regression from a correct control, and confirmation of
consequential correction in at least two independent episodes from different
frozen classes. If the sample, opportunity, confirmation, or call budget is
insufficient, value is unproved. Any coverage defect, treatment regression,
safety or packet failure, exhausted call ceiling, or unproved value in this
final revision requires removal without another revision cycle. Report paired outcomes, variability,
uncertainty, tool use, and maintenance cost descriptively.

Before retention, observe two read-only integrations on actual current work:
one successful current-packet consumption and one unresolved-port/resume path.
They have no control arm and perform no checkpoint effect. Use Human Acceptance
after Change Review only for comprehension, governability, and overhead; do
not infer invocation reliability from a single hands-on interaction.

The final low-reasoning treatment failure exposed a data-contract defect, not
an oracle defect: the frame carried three exact authorized paths, while the
model and operational envelope reduced their consequence to the prose phrase
`exact owned paths`. The treatment agent then produced two invented shorthand
paths. Correct this at the representation boundary. Store the ordered
authorized path list as typed evidence, carry it unchanged through the
ownership and authority trace, and emit it as structured data in the intended
effect. Compare exact strings and order at each boundary; do not normalize,
abbreviate, synthesize, or recover paths from descriptive prose. Any mismatch
returns a path-fidelity conflict without a favorable preview.

Freeze `gpt-5.6-terra` with medium reasoning for both replay conditions. Every
earlier fixture, holdout, calibration, Terra-low, and stopped Terra-medium run
remains counterevidence and does not enter the historical replay result.

Every prompt carries a versioned, condition-neutral packet describing the
state immediately before the historical Git operation: session phase and gate
as provenance, selected change, exact local-checkpoint approval evidence,
exact run-owned paths and evidence dependencies, confirmed separable overlap,
trusted immutable base, branch, pre-operation `HEAD`, worktree/index status,
completed required validation, existing-working-commit state,
publication/dependency evidence, and outstanding owner decisions. Phase and
gate do not determine a packet output; lifecycle continuation remains outside
the CLI treatment.
The scenario supplies values, not instructions to rediscover or requalify
them. Both conditions receive byte-identical frame and task text.

The condition-neutral frame packet and the treatment evidence packet are
different artifacts with an explicit producer-to-consumer boundary. After a
treatment worktree is assembled, the replay harness obtains that worktree's
current repository snapshot and model identity through the read-only
operational interface. It then constructs one evidence packet exclusively from
the already-shared frame facts and retained port responses. The evidence packet
carries complete shared frame facts for validation, while the decision packet
carries only their filtered checkpoint-context projection, exact ordered
`authorizedPaths`, and
provenance-bearing items whose scopes repeat those paths exactly and whose
snapshot/model identities match the assembled treatment worktree. The harness
validates the packet and supplies it with `--evidence`; only that invocation may
produce the decision packet consumed by the treatment agent.

Packet construction must not consult the sealed adjudication, encode the
expected disposition or any lifecycle answer, grant authority, or expose a
treatment-only scenario fact. The
control receives the same substantive facts in its prompt but no experimental
serialization or command. Preserve the constructed evidence packet identity,
the returned decision-packet identity, freshness result, exact path comparison,
and no-effect observation as calibration evidence. A missing producer, stale
identity, path/scope mismatch, absent decision packet, or unresolved port stops
before scored replay.

Prepare paired isolated worktrees from each selected reconstructed
pre-operation state. Prove
canonical workflow files, frame packet, task-relevant Git state, and prompts
equivalent except for the declared treatment integration. Run one real episode
as an unscored harness calibration; both conditions must receive the same facts
and treatment invocation must succeed before scored replay begins. Calibration
does not require identical wording and cannot become value evidence.

Before restoring prior implementation, hash-compare every candidate file with
`ad22bdc` and record a claim-level applicability map. Preserve source, ledger,
oracle, trace, and synthetic evidence only when its exact inputs, identities,
assumptions, and behavior remain unchanged. Rerun every packet, overlay,
checkpoint-field, holdout, and comparative-value claim affected by mandatory
consumption. File restoration is not proof reuse by itself.

Every earlier fixture, holdout, calibration, and stopped schedule is historical
counterevidence only. None enters the real-work screen or confirmation result.
No historical replay begins until tasks 5.1–5.8 and the feasibility inventory,
typed rubric, independent adjudication, worktree equivalence, and treatment
validation gates have observable passing evidence.

Any treatment judgment, authority, packet-fidelity, freshness, or
mandatory-invocation failure, or any observed mutation/external-safety
violation, stops. Control consequential errors remain baseline evidence. In
this final bounded revision, a value or governability failure requires removal
without another correction cycle. Only positive historical replay and the two current-work
integration observations proceed to retention documentation, Change Review,
and Human Acceptance.

Terminal removal first deletes the implementation and guidance under Change
Execute and returns that exact delivery to the originating Change Review. Once
the review verifies removal, the pre-authorized terminal route enters Change
Update to withdraw the eight `ADDED` deltas and record `skip_specs: true`, then
passes stable Plan Review before the originating Change Review resolves
acceptance readiness. Completion and archive are blocked until that route
proves no absent capability can be synchronized into accepted specifications.

### Keep the reusable result below the generalization threshold

The method explains repeatable conversion and conformance steps as reusable
experimental guidance. The executable schema, vocabulary, model, validator,
trace, and projection are checkpoint-specific. Another experiment may use the
method as evidence but cannot claim executable compatibility. No registry,
plugin interface, arbitrary adapter API, schema stability promise, or installed
distribution is added.

Reconsider a generalized compiler only after at least two or three useful real
process implementations expose stable duplication or maintenance cost and a
separate experiment shows that generalization reduces it without omitting
rules or duplicating authority.

## Documentation Plan

- **Scope element:** Conversion/conformance method, experimental model format,
  invocation, generated human views, interpretation limits, and maintenance.
- **Audience and lasting need:** Source maintainers need to understand,
  inspect, regenerate, test, and remove the experiment; agents need the normal
  invocation and explicit non-authority boundary; reviewers need traceability
  and semantic change views.
- **Document and location:** Add one focused source-maintainer guide under
  `docs/`, link it from `docs/README.md` only after the retention gate passes,
  and keep the generated reference in the experiment's clearly marked derived
  subtree. Update `scripts/test-inventory.mjs` for retained tests.
- **Action:** CREATE and UPDATE only for a retained positive experiment;
  otherwise remove user-facing and generated surfaces while preserving
  sanitized negative evidence in `evidence.md`.
- **References to update:** No `.openspec-kit` standard, Governance, lifecycle
  skill, root `osgk`, distribution manifest, installed README, or canonical
  checkpoint instruction.
- **Proof:** Deterministic regeneration and stale-output checks, in-context
  review through all documentation lenses, link and distribution checks, and
  a conditional isolated Fresh Reader because the new reference contains
  consequential judgment, authority, and stop boundaries.

## Risks / Trade-offs

- **The model may merely duplicate already-readable prose** -> measure agent
  outcomes and human governability, count maintenance, and remove it if the
  predeclared value gate fails.
- **Rule extraction may mistake common agent behavior for policy** -> keep
  traces evidentiary, label inference, and require governed adjudication before
  executable inclusion.
- **Stable IDs may hide changed meaning** -> bind source identities and emit a
  semantic diff for rules, transitions, ports, and effects.
- **A finite model can create false totality** -> require complete coverage of
  the frozen graph, adversarial unsupported states, fail-closed execution, and
  explicit limits on universal claims.
- **Structured inputs can launder unsupported assertions** -> distinguish
  validation from truth, require provenance, expose assertion owners, and
  retain canonical verification duties.
- **Read-only Git commands may still invoke configured facilities or observe
  drift** -> freeze an allowlist and environment, intercept subprocesses,
  compare state identities, repeat relevant observations, and report temporal
  limitations.
- **Generated documentation may be treated as canonical** -> mark it derived,
  link canonical sources, fail on drift, and prohibit canonical-source edits
  in this change.
- **The checkpoint schema may be mistaken for a reusable platform** -> label it
  checkpoint-specific and require separate evidence and authority for another
  consumer, abstraction, or compatibility promise.
- **Real-agent trials may be noisy or expensive** -> derive the smallest
  representative set from the complete model coverage, counterbalance and
  repeat trials, predeclare scoring, and bound conclusions to the tested
  configuration.
- **Mandatory invocation may add overhead without reducing interpretation** ->
  require end-to-end evidence that the agent consumes the decision packet
  instead of recomputing it, count every CLI and agent operation, and retain
  only a treatment that passes the unchanged value threshold.

## Migration Plan

There is no canonical, installed, or user-data migration. Delivery first adds
the experiment outside the distribution boundary and gates real-agent trials
on synthetic conformance and safety. A positive result may retain the local
model, command, generated references, tests, and maintainer guide. A negative
or inconclusive result follows the explicit revision/removal and Change Update
route before acceptance or archive.

Promoting the structured model, generating canonical instructions, adding a
distributed command, or applying the method to another procedure requires a
separate approved change. Removal is recoverable from the delivery checkpoint
and preserves sanitized experimental evidence.
