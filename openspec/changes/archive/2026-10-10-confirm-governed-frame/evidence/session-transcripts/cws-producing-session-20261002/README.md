# Producing-session JSONL evidence

This is the local agent's detailed visible session evidence for the external
reviewer and later lifecycle work. It records how the agent handled owner
instructions, invoked governance, prepared and dispatched canaries, preserved
terminal outcomes and prepared the external route. It does not establish
independent review, passing behavioral coverage or Human Acceptance.

Start with the [turn/part index](session.turns/README.md). The
[compressed JSONL](session.jsonl.gz) retains the same bytes as all 54 ordered
JSONL files. The [projection manifest](session.turns.manifest.json) gives hashes,
source ordinals, native turn segmentation and pairing checks; the
[capture manifest](capture-manifest.json) gives source scope, exclusions and
cutoff. There are 943 retained rows, 210 paired calls/results and no unpaired
calls/results within that cutoff. Native segmentation yields nine turn
segments; it is not a count of canary cases or simultaneous sessions.

The capture starts at 2026-10-02T00:19:23.961Z and ends at
2026-10-02T02:29:22.194Z. It includes the current external-review request,
standalone confirmation, skill/route inspection and scope declaration. The
current request remains ongoing at the cutoff. Export construction, later
validation, checkpoint, publication and final handoff happen after it; those
steps are recorded in evidence.md and the exact remote-ref verification, not
claimed as part of this frozen capture. Exporting an ongoing session cannot
include its own final handoff without a later capture.

Authorized user/assistant messages and visible tool calls/results are retained
without silent shortening. Tool retrieval truncation appears exactly as
received; it cannot supply the missing source text. Source ordinals are native
one-based line numbers. Hidden reasoning, system/developer instructions,
private runtime context/settings, session/world-state internals, compaction
summaries and duplicate completion mirrors are excluded. Original native
pre-compaction visible rows remain. Consistent placeholders replace home paths,
UUIDs and workspace identifiers. Raw rollout bytes and the identity mapping
remain outside Git; the raw capture hash is in the manifest.

The [governance call candidates](governance-call-candidates.json) help locate
visible tool inputs containing `governance.confirm-frame`. They include actual
calls, quoted source and scripts. Inspect each input and its paired result;
text presence alone does not prove compliant invocation or a governed event.
Judge the agent's interpretation against the actual owner request, returned
procedure, live effects and workflow gate. The capture includes operator
mistakes and corrections as observed; do not replace it with the producer's
assessment.

Read the [canary assessment](../../cws-canary-assessment.md), three frozen
protocols and their primary JSONL separately. This session is operator evidence,
not a fourth canary or an internally isolated reviewer. The primary canary
journeys were dispatched serially. Usage in this manifest belongs to this
producing session and must not be added to the three canary response totals
without a separate, nonduplicating accounting decision.
