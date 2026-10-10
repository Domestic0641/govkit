# Ordered Codex session transcript evidence

This packet preserves the recorded interaction for the preceding and current Codex-through-Paseo sessions. Read [source-manifest.json](source-manifest.json) for exact source-prefix and artifact hashes, line counts, ordinals, and pair counts. These files are evidence of the calls and text recorded by Codex; they are not a Human Acceptance decision or proof that future turns invoke confirmation reliably.

## Read the files

1. Read [previous-session.jsonl.gz](previous-session.jsonl.gz) first. It covers the complete preceding rollout, including the external Stage 1 receipt, snapshot approval, and HA journey correction. It contains 38 user/assistant messages and all 120 recorded tool calls and 120 returned outputs.
2. Read [current-session.jsonl.gz](current-session.jsonl.gz) next. It starts with the imported chat summary and ends at source ordinal 383, after the owner's request to include the recent error. It contains 20 user/assistant messages and 41 matched tool calls and outputs. Calls made after that cutoff to package and checkpoint this evidence are outside the frozen transcript.
3. The current session's user-supplied image is preserved as [current-input-image-1.png](current-input-image-1.png). Its transcript entry has a file reference, byte count, and SHA-256 in place of the data URL; the PNG bytes themselves are unchanged.

Each JSONL line is one source `response_item` in its original order. `ordinal` and `timestamp` are copied from the rollout. Tool calls retain their `functions.exec` input; outputs retain the complete text blocks returned to the agent. `call_id` joins each call to its output. The source recorded every pair in these bounds. For example, `gzip -dc current-session.jsonl.gz | jq -c 'select(.type == "custom_tool_call_output")'` lists the returned outputs without changing the artifact.

## Error locations

The current session records the failed standard-input submission at call/output ordinals **30/33** (`ENOENT`), the unsupported `--help` attempt at **37/40**, the empty-input submission at **133/136** (`missing-judgment`), and the target-unbound submission at **145/148** (`frame-target-requires-fresh-request`). It also records the incorrect snapshot writer input at **329/332** (`snapshot-invalid`) and the subsequent corrected checkpoint sequence. These are retained as failures, not rewritten as successful calls. The preceding session records the missing bare `osgk` launcher and use of the repository-root Node entry; search its ordered tool inputs and outputs for `osgk governance.confirm-frame retrieve` and `.openspec-kit/bin/osgk.mjs`.

## Sanitization and limits

The export changes only private local path prefixes and UUID-form session/client identifiers to consistent placeholders, plus the image data URL to its exact binary file reference. Repository-relative paths, request hashes, commands, submitted JSON, messages, call IDs, timestamps, ordinals, and returned text remain as recorded. A scan of the exported text found no remaining raw home or runtime paths and no matches for bearer credentials, common API-key assignments, GitHub/OpenAI/AWS key forms, private-key headers, or cookie/authorization headers. Pattern scanning cannot prove that arbitrary secrets are absent; inspect before any external publication.

The rollout also contains system/developer instructions, encrypted reasoning, token counts, and internal event telemetry. This evidence export excludes those records because they are not the user/assistant interaction or agent-visible tool call/output stream. The source-prefix hashes in the manifest bind the exact raw lines used without publishing those private records. Original tool output may already be truncated by its own output budget. One `functions.exec` call may run several shell commands. The rollout records its submitted code and combined output, but does not timestamp each nested command. No missing bytes or ordering have been reconstructed.

## Fresh Human Acceptance observation session

The owner-specified Codex resume ID `01a0de4e-5715-77b2-9528-9574fc1efd70` is captured in [ha-fresh-session.jsonl.gz](ha-fresh-session.jsonl.gz). Its [manifest](ha-fresh-session.manifest.json) binds the raw source and redacted export by hash, records exact included and excluded event counts, and names every redaction rule. The [cost and acceptance review](ha-fresh-session-review.md) gives per-turn timing, token usage, instruction bytes, failure counts, comparison limits, and remaining HA observations. This later rollout is separate from the historical previous/current transcripts above.

## Task 28 execution-session prefix for external inspection

The [Task 28 execution-session packet](task28-execution-session-20260928/README.md)
adds a direct, committed JSONL capture of the current Codex session through the
owner's external-review request. Its manifest binds the private source prefix
and its turn files reproduce the sanitized archive exactly. The Task 28
subject canary is separate: see
[its manifest](task28-journey-20260928/session.turns.manifest.json) and
[assessment](../task28-journey-assessment.md). Read both with this session
record when assessing observed governance behavior.
