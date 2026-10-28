# Mechanics candidates from the Change Initiate sources

Rows classified `mechanics:` in `ledger.md`, grouped by mechanism, with one line on what the runtime or helper must do. None of these is a judgment the agent makes; a procedure step still names a helper it calls.

## Invocation: frame, admission and state

- R1, R2, R9: observe the confirmed target and authorized entry, require a change target, derive new or existing from repository evidence, reuse settled meaning across a same-turn handoff, and refuse to rewrite the frame for a phase change (D3, D11).
- R4, R5: deliver the governance instructions once per owner message, apply current stops and limits at once, and let no stored mode or frame supply admission.
- R20: render only the rules an action references.
- R63, R136: emit the state declaration (working mode, target, authorized workflow, authority evidence, gate, approved scope, branch, checkpoint) before any mutation.
- R148: decide at the review-to-update edge whether reliance, transfer or recovery requires a durable checkpoint; keep relied-upon identities immutable.
- R222: the producing-session termination and destination-session continuation of today's Paseo transition; replaced by dispositions deciding context (D5) with the worktree created at the start (D9).
- R233: a qualified dependency supplies its exact prerequisite ref and checkpoint without implicit publication; the first plan and its review stay on the same branch and worktree.
- R327: the state declaration and footer report status and authority; they never replace the owner-facing explanation.

## Records: handoffs and footers

- R3: carry an explicit later-boundary owner direction in the plan record or the handoff; session-local stop, hold and no-write directions need no durable copy.
- R68, R227, R228, R229: the continuation envelope between sessions: exact repository, change, branch, base, checkpoint, workspace identity, lifecycle position and destination instructions; whole-response presentation with no introduction, trailing prose or footer; the exception changes presentation only and grants no authority; stop rather than reconstruct missing input (D3: the same handoff contract on every edge).
- R93: the governance footer on ordinary responses.
- R154: the `Evidence and Acceptance Plan` template fragment added to the proposal without forking the `spec-driven` schema (decided: no fork).

## Helpers: OpenSpec admission, status, scaffold and validation

- R10, R98: bootstrap admission with the proposed name and schema before scaffolding; ordinary existing-change diagnostics immediately after the scaffold and for an existing target; status and schema-reported paths only after that.
- R65: `openspec-preflight.mjs --bootstrap` qualifies runtime, root, schema, templates and unused identity only.
- R79, R349: read `artifactPaths`, `actionContext` and `isPlanningComplete` from Status; preserve nested capability paths; stop when planning is reported incomplete or an artifact cannot be resolved.
- R90: strict OpenSpec validation, link and structure checks, plan coherence, `git diff --check`.
- R370, R371, R372: store selection (`--store <id>`, sticky), root check with `openspec list --json`, and the declared-but-unresolvable store error.
- R395, R396, R398, R407: `openspec list --json`, `openspec list --specs`, `openspec show --type spec`, `openspec/config.yaml` context and rules, and `openspec status --change` with `existingOutputPaths`: how the active-changes, accepted-specs and existing-artifacts facts are observed.
- R402, R403, R404, R405, R421: scaffold with `openspec new change` (never by hand), then `status` and `instructions` in dependency order, template and `resolvedOutputPath`, conditional skips, re-run status until done.

## Helpers: Paseo workspace provisioning (moved to the start of Change Initiate, D9)

- R59, R66, R132, R218, R219, R220, R221, R234, R235: `paseo-workspace.mjs --apply` as the sole mutation gate; branch and worktree created together by branch-off at the qualified checkpoint; exact-workspace reuse; occupied foreign checkout stays native or stops; read-only invocations move no ref and create no plain worktree; base identities must agree; shared provisioning with one-shot, manual-fallback and ambiguous-result safeguards and no new machinery; native routes keep their adapter.
- R69, R223, R224, R225: destination verification with `--verify-session` (generic Git placement plus `PASEO_AGENT_CWD` equality, no Paseo call), scaffold exactly once, immediate existing-change preflight, scaffold rejection preserved without renaming.
- R241: report Pi trust coverage and the suggested parent folder; tell the owner once per provisioning run; never write trust.

## Helpers: observations of strategy and duplicates

- R273: read current strategy with `git show <verified-sha>:<roadmap-path>` after resolving the unique remote default and its object id.
- R304, R305: resolve kind, identity and owning repository against trusted remote sources; take one bounded read-only observation of the default branch, live heads, open PR heads and marker paths, pinned to object ids; incomplete coverage stops creation.
- R309, R310, R311: `./osgk target-creation-check --repository OWNER/REPO --kind change --identity <slug> --json` returns `clear`, `collision`, `changed` or `incomplete`; only `clear` is eligible; `--previous` compares with a retained observation; a saved timestamp is never a lease.
