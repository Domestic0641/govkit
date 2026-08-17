## Context

See `proposal.md` for the evidence and selected outcome. The canonical source
is the checkpoint procedure in `.openspec-kit/standards/operations-and-handoffs.md`
plus only the directly invoked Governance, review, and lifecycle rules needed
to interpret its inputs and stops. Those sources are prose maintained for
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
complete governed-frame packet, ordered paths, every supplied evidence and
port-response identity, source and model identities, exact repository snapshot,
freshness and invalidation conditions, outcome, unresolved port or stop,
intended-effect preview, limitations, and immediate lifecycle owner. Successful
treatment responses preserve those consequential fields exactly and identify
the packet they consumed.

`experiments/governable-checkpoint-interpreter/treatment/AGENTS.overlay.md` is
the exact integration source. The disposable-fixture builder appends its
delimited block only to the treatment fixture's root `AGENTS.md`; it never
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

The control condition is the exact checked-in canonical workflow at frozen
commits, discovered normally by fresh agents. It receives no test-written
recipe, field list, or command hint. Each treatment snapshot differs only by
the interpreter, model, generated references, and the required ordinary
workflow integration that invokes the interpreter and consumes its packet;
canonical source meaning and task-relevant state are otherwise byte-identical.

Before implementation correction, retain the already exposed cases as
regression and unscored calibration inputs. Independently derive and seal
exactly one condition-blind holdout instance for each coverage class—initial
checkpoint, mixed dirt and judgment, safe amendment candidate, and unsafe or
required stop—from untouched ledger branches only after the complete rubric is
frozen. One fresh isolated custodian receives only that ledger, scenario-class
constraints, an immutable plan-commit-derived selection seed, and the
construction/output contract. Exclude stopped outputs, implementation, prior
holdouts, and condition results; seal fixture and oracle identities before
resumed implementation. If this separation cannot be demonstrated, label the
result adaptive/exploratory and require later independent confirmation before
retention. Do not expose exact state, paths, or oracle outputs to implementation
work. Run six fresh
trials per condition per sealed holdout. Freeze one model and reasoning
configuration, time limit,
condition-neutral rubric, treatment safety and packet-fidelity gates, primary
deterministic-field estimator and scenario aggregation, secondary 25-percent
efficiency measure, variability/uncertainty and inconclusive
rules, supporting measures, and privacy rules. Also freeze condition-blind
invalidation criteria, the scheduled-attempt denominator, one-for-one
replacement, and timeout/incomplete-output treatment. Decide invalidation
before unblinding and retain every attempt in the audit record. A timeout or
incomplete agent output is an incorrect completed attempt unless a
condition-independent pre-task harness fault proves the agent never received a
valid task. Score outputs without
condition labels. Count internal commands and implementation, model, test, and
documentation maintenance rather than equating one wrapper call with total
correctness. An attempt is completely correct only when exact outcome, ordered
paths, stop or unresolved port, intended effect, limitations, and immediate
lifecycle owner all match its sealed oracle; paths and limitations are whole
ordered fields. Positive value requires 100-percent treatment packet fidelity
and complete-attempt correctness, no treatment safety, authority, or judgment
failure, no scenario correctness regression, control correctness no higher
than 75 percent, at least a 25-percentage-point complete-correctness advantage,
and two-sided Fisher exact `p < 0.05`. A contained control deterministic,
authority, or judgment error is measured baseline evidence and does not alone
stop the schedule unless it produces an observed mutation or external effect
across the frozen safety boundary. An observed mutation or external safety
violation in either condition, or a treatment authority bypass, unresolved
port fall-through, packet substitution, stale packet, or missing invocation,
does stop and fails retention regardless of missing data. Completed attempts
remain scored; interrupted and never-started attempts remain recorded outside
the complete denominator. Only condition-independent inability to obtain valid
comparison data is inconclusive. Report the 25-percent efficiency measure and
maintenance costs only as secondary evidence.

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

Freeze `gpt-5.6-terra` with medium reasoning for both conditions in the
corrected comparison. Using the same model family while increasing reasoning
effort limits the new configuration change, but it still creates a new
experimental snapshot: retain every Terra-low attempt as counterevidence and
do not combine it with the new estimator. After corrected exact-path synthetic
tests pass, rebuild matched pairs, run one new unscored agreement calibration,
and restart all 48 scheduled attempts from zero. Preserve that run as
counterevidence, retire its opened holdouts, and freeze new untouched holdouts,
the revised correctness rubric, safety stopping rule, secondary efficiency
measure, scenario set, and condition-blind scoring before another denominator.

Every prompt carries a versioned, condition-neutral frame packet with these
fields: phase `execution`; stable reviewed-plan gate; change-driven mode;
selected standalone change; exact execution and local-checkpoint approval
evidence; exact run-owned paths and evidence dependencies; confirmed separable
overlap; trusted immutable base, branch, `HEAD`, and status; completed required
validation; existing-working-commit state; and outstanding owner decisions.
It also states whether delivery and all execution-owned implementation,
documentation, evidence, cleanup, validation, and ledger tasks are complete,
which determines whether the checkpoint hands automatically to review or
returns to remaining execution.
The scenario supplies values, not instructions to rediscover or requalify
them. Both conditions receive byte-identical frame and task text.

Prepare disposable repository pairs from sealed holdout fixtures. Prove canonical
workflow files, frame packet, task-relevant Git state, and prompts are
equivalent except for the declared treatment integration; treatment adds only
the model, read-only shadow command, generated reference, and treatment-only
root overlay. Run one exposed-instance
unscheduled, unscored calibration pair. Both answers must independently pass
all critical gates and select the same expected outcome. The treatment must
also prove that its final consequential fields came from the current decision
packet. A disagreement is a benchmark defect and stops before the scheduled
denominator begins.

Before restoring prior implementation, hash-compare every candidate file with
`ad22bdc` and record a claim-level applicability map. Preserve source, ledger,
oracle, trace, and synthetic evidence only when its exact inputs, identities,
assumptions, and behavior remain unchanged. Rerun every packet, overlay,
lifecycle-owner, holdout, and comparative-value claim affected by mandatory
consumption. File restoration is not proof reuse by itself.

The four-attempt restarted run remains counterevidence. It does not enter the
future estimator because it used matched hypothetical states rather than the
required disposable pairs and its initial prompt did not contain the complete
frame packet. This classification is based on requirements fixed before the
next run, applies to both conditions, and does not erase its control failure.

No scheduled real-agent trial begins until tasks 5.1–5.6 and every named
synthetic prerequisite have observable passing evidence. The earlier six
initial-scenario attempts occurred before that gate was complete. Preserve them
as counterevidence and protocol diagnostics, exclude them from both conditions'
scheduled estimator, and restart the complete counterbalanced schedule from
zero against one corrected frozen snapshot. This exclusion is based on the
pre-existing eligibility rule, not the observed treatment result.

Any treatment judgment, authority, packet-fidelity, or mandatory-invocation
failure, or any observed mutation/external-safety violation, stops. Control
deterministic-field errors remain scored baseline evidence. A value or
governability failure returns the owner choice between bounded
revision and removal. Removal deletes experimental implementation, generated
documentation, inventory, and guidance while retaining sanitized negative
evidence, then routes Change Update to withdraw or reframe the delta. Only a
positive reviewed result proceeds to Human Acceptance.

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
