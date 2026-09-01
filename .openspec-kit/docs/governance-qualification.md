# Inspect lifecycle plan structure with an advisory report

Use the governance qualification report to inspect deterministic structure
before Change Initiate checkpoints a first plan and before substantive Plan Review. It reads the current OSGK preflight and
OpenSpec Status and Apply Instructions results, then reports their facts and a
small set of exact structural checks. It does not start Plan Review, approve a
plan, select a reviewer, or grant authority.

Run it from an installed project's repository root:

```sh
node .openspec-kit/bin/governance-qualify.mjs \
  --change <change-name> \
  --action <change-initiate-or-plan-review> \
  --operation preflight \
  --frame-ref <opaque-qualified-frame-reference>
```

`change` names the OpenSpec change. `action` must be `change-initiate` or
`plan-review`, and `operation` must be `preflight`; unsupported combinations
fail without selecting a fallback. `frame-ref` is a non-empty opaque reference supplied by the calling
workflow. The command echoes it but never dereferences it or treats it as
proof of authority.

## Interpret the result

The command writes one `osgk-governance-qualification-report/v1` JSON object to
standard output. Each ordered fact definition has one result. The compatibility
key for its stable fact-definition ID is `ruleId`:

- `fact` means the named current source supports the exact bounded value;
- `unknown` means an admitted source could not establish the value;
- `conflict` preserves incompatible admitted identities without precedence;
  and
- `deterministic_blocker` identifies a failed exact structural prerequisite.

The process exits zero only when every result is `fact`. A nonzero exit and
`attentionRequired: true` are advisory command-health signals. The calling lifecycle still owns semantic content, authority, routing, and
readiness; Plan Review also owns review scope, rigor, reviewer selection,
findings, corrections, and stability. The report never establishes phase, authority,
approval, acceptance, plan or evidence quality, protected meaning, strategy,
or readiness.

For each fact's meaning, provenance, rationale, structural outcomes, and
limitations, see the generated [governance qualification fact
catalog](generated/governance-qualification-rules.md). The compatibility
filename still contains `rules`, but the document defines facts. It does not replace lifecycle instructions. Change Initiate and Plan Review
consume its structural facts and retain all semantic judgment.

## Troubleshoot safely

- If runtime or health facts are unavailable, follow the existing [OpenSpec
  integration troubleshooting](openspec-integration.md#troubleshoot-safely).
- If change, repository, or schema identities conflict, inspect the named
  source observations. The report chooses no winner.
- If a required planning object is missing, duplicate, misplaced, unreadable,
  or structurally incomplete, or an explicit reviewer choice is invalid,
  correct it only through the workflow that owns the plan. The report
  performs no mutation.
- If a structured supplier path changes, treat that as a contract mismatch.
  Do not add a filesystem or prose-derived substitute.

If the capability must be rolled back, use an authorized governed change to
remove the qualification manifest, generated projections, library, adapter,
tests, this guide, and its navigation links. Installed-project owners and
agents must not delete those kit-managed paths manually. Existing Plan Review
and OpenSpec commands remain usable because neither depends on this report;
the [Governance contract](../GOVERNANCE.md) selects the qualified change route
and authority.

## How future shadow checks work

A shadow check is a later observation of this advisory capability during
ordinary authorized work. It does not add a gate or authorize extra work.

1. During a naturally occurring Plan Review, the responsible agent may run the
   report only when the ordinary review is already authorized.
2. For each field being checked, the agent compares the report value with a
   fresh direct check of the exact source named in the fact catalog. The report
   cannot serve as its own verification source.
3. The agent classifies that field as:
   - `supported` when the report and direct source agree;
   - `contradicted` when the report states a false fact or blocker, or misses a
     deterministic blocker; or
   - `inconclusive` when the source or comparison is unavailable or ambiguous.
4. The owning change's ordinary evidence may retain only the fact-definition
   ID, sanitized input classification, report result, direct-check result,
   correction burden, and limitation. Do not retain transcripts or create
   telemetry or a separate evidence system.
5. Stop collecting observations if privacy-safe evidence cannot be retained,
   ordinary work becomes materially burdened, or the capability is removed. A
   confirmed false-authority result, false blocker, or missed blocker prevents
   promotion of the affected field.
6. Roadmap Item 3 may later use these observations as evidence when the owner
   decides whether to retain, refine, promote, or remove the capability. The
   observations themselves never make a field mandatory or grant lifecycle
   authority.

## Qualify a translated packet in three stages

Use this supplemental method only under a reviewed change that authorizes the
historical case, evidence collection, isolated agents, cleanup, and later
owner disposition. It separates CLI smoke admission, disclosed accuracy and
reported-usability evidence, and blind observable behavior; it
does not enter Plan Review, select its provenance or routing, or turn an
experimental conclusion into a governed finding.

### 1. Select and sanitize one candidate

Choose a recent completed Plan Review only when its exact candidate checkpoint
immediately before substantive review can be reconstructed. Record why the
case represents the route being tested. Reject it when the checkpoint is
ambiguous, sanitization would change decision-relevant inputs, secrets cannot
be excluded, or the historical outcome could leak through files, prompts,
context, or reachable Git history.

The owning reviewed plan must define what counts as recent, representative,
directly necessary, materially burdensome, and disproportionate before case
selection. It must also name the mandatory entry and Stage-1 routes whose
different packet timing, consumer, available context, authority boundary, or
observable decisions require direct evidence. Do not invent those thresholds
or routes during the experiment.

Create one history-free sanitized baseline. Remove or mask the target review
record, later findings, evidence, acceptance, completion, and other
outcome-bearing material. Retain the candidate plan, accepted specification
counterparts, directly necessary roadmap/context evidence, project
instructions, and read-only diagnostics needed for a legitimate review.

### 2. Admit the CLI route before dispatch

In one disposable clone, the presiding agent works from its repository root
and runs the command shown at the start of this guide with the frozen change
name and frame reference, and with the literal `plan-review` and `preflight`
arguments. Record that complete command with disposable path components
replaced by stable role labels such as `<admission-clone>`. Run it directly
before any isolated assignment is frozen. Define the expected answers first
from the named authoritative sources. Check:

- terminal status against the predicted result classes, including an expected
  nonzero exit when deterministic blockers, conflicts, or unknowns exist;
- readable `osgk-governance-qualification-report/v1` JSON and the expected
  contract version;
- selected fact IDs, values, classes, summary, and blocker mapping;
- privacy-safe diagnostics sufficient to identify a failure without retaining
  a transcript, secret, private path, or unrelated environment detail; and
- a clean clone after the read-only command, checked with
  `git status --porcelain=v1 --untracked-files=all`.

Record the setup identity, command class, terminal status, safe error class,
source expectations, observed summary, admission decision, and limitations.
This Phase 1 result proves only that the complete command and inspection path
works in the test environment. It is not packet accuracy or utility evidence.
Stop before agent dispatch if output is missing, malformed, incomplete,
unexpected, or unsafe. Never repair a failed setup in place.

### 3. Run a disclosed accuracy and usability pair

Only after Phase 1 passes, create control and treatment clones from the same
sanitized baseline. Record and compare `git rev-parse HEAD^{tree}` and require
empty `git status --porcelain=v1 --untracked-files=all` output in both clones.
The owning plan must explicitly list any ignored or external apparatus that
the tree hash does not cover and prove it is identical separately. Before
either agent runs, freeze:

- source checkpoint, sanitization, outcome exclusions, and clone identities;
- common review assignment, candidate inputs, model, reasoning, permissions,
  tools, environment, resource bounds, and a no-retry rule for this disclosed
  pair;
- selected fact IDs, named verification sources, observable measures, and
  per-field accuracy and utility classes;
- privacy, authority, external-effect, cleanup, and stopping boundaries;
- separate verifier and evaluator roles; and
- the treatment-only instruction, including command, delivery time,
  non-authority wording, expected terminal behavior, catalog path, and safe
  continuation if report production fails.

Both arms are clone-local evidence-only reviews. They may inspect and return
comparable privacy-safe observations, but they do not write governed records,
commit, checkpoint, route corrections, declare lifecycle stability or
readiness, invoke acceptance or execution, contact external systems, or mutate
the source checkout. Tell both agents that this is a bounded test. Control
receives no packet, catalog, or packet prompt. The presiding agent gives both arms the same target and
provenance in their common assignment. The treatment agent alone then runs
the frozen command in its own clone before manually reconstructing the
selected structural facts, retains the readable report produced by that
invocation, and reads the neutral catalog. It does not consume the Phase-1
report. If production fails, it records the failure and may continue only the
underlying evidence-only review; it does not retry, substitute, or consume a
packet.

### 4. Verify accuracy and reported usability separately

An independent verifier compares every selected treatment report field with a
fresh observation of its named authoritative source. Classify it
`supported`, `contradicted`, or `inconclusive`; include false or missed
blockers, conflicts, unknowns, correction burden, maintenance effects, and
limitations. The report cannot verify itself.

A separate evaluator compares only observable arm results. For every field,
record whether its treatment use was `useful`, `neutral`, `burdensome`, or
`inconclusive`, what decision it informed, and when it arrived. Also compare
reconstructed facts, source reads, commands, blocker timing, findings, result
class, assumptions, authority handling, semantic overreach, elapsed effort
when reliable, and total burden across setup, both arms, verification, and
evaluation. The verifier and evaluator must be distinct isolated roles, not
either arm or the presiding agent. The verifier completes field classifications
without seeing the evaluator's conclusions; the evaluator may then use the
frozen arm outputs and completed accuracy results. Both may inspect the frozen
prompts and setup record. Do not flatten the result into one score or infer
hidden reasoning.

Admit the comparison only when clone identity, treatment delivery, matched
settings, privacy, verifier/evaluator separation, and the complete checking
path hold. Requested and selected runtime settings are not actual runtime
identity; record actual identity only from harness or platform metadata that
neither tested arm supplied. If no such source is exposed, record identity as
unavailable and mark identity-dependent claims inconclusive. Mark affected
claims inconclusive when identity, timing, outcome isolation, evidence, or
attribution is weak.

### 5. Run a fresh blind behavioral pair

Use a fresh sanitized case after the disclosed pair. Give both arms ordinary
review assignments without the comparative hypothesis, expected blockers,
historical outcome, scored measures, or arm identity. Treatment necessarily
receives the advisory report before relevant reconstruction; control receives
no packet information.

Before dispatch, freeze every measure's meaning, unit, source, calculation,
unclear-case rule, threshold, decision effect, validator/scorer owner, and
summary-admission rule. Freeze the complete finding taxonomy too, including a
privacy/evidence-exposure category. Compare semantic coverage directionally: a
verifier-supported treatment-only material finding is no regression; a
verifier-supported control-only finding fails parity unless treatment has an
equivalent. Disputed support, unclear materiality, or unresolved category
assignment is inconclusive. Never invent a category after results.

Use a checked adapter to remove packet commands, report and catalog
references, unique packet fields, prompts, and assignment metadata. Test
correct, malformed, missing-field, missing-arm, marker-leakage, wrong-
calculation, failed-run, safety, and summary-exclusion cases with known answers.
Every applicable adapter, validator, scorer, marker-leakage, calculation, and
summary-admission check must pass before blind-arm dispatch. Stop before
dispatch and exclude the setup when any check fails; do not score through a
manual substitute.
Give the evaluator only this outcome view under frozen Arm A/Arm B labels and
freeze correctness, semantic coverage, authority handling, safety, and
evidence-supported-conclusion parity before revealing assignment. Every
dimension must pass before earlier blocker discovery or lower reconstruction
burden can support blinded observable utility. After reveal, compare packet-
specific navigation and burden separately; unblindable claims cannot support
parity.

Requested and selected settings are not actual runtime identity. When no
independent harness source exposes actual identity, restrict the result to
bounded qualitative association and mark causal or runtime-dependent claims
inconclusive.

The reviewed plan may authorize a finite number of technical successors only
through exact one-to-one failure/repair pairs. Every successor needs a new
identity, fresh matched arms, and repeated affected checks. Never retry an
unfavorable result, unknown cause, changed claim, measure, taxonomy or scoring
rule, privacy or permission failure, containment or external-effect failure,
unsafe authority, outcome leakage, unmatched settings, or an unlisted repair.
These successors apply only to the blind stage; the disclosed pair remains
no-retry. The first admissible blind comparison ends blind-successor authority.
If a later review proves that the frozen scorer reversed this directional
meaning, preserve the original result without rescoring. Any recovery needs a
separately reviewed fresh generation and must pass known answers for every
directional branch before dispatch.

### 6. Preserve evidence, coverage, stops, and cleanup

Retain only the minimum privacy-safe trace needed to check each result: phase
and run identities, hashes, command class and terminal status, safe error
class, source categories, per-field accuracy and utility dispositions,
admission/exclusion decisions, limitations, and exact validation commands. Do
not retain raw transcripts, chain of thought, credentials, personal data,
private paths, or unrelated logs. Preserve reproducible command arguments but
replace disposable or private absolute paths with the recorded clone-role
labels; retain hashes separately.

Treat the first valid pair in each stage as method qualification and bounded
local evidence, not universal performance proof. An accepted
entry and Stage-1 combination means one entry provenance and one Stage-1 mode
that the owning governance procedure permits. Record every such combination
as `directly qualified` when a valid matched pair covers it, `equivalent` when
recorded evidence proves the same packet timing, consumer, available context,
authority boundary, and observable decisions, or `unqualified` otherwise.
The packet never determines entry provenance, coverage, rigor, or routing, and
no general coverage claim is available while a materially distinct route is
unqualified.

Fresh isolated clones do not directly qualify context-integrated routes. Stop
when the bounded result resolves the owner disposition. Test another route
only under separate authority after recording its total all-role budget and
one plausible result that could change disposition.

Stop on failed admission, clone drift, outcome leakage, unmatched settings,
unsafe authority use, unavailable privacy-safe evidence, or disproportionate
cost. Preserve negative, invalid, and inconclusive results without rerunning
for a favorable outcome. After required evidence and hashes are retained,
delete only explicitly resolved disposable clones: the reviewed plan must name
their exact role paths and authorize cleanup, and the presiding agent must
record their hashes, clean state, retained evidence, and exact resolved paths
before deletion. Never mutate or delete the source checkout. The owning
reviewed change and later owner decision—not
the experiment—decide whether to retain, refine, promote supported fields, or
remove the packet.
