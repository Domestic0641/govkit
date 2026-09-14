# Confirm a governed frame in Codex through Paseo

The first supported agent action carries a qualified governed frame between
ordinary responses without parsing prior footers. It is agent-invoked: it does
not install a hook, watch host messages, or make stored state authoritative.

At the beginning of every governed response, run:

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
applicable instructions. The agent then classifies the request as OPERATE or
BUILD/CHANGE and accounts for every frame section with exactly one choice:
`retain` with a current applicability reason, `replace` with the complete new
section, or `unresolved` with the missing decision. Relevant unresolved meaning
stops admission and consequential work.

To enable the private temporary audit trace for all later invocations in a
project, create `.osgk/config.yaml` containing:

```yaml
confirmFrameAudit: true
```

`OSGK_CONFIRM_FRAME_AUDIT=1` remains a launch-wide override. The trace records
correlated retrieval, packet, verification, judgment, error, acceptance,
recovery, retry, and rendering events; it is evidence for inspection, never
authority.

The fact catalog is also the trace from a fact name to executable code. Its
`supplierImplementations` map names the module and exported function used for
each registered supplier key. Startup rejects a fact whose supplier has no
registered implementation. `applicability` selects base facts and additional
OpenSpec-target facts; unavailable selected values remain unknown under their
declared failure contract.

For an OpenSpec change, add `--change <name>` so the base repository/session
observations are extended only with applicable change facts from their existing
OpenSpec suppliers.

The command starts with a short procedure: interpret the newest owner message
already present in the conversation, inspect every declared packet section,
make an explicit frame judgment, and ask the owner when uncertainty changes
permission. The packet then supplies the prior frame, current facts, canonical
rule identities, and one submission contract. Structural facts never decide
authority, readiness, or inheritance.

Every exact packet is written atomically inside the private session boundary.
The response gives its identity and recovery path near the beginning. Packets
within the conservative 3,000-byte direct-output budget are returned in full;
this sits below the observed 1,000-token Codex-through-Paseo boundary. Larger
packets return only a file fallback, ordered manifest, bounded-read instruction,
and expected completion marker. If direct output lacks any declared section or
`OSGK_CONFIRM_FRAME_PACKET_COMPLETE`, read and verify the named private copy
before judging the frame.

Submit one JSON judgment through standard input or `--judgment <path>`.
Inheritance requires a whole-frame applicability rationale; requalification
supplies a complete affected frame, never a permissive patch. The response
starts with the accepted revision and a recovery instruction. `recover
--revision <n>` returns that canonical result and deterministic rendering
without applying the judgment again. An identical retry, including from a
nonzero predecessor, returns the same revision; changed or stale input fails
closed.

The returned display begins `Governed Frame`. Put it at the start of the actual
assistant response. At control return, supply the latest frame and disposition,
refresh workspace observations, and put the rendered canonical footer in the
response. Command output alone does not prove visible placement.

## State, privacy, and concurrency

Session records live below the current user's permission-restricted temporary
runtime directory. Their key isolates user, repository, canonical worktree,
Codex thread, and Paseo agent. They contain structured frame, observation,
result, and session-status data only—never the raw prompt or transcript.

A private per-session exclusive claim serializes updates. An exact replay
returns the accepted record. A competing writer, wrong session, changed
decision-relevant observation, or stale judgment is refused without replacing
the prior record. Missing or unusable temporary state returns to reconstruction
from current evidence and the committed frame. Changed branch, HEAD, unexplained
dirt, unsafe permissions, or incomplete bindings cannot silently inherit
authority. Never weaken sandbox or filesystem permissions to make the adapter
work.

Set `OSGK_CONFIRM_FRAME_AUDIT=1` only for temporary owner inspection. It writes
private JSONL events for packet retrieval, judgment submission, accepted result
or failure, and rendering, while referencing the one exact packet. The trace
contains no raw prompt or transcript, is not loaded into ordinary context, and
proves neither authority, model receipt, nor visible response placement.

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
