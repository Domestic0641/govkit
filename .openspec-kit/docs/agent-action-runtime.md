# Confirm a governed frame in Codex through Paseo

The first supported agent action carries a qualified governed frame between
ordinary responses without parsing prior footers. It is agent-invoked: it does
not install a hook, watch host messages, or make stored state authoritative.

## Owner and agent journey

The practical boundary is simple: ordinary operations and no-action questions
stay outside this development-frame mechanism. For BUILD/CHANGE, the agent
retrieves one private packet, reads every byte and declared schema, makes one
semantic judgment, submits it once, and places the returned `Governed Frame`
display before substantive content. At control return it renders the footer
from the resulting frame, fresh observations, and the actual disposition.

Retrieval has already happened when the agent reads the packet. The Governance
text inside the packet explains the normal entry rule; it is not an instruction
to retrieve a second packet. The YAML action definition owns the complete fixed
section order: `procedure`, `action`, `prior-record`, `observations`,
`canonical-rules`, and `submission`. Omitting, duplicating, or reordering a
section changes packet identity and prevents submission.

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
current owner safety direction takes precedence. Configure the safety mode and
enable exact-input inspection only when the harness record is insufficient:

```yaml
governanceSafety: full-governance
confirmFrameAudit: true
```

While `full-governance` applies to this mechanism, do not invoke or rely on it
for qualification or rendering. Read the recorded Governance, selected skill,
and triggered standards directly. Normal CLI use resumes only after the
recorded restoration conditions and an explicit scoped owner decision.

`OSGK_CONFIRM_FRAME_AUDIT=1` and `=0` are explicit launch-wide enable and
disable overrides; any other value fails closed. Codex/Paseo session records
already retain tool invocations and their returned output. The optional OSGK
trace fills the narrower gap those records can leave when a command names an
input file: it records the exact structured input bytes consumed by this
action. It is inspection evidence, never authority.

The fact catalog and generated reference trace every fact name through its
selected-fact collector, supplier, selector, projector, validator, provenance,
failure, freshness, and applicability contract. `collectSelectedFacts()` is
the supported collection entry: it obtains shared Git/base or OpenSpec source
material once for the selected IDs, then `collectRegisteredFacts()` invokes
each registered projector and validator. The catalog's supplier implementation
names the source owner; it is intentionally distinct from the selected-fact
collector and per-fact projector. Startup rejects even another supported value
when it is not the value registered for that fact. Applicability selects base
facts and additional OpenSpec-target facts from the registry.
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

Keep the same OpenSpec target on retrieval and submission. For example:

```sh
node .openspec-kit/bin/osgk.mjs governance.confirm-frame submit \
  --change confirm-governed-frame \
  --expected-revision 0 \
  --judgment /absolute/private/path/judgment.json
```

Omitting `--change` changes the selected fact set and correctly returns
`confirmation-context-changed`; retrieve again or repeat the submission with
the original target rather than weakening the packet check.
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
  "packet": { "action": "governance.confirm-frame", "packet": "<sha256>", "path": "<private path>", "bytes": 0, "sha256": "<sha256>", "manifest": ["procedure", "action", "prior-record", "observations", "canonical-rules", "submission"], "expectedMarker": "OSGK_CONFIRM_FRAME_PACKET_COMPLETE" },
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

## Reusing the runtime for future actions

The runtime has five finite extension points. A future action registers an
action contract, declares its YAML definition, selects registered facts and
canonical rules, and supplies a handler through the shared CLI dispatcher.
The registry is authoritative: an unregistered identity cannot dispatch even
when a handler exists, and a registered identity without a handler fails
closed. The contract owns its YAML keys, schemas, permitted effects, failure
route, submission builder, rule validation, context identity, completion
marker, executable semantic validators and rendering hooks. Frame sections, BUILD/CHANGE judgment
instructions and the ten-unit Governance check belong only to
`governance.confirm-frame`.

A future fact adds one catalog declaration and one registry implementation.
Its selected ID enters `collectSelectedFacts()` alongside existing IDs; its
registered `collect` hook projects or directly obtains its value before the
shared validation and observation-envelope boundary.
The declaration states its value type, supplier, provenance, freshness,
failure behavior, applicability, and limitation. Startup rejects a declaration
that has no matching implementation. Actions select only the facts they need,
so extending the catalog does not silently change existing actions.

Rules remain canonical document slices selected by action definitions. Each
rule has an identity, source boundary, applicability, and content digest.
Adding an action can reuse existing rules or register a reviewed finite rule
set; YAML cannot introduce executable code.

All actions use the same structured input and result channel. File or standard
input bytes are read once and then parsed. When the narrow audit gap is enabled,
only bytes read from a named input file are copied to the private supplement;
standard-input bytes remain in the harness exchange and are not duplicated.
Every packet descriptor names its action so a result
cannot be submitted to a different action accidentally.

## Maintainer field and schema map

Packet fields have one owner and one job. `action` comes from the readable YAML
definition and selects the finite contract. `prior-record` is historical session
state; it can support a retain decision but never grants permission.
`observations` are freshly collected mechanical facts with provenance,
freshness, applicability, and typed failure behavior. `canonical-rules` are
verified slices of Governance. `submission` is built by the registered action
contract and identifies the input/result schema closure. The agent produces the
judgment; the runtime validates it, performs compare-and-swap persistence, and
derives the result display. Missing fields fail closed before state changes.

The ten public schemas divide responsibility as follows:

- `authority` owns permission, scope, the prospective sequence, and provenance.
- `compatibility` projects lifecycle gate, phase, mode, trusted checkpoint, and the sequence copied from authority for current consumers.
- `confirmation-result` records the agent-determined outcome and resulting frame bound to one packet digest and source revision.
- `governed-frame` groups target, current action, authority, relationships, and validity.
- `judgment` validates the agent's complete retain/replace/unresolved decision and session disposition.
- `observation` records one mechanical fact, source, limitation, dependencies, and typed failure.
- `record` is the private revisioned session envelope tying binding, frame, observations, result, compatibility, and status together.
- `relationship` distinguishes qualified, absent, and unknown links.
- `session-status` owns outstanding decisions, blockers, recommended next action, and control-return reason; these are not another authority source.
- `validity` names dependencies whose change requires reconsideration.

Observed HEAD answers what Git shows now; `trustedCheckpoint` records the
checkpoint the agent qualified. A prior record is historical evidence, not
present permission. Authority's sequence names prospective authorized actions;
`currentAction` names the one active or candidate action; `controlReturnReason`
explains why the current response ends. Keeping those meanings separate prevents
a branch, task count, prior record, or rendered footer from activating work.

The current observed diagnostic journey, including exact packet and schema
identities, submission, refusal, retry, recovery, visible header placement,
and checkpoint evidence, is recorded in the change's `evidence.md` under
“EXT-01/EXT-02 correction delivery.” It is diagnostic evidence collected
under full Governance, not authority or Human Acceptance.

Governed records are the reusable commit-bound record mechanism. An action
declares a repository-relative path, schema and validator. The shared writer
requires that validator to accept the content before any filesystem effect,
then uses exclusive temporary creation and atomic replacement. Checkpointing
verifies the exact bytes from the Git tree after commit. The governed-frame snapshot is the first such
record: it preserves the frame that authorized the checkpoint. Future plan,
execution, or completion actions may declare their own canonical lifecycle
record when their accepted contract requires one. The shared writer does not
invent a generic receipt ledger or decide which lifecycle events deserve a
committed record.

## State, privacy, and concurrency

Session records live in one current-user OSGK directory below the temporary
runtime location. Their key isolates user, repository, canonical worktree,
Codex thread, and Paseo agent. They contain structured frame, observation,
result, and session-status data only—never the raw prompt or transcript. The
runtime keeps this OSGK directory private, rejects links and wrong object
types, writes replacements atomically, and removes only temporary or lock
entries created by the current invocation. It does not police unrelated
ancestor permission bits or rewrite existing modes as a side effect.
Repository snapshots use the qualified canonical project boundary, require a real `.osgk`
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

Set `OSGK_CONFIRM_FRAME_AUDIT=1` only when the owner needs the exact structured
input bytes that are not visible in the harness record. The private JSONL entry
links those bytes to the action invocation. Command output, exit status, and
the surrounding turn remain in Codex/Paseo observability. This avoids a second
OSGK transcript. The trace is not loaded into ordinary context and proves
neither authority nor visible response placement. Disable it after inspection
and remove it when it is no longer needed.

## Checkpoint meaning and fallback

Every governed checkpoint writes the confirmed frame to
`.osgk/governed-frame.yaml`, commits it with the scoped work, and verifies its
exact blob from the resulting Git tree. This snapshot answers which governed
frame authorized that checkpoint. Git already binds the file to the commit, so
the snapshot does not need a second receipt about its own write. It also does
not authenticate review or acceptance. Other actions may write their own
governed records when that action's contract needs durable commit-bound proof.

Existing lifecycle actions retain direct entry when this temporary integration
is unavailable. Repeatedly missed invocation or visible placement, inadequate
identity isolation, or a simpler native host facility returns the design to
Plan Review. Do not silently add another adapter, hook, plugin, daemon, service,
cache, or transcript archive.

Codex through Paseo is development and experiment support. No production-ready
claim is permitted until a separately planned and reviewed Pi-through-Paseo
compatibility change proves invocation, identity, private state, complete
delivery, submission, rendering, recovery, installation, and concurrency.
