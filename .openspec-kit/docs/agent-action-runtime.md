# Confirm a governed frame in Codex through Paseo

The first supported agent action carries a qualified governed frame between
ordinary responses without parsing prior footers. It is deliberately
agent-invoked: it does not install a hook, watch host messages, or make a stored
record authoritative.

At the beginning of every governed response, the agent runs:

```sh
osgk governance.confirm-frame retrieve
```

The command returns fresh repository, worktree, Git, runtime, session, and
committed-frame observations; any prior session record as an inheritance
candidate; and the exact path, anchor, and SHA-256 identity of the canonical
Governance source selected by the YAML action. The agent reads the source from
that project-contained path and verifies its hash before interpretation. The
agent then decides whether the frame is inherited, requalified, or
unresolved and submits that explicit semantic result. It then renders and puts
the returned confirmation header at the beginning of its actual assistant
response. At control return it supplies the latest frame and disposition,
refreshes workspace observations, and puts the rendered footer in the response.

## State and privacy boundary

Session records live below the current user's permission-restricted temporary
runtime directory. Their key isolates user, repository, canonical worktree,
Codex thread, and Paseo agent. Records contain structured frame, observation,
result, and session-status data only—never the raw prompt or transcript.
Retrieval returns a digest of the prior revision, selected observations, and
canonical rule identities. Submission binds the semantic result to that
revision and digest. A private per-session exclusive claim serializes writers;
an exact repeat returns the stored result, while a competing writer, wrong
session, or changed decision-relevant observation is refused without replacing
the prior record. An unusable older temporary record returns to reconstruction
from current evidence and the committed frame.

Temporary state may disappear. Missing state triggers reconstruction from
current evidence and the committed `.osgk/governed-frame.yaml` snapshot, or a
truthful stop. Changed branch, HEAD, unexplained dirt, unsafe paths or
permissions, and unsupported session bindings cannot silently inherit prior
authority. No sandbox or permission setting should be weakened to make the
adapter work.

## Checkpoint meaning and fallback

Every governed checkpoint receives the confirmed frame, writes the root
snapshot, commits it with the scoped effects, and verifies its exact blob from
the resulting tree. Git associates content with a commit; the file does not
authenticate governance, review, or acceptance. Earlier materially different
contributions remain attributed through existing governed records.

Existing lifecycle actions retain direct entry when this temporary integration
is unavailable. If agent invocation or visible header/footer placement is
repeatedly missed, isolation proves inadequate, or a native host facility can
provide the same behavior with less burden, return through Plan Review before
changing the architecture. Do not silently add another harness adapter, hook,
plugin, daemon, service, cache, or transcript archive.
