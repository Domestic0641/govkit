# Execution evidence

## Delivery and scope

Tasks 1.1–2.3 are complete against the stable Plan Review at `2ddac2b0`.
The owner authorized execution and separately approved completion-checkbox
updates in `tasks.md`.

- `.openspec-kit/bin/openspec-preflight.mjs`: one local `canonicalRoot`
  helper resolves project, Git, Doctor, Status and Context roots with
  `realpath(resolve(path))`. Comparisons use canonical values; failures keep
  raw upstream paths. Unresolvable paths fail with `root_unresolvable`, role,
  path and reason. Shape checks and shared Git placement remain unchanged.
- `tests/openspec-preflight.test.mjs`: four focused cases use the existing
  fixture helpers. The former bootstrap wrong-root assertion is folded into
  the separate-folder case. The existing Context mismatch fixture also uses a
  real separate folder so it continues to prove `context_unresolved` rather
  than the intentionally changed missing-path failure.
- `tasks.md`: completion checkboxes only. No planning meaning changed.

Minimum sufficient implementation: reuse `realpath`, the existing failure
reporter and fixture helpers. No cache, registry, shared identity module or
new test apparatus is needed. Moving project-root resolution inside the
existing catch avoids adding a second error-handling path.

## Automated Evidence 1: Same checkout through two paths passes

`node --test tests/openspec-preflight.test.mjs` passed. The direct-path case
reports the fixture's real path. The symlink case passes ordinary and bootstrap
admission and reports that same identity. Linux symlink creation succeeded;
this run had no skips. Ordinary admission exercises Status comparison;
bootstrap exercises Doctor comparison. Existing incomplete-Status coverage
continues to exercise Context resolution.

## Automated Evidence 2: Different repositories are still rejected

The same suite passed the real separate Doctor-folder case with
`doctor_root_mismatch`, retaining the raw Doctor path. The existing Context
ambiguity case still passes with `context_unresolved` using a real different
folder. These are synthetic contract fixtures, not live upstream integration.

## Automated Evidence 3: Unresolvable roots fail clearly

The same suite passed the nonexistent Doctor-root case: nonzero exit,
`root_unresolvable`, `failedContract: root.doctor`, role `doctor`, the original
path and reason `ENOENT`.

## Automated Evidence 4: Existing behavior is preserved

Final implementation checks:

- `node --test tests/openspec-preflight.test.mjs`: 36 passed, 0 failed,
  0 skipped (about 30 seconds).
- `openspec validate canonicalize-preflight-root-identity --strict`: passed
  with OpenSpec 1.14.1.
- `git diff --check`: passed.
- `node .openspec-kit/bin/openspec-preflight.mjs --change canonicalize-preflight-root-identity`:
  ready with the exact project-selected 1.14.1 runtime.
- Generic Git placement and `paseo-workspace.mjs --verify-session` matched
  this registered non-primary worktree, canonical branch and plan checkpoint.

The proof depends on the preflight script, its existing local fixture/runtime
contracts and this change's reviewed artifacts. No unrelated worktree state
was incorporated. `docs/testing.md` already covers this group's root-contract
risk and setup; its purpose and trigger did not change.

## Limits and pending decisions

No Windows host was used. Windows short-name/junction behavior and case-only
path differences are not proven here; case-only matching remains out of scope.
This change must merge after `offer-paseo-session-handoffs`; trusted base
`c63748cc0a2a054f72001684d74c0d46c688c775` is an ancestor of this delivery.
Independent Change Review and Human Acceptance 1 remain pending. No accepted
specification, publication, merge or archive was changed.

## Writing reconciliation

Same-context rewrite covered this evidence record and the owner-facing review
handoff. Results and limitations were simplified into claim-first sections;
commands, stable evidence labels, scope and pending acceptance were retained
for precision. No meaning remained unresolved.

## Execute handoff

Source owner: Change Execute. Completed labels: 1.1–1.3 and 2.1–2.3.
Delivery paths are the script, test file, this evidence record and task
completion checkboxes. Proof above is current for the delivered code; no
previous independent-review claim is reused. No execution task remains.
Create one local `execute: canonicalize preflight root identity` checkpoint;
then enter Change Review Preflight automatically. No push is authorized.
