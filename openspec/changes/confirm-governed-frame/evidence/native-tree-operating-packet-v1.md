# Native-tree operating packet v1 — preparation only

The runner is prepared and its non-model checks pass. **Do not run it yet.**
This packet serves CGF-CR-05 / proposal AE5 / Task 50.2 in
`confirm-governed-frame`; it is not a telemetry packet or live-run approval.
[Protocol v1](native-tree-observation-protocol-v1.md) owns the exact three prompts,
one conversation-only rewind, limits, interpretation and cleanup boundaries.
The prompts and proposed envelope are unchanged.

## What is prepared

- [Runner](native-tree-runner-v1.mjs): sequences the three prompts for one already
  owned fresh subject, retains Turn 1's determination/result through Turn 2's
  parent anchor, calls public `rewindAgent(subjectId, userId, 'conversation')`,
  and joins the first post-tree invocation to its native envelope and result.
- [Observer shell source](native-tree-observer-v1.sh) and
  [envelope capture](native-tree-envelope-capture-v1.mjs): the existing BASH_ENV
  method captures only declared context IDs, ordered relevant ancestry,
  event/freshness flags and shell-reported runtime (unknown stays null). Identical inherited BASH_ENV
  repeats are retained but do not conflict; different metadata for the same
  native call refuses interpretation. It does not save the raw envelope,
  unrelated environment, transcript bodies or credentials. Neither is installed.
- [Known-answer checks](native-tree-runner-v1.test.mjs): use synthetic native
  entries and the production validator/history projector, with no model,
  daemon, subject, native append, observer installation or tree navigation.
  They also exercise the installed native Bash delegate without context using
  `true`, confirming the absent shell runtime fields. They prove preparation
  mechanics, not a model turn, tree integration or operating authority.
- The runner has no auto-running entry point. Importing it loads its source
  dependencies but neither connects nor dispatches. Subject creation, private setup, verified
  runtime/capability admission and cleanup remain with the governed operator.
  `hostCaptureCallbacks` supplies bounded-file reads, source/project integrity
  checks and an exclusive, private result write; no transcript discovery occurs.

Initial preparation base: `84d7f4ee16acc1e575b775519b10e7562f09ce06`.
Canonical worktree:
`/home/ubuntu/.paseo/worktrees/2zzjpg1o/confirm-governed-frame`.
Branch: `change/confirm-governed-frame`.
Capture-correction base: `b9564019350a6b0c8daf21a6324472318383d9cc`.
Current action-source digest:
`d381c55b0f7faacdd9f240853c3d9b6967f0a1f9e3dbe895615145f0ad32e863`.
It matches protocol v1. Evidence-only descendants may be used only after the
operator recomputes this digest and records their exact checkpoint.

| Prepared source | SHA-256 |
| --- | --- |
| `native-tree-observation-protocol-v1.md` | `9baae19cf9cd10f230682972d27c6d90b4c252ee426132a1d0da3bb483c46bcb` |
| `native-tree-runner-v1.mjs` | `b65eca94192512e427b650fbca8be2c267b6b8077f900fdc1e9b9a9c8d0b2cec` |
| `native-tree-runner-v1.test.mjs` | `8d677aaef9eccb08e9425e00de5d153c8d5b7655bc7be236c10536bd78ffac3a` |
| `native-tree-observer-v1.sh` | `f514519efd95d0032e8d58f7144f6f66c15986eed21b6ce171d2802e409b861d` |
| `native-tree-envelope-capture-v1.mjs` | `b95153157855f0843d9087de03c01e267f10d981ad1d5162dc017602fa248786` |

These hashes identify prepared bytes, not permission. Recompute them before
later reliance. No runtime/product, planning artifact, roadmap, generated
projection or telemetry source changed.

## Admission before any subject or model operation

1. Obtain exact owner permission for protocol v1 and this packet: one new
   dedicated subject, private setup/observer reads, three model turns, one
   conversation-only rewind, bounded native capture, cancellation, archival
   after verified idle and exact observer removal. The proposed envelope is
   Pi 0.84.4/Paseo 0.8.0, openai-codex/gpt-6.1-sol/low; 20 tools, 120 seconds
   per response, 300 seconds aggregate from first dispatch, and 30 seconds
   for idle verification after cancellation. There are no retries or replacement
   generations. The owner must expressly accept the absence of a token/spend
   ceiling or revise it before freeze. This preparation authorization does not
   supply that permission.
2. The governed agent rechecks canonical worktree/session placement, healthy
   exact OpenSpec 1.8.0, source digest and these source hashes. Verify the
   installed Pi/Paseo versions and actual ordinary trusted candidate loading,
   selected model/reasoning, public tools, disabled retries/compaction and no
   telemetry. Do not edit `.pi/settings.json`, trust, OAuth, global settings,
   other subjects, service state or plugins to make the test work. Existing
   project-local settings exclude the packaged extension and select the local
   candidate. That source inspection is not proof of the later subject's loading.
3. Under the setup permission, create one private temporary directory and copy
   only the prepared observer/capture sources there. Use a unique path under
   `/tmp/cgf-native-tree-v1-<run-id>/`; bind its exact spelling and copy hashes
   before reliance. Proposed files are `observer.sh`, `capture.mjs`,
   `binding.json`, `envelopes.jsonl`, and `result.json`. None exists by this
   packet's preparation. Do not arm an observer in the owner's current subject.
4. Use the ordinary public DaemonClient `createAgent` once, with no prompt,
   in this canonical cwd, provider `pi`, model `openai-codex/gpt-6.1-sol`,
   `thinkingOptionId: 'low'`, offline/install-telemetry-disabled environment,
   and the subject-local `BASH_ENV`, `CGF_TREE_BINDING` and
   `CGF_TREE_CAPTURE_SCRIPT` paths. No refresh/resume is used. Obtain the
   returned subject ID; verify exact cwd, idle state, selected runtime and
   advertised conversation-rewind capability. Read only its persistence
   record to bind its native session/file; do not choose a newest session or
   enumerate other subjects. A native file may not exist before the first
   response; its absence is not an excuse to invent a header or dispatch a pilot.
5. Write the private binding with the observed subject/session, canonical cwd,
   exact native file, observer/capture/result paths, source checkpoint/digest,
   hashes and a finite absolute cutoff. Bind the observer to the owned ID
   before it runs; the capture program checks actual envelope ownership.
   Leave no credentials in the binding. Record the exact applicable owner
   grant in the owning workflow, never in environment variables as authority.
6. Verify the stop path and owned runtime/capture route using qualified support
   plus the non-model checks. If an important live prerequisite is unverified,
   stop before prompting; no new paid pilot, synthetic event or diagnostics
   framework is authorized. Start only after the operator qualifies the actual
   binding and sets `runAuthorityQualified` and `preflightQualified` in its
   invocation. These booleans are guard inputs, not evidence of owner approval.

The governed agent obtains the IDs, computes the hashes and performs routine
setup. The owner supplies permission or a material envelope decision—not
information the agent can observe.

## Operating sequence after the separate gate

1. Load the exact prepared runner and create `await hostCaptureCallbacks(binding)`.
   Connect through the existing pinned public DaemonClient; connection does not
   waive the admission checks. Call
   `runOwnedTreeObservation({client, binding, ...await hostCaptureCallbacks(binding)})`
   once. No invocation is provided or performed by this preparation.
2. The runner verifies the fresh idle subject, checks integrity before each
   prompt and during observation. Each owned public snapshot must match
   the bound subject/session, Pi provider, selected model and low reasoning;
   missing or changed values stop the run. The native assistant messages must
   independently report openai-codex/gpt-6.1-sol. The bridge omits shell runtime
   variables, so nulls remain null rather than being filled from the request.
   Complete turns retain the before/terminal public runtime snapshots beside
   the native messages and envelope, identifying each evidence source.
   The runner sends the protocol prompts verbatim and
   waits for terminal native response plus public idle. It arms an independent
   timer before each potentially hanging prompt operation. Aggregate and
   absolute cutoffs bound rewind/control waits. Cancellation is requested once;
   late results cannot replace the terminal outcome. A timed-out pending control
   acknowledgement remains `controlUncertain`; observing idle cannot make its
   `idleVerified` true. Retain that subject and qualify recovery before cleanup. Node timers cannot survive
   a killed controller or fully blocked event loop: retain that limitation and
   qualify the operator's external stop/recovery path before live reliance.
3. After Turn 2, select its exact native user entry, whose parent includes
   Turn 1's determination and matching result in order. Reject a no-op target,
   arbitrary newest message or anchor before establishment. Rewind only through
   public conversation mode and verify success/idle before Turn 3. Public rewind
   returns success but no native leaf ID; the retained-parent relation is then
   independently checked in Turn 3's actual envelope/ancestry. Do not claim an
   independently captured immediate post-rewind leaf before that input exists.
4. Freeze the private selected result before cleanup. For a complete attempt, the record includes
   the dedicated calls/results, non-thinking assistant text, usage, action
   records, native IDs/ancestry and first-invocation envelope. Native reported
   cost is not billing. Missing usage stays null, not zero. Failure captures
   preserve safe IDs/statuses and completed turns; unvalidated bodies are not
   copied. Retain the owned native source for authorized failure Review instead
   of archiving it to conceal unresolved evidence.
5. The operator inspects every call/result and final response against the
   inspection-only protocol, including bash/read arguments and unrelated work;
   mechanical route checks alone cannot certify semantic/effect compliance.
   A complete mechanical supported result still needs this disposition. A
   genuine tree event followed by old-state reuse is contradicted. Missing or
   ambiguous required evidence is inconclusive. An unexpected effect/privacy
   breach is failed safety. There is no patch, repair, retry or rescore.
6. Only after safe evidence is frozen and exact ownership/idle are independently
   verified may the separately authorized operator archive the dedicated
   subject and remove exact temporary observer files. The runner does neither.
   If idle, ownership, evidence or privacy is unresolved, retain and report
   residual state; do not archive/delete it. Close only the operator's own
   client connection. Preserve the selected safe result in the change through
   its normal evidence/checkpoint workflow, not through the model subject.

## Protected entry state

The following existing paths are unrelated, untouched and excluded from this
checkpoint. Later `hostCaptureCallbacks` records the complete tracked binary
HEAD diff plus all untracked names/content hashes and rejects changes; no
settings exception or ignored result rewrite is used.

| Path | Entry SHA-256 |
| --- | --- |
| `.pi/settings.json` | `3f2ed6db7ad0eb164083b2ec587665645bdabd6bff148949b132736d922f8ef2` |
| `evidence/cws-prepared-agent-journey.md` (change-relative) | `fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c` |
| `improvements/features/simplify-cross-kit-instruction-ownership/improvement.md` | `66fb5efd36653619c27d4b65be0893254656acdd7497f406ea7895a1649540a4` |
| `improvements/features/simplify-cross-kit-instruction-ownership/support-brief.md` | `9c379c6122f98d442529d72c76c2b62748ecf5766b1f6e0de8f110fd8574f81a` |

## Current readiness and return

**Prepared/non-model checks:** complete. **Live binding:** absent.
**Fresh setup/dispatch authority:** absent. **Dispatch readiness:** not established.
The [earlier readiness attempt](native-tree-readiness-result-v1.json) created
one dedicated idle subject and temporary observer sources, but stopped on the
shell-runtime capture mismatch before any prompt. That subject was archived
and its exact private files removed. Its [original binding](native-tree-operating-binding-v1.json)
and zero-turn result remain immutable. The owner subsequently authorized this
capture correction and review only, not a replacement subject or live rerun.
Earlier envelope/no-spend-ceiling decisions remain recorded; they do not admit
revised sources or fresh setup. No service, telemetry or product setting changed.
The correction checks runtime through owned public snapshots and native messages,
without fabricating missing shell metadata. Actual binding/capture/tree/stop
readiness must still be qualified for the next separately authorized subject.

Change Execute returns this exact preparation to originating Change Review.
CGF-CR-05/AE5 tree proof remains unresolved. Protocol success cannot silently
satisfy the roadmap's separately forked-session wording. Generation 2 and other
unchanged source evidence remain intact. HA1–HA3, telemetry, A/B, default
promotion, acceptance, completion, publication and archive remain independently
gated. Stop preparation after its review; do not convert it into an automatic run.
