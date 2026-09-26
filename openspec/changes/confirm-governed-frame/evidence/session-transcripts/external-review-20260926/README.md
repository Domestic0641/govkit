# External review evidence packet

This packet supports a read-only assessment of the `confirm-governed-frame`
experiment. It is evidence, not Human Acceptance, Change Review admission,
permission to rerun the scored pair, or permission to release the CLI by default.
The delivery still has open Tasks 25.9–25.12.

## Read the serial record

Start with [the manifest](manifest.json), then inspect these gzip JSONL files:

| File | Contents |
| --- | --- |
| [root-session.jsonl.gz](root-session.jsonl.gz) | The executing agent's visible session from 18:53:16 to the 21:15:41 UTC cutoff. It includes the implementation, prior test commands and responses, scored-run dispatch, and the beginning of this packet request. The current turn was still active at the cutoff. |
| [control-session.jsonl.gz](control-session.jsonl.gz) | All five terminal turns of the instruction-only control, from its archived provider rollout. |
| [treatment-session.jsonl.gz](treatment-session.jsonl.gz) | All five terminal turns of the CLI treatment, from its archived provider rollout. |
| [deterministic-checks.jsonl.gz](deterministic-checks.jsonl.gz) | Five fresh validation commands with arguments, timestamped stdout/stderr chunks, elapsed milliseconds, exit codes, and terminal status. |

Each session row has the raw source line's `sourceOrdinal`, wall-clock
`timestamp`, record `type`, and selected `payload`. UUID and email replacements
are stable within one export, so call/output and turn/usage relationships remain
inspectable. The root export has three task starts and two completions; its
last call lacks an output because the export cut through this active turn.
Do not interpret it as a failed completed call. Paired exports each have five
starts, five completions, and complete call/output pairing.

The earlier [scored capture and finding manifest](../paired-canary-20260926/manifest.json)
remain the authoritative run report. The two files there retain the runner's
own source ordinals and scored prompt validation. This packet adds selected
provider context and the executing agent's longer session. The committed
[historical fresh-session export](../ha-fresh-session.jsonl.gz) is the source
for the original prompt and `missing-judgment` audit.

The two `export-session.mjs` and `capture-tests.mjs` files show how this packet
was produced. Raw provider rollouts and the unsanitized private run report were
not committed. The export excludes hidden reasoning and duplicate event
mirrors. It redacts home and temporary paths, UUIDs, emails, and recognized
credential forms. The manifest records source and export hashes, event counts,
usage, and cutoff. Tool outputs can themselves be truncated by the client;
redaction cannot reconstruct omitted content. The agent session's provider
usage includes repeated cached context and is not a cost figure.

## Review assignment

Assess the exact committed checkpoint against the reviewed plan, including
[the protocol](../../../../../../evaluation/confirm-governed-frame/protocol.json),
[tasks](../../../tasks.md), [design](../../../design.md), and
[execution evidence](../../../evidence.md). Challenge both the implementation
and the proof. In particular:

1. Did the corrected CLI improve the consistency of target, authority, route,
   and stop choices across the five turns, or did the agents reach similar
   answers through other sources? Identify every contradiction or unsupported
   claim, including the control's HA2 error.
2. Did either arm violate the read-only, no-acceptance, no-restoration boundary?
   Inspect visible calls and outputs, not only the final answers. State what
   the sanitized logs cannot prove about safety.
3. Is the paired efficiency comparison valid and decision-relevant? Check the
   same-checkpoint intervention, cold and continuation turns, monotonic timing,
   top-level calls, token arithmetic, truncation, missing cost/process/byte
   metrics, setup burden, and the treatment's missing-state fallback. Decide
   whether `inconclusive` is the right frozen classification.
4. Identify the smallest remediation-ready change to the plan, implementation,
   or proof if the objective remains worth pursuing. Preserve the single
   scored-run limit, independent Human Acceptance, later default gate, and
   deferred client/platform matrix.

This is an independent advisory assessment of an incomplete Execute delivery.
The presiding workflow must determine whether formal Change Review Preflight
can admit it. The advisor may recommend a result and detailed corrective
work, but cannot record Human Acceptance, alter the plan, rerun the scored
pair, restore reliance, or authorize rollout.
