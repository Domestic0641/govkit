# Confirm a governed frame in Codex through Paseo

The first supported agent action carries the smallest qualified context needed
for governed work between ordinary responses. It is agent-invoked: it installs
no hook, watches no host messages, and never makes stored state authoritative.
Codex through Paseo remains a development and experiment path, not a production
claim.

## Owner and agent journey

Simple explanations and pure accepted operations need no development submission.
Interpret mixed requests and authority changes together; reviewed-plan or delivery
feedback enters its owning Review Stage 2 without granting new permission. For BUILD/CHANGE, the agent:

1. retrieves a compact Stage 1 inheritance check;
2. compares the newest owner message with the complete previous frame, its
   selected factual basis, and any changed observations, then returns one
   opaque request reference with `inherit`, `requalify`, or `operate`;
3. when requalification is selected or mechanically required, reads the
   complete private Stage 2 Markdown packet and returns one `retain`, `replace`,
   or `unresolved` decision for each frame section;
4. places the returned `Governed Frame` text before substantive content; and
5. renders control return from the accepted frame, fresh observations, and the
   actual disposition.

Retrieve with the applicable target so target-dependent facts are selected:

```sh
osgk governance.confirm-frame retrieve --change <change-name>
```

Both stages have one title and Procedure, Facts, Rules. The procedure owns the
judgment, submission, recovery, and handoff. Facts shows the exact accepted
candidate once, with selected evidence: equal values appear once and changed
values appear as before/after. A committed snapshot is labelled historical and
never substituted for the accepted candidate. Fact presenters preserve readable
multiline content, typed failures, source limitations, and Git status columns.
Stage 1 references the shared rules; Stage 2 includes applicable rule bodies.
`--json` returns the structured result; integrity data stays outside ordinary
instruction reading.

Before Stage 1 is rendered, the action checks a closed list of categorical
conditions: missing or unusable accepted state, an unverifiable observation
baseline, repository/worktree/session binding mismatch, qualification/action/
rule/schema identity mismatch, or mechanical target-identity conflict. Those
conditions enter Stage 2 directly. Every other case remains a semantic agent
decision, including unchanged facts paired with a materially changed owner
message. A legacy record without current qualification identity enters Stage 2
once to establish the new baseline.

Submit the Stage 1 decision through standard input or one file:

```sh
osgk governance.confirm-frame decide \
  --change <change-name> \
  --decision /absolute/private/path/inheritance-decision.json
```

```json
{
  "request": "<opaque request reference>",
  "decision": "inherit",
  "rationale": "Why the complete accepted frame remains applicable"
}
```

`inherit` carries the complete accepted frame forward without producing Stage
2. `requalify` changes no accepted state and returns the Stage 2 request and
   private Markdown path.
`operate` leaves the development frame and snapshot unchanged. A
missing, unusable, wrong-session, or pre-delta baseline enters Stage 2 directly
or stops with its bounded diagnostic.

Stage 2 returns an opaque request reference and a private Markdown path. Read
that file completely. The runtime binds the reference to the stage, action,
source revision, session, observations, rules, procedures, presentation,
schemas, and preserved body; the judgment does not retranscribe them. Its
ordinary instruction uses the same Procedure / Facts / Rules structure.
Each stage is authored only in its `procedures/confirm-frame-stage-N.md` file.
The private `.md` view contains that instruction; the corresponding `.packet`
contains the body and complete diagnostic context, including schemas and raw
records. Retrieval returns both paths, the instruction byte count and hash,
and the opaque request. Submission verifies both files before accepting meaning.
To inspect the bound technical context, use:

```sh
osgk governance.confirm-frame inspect --request <request> --json
```

Conditional rules use `--owner-override applicable|inapplicable|unknown` and
`--substantial-communication applicable|inapplicable|unknown`. Use the same
options on retrieval, decision, and submission. These are agent-supplied
applicability judgments, never permission grants. Unknown is the default:
the instruction names the condition and source and requires consultation before
reliance. Known-inapplicable bodies are omitted; applicable bodies appear once.
Changing applicability invalidates an outstanding request. The CLI does not
classify the owner message. Ordinary frame/routing rules always apply.

The CLI supplies mechanical facts and canonical instruction text. The agent
alone judges semantic meaning. `retain` requires a current applicability
reason; `replace` supplies the complete section; `unresolved` supplies the
reason and exact missing evidence or owner decision. Consequential unresolved meaning prevents
admission.

Keep the same target on Stage 2 submission:

```sh
osgk governance.confirm-frame submit \
  --change <change-name> \
  --judgment /absolute/private/path/judgment.json
```

An accepted Stage 1 or Stage 2 response gives the revision and recovery
instruction first. Exact retry returns the same revision. `recover --revision
<n>` returns a historical result and requires fresh qualification before
present reliance. Changed observations, packet identity, schema closure, rule
applicability, binding, or target fail closed as stale context.

## Invocation-scoped safety

When Governance says the candidate confirmation path cannot be trusted, invoke
the common dispatcher with `--safety`:

```sh
osgk governance.confirm-frame --safety
```

This path bypasses candidate frame, result, session, and renderer use. It checks
the action-declared Markdown fallback for repository containment, ordinary
non-link file type, and readability, then returns only an instruction naming
that source. The result grants no authority. Governance and root instructions
decide whether the fallback is qualified.

If no declared fallback is usable or qualified, the dispatcher returns
`safety-fallback-unavailable` and directs the agent to consult the known root or
last-reliable source directly, or stop. Safety never falls through to normal
action execution. While changing the dispatcher or resolver itself, bypass it
and read the known reliable source directly.

There is no persistent safety mode, restoration configuration, environment
override, or secondary controller.

## Stage 2 judgment example

Copy only the opaque request reference from retrieval and replace every
illustrative semantic value with current qualified meaning. Include
compatibility or session-status values only when establishing them or changing
their non-derivable meaning:

```json
{
  "classification": "build-change",
  "request": "<opaque request reference>",
  "sections": [
    { "section": "target", "decision": "replace", "value": { "identity": "example-change", "roadmap": "roadmaps/example#item-1" } },
    { "section": "currentAction", "decision": "replace", "value": { "status": "active", "id": "change-execute" } },
    { "section": "authority", "decision": "replace", "value": { "authorizedEffect": "bounded-mutation", "scope": ["documented paths"], "authorizedSequence": [{ "action": "change-review", "retainedGate": true }], "provenance": ["exact owner direction"] } }
  ],
  "outcome": "requalified",
  "rationale": "Why the complete judgment is current",
  "compatibility": { "lifecycleGate": "<gate>", "phase": "<phase>", "mode": "change-driven", "approvedScope": "<scope>", "trustedCheckpoint": "<qualified checkpoint>", "authorizedSequence": [] },
  "sessionStatus": { "outstandingDecisions": [], "blockers": [], "recommendedNextAction": "<next action>", "controlReturnReason": "<reason>" },
  "contradictions": []
}
```

The frame contains only:

- `target`: identity plus an optional target-owned roadmap relationship;
- `currentAction`: the action identity and candidate/admitted/active/complete
  status; and
- `authority`: `authorizedEffect`, bounded `scope`, prospective
  `authorizedSequence`, and concise provenance.

Repository, worktree, session, observed HEAD, dirt, request identity, and facts
remain observations or mechanical record data. Lifecycle gate, phase, mode,
approved scope, trusted checkpoint, and the projected sequence remain
compatibility data. Outstanding decisions, blockers, next action, and return
reason remain session status. None grants authority.

## Fact collection and extension contracts

`.openspec-kit/config/agent-actions/facts.yaml` is the single authored fact
catalog. Its generated reference traces each identity through supplier,
selected-fact collector, projector, validator, provenance, freshness,
applicability, failure behavior, and limitation.

`collectSelectedFacts()` maps selected target facts to the finite raw OpenSpec
operations they require: Preflight, Status, or Apply Instructions. It invokes
only required operations, at most once each, shares their raw result, and then
applies every fact's existing projection and validation contract. It adds no
dependency language, executable YAML, dynamic loader, or generic cache.

The runtime has finite registries for actions, rules, facts, structured input
and output, and action-declared governed records. An action contract owns its
schemas, effects, failure route, semantic validators, renderer, packet marker,
optional safety fallback, two Markdown procedure sources, finite insertion
points, selected facts/rules, and categorical Stage 2 conditions. Markdown owns
visible order; YAML contains no competing procedure or order arrays. Unknown,
duplicate, missing, or unresolved insertion points fail closed. The complete
source and presentation identities participate in request binding. An
unregistered action cannot dispatch. A fact declaration without a matching
implementation fails startup. YAML supplies no shell, expressions, or dynamic
imports.

## State, privacy, and recovery

Session records live in one current-user OSGK directory below the temporary
runtime location, partitioned by user, repository, canonical worktree, Codex
thread, and Paseo agent. They contain structured frame, observations, result,
compatibility, session status, and an exact-submission digest—never raw prompts
or transcripts. A changed rationale, decision, or section payload is not an
exact retry. Old records without that digest require fresh qualification. The runtime
rejects unsafe links and object types, serializes updates with compare-and-swap,
and writes atomically.

Use ordinary Codex/Paseo invocation records and exact exchanged packet or
judgment files to inspect the journey. OSGK provides no supplemental audit
configuration, environment switch, JSONL logger, transcript, event ledger, or
receipt store. State any observation gap explicitly.

Missing or unusable temporary state returns to reconstruction from current
evidence and the committed frame, or a truthful stop. A prior record is an
inheritance candidate only. A matching branch or stored revision never grants
permission.

## Transitional checkpoint projection

For Item 1, `.osgk/governed-frame.yaml` contains only its snapshot schema and
the exact session-local frame used for the checkpoint experiment. The workflow
includes that file in the scoped commit and verifies its exact bytes from the
Git tree.

The snapshot is transitional. It contains no contribution records, action
history, validity bag, receipt placeholder, session status, or containing
commit SHA. File presence proves commit-to-blob association only—not a governed
event, review, acceptance, or complete provenance. Existing relied-upon
checkpoints remain immutable; separately qualified later work uses a linked
coherent successor rather than one commit per finding.

The complete chronological Human Acceptance surface is the active change's
`evidence/ha-agent-journey.md`. It distinguishes Generated, Diagnostic,
Client-observed, and Owner acceptance: pending evidence. Formal acceptance,
restoration of ordinary confirmation use, completion, and production readiness
remain separate owner-controlled decisions.

## Authoring and reconsideration

Use the [documentation requirements](../standards/documentation.md#write-agent-instructions-around-decisions)
and [small authoring aid](../templates/agent-instruction.md) when maintaining an
instruction or migrating another wrapper. Static skills name required inputs
and sources; generated instructions supply observations. This does not authorize
other wrapper migrations. Reconsider this experiment if agents repeatedly omit
required retrieval/display, isolation fails, or a supported native host route
can provide the same contract with materially less burden. Do not silently add
hooks or another state store.
