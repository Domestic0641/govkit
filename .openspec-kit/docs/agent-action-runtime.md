# Confirm a governed frame in Codex through Paseo

The first supported agent action carries the smallest qualified context needed
for governed work between ordinary responses. It is agent-invoked: it installs
no hook, watches no host messages, and never makes stored state authoritative.
Codex through Paseo remains a development and experiment path, not a production
claim.

## Owner and agent journey

Questions, feedback, and accepted operations that request no development action
stay outside this mechanism. For BUILD/CHANGE, the agent:

1. retrieves a compact Stage 1 inheritance check;
2. reviews only changed observations and returns `inherit` or `requalify`;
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

With an accepted baseline, retrieval returns native Markdown containing the
accepted revision and frame digest, binding result, qualification-identity
digest for the action, rules, and schema closure, changed observations,
unchanged count/digest, complete observation-set digest, compact-packet digest,
and the two choices. It omits unchanged observation values, the accepted frame,
full Governance, schemas, and Stage 2 instructions. Use `--json` only for the
equivalent compact structured representation. A legacy record without the
qualification identity enters Stage 2 once to establish the new baseline.

Submit the Stage 1 decision through standard input or one file:

```sh
osgk governance.confirm-frame decide \
  --change <change-name> \
  --decision /absolute/private/path/inheritance-decision.json
```

```json
{
  "decision": "inherit",
  "sourceRevision": 4,
  "compactDigest": "<Stage 1 digest>",
  "observationSetDigest": "<Stage 1 observation digest>",
  "bindingDigest": "<Stage 1 binding digest>",
  "rationale": "Why the complete accepted frame remains applicable"
}
```

`inherit` carries the complete accepted frame forward without producing Stage
2. `requalify` changes no accepted state and returns the Stage 2 descriptor. A
missing, unusable, wrong-session, or pre-delta baseline enters Stage 2 directly
or stops with its bounded diagnostic.

Stage 2 returns a private path, byte count, SHA-256 digest, ordered section
manifest, and completion marker. Read that Markdown file completely. It renders
instructions and governing text as native Markdown and uses fenced JSON only
for exact structured values. Submission verifies the same bytes and descriptor
again. Its semantic order remains `procedure`, `action`, `prior-record`,
`observations`, `canonical-rules`, and `submission`.

The CLI supplies mechanical facts and canonical instruction text. The agent
alone judges semantic meaning. `retain` requires a current applicability
reason; `replace` supplies the complete section; `unresolved` supplies the
reason and exact owner decision. Consequential unresolved meaning prevents
admission.

Keep the same target on Stage 2 submission:

```sh
osgk governance.confirm-frame submit \
  --change <change-name> \
  --expected-revision <revision> \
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

Copy the packet descriptor and context digest from retrieval and replace every
illustrative value with current qualified meaning:

```json
{
  "classification": "build-change",
  "packet": { "action": "governance.confirm-frame", "packet": "<sha256>", "path": "<private path>", "bytes": 0, "sha256": "<sha256>", "manifest": ["procedure", "action", "prior-record", "observations", "canonical-rules", "submission"], "expectedMarker": "OSGK_CONFIRM_FRAME_PACKET_COMPLETE" },
  "sections": [
    { "section": "target", "decision": "replace", "value": { "identity": "example-change", "roadmap": "roadmaps/example#item-1" } },
    { "section": "currentAction", "decision": "replace", "value": { "status": "active", "id": "change-execute" } },
    { "section": "authority", "decision": "replace", "value": { "authorizedEffect": "bounded-mutation", "scope": ["documented paths"], "authorizedSequence": [{ "action": "change-review", "retainedGate": true }], "provenance": ["exact owner direction"] } }
  ],
  "outcome": "requalified",
  "sourceRevision": 0,
  "contextDigest": "<retrieved context digest>",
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

Repository, worktree, session, observed HEAD, dirt, packet identity, and facts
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
and optional safety fallback. An unregistered action cannot dispatch. A fact
declaration without a matching implementation fails startup. YAML supplies no
shell, expressions, or dynamic imports.

## State, privacy, and recovery

Session records live in one current-user OSGK directory below the temporary
runtime location, partitioned by user, repository, canonical worktree, Codex
thread, and Paseo agent. They contain structured frame, observations, result,
compatibility, and session status—never raw prompts or transcripts. The runtime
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
