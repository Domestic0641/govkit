## Context

See [proposal.md](proposal.md#why) for motivation and
[`governance-action-qualification`](specs/governance-action-qualification/spec.md)
for observable behavior. OpenSpec `1.8.0` already owns structured Doctor,
Status, and Instructions contracts. The kit's existing
`.openspec-kit/bin/openspec-preflight.mjs` qualifies that runtime and returns
health, identity, schema, and template facts. Plan Review and the isolated-agent
profile standard own lifecycle and reviewer decisions.

The new capability must compose those owners without becoming another
lifecycle system. Its first operation is exactly `plan-review.preflight`, and
its Level-1 result is advisory. This repository has no application dependency
manifest; the distributed kit uses dependency-free Node.js modules, JSON
configuration, Markdown guidance, and `node:test`. The implementation should
preserve that deployment shape.

The roadmap is the authoritative source boundary. The owner-confirmed plan
adds one design constraint: supported OpenSpec CLI operations may be called or
thinly wrapped where appropriate, but their behavior must not be rebuilt.

## Goals / Non-Goals

**Goals:**

- Produce one on-demand, versioned, explainable report from explicit operation
  inputs and the minimum allowed authoritative suppliers.
- Separate neutral source probes and fact normalization from the
  `plan-review.preflight` policy and the presentation adapter.
- Make every field, structural blocker, and limitation traceable to one stable
  fact definition and its source.
- Keep the manifest understandable to maintainers and generate machine and
  human projections reproducibly.
- Establish ordinary contract evidence and a lightweight later-shadow-use
  contract without constructing an experiment or promotion mechanism.

**Non-Goals:**

- Reimplementing OpenSpec commands, the OSGK preflight, lifecycle skills, or
  reviewer selection.
- Parsing arbitrary planning prose, reconstructing lifecycle state, or
  deciding plan quality, evidence sufficiency, authority, acceptance, or
  readiness.
- Adding a gate to Plan Review, changing another lifecycle policy, persisting
  current-action state, dispatching agents, mutating the project, or preparing
  a future orchestration framework.

## Decisions

### Decision 1: Use one fact-definition manifest with normalized generated views

Add a repository-native JSON source manifest under
`.openspec-kit/config/governance-qualification/`. It will contain
human-readable fact-definition records and a small top-level schema and contract version.
Dependency-free validation code will enforce the manifest schema and stable
enumerations. The generated contract JSON will be a deterministic normalized
projection for consumers rather than a byte-for-byte copy: it will omit
authoring-only explanation and order keys and arrays canonically. The generated
Markdown reference will contain the same version/source identity, a readable
fact catalog, and one Mermaid flow for the observation boundary.

The fact catalog explains meaning, provenance, rationale, possible structural
results, and limitations. It does not encode how every lifecycle phase uses a
fact. A future rule catalog may give an agent specific instructions based on
qualified facts across several lifecycle phases, while a lifecycle procedure
may own narrower rules; that layer is outside this change. The
v1 machine key `ruleId` remains unchanged for compatibility and is labelled as
the stable fact-definition identifier on human surfaces.

This retains one editable rule owner while giving code and maintainers purpose-
built views. A Markdown manifest would require a bespoke parser; YAML would add
a runtime dependency; using generated files as additional editable owners
would permit drift. Those alternatives are rejected.

The source manifest is canonical only for the bounded deterministic
representation. Governance, standards, accepted specifications, and OpenSpec
remain the semantic owners named by its source references.

### Decision 2: Keep four layers visible in small dependency-free modules

Place the implementation under a new distributable
`.openspec-kit/lib/governance-qualification/` directory:

1. supplier adapters invoke existing OSGK/OpenSpec read-only surfaces and
   preserve their structured outputs;
2. neutral probes normalize only the admitted facts;
3. the `plan-review.preflight` policy selects applicable rules and produces
   structural results; and
4. `.openspec-kit/bin/governance-qualify.mjs` validates input, invokes the
   policy, and emits JSON.

The module boundary matters more than file count. Shared probes receive
neutral names and no Plan Review result vocabulary. The policy imports probes;
the probes never import the policy. The CLI contains argument handling and
serialization only. An all-in-one CLI is cheaper initially but would make the
adapter the architecture. A generic policy engine or universal action schema
would speculate beyond the first consumer and is rejected.

### Decision 3: Compose existing command contracts at process boundaries

The adapter will run the existing OSGK preflight once for the named change and
use supported bare `openspec status --change <name> --json` and
`openspec instructions apply --change <name> --json` calls for structured
facts not already returned by preflight. It will validate the exact response
fields promised by `.openspec-kit/config/openspec-compatibility.json` and
retain the observed executable, package, root, schema, and source identities.

The new code will not reproduce OpenSpec's command routing, name parser,
schema resolution, artifact dependency graph, task parser, completion parser,
or template discovery. It also will not extract those meanings from the
filesystem as a fallback. A thin invocation helper may centralize safe process
execution, JSON parsing, and diagnostic capture; it must expose the upstream
command and result rather than translating it into a competing command API.

The explicit qualified-frame reference is an opaque caller-supplied reference
with syntax and presence validation only. The report echoes it as provenance;
it does not dereference it or decide whether the referenced frame grants
authority.

### Decision 4: Admit only the following first-contract fields

The following names and types are the public `v1` contract. Implementation may
choose internal names but must not rename, add, or reinterpret public fields
without a later specification change.

```json
{
  "schema": "osgk-governance-qualification-report/v1",
  "contractVersion": "1.0.0",
  "manifest": {
    "schemaVersion": 1,
    "source": ".openspec-kit/config/governance-qualification/rules.json",
    "sourceSha256": "<lowercase-hex-sha256>"
  },
  "request": {
    "change": "<non-empty-string>",
    "action": "plan-review",
    "operation": "preflight",
    "frameRef": "<non-empty-opaque-string>"
  },
  "observation": {
    "observedAt": "<RFC-3339-UTC>",
    "repositoryIdentity": "<absolute-path>"
  },
  "results": [],
  "diagnostics": [],
  "summary": {
    "fact": 0,
    "unknown": 0,
    "conflict": 0,
    "deterministicBlocker": 0,
    "attentionRequired": false,
    "advisory": true
  }
}
```

`results` is an ordered array in manifest display order. Each member has
exactly `ruleId` (string), `field` (one stable key below), `class` (`fact`,
`unknown`, `conflict`, or `deterministic_blocker`), `value` (the field-specific
shape or `null`), `sources` (one or more source observations), `limitation`
(string or `null`), `consequence` (bounded diagnostic string), and
`nextLookup` (string or `null`). A source observation has `supplier`,
`command`, `path`, and `identity` strings plus `observedValue` containing the
exact JSON value or structural observation used by the rule. No other result
or source keys are allowed in v1.

`diagnostics` is an ordered array of `{ "code": string, "ruleId": string |
null, "supplier": string | null, "path": string | null, "message": string }`.
Messages contain no lifecycle recommendation. Results and diagnostics order by
manifest display order, then code; object keys serialize in the generator's
fixed order. A frozen clock and fixture supplier identity therefore produce
byte-identical reports.

The admitted result fields, values, and suppliers are exact:

| Stable field | `value` shape | Authoritative supplier path and derivation |
| --- | --- | --- |
| `request.identity` | `{change, action, operation, frameRef}` strings | Copy the four validated caller inputs exactly; never dereference `frameRef`. |
| `openspec.runtime` | `{executable, version, requiredVersion, packageIdentity, repositoryIdentity}` strings | Copy the same-named keys from the existing OSGK preflight result. |
| `openspec.health` | `{healthy: boolean, status: array}` | Copy `doctor.healthy` and preserve `doctor.status` opaquely from OSGK preflight. |
| `openspec.schema` | `{name, source}` strings | Copy `schema.name` and `schema.source` from OSGK preflight. |
| `openspec.templates` | object keyed by schema artifact ID, each `{path, source}` strings | Preserve the complete `templates` object from OSGK preflight without selecting familiar artifact names. |
| `change.identity` | `{requested, status, apply}` strings | Compare request `change`, Status `changeName`, and Apply Instructions `changeName`; emit all three. |
| `plan.schema` | `{preflight, status, apply}` strings | Compare preflight `schema.name`, Status `schemaName`, and Apply Instructions `schemaName`. |
| `plan.artifactPaths` | object | Preserve Status `artifactPaths` opaquely, including every nested capability path. |
| `plan.artifacts` | array | Preserve Status `artifacts` opaquely, including statuses and dependency edges. |
| `plan.isPlanningComplete` | boolean | Copy Status `isPlanningComplete`; `false` is a known structural blocker. |
| `plan.actionContext` | object | Preserve Status `actionContext` opaquely. |
| `tasks.progress` | object | Preserve Apply Instructions `progress` opaquely. |
| `tasks.items` | array | Preserve Apply Instructions `tasks` in its reported order and nesting; do not parse `tasks.md`. |
| `tasks.state` | string | Copy Apply Instructions `state`. |
| `planning.documentationPlan` | `{artifactPath: string, heading: "## Documentation Plan", present: boolean}` | Resolve the schema-reported design artifact path and test one exact level-2 heading line. |
| `planning.evidenceAcceptancePlan` | `{artifactPath: string, heading: "## Evidence and Acceptance Plan", present: boolean}` | Resolve schema-reported proposal first, then design only when the schema reports no proposal artifact; test one exact level-2 heading line. |
| `reviewer.configuration` | `{status: "not-configured" | "supported" | "invalid", artifactPath: string, model: string | null, reasoning: string | null}` | In the schema-reported design artifact, inspect only the exact `## Review configuration` section and canonical `- **Isolated Stage 1 reviewer:** <model>, reasoning <level>` bullet. Validate values against the manifest enumeration sourced to the isolated-agent profile standard. |

Opaque preservation means JSON values are copied after type validation and
canonical key serialization; the adapter does not interpret, flatten, or
reconstruct their upstream semantics. Absolute artifact paths are retained
because Status owns them. Generated fixture output replaces owned temporary
roots consistently rather than weakening the production contract.

The narrow heading checks are deliberately exact because shared standards
already prescribe those durable object names. If current plans reveal a valid
schema-owned placement the rule does not recognize, correct the manifest and
tests through the governed change rather than adding loose semantic parsing.

### Decision 5: Freeze freshness, precedence, and result mapping

Production qualification accepts no cached or caller-supplied OpenSpec or
preflight payload. It runs preflight, Status, and Apply Instructions during one
adapter invocation and timestamps the completed observation. There is no
wall-clock time-to-live. A test fixture may inject supplier responses only
through an internal test seam and must identify itself as a fixture. A
persisted or replayed production payload is unsupported and produces an
operation diagnostic rather than a report fact. This current-invocation rule
is the complete v1 freshness rule.

The only v1 conflict comparisons are:

- request `change` versus Status and Apply `changeName`;
- preflight `repositoryIdentity` versus Status and Apply `root.path`; and
- preflight `schema.name` versus Status and Apply `schemaName`.

Exact equality is required. No source takes precedence: any mismatch emits one
`conflict` result containing all compared observations, sets
`attentionRequired: true`, and makes the process exit nonzero. The report does
not choose a value. Other fields have one authoritative supplier and cannot
emit `conflict` in v1.

Use this exhaustive condition mapping:

| Condition | Rule result | Diagnostic/aggregate behavior |
| --- | --- | --- |
| Valid required request or supplier value | `fact` | Increment `fact`; no diagnostic. |
| Optional reviewer configuration absent | `fact` with `status: not-configured` | Increment `fact`; state that Plan Review may ask only if isolation is later selected. |
| Required planning heading absent or `isPlanningComplete` is false | `deterministic_blocker` | Preserve the observed value, increment `deterministicBlocker`, set `attentionRequired: true`, and exit nonzero. |
| Explicit reviewer bullet malformed, ambiguous, or unsupported | `deterministic_blocker` with `status: invalid` | Emit exact structure/value diagnostic, increment `deterministicBlocker`, set `attentionRequired: true`, and exit nonzero. |
| Admitted comparison values differ | `conflict` | Preserve every observation, increment `conflict`, set `attentionRequired: true`, and exit nonzero. |
| A required command fails, required path is unreadable, or required structured value is absent/wrongly typed | `unknown` with `value: null` for every affected rule | Preserve command/path diagnostic, increment `unknown`, set `attentionRequired: true`, and exit nonzero; do not infer from files or prose. |
| Unsupported request action/operation or invalid required request field | `deterministic_blocker` for `request.identity` | Do not invoke suppliers; emit request diagnostic, set `attentionRequired: true`, and exit nonzero. |

One rule produces one terminal result. A supplier failure may create several
`unknown` results when several fields depend on it; each names the same
diagnostic without duplicating command output. `summary` counts the emitted
classes, `attentionRequired` is true exactly when any result is not `fact`, and
`advisory` is always true. Process exit is zero exactly when every result is
`fact`; exit status is a command-health signal only and never a Plan Review
gate, lifecycle verdict, or authority decision.

### Decision 6: Use four result classes and conservative aggregation

Each rule returns exactly one of `fact`, `unknown`, `conflict`, or
`deterministic_blocker`. A `fact` may report a valid value or a truthful
non-applicable/absent optional condition. `unknown` means the admitted sources
cannot establish a value. `conflict` preserves incompatible admitted facts.
`deterministic_blocker` means an exact structural prerequisite fails.

The operation summary may count these results and state that substantive Plan
Review should not rely on a structurally blocked or conflicting packet. It
must always state that the report is advisory and cannot authorize, complete,
or disposition Plan Review. No `pass`, `approved`, `ready`, or equivalent
lifecycle verdict will appear in the public contract. This avoids false
authority while still making structural failures actionable.

### Decision 7: Treat configuration values as bounded projections, not a second selector

The manifest records the model and reasoning values currently supported by the
isolated-agent profile standard solely so the structural rule can validate an
explicit plan choice. Each enumeration carries the standard's source anchor.
Focused structural tests will compare the manifest values with the standard's
supported-choice examples or a deliberately maintained stable marker so drift
fails visibly.

The standard continues to own selection precedence, overrides, runtime truth,
and dispatch. Moving those procedures into the manifest or generating the
standard from the manifest would turn this first slice into a reviewer
controller and is rejected.

### Decision 8: Generate a fact catalog and keep usage guidance separate

Generate `.openspec-kit/docs/generated/governance-qualification-rules.md` as
the installed human fact catalog and flow projection. The retained filename is
a v1 compatibility path, not the document's human name. A short maintained
`.openspec-kit/docs/governance-qualification.md` will explain invocation,
inputs, result interpretation, limitations, and the advisory boundary, and
will link to the generated catalog rather than repeat its rules. The installed
`.openspec-kit/README.md` and source `docs/README.md` receive only the minimum
audience-appropriate navigation links.

The JSON projection will live beside the manifest under a clearly generated
name. A check command exposed by the generator will compare expected content
without writing, so tests and release validation reject manual drift. The
generated files remain in `.openspec-kit/` and therefore follow the existing
distribution boundary without a second copy.

### Decision 9: Record a lightweight shadow contract but defer observations and disposition

Add a section to the maintained usage guide defining the later qualification
contract for the initial fields: qualifying use is an otherwise authorized,
naturally occurring Plan Review; supported means the report agrees with a
direct check of the named source; contradicted means a false fact, false
blocker, or missed deterministic blocker; inconclusive means the source or
comparison is unavailable or ambiguous. Preserve only the rule ID, sanitized
input classification, report result, direct-check result, correction burden,
and limitation in normal change evidence.

A confirmed false-authority result, false blocker, or missed blocker prevents
promotion of that field. Stop collection if privacy-safe evidence cannot be
retained, ordinary use would be burdened materially, or the accepted change is
removed. The owner decides retain/refine/promote/remove later through Roadmap
Item 3. This change may demonstrate implementation correctness and one safe
representative use, but it cannot make the disposition.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Qualification usage and boundaries | Installed-project owners and agents need to invoke and interpret the advisory report safely | `.openspec-kit/docs/governance-qualification.md` | ADD | `.openspec-kit/README.md`; source `docs/README.md` | Link checks plus a safe representative invocation beginning at the documented entry point |
| Deterministic rule catalog and flow | Maintainers need to understand each rule, provenance, consequence, and excluded judgment | `.openspec-kit/docs/generated/governance-qualification-rules.md` | ADD, generated from the manifest | Maintained usage guide | Regeneration check proves byte-for-byte agreement and the in-context writing evaluation finds no owner-comprehension defect |
| Machine contract | Adapter and test maintainers need the normalized contract without treating it as another editable owner | Generated JSON beside the source manifest in `.openspec-kit/config/governance-qualification/` | ADD | Code imports and generated Markdown identify its source/version | Schema validation, deterministic generation, and manual-drift fixture |
| Existing OpenSpec integration guidance | Maintainers need the compose/wrap/non-reimplementation boundary where existing CLI ownership is already explained | `.openspec-kit/docs/openspec-integration.md` | UPDATE narrowly | Qualification usage guide | Focused prose/structure check confirms the existing CLI remains canonical and no procedure is copied |
| Accepted capability contract | Future changes need durable observable behavior after archive | `openspec/specs/governance-action-qualification/spec.md` through normal OpenSpec completion | ADD through lifecycle archive | Capability references in plan and documentation | Strict OpenSpec validation and archive applicability review |

No broad Governance, skill, or Plan Review documentation rewrite is planned.
The generated catalog owns repeated rule detail; consumers retain only their
local entry condition, safety boundary, and canonical link.

## Risks / Trade-offs

- **[Exact Markdown structure rejects a semantically valid variant]** → Keep
  the checked headings and reviewer bullet tied to canonical templates and
  report an explainable blocker; broaden only through a reviewed contract
  change, never heuristic prose interpretation.
- **[Spawning several authoritative commands adds latency]** → Reuse the
  preflight result and run only Status and Apply Instructions needed by the
  first fields; measure ordinary invocation time without claiming an
  optimization benefit.
- **[Manifest values drift from semantic owners]** → Require stable source
  anchors, schema validation, focused owner-drift tests, and generated-view
  checks. Fail visibly instead of silently accepting stale rules.
- **[A structural result is mistaken for permission or plan quality]** → Use
  conservative result names, include the advisory limitation in every report,
  prohibit lifecycle verdict vocabulary, and test false-authority cases.
- **[The shared layer grows into a speculative framework]** → Admit only fields
  with a specific first-operation use; enforce imports from policy to neutral
  probes, never the reverse; reject other action names and persistent state.
- **[The additional artifact surface costs more than it saves]** → Keep the
  implementation dependency-free and reversible, collect only the later
  lightweight naturally occurring evidence, and leave removal as an honest
  Item 3 disposition.

## Migration Plan

1. Add the manifest, schema validator, generator, neutral probes, policy, and
   thin read-only adapter without changing Plan Review consumers.
2. Generate and validate the JSON and Markdown projections; add maintained
   usage guidance and minimal navigation.
3. Prove contract behavior with isolated fixtures, then exercise the real
   safe repository path and the full proportionate validation tier.
4. Keep the report advisory after release. A rollback removes the new
   qualification paths and navigation links; existing OpenSpec and Governance
   workflows continue unchanged because they never depend on this report.

## Evidence and Acceptance Detail

The proposal owns seven stable Automated Evidence labels. Delivery must keep
them separate because they establish different claims:

| Proof | Comparison or observation | What a pass establishes | What it does not establish |
| --- | --- | --- | --- |
| Automated Evidence 1 | Report fields versus the same-invocation OpenSpec Status and Apply Instructions JSON paths | Exact parity for the OpenSpec facts exposed by the report and preservation of opaque nested values | Parity with all OpenSpec behavior or with substantive Plan Review |
| Automated Evidence 2 | Report/preflight results versus the invoked existing OSGK preflight across success and failure fixtures, plus source inspection | Exact composition of preflight facts and diagnostics without a competing implementation | Correctness of new OSGK structural rules or superiority |
| Automated Evidence 3 | Existing Plan Review, reviewer-profile, and lifecycle ownership checks with report present, absent, blocked, and conflicting | The governing workflow remains authoritative and operationally unchanged | That agents will use the optional report or that it improves outcomes |
| Automated Evidence 4 | Fixture-controlled known answers for every new rule with a frozen clock | Exact new-rule derivation, result class, provenance, diagnostic, aggregation, and failure behavior | Real-world usefulness or burden reduction |
| Automated Evidence 5 | Pre/post state comparison and architecture inspection across success and failure | Read-only, advisory, one-policy, no-authority, no-persistence, and no-dispatch boundaries | Absence of every possible future misuse |
| Automated Evidence 6 | Manifest validation, two clean generations, controlled drift, and source-owner checks | One reproducible rule owner and synchronized JSON/Markdown projections | Human usefulness of every explanation |
| Automated Evidence 7 | Documented installed entry path plus repository, distribution, OpenSpec, and diff checks | One integrated safe scenario and repository compatibility | General adoption, efficiency, or superiority |

Each evidence section in `evidence.md` must record its exact supplier or
baseline, command or observation, compared paths and fields, expected and
actual result, limitation, and affected claim. A failure in one label cannot
be hidden by a pass in another. Evidence may be delegated only to a named
result that preserves the same comparison and limitation.

Human Acceptance 1 starts from the documented installed-user entry point and
inspects one safe report for a representative missing required object or
invalid explicit configuration. The owner decides whether the explanation is
understandable and useful while remaining unmistakably advisory. Later field
retention or promotion is outside this acceptance and remains with Roadmap
Item 3.

Later naturally occurring shadow qualification is not another delivery
evidence label. It compares report fields with direct source inspection and
records correct facts, useful blockers, false facts or blockers, missed
blockers, inconclusive results, and burden introduced or avoided under the
lightweight contract. Only that later evidence may support a local usefulness
claim, and a separately authorized comparative experiment would be required
for any broader superiority claim.
