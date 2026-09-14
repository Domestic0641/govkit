# Confirm a governed frame in Codex through Paseo

The first supported agent action carries a qualified governed frame between
ordinary responses without parsing prior footers. It is agent-invoked: it does
not install a hook, watch host messages, or make stored state authoritative.

First classify the newest input. Questions, feedback, and accepted operations
that propose no development action exit through their existing contract; they
do not retrieve or submit a development frame. For BUILD/CHANGE, when the
configured safety mode is `confirmed-frame`, run:

```sh
osgk governance.confirm-frame retrieve
```

Retrieval always returns a small descriptor for a complete private packet file:
its path, byte count, SHA-256 digest, ordered manifest, and completion marker.
Read that file completely. Submission repeats the descriptor, and the CLI
checks the file mechanically before accepting any judgment. There is no packet
size threshold and no need for the agent to decide whether command output was
truncated.

The packet separates two stages. The CLI first discovers current facts and
applicable instructions. The already-classified BUILD/CHANGE request then
accounts for every frame section with exactly one choice:
`retain` with a current applicability reason, `replace` with the complete new
section, or `unresolved` with the missing decision. Relevant unresolved meaning
stops admission and consequential work.

Project configuration is readable YAML. The governed-action safety fallback
defaults to full Governance when configuration is absent or malformed. A
current owner safety direction takes precedence. Configure the explicit safe
mode and, when needed, enable the private temporary audit trace:

```yaml
governanceSafety: full-governance
confirmFrameAudit: true
```

While `full-governance` applies to this mechanism, do not invoke or rely on it
for qualification or rendering. Read the recorded Governance, selected skill,
and triggered standards directly. Normal CLI use resumes only after the
recorded restoration conditions and an explicit scoped owner decision.

`OSGK_CONFIRM_FRAME_AUDIT=1` and `=0` are explicit launch-wide enable and
disable overrides; any other value fails closed. The trace records
correlated packet creation, retrieval, verification, judgment attempt,
validation rejection, accepted or unresolved result, command exit, recovery,
retry, and rendering events; it is evidence for inspection, never authority.

The fact catalog and generated reference trace every fact name through its
exact registered collector, selector, projector, validator, provenance,
failure, freshness, and applicability contract. Startup rejects even another
supported value when it is not the value registered for that fact, and rejects
a supplier implementation path that differs from the collector. Applicability
selects base facts and additional OpenSpec-target facts from the registry.
Supplier errors, malformed successful results, and conflicting source
identities produce the affected fact's declared failure result instead of
invented semantic state. The registered freshness policy decides
whether an earlier observation can be reused; invocation facts are always
collected again. OpenSpec runtime observations preserve the executable,
observed and required versions, preflight status, and compatibility result;
Doctor observations preserve `healthy` and its structured status; Apply
progress preserves its counters and state. Artifact dependency identities and
session/runtime binding fields are type checked rather than accepted by key
presence alone.

For an OpenSpec change, add `--change <name>` so the base repository/session
observations are extended only with applicable change facts from their existing
OpenSpec suppliers.

The command starts with a short procedure: interpret the newest owner message
already present in the conversation, inspect every declared packet section,
make an explicit frame judgment, and ask the owner when uncertainty changes
permission. The packet then supplies the prior frame, current facts, canonical
rule identities, and one submission contract. Its bounded Governance units
always include one copy of the complete numbered frame procedure, owner
overrides, and clear communication. Each rule carries its applicability
condition, which governs when the agent applies it and forms part of packet
identity. The submission identity also binds the deterministic closure of every
local schema referenced by its public record, result, and judgment schemas.
Structural facts never decide authority, readiness, or inheritance.

Every exact packet is written atomically inside the private session boundary.
The response returns only its bound file descriptor, ordered manifest,
read-and-verify instruction, and expected completion marker. Read the complete
file before judgment. Direct packet output and size thresholds are retired.

Submit one JSON judgment through standard input or `--judgment <path>`. The
runtime validates the complete object and every replacement value against the
public judgment schema closure before semantic processing. Its finite admitted
Draft 2020-12 vocabulary preserves JSON structural equality, including
property-order-independent objects, and counts string length by Unicode code
point. Unsupported keywords and malformed or unsupported schema forms fail
before instance validation.
Inheritance requires a whole-frame applicability rationale; requalification
supplies a complete affected frame, never a permissive patch. The response
requires an explicit compatibility projection on every submission. It derives
approved scope and authorized sequence from the accepted frame, but preserves
the explicitly qualified trusted checkpoint. Fresh observed HEAD detects
agreement or drift; it never establishes checkpoint trust. The response
starts with the accepted revision and a recovery instruction. `recover
--revision <n>` returns that historical result and deterministic historical
rendering without applying the judgment again. It also reports fresh
observations and requires fresh qualification before present reliance. An identical retry, including from a
nonzero predecessor, returns the same revision; changed or stale input fails
closed.

An unresolved judgment is also bound to the latest accepted revision and the
current packet context before the CLI returns its non-admitted diagnosis. A
wrong expected revision or changed observation, rule applicability, action, or
transitive schema returns a stale-context failure and requires fresh retrieval.
The unresolved response includes a deterministic display beginning `Governed
Frame`; it names the missing decision, permitted read-only continuation, and
any historical accepted revision without presenting that history as current
qualification. It displays current action, applicable authority, and authorized
sequence explicitly as not currently qualified and never fills those fields
from historical state.

Use the exact descriptor and digest returned by retrieval. A complete
BUILD/CHANGE submission has this shape; copy descriptor values from retrieval
and replace the illustrative frame identities with current qualified values:

```json
{
  "classification": "build-change",
  "packet": { "packet": "<sha256>", "path": "<private path>", "bytes": 0, "sha256": "<sha256>", "manifest": ["procedure", "action", "prior-record", "observations", "canonical-rules", "submission"], "expectedMarker": "OSGK_CONFIRM_FRAME_PACKET_COMPLETE" },
  "sections": [
    { "section": "target", "decision": "replace", "value": "example-change" },
    { "section": "currentAction", "decision": "replace", "value": { "status": "active", "id": "change-execute" } },
    { "section": "authority", "decision": "replace", "value": { "permission": "bounded-mutation", "scope": ["documented paths"], "sequence": [{ "action": "change-review", "retainedGate": true }], "provenance": ["exact owner direction"] } },
    { "section": "relationships", "decision": "replace", "value": [{ "kind": "roadmap", "status": "absent" }, { "kind": "other", "status": "absent" }, { "kind": "unknown", "status": "unknown" }] },
    { "section": "validity", "decision": "replace", "value": { "dependencies": [{ "kind": "git-head", "value": "<observed 40-character HEAD>" }] } }
  ],
  "outcome": "requalified",
  "sourceRevision": 0,
  "contextDigest": "<retrieved context digest>",
  "rationale": "Why this whole judgment is current",
  "compatibility": { "lifecycleGate": "<gate>", "phase": "<phase>", "mode": "change-driven", "approvedScope": "<reconsidered scope>", "trustedCheckpoint": "<qualified trusted checkpoint>", "authorizedSequence": [] },
  "sessionStatus": { "outstandingDecisions": [], "blockers": [], "recommendedNextAction": "<next action>", "controlReturnReason": "<reason>" },
  "contradictions": []
}
```

For an unresolved section, omit `value` and provide both a non-empty
`rationale` and the exact `ownerDecision` needed. The result is non-admitted and
does not change the accepted revision.

The returned display begins `Governed Frame`. Put it at the start of the actual
assistant response. At control return, supply the latest frame and disposition,
refresh workspace observations, and put the rendered canonical footer in the
response. Command output alone does not prove visible placement.

## State, privacy, and concurrency

Session records live below the current user's permission-restricted temporary
runtime directory. Their key isolates user, repository, canonical worktree,
Codex thread, and Paseo agent. They contain structured frame, observation,
result, and session-status data only—never the raw prompt or transcript.
Before directory creation, permission repair, temporary-file writing, append,
or replacement, the shared filesystem boundary checks every existing ancestor
for directory type, symlinks, resolved-path agreement, unsafe writable access,
and required ownership at the controlled boundary. Unsafe paths are rejected
before changing their target. Repository snapshots use the same ancestor check
from the qualified canonical project boundary, require a real `.osgk`
directory and ordinary non-link final file, and use authorized project-write
access. Normal collaborative project modes are accepted; this does not weaken
private runtime storage or claim protection from an actor who can otherwise
modify the authorized project.

A private per-session exclusive claim serializes updates. An exact replay
returns the accepted record. A competing writer, wrong session, changed
decision-relevant observation, or stale judgment is refused without replacing
the prior record. Missing or unusable temporary state returns to reconstruction
from current evidence and the committed frame. Changed branch, HEAD, unexplained
dirt, unsafe permissions, or incomplete bindings cannot silently inherit
authority. Never weaken sandbox or filesystem permissions to make the adapter
work.

Set `OSGK_CONFIRM_FRAME_AUDIT=1` only for temporary owner inspection. It writes
private correlated JSONL journey events, including packet identity, attempts,
results or rejection, accepted revision, actual exits, recovery/retry, and
rendered input/output references. A successful public snapshot write records
the written path and its command exit. If state or a snapshot is persisted but
the following audit append fails, the response preserves the accepted revision
or written path and separately reports the audit failure. The trace
contains no raw prompt or transcript, is not loaded into ordinary context, and
proves neither authority, model receipt, nor visible response placement.
The owner who enables inspection also owns retention and cleanup of the private
temporary trace; disable it after inspection and remove it under the same
session boundary when it is no longer needed.

## Checkpoint meaning and fallback

Every governed checkpoint receives the confirmed frame, writes the root
`.osgk/governed-frame.yaml` snapshot as readable YAML, commits it with scoped
effects, and verifies its exact blob from the resulting tree. Git associates
content with a commit; the file does not authenticate governance, review, or
acceptance. Existing governed records continue to attribute materially
different earlier contributions.

Existing lifecycle actions retain direct entry when this temporary integration
is unavailable. Repeatedly missed invocation or visible placement, inadequate
identity isolation, or a simpler native host facility returns the design to
Plan Review. Do not silently add another adapter, hook, plugin, daemon, service,
cache, or transcript archive.

Codex through Paseo is development and experiment support. No production-ready
claim is permitted until a separately planned and reviewed Pi-through-Paseo
compatibility change proves invocation, identity, private state, complete
delivery, submission, rendering, recovery, installation, and concurrency.
