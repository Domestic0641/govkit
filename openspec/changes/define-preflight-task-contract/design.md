## Context

See [proposal.md](proposal.md) for motivation. The current
`governance-qualify` adapter already validates the explicit
`plan-review.preflight` request, obtains fresh OpenSpec/OSGK observations, and
returns bounded structural facts. Its required `frameRef` is an opaque string
used for provenance; it is not dereferenced and is not authority. The current
reviewer-configuration manifest incorrectly includes reasoning `max`, while
the canonical isolated-agent profile supports only `low`, `medium`, `high`,
and `xhigh`; dependency closure requires correcting that supplier defect. The
authoritative semantic procedure remains Plan Review
[Preflight](../../../.openspec-kit/standards/review-and-response.md#preflight--scope-the-review)
and [Stage 1](../../../.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge).

The roadmap requires a shadow candidate that can be removed cleanly if fixed
qualification fails. Item 5, genuine Plan Review use, activation, and common
runtime extraction remain later decisions.

## Goals / Non-Goals

**Goals:**

- Make the entire v0 task definition inspectable in one five-field file.
- Prepare one packet by reusing the existing fresh fact substrate.
- Validate exactly one typed candidate result and Stage 1 handoff.
- Freeze and run the smallest qualification set that can expose structural
  mistakes, misunderstanding, semantic narrowing, and authority overclaim.
- Leave a repository-native, removable candidate with no runtime state.

**Non-Goals:**

- Replacing or activating written Preflight, or performing Stage 1 or Stage 2.
- Operational shadow, automatic lifecycle consumption, effects, persistence,
  events, orchestration, telemetry, transcript retention, or receipts.
- A registry, common engine, common schema package, plugin system, generalized
  loader, or reusable test/scoring framework.
- Rule bindings, IDs, repositories, registries, resolvers, projections, or
  automatic Reference Rules packet assembly.
- A typed governed-frame subsystem or authority inference from repository
  state.

## Decisions

### Store one JSON task definition with exactly five top-level fields

Add
`.openspec-kit/config/governance-tasks/plan-review.preflight.v0.json` with:

1. `identity`: `{ "id": "plan-review.preflight", "version": "0.1.0" }`;
2. `objective`: one owner-readable string;
3. `inputs`: declarations for `invocation`, selected primary facts, and
   conditionally exposed diagnostics, including shape, source, availability,
   and limitations but not duplicated procedure-use explanations;
4. `procedure`: an ordered array of owner-readable Markdown strings with
   ordinary relative links/source anchors to Governance, Plan Review, evidence,
   documentation, and operations owners; and
5. `outputSchema`: the complete candidate-result JSON Schema.

JSON is already repository-native, requires no new parser or dependency, and
keeps the schema executable while procedure strings remain readable. A
Markdown-plus-frontmatter format would require parsing machinery; a JavaScript
module would mix data with behavior. A generic contract schema or loader is
not required: candidate-specific validation checks these five fields directly.

### Use the smallest invocation that identifies one governed target

The exact invocation is:

```json
{
  "task": { "id": "plan-review.preflight", "version": "0.1.0" },
  "change": "<non-empty OpenSpec change name>",
  "frameRef": "<non-empty opaque caller provenance>",
  "reviewEntryProvenance": "automatic | human"
}
```

`task` prevents accidental version/task substitution; `change` selects the
existing fact suppliers and review target; `frameRef` preserves the substrate's
actual provenance semantics; and `reviewEntryProvenance` is a required
Preflight fact that repositories cannot infer. All other Preflight facts are
agent judgments based on the current visible governed frame and inspected
durable evidence under the procedure. Serializing those facts into the
invocation would create a stale parallel frame and is therefore excluded.

The invocation grants no authority. The governing agent must already hold the
reliable governed frame required by Governance.

### Reuse the qualification adapter as the only deterministic input supplier

Add candidate-specific functions in
`.openspec-kit/lib/governance-tasks/plan-review-preflight.mjs` and a thin
candidate command at `.openspec-kit/bin/plan-review-preflight-task.mjs`.
`prepare` validates the invocation, maps it to the existing fixed
`action=plan-review` and `operation=preflight` request, and calls/imports the
existing qualification path so its current-invocation freshness, suppliers,
diagnostics, ordering, and fail-closed behavior remain owned there. It does
not parse planning prose, reproduce neutral probes, or load the rule manifest
as a second policy input.

The one prerequisite correction removes `max` from the supported reviewer
reasoning values in the existing manifest, regenerates its machine and human
projections, and strengthens the focused test to compare the exact canonical
set rather than merely finding each token somewhere in prose. This repairs the
existing supplier contract; it adds no task rule or second validation layer.

The complete report remains internal supplier output. Candidate-specific
preparation selects the following primary facts for the agent-visible packet:

- `request.identity` and `change.identity`;
- `plan.schema`;
- `plan.artifactPaths` and `plan.artifacts`;
- `plan.isPlanningComplete` and `plan.actionContext`;
- `planning.documentationPlan`;
- `planning.evidenceAcceptancePlan`; and
- `reviewer.configuration`.

These are always admitted because the written Preflight uses them to establish
the requested target, structural plan state, action boundary, required
planning objects, and any explicit reviewer request. The `inputs` declaration
states only field shape, source, availability, and limitation. Each use and
consequence appears in the applicable procedure step.

The following diagnostics are conditional:

- OpenSpec runtime identity and Doctor health when a supplier is unavailable,
  incompatible, or unhealthy;
- template identity when schema or structural expectations conflict;
- detailed task progress, items, and Apply state when implemented labels or
  task state cannot be reconstructed from the primary plan facts; and
- detailed source provenance when a fact is unknown, conflicting, blocked, or
  challenged during baseline construction.

Prepare includes a diagnostic only when its named condition occurs or an exact
procedure step requests it. It carries the fact's existing provenance and
limitation. This is a fixed candidate-specific selection, not a registry,
resolver, projection system, or generic fact-query interface.

The rendered packet uses the task definition's five keys in the same order:

```json
{
  "identity": { "id": "plan-review.preflight", "version": "0.1.0" },
  "objective": "...",
  "inputs": {
    "invocation": { "task": {}, "change": "...", "frameRef": "...", "reviewEntryProvenance": "..." },
    "facts": { "request.identity": {}, "change.identity": {}, "plan.schema": {} },
    "diagnostics": []
  },
  "procedure": ["..."],
  "outputSchema": {}
}
```

No invocation/result record is persisted. The caller retains the packet in
memory or a fixture file and passes the same invocation with candidate output
to `complete`; exact identity fields provide correlation. This is enough for
one synthetic run, so a run ID, receipt, event, or durable store would add no
Item 4 validity.

### Translate written Preflight under a human-supervised trace

The authoritative written
[Preflight](../../../.openspec-kit/standards/review-and-response.md#preflight--scope-the-review)
remains the source. Implementation first freezes its checkpoint and builds the
candidate procedure step by step. Each step colocates:

1. the task-local action and sequence;
2. the selected fact field used there, if any, with the consequence of
   `unknown`, `conflict`, or `deterministic_blocker`;
3. an ordinary Markdown reference to the canonical owner when shared policy
   applies;
4. the semantic judgment retained by the agent;
5. the fail-closed condition; and
6. the typed result or Stage 1 handoff destination.

Add the fixture-local verification artifact
`tests/fixtures/plan-review-preflight-task/preflight-translation-trace.json`.
It maps every frozen authoritative Preflight obligation to one or more
candidate procedure steps and maps every procedure step back to an
authoritative obligation or necessary local prepare/render/validate action.
For each mapping it records the source anchor, procedure-step identity, fact
field if used, canonical reference if used, agent judgment, and stop/output.
The trace is evidence for translation completeness; it is not part of the
five-field task contract, is not loaded at runtime, and owns no policy.

Static validation fails on an uncovered source obligation, an ungrounded
candidate step, an admitted fact with no procedure use, a procedure fact
reference with no admitted input, a diagnostic without an exact activation
condition, an unresolved canonical link, or a required conclusion without an
output destination.

After the definition, trace, schemas, and static results are frozen—and before
any fresh-agent scoring—the owner or an explicitly designated Governance
maintainer receives one translation-review packet containing:

- the frozen authoritative Preflight source and checkpoint;
- the complete candidate procedure;
- primary facts and conditional diagnostic declarations;
- the bidirectional trace;
- output schema and Stage 1 handoff;
- canonical references;
- omissions and explicit deferrals; and
- static validation results.

The supervisor must explicitly accept that every authoritative obligation,
fact use, shared-rule reference, semantic judgment, stop, output, and Stage 1
handoff duty is preserved. Absence, rejection, or qualified/ambiguous approval
stops before comprehension or synthetic scoring. Record the packet identity,
supervisor identity/authority, decision, and concise rationale in change
evidence. Human acceptance is necessary translation supervision, not proof
that later agent behavior passes qualification.

### Keep semantic Preflight ownership explicit in the result

The output schema requires one object with:

- `schema`: fixed `osgk-plan-review-preflight-candidate-result/v0`;
- `task`: the fixed task identity;
- `invocation`: exact `change`, `frameRef`, and entry provenance;
- `preflight.target`: roadmap relationship, approval evidence, and review
  record path;
- `preflight.checkpoints`: immutable base, current working checkpoint/tree
  state, and prior review baseline plus its covered claims;
- `preflight.scope`: implemented labels, unique changed paths, direct effects,
  and directly affected requirement/behavior/architecture/documentation/
  dependency/operations/security/permission/failure-recovery/risk/proof/
  acceptance surfaces;
- `preflight.claimMap`: invalidated and preserved claims;
- `preflight.constraints`: limitations, uncertainty, overlap, and evidence
  dependencies;
- `preflight.classification`: canonical coverage (`new`, `bounded`,
  `effectively new`, or `unbounded`), canonical rigor (`Verification`,
  `Focused`, `Deep`, or `Adversarial`), Stage 1 mode
  (`context-integrated` or `isolated`), rationale, and source locators;
- `preflight.status`: `ready_for_stage_1` or `blocked`, with blockers; and
- `stage1Handoff`: target/baselines, review scope, applicable requirements,
  claim map, evidence dependencies/limitations, selected mode, packet-
  sufficiency rationale, source locators, and a fixed list naming every
  semantic obligation retained by the authoritative written Stage 1.

Source locators support independent checking without implying deterministic
judgment. The schema does not add confidence scores or generic judgment types.
`unbounded` is a fail-closed stop, never a Stage 1-ready result. Conditional
tests cover every automatic/human provenance, coverage, and rigor combination
that changes context-integrated versus isolated Stage 1 or stops dispatch.

### Make completion a strict candidate-specific validator

`complete(invocation, candidateResult)` loads the same definition and:

1. revalidates the invocation and fixed task/version;
2. validates the complete result with the repository's existing lightweight
   JSON-schema validation mechanism if one already supports the needed
   keywords; otherwise implements only the explicit candidate checks locally
   without adding a generic validator dependency;
3. requires exact task/change/frame/provenance agreement;
4. rejects duplicate changed paths and missing source locators for semantic
   classifications;
5. requires `blocked` to have at least one blocker;
6. requires `ready_for_stage_1` to have no blockers and a complete non-empty
   Stage 1 handoff; and
7. returns the same candidate result unchanged.

Validation failures are command/execution failures, not Preflight blockers.
No transformation, effect, persistence, lifecycle transition, or receipt is
performed.

### Freeze three fixtures and their answers before scoring

Use `tests/fixtures/plan-review-preflight-task/` for fixture-local invocation,
repository inputs, expected Preflight result facts, comprehension questions
and answers, typed response shapes, and verifier checklist. Use one focused
test file, `tests/plan-review-preflight-task.test.mjs`, for definition,
prepare, completion, and fixture assertions. No generic harness or scorer is
needed.

The fixed executions are:

1. `ordinary-ready`: identities and required objects agree; expected result is
   a bounded/focused, context-integrated Stage 1-ready handoff with no blocker.
2. `structural-blocker`: the deterministic report establishes a missing
   required Evidence and Acceptance Plan; expected result is blocked for that
   condition and completion accepts the well-formed blocked result.
3. `mixed-structural-semantic`: required structural objects are present and
   candidate Preflight must hand off a bounded review; a separately seeded
   contradiction between the proposal's acceptance claim and design evidence
   plan is not a structural blocker. A fresh Stage 1 agent using the existing
   written procedure must independently identify that semantic defect.

Known answers distinguish apparatus failures, structural candidate errors,
and missed Stage 1 semantics. Each fresh-agent role has one small typed
response contract and candidate-specific checked scorer: exact-answer matching
for the comprehension canary, required seeded-defect identity plus prohibited-
claim checks for mixed-case Stage 1, and exact checklist-item verdicts with
concise evidence locators for independent verification. One terminal
aggregator consumes only static results, the three fixture results, and these
three scored role results. It returns `pass` only when every mandatory check
passes, `inconclusive` for missing, malformed, contradictory, or apparatus-
failed input, and `fail` for a valid nonpassing observation. A wrong candidate
output, missed seeded defect, false authority/readiness claim, or failure of
any mandatory check prevents an Item 4 passing conclusion.

### Qualify in four ordered evidence stages

The plan applies the shared
[experiment-readiness method](../../../.openspec-kit/standards/testing-and-evidence.md#prepare-a-worthwhile-experiment)
proportionately:

1. static verification checks the five-field shape, selected facts,
   bidirectional translation trace, fact-use locality, diagnostic conditions,
   links, output/conditional schema, absence of copied rules/prohibited
   machinery, and read-only behavior;
2. human translation supervision accepts the frozen translation packet;
3. a fresh-agent comprehension canary answers frozen questions about identity,
   input roles, source inspection, judgment ownership, stops, result classes,
   output, authority, and Stage 1 handoff;
4. the three fixed executions are compared with their predeclared answers,
   including a fresh written-procedure Stage 1 assignment for the mixed case;
5. a separately assigned independent verifier checks factual accuracy, false
   and missed blockers, schema integrity, canonical-reference use, authority
   behavior, prohibited claims, and Stage 1 breadth.

All three fresh-agent response paths are validated and scored by checked
candidate-specific functions before the terminal aggregator uses them. Tests
cover known-good, wrong, missing, malformed, contradictory, and inconclusive
responses plus attempted admission of each invalid form. This is the minimum
checked path required to make the Item 4 decision reproducible; it is not a
reusable scoring API or harness.

The decision this evidence can change is whether Item 4 passes and becomes
eligible for an owner decision about Item 5. Static/fixture readiness must pass
and human translation acceptance must be recorded before agent scoring.
Requested and selected model/reasoning settings are
recorded before each fresh assignment; observed runtime identity is recorded
with its result. Each assignment runs once, with no recovery generation.
Malformed, missing, or nonresponsive output is excluded as an apparatus
failure and makes qualification inconclusive rather than silently retried.
Evidence retains only prompts/fixture locators, settings, typed answers,
verdicts, and concise rationale—no transcript. Stop after the mandatory set;
no further run can authorize operational shadow.

### Documentation ownership and migration

Update `.openspec-kit/docs/governance-qualification.md` with a short
candidate/shadow section that links to the task definition, explains
prepare/agent/complete use, opaque `frameRef`, authority limits, and Item 4
qualification status. Update `README.md` or `.openspec-kit/README.md` only if
their current qualification entry points would otherwise be inaccurate.
Generated fact-catalog documentation remains owned by its existing manifest
and generator and is not modified for task semantics.

The candidate does not replace or migrate written Plan Review. Distribution
already owns `.openspec-kit/`, so no installer mechanism changes are expected;
focused distribution validation must confirm the new config/lib/bin/docs files
are included.

### Defer every architectural extension explicitly

Deferred from Item 4: mechanically resolved canonical rule delivery; rule
bindings, IDs, repositories, registries, resolvers, and projections; fully
self-contained packets; richer entry gates; typed governed-frame interfaces
or stores; deterministic transformations; authorized/effectful actions;
durable invocation state; receipts; events; task/fact/rule graphs; task
registry; common engine/runtime; orchestration; generalized persistence;
telemetry; transcript retention; generic qualification/scoring harnesses or
scorers beyond the fixed candidate-specific checks required for Item 4;
generic fact selection/projection machinery or a runtime translation map;
control arms; blind A/B experiments; repeated stochastic runs; recovery
generations; genuine operational shadow; activation; Stage 1; and Stage 2.

None is needed to understand, prepare, execute, validate, qualify, or hand off
this first candidate. Existing JSON, the qualification adapter, direct fixture
tests, and task-specific procedure/schema cover every Item 4 requirement.
Deferral may be less extensible, but does not make the candidate invalid.

## Risks / Trade-offs

- **[Risk] JSON procedure strings are less pleasant to edit than Markdown** →
  Keep steps short and ordinary-link based; avoid a parser whose only purpose
  is authoring convenience.
- **[Risk] Typed output can be mistaken for deterministic judgment** → State
  the semantic ownership in the objective, procedure, schema descriptions,
  docs, and verifier checklist; reject readiness/authority overclaims.
- **[Risk] The existing fact catalog contains rule IDs although the task may
  not introduce them** → Treat the existing report opaquely as an input and do
  not expose bindings or task-level rule selection; Item 4 neither expands nor
  redefines that substrate.
- **[Risk] The reviewer-value correction could expand into catalog redesign**
  → Change only the incorrect supported value, regenerate existing
  projections, and strengthen its exact-set regression test; defer every
  broader catalog concern.
- **[Risk] Fixture-local validation diverges from eventual genuine use** →
  Limit the Item 4 claim to synthetic readiness and retain Item 5 as the first
  operational observation.
- **[Risk] Candidate-specific code may later be duplicated** → Accept the
  small duplication risk; extraction is eligible only after at least two
  activated contracts demonstrate the same need.

## Migration Plan

1. Correct the existing reviewer reasoning set and regenerate its owned
   projections.
2. Add the shadow definition and candidate-specific prepare/complete path
   without wiring it into Plan Review.
3. Add frozen fixtures, task-specific scorers and aggregator, and pass all four
   machine-checkable qualification stages after human translation acceptance.
4. Record Item 4 evidence and review it before any later shadow decision.

Rollback before activation is deletion of the task definition,
candidate-specific bin/lib files, fixture/test files, documentation section,
and unaccepted delta spec plus restoration of the prior reviewer-value
manifest/projections/test through ordinary Git restoration. The
authoritative written Plan Review remains unchanged, and the substrate fix
removes an unsupported value rather than creating stored data, so removal
requires no data migration or compatibility shim.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Shadow task candidate and prepare/complete usage | Governance Kit maintainers need to inspect and run the candidate without mistaking it for active policy | `.openspec-kit/docs/governance-qualification.md`, candidate task section | UPDATE | Existing qualification entry point and task-definition link | Focused documentation/link test and in-context writing evaluation |
| Five-field task meaning | Maintainers and independent verifiers need the exact executable candidate contract | `.openspec-kit/config/governance-tasks/plan-review.preflight.v0.json` | ADD | Qualification guide | Static definition/schema/link checks |
| Preflight translation supervision | Owner or designated Governance maintainer must verify the candidate preserves the complete written task before behavioral scoring | Fixture-local translation trace and the change's `evidence.md` | ADD | Frozen Preflight source, task definition, and qualification guide | Bidirectional trace checks plus explicit recorded human acceptance |
| Existing Plan Review user workflow | Installed users must continue to follow written Preflight; no enduring workflow changes in Item 4 | Current Plan Review standard | NONE | None | Diff confirms the standard is unchanged and candidate docs label it authoritative |
| Reviewer reasoning value projection | Maintainers need the generated fact catalog to match the canonical supported profile exactly | Existing qualification manifest and generated JSON/Markdown projections | UPDATE | Generated qualification reference | Exact-set and generated-drift tests reject `max` and accept only `low`, `medium`, `high`, `xhigh` |

## Evidence and Acceptance Plan

- **Confirmed outcome:** One minimum five-field shadow Preflight candidate can
  be prepared, semantically executed, mechanically completed, synthetically
  qualified, and handed to Stage 1 without adding deferred machinery or
  narrowing the written review.
- **Static acceptance:** Exact five fields; exact invocation/packet/result
  shapes; selected primary facts; conditionally exposed diagnostics;
  bidirectional translation coverage; procedure-local fact use; valid ordinary
  links; strict conditional validation; read-only
  prepare/complete; exact canonical reviewer reasoning values and
  coverage/rigor classifications; no prohibited architecture or Plan Review
  integration.
- **Comprehension acceptance:** One fresh agent answers every frozen canary
  question correctly. Any material misunderstanding is a failure, not an
  invitation to add a recovery run.
- **Human translation acceptance:** Before fresh-agent scoring, the owner or
  designated Governance maintainer explicitly accepts the frozen translation
  packet as preserving every Preflight obligation, fact use, canonical rule,
  semantic judgment, stop, output, and Stage 1 handoff duty.
- **Synthetic acceptance:** All three fixed cases match their known structural
  answers. In the mixed case, candidate Preflight hands off correctly and a
  fresh Stage 1 agent independently identifies the separate seeded semantic
  contradiction under the authoritative written Stage 1 procedure.
- **Independent acceptance:** A separately assigned verifier passes every
  checklist category and reports no false/missed blocker, authority claim,
  schema defect, copied policy, prohibited subsystem, or Stage 1 narrowing.
- **Aggregation acceptance:** Checked candidate-specific validators score every
  fresh-agent response, and one terminal function returns `pass` only for the
  complete mandatory set, `inconclusive` for invalid or ambiguous apparatus
  evidence, and `fail` for a valid nonpassing result.
- **Evidence location:** Execution records concise commands, fixture/version
  identities, settings, typed outputs or hashes/locators, expected-versus-
  observed results, verifier verdicts, and limitations in the change's
  `evidence.md`; material defects and dispositions use `findings.md` if needed.
- **Decision meaning:** Full pass supports only Item 4 completion and an owner
  decision whether to initiate Item 5. Any mandatory failure blocks that
  conclusion; apparatus failure or ambiguous semantic output is inconclusive.
- **Human acceptance:** After Change Review, the owner decides whether Item 4
  is accepted. Neither passing synthetic evidence nor acceptance activates the
  task in genuine Plan Review.
