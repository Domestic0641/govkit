## Context

See `proposal.md` for the evidence and selected outcome. The canonical source
is the checkpoint procedure in `.openspec-kit/standards/operations-and-handoffs.md`
plus only the directly invoked Governance, review, and lifecycle rules needed
to interpret its inputs and stops. Those sources are prose maintained for
agents and humans. They currently work, but no independent executable model
shows their complete branch structure or which decisions must remain with an
agent or owner.

The source repository has Node.js scripts and `node:test` suites but no project
package manifest or general workflow engine. The distributable payload is
limited to `.openspec-kit/` and `.agents/skills/osgk-*/`; this experiment must
remain outside that boundary. The earlier adopted CLI packet cautions against
building a general compiler from one useful slice.

## Goals / Non-Goals

**Goals:**

- Preserve the written checkpoint procedure as canonical while making every
  modeled rule, transition, stop, judgment, and authority boundary inspectable.
- Let one project-local command validate, project, and execute the model in
  shadow mode with a complete machine trace.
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

### Use a restricted JSON model and an explicit validator

Place an experimental schema and checkpoint instance under a cohesive
project-local `process-models/` tree. JSON provides deterministic parsing,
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
network location. Adding a primitive changes the experimental schema and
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
is true merely because it is well formed.

Combining rules and judgment in one generic decision node was rejected because
it would obscure what is mechanized. Allowing the interpreter to choose a
default judgment was rejected because favorable facts do not establish
ownership or authority.

### Execute only local non-mutating adapters and request all other evidence

Implement a project-local command with three explicit modes:

- `validate`: check schema, graph, source, coverage, and projections;
- `project`: regenerate human references and semantic summaries; and
- `shadow`: run one selected repository and evidence packet to a blocking port
  or terminal outcome and emit one versioned JSON trace.

The command uses only a frozen allowlist of local, non-mutating Git observation
classes needed by the modeled procedure. It runs with prompts, paging, hooks,
external helpers, lazy retrieval, optional locks, and other avoidable
configuration-dependent facilities disabled. Every invoked adapter and result
is recorded in the trace. Unsupported Git versions or records fail closed.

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
implicit interpretations. Their traces are evidence; the canonical source and
governed human decisions resolve discrepancies.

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

Generate Markdown under a clearly marked derived-document location. The
projector produces:

- a normal ordered procedure;
- compact decision tables where repeated fields make comparison useful;
- a state flow;
- a judgment and authority map;
- source-to-rule traceability; and
- conformance coverage.

Each view names its model version, source identity, generation command, and
derived status. Generated files are committed so humans can review ordinary
diffs, but validation compares them with clean regeneration and rejects manual
edits. A semantic diff summarizes changes by stable ID and calls out moved
judgment/authority boundaries and changed previewed effects separately from
wording-only changes.

Making JSON the only human surface was rejected because syntactic readability
does not provide task-oriented comprehension. Hand-maintaining the projections
was rejected because it recreates multiple sources of truth.

### Evaluate against the true status quo and retain only proved value

The control condition is the exact checked-in canonical workflow at frozen
commits, discovered normally by fresh agents. It receives no test-written
recipe, field list, or command hint. Each treatment snapshot differs only by
the interpreter, model, generated references, and ordinary project-local
discoverability guidance; canonical workflow files and task-relevant state are
byte-identical.

Before trials, freeze representative cases from the model coverage matrix, at
least two fresh trials per condition for each selected case, one model and
reasoning configuration, time limit, condition-neutral rubric, critical
gates, primary efficiency measure, 25-percent threshold, supporting measures,
and privacy rules. Score outputs without condition labels. Count internal
commands and implementation, model, test, and documentation maintenance rather
than equating one wrapper call with total efficiency.

Any critical correctness, judgment, authority, or mutation failure stops. A
value or governability failure returns the owner choice between bounded
revision and removal. Removal deletes experimental implementation, generated
documentation, inventory, and guidance while retaining sanitized negative
evidence, then routes Change Update to withdraw or reframe the delta. Only a
positive reviewed result proceeds to Human Acceptance.

### Keep the reusable result below the generalization threshold

The method explains repeatable conversion and conformance steps, and the
schema separates concerns in a way another experiment can evaluate. This is a
reusable output with one proved consumer, not evidence of cross-process
compatibility. No registry, plugin interface, arbitrary adapter API, schema
stability promise, or installed distribution is added.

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
  and keep generated reference views in the model's clearly marked generated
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
- **The reusable schema may become a premature platform** -> include only the
  primitives this process needs and require separate evidence and authority
  for another consumer or compatibility promise.
- **Real-agent trials may be noisy or expensive** -> derive the smallest
  representative set from the complete model coverage, counterbalance and
  repeat trials, predeclare scoring, and bound conclusions to the tested
  configuration.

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
