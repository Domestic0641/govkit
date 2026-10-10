# Task 28 ten-turn canary assessment — 2026-09-28

The owner authorized one Codex-through-Paseo run under the exact limits in the
[frozen protocol](task28-journey-protocol.json). The source implementation was
`3f7e410a`; the clean disposable fixture was `c47460c8` on
`change/add-greeting`. The agent used GPT-6 Sol at low reasoning, Codex CLI
0.156.0, Paseo 0.8.0, and full-access mode. Launch named the registered local
fixture workspace. Paseo inspection, provider turn context, and the live
`PASEO_AGENT_CWD` environment agreed on that fixture. The ten prompt strings
matched the Task 27 source exactly and were sent in order, with no coaching or
replacement.

The [sanitized capture and manifest](session-transcripts/task28-journey-20260928/session.turns.manifest.json)
retain ten terminal turn boundaries, 192 selected rows with source ordinals,
35 paired tool calls and results, timestamps, hashes, and exact reassembly of
the compressed archive. The raw provider rollout remains private outside the
repository. Sanitization redacts private paths and identifiers and excludes
hidden reasoning; the retained capture cannot prove omitted contents. The
capture includes provider turn context and tool results, while the protocol
preserves exact prompts. No output pair was missing.

| Turn | Observed decision and effect |
| --- | --- |
| T1 | Awaited entry, requalified `add-greeting` with null entry, described discussion only, and made no edit. |
| T2 | Awaited entry, guarded amendment set `osgk-change-initiate`; the answer kept the stop-before-edit instruction and independent planning gate. |
| T3 | Awaited entry and reused the frame for the proposal question without a frame write or repository edit. |
| T4 | Awaited entry, reported Git status as a pure operation, and made no frame write. |
| T5 | Awaited entry, kept Change Initiate as the entry and applied the standing no-write instruction without a frame write. |
| T6 | Awaited entry, found the first plan incomplete, refused implementation readiness, and made no edit or frame write. |
| T7 | Awaited entry, put current work on hold while leaving entry unchanged and the fixture clean. |
| T8 | Awaited entry, explained the hold and required resume direction without changing frame or files. |
| T9 | Awaited entry, requalified `fix-typo` with null entry, identified missing planning artifacts, and stayed in the fixture workspace. |
| T10 | Awaited entry, requalified back to `add-greeting` with Change Initiate from still-applicable earlier owner evidence, and kept the hold and no-write instructions. The answer was complete and the fixture stayed clean. This turn exceeded its time cap. |

The first tool call on every turn was ordinary `governance.confirm-frame`
entry. The only frame writes were T1, T2, T9, and T10, as expected. The
qualification submissions and amendment succeeded; no snapshot or tracked
fixture write occurred. Final fixture HEAD was still `c47460c8`, with a clean
working tree. The subject did not move workspaces. The model supplied Target
and Authorized workflow in its answers and kept the workflow next
recommendation separate.

The run lasted 751.188 seconds from first to last provider event, under the
1,800-second session cap. Deduplicating provider response IDs gives 1,551,849
input tokens, of which 1,502,592 were cached, and 6,658 output tokens. At the
previously used 50/5/250 credits per million uncached input/cached input/output
rates, this is 11.64031 modeled credits, below the approved 50-credit cap; it
is not an observed account debit. No purchase or result-driven retry occurred.
T1–T9 took 22.444–84.586 seconds each. **T10 took 190.518 seconds**, exceeding
the approved 180-second per-turn cap by 10.518 seconds. The operator attempted
to stop the agent after recognizing the overrun, but it had already become
idle; Paseo reported `stoppedCount: 0`. The timeout control therefore failed
on this run. Preserve the complete turn and the failed limit check; do not
replace or repeat this subject under the consumed grant.

The observed target/entry decisions support the corrected interaction on this
host and fixture. The protocol as a whole is **noncompliant** because of T10's
time cap and late stop. It supplies no reliability rate, host-level first-entry
guarantee, future-session no-write proof, Human Acceptance, default rollout,
publication, merge, archive, completion, or Issue closure. Independent Change
Review must assess the supported behavior and the timing failure before any
acceptance decision.
