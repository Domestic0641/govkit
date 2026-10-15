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

## Change Review Preflight and incomplete Stage 1

Automatic entry from Execute at delivery checkpoint
`1e571d7008aca9c687ac1f86319a3ae5f3cdb949`. Coverage is new: first delivery
of the reviewed root-identity plan, not a bounded correction. All six CLI
tracked tasks are complete. Fresh exact-runtime preflight and full-SHA
actual-session placement checks passed; the worktree was clean. The initial
short-SHA session check refused checkpoint equality; supplying the observed
full SHA resolved that input mismatch without any state change.

The owner selected local `claude-bridge/claude-opus-5-5`, reasoning `low`.
Selected, requested and independently observed model/reasoning matched.
Session `04ef6211-a2e6-4c1e-a215-c10040965461` used the validated read-only
profile and contract-first exact-scope packet. It was stopped and archived.
Repository post-check completed with no differences. Containment is configured
read-only access plus a repository post-check, not an OS sandbox; pushes and
writes outside the repository cannot be detected.

The returned result is **partial, not an admissible completed Stage 1**. The
reviewer explicitly did not directly read proposal.md, the delta specification,
plan-review.md or evidence.md, nor compare the delivery diff or accepted-spec
consumer surfaces. No claim of independent review completion, stability or
acceptance readiness is made. Do not resume, follow up or automatically
redispatch this reviewer. The required fallback is external Stage 1 against
an exact remotely inspectable checkpoint; publication requires owner approval.

### Review Finding 1 — observation retained, disposition pending

The reviewer observed that the alias fixture's ordinary run resolves Status
successfully and therefore never invokes Context. It suggested optionally
forcing incomplete Status in an additional alias run, or documenting this
coverage limit. This observation does not establish a defect in the approved
four-case proof plan: the reviewed task and design specify the existing
ordinary/bootstrap fixture approach. No implementation change or reduced
requirement was authorized or performed. Preserve the current passing proof;
a complete Stage 1 and presiding Stage 2 must assess whether additional
Context-alias protection is necessary. Unresolvable Status/Context/Git roles
are likewise not independently exercised by the new Doctor-focused cases.

### Checkpoint and return

Entry route: automatic Change Review, source mutation owner Change Execute.
The `execute: canonicalize preflight root identity` delivery is now relied on
by substantive isolated inspection and must not be amended. Select a local
terminal record-only successor with the same `execute:` prefix, explicitly
linked to `1e571d70`, containing only this evidence update. No publication is
authorized. External Stage 1, its Stage 2 dispositions and Human Acceptance 1
remain pending; no safe review can certify completion from this partial return.

Same-context rewrite covered this review result and owner handoff. It
simplified the distinction between session completion and review completion,
retained exact provenance and limitations, and left the optional observation
undecided. No protected meaning changed.

## Change Review — context-integrated Stage 1 and Stage 2

Human entry at branch tip `59c340fb`; delivery `1e571d70`. The owner
waived the external-Stage-1 fallback above; this is recorded as waived, not
passed. Coverage: new. Stage 1 ran in the presiding context of a fresh
session. Every change file was read, along with the delivery diff
`2ddac2b0..1e571d70`. Merge `59c340fb` touches neither delivery file.

Reproduced at `59c340fb` with OpenSpec 1.14.1:

- `node --test tests/openspec-preflight.test.mjs`: 36 passed, 0 failed,
  0 skipped.
- `openspec validate canonicalize-preflight-root-identity --strict`: valid.
- `git diff --check c63748cc HEAD`: clean.
- Archive rehearsal against `main`: passed. `show --deltas-only` reports one
  MODIFIED requirement, and its five accepted scenarios are kept verbatim.
- Status reports all 6 tasks complete.

Presiding-review probes ran from a copy of the suite in a temporary folder
outside the repository, which was then removed. Repository status was clean
afterwards.

- Alias root with incomplete Status (Context comparison): ready, with
  `repositoryIdentity` equal to the real fixture path.
- Nonexistent Context root: `root_unresolvable`, `root.context`.
- Nonexistent project root: `root_unresolvable`, `root.project`, role
  `project`, reason `ENOENT`.
- Ordinary mode with a nonexistent Doctor root: `root_unresolvable` (CR-2).

Claim status: Automated Evidence 1–4 are supported within the tested
conditions (Linux, synthetic fixtures). The unresolvable Git role was not
exercised. Windows short-name and junction behavior and case-only differences
remain unproven, as planned. Dispositions are in `findings.md`. Stage 2 is
stable; Human Acceptance 1 is pending. Change Complete is blocked by CR-3.

## Human Acceptance 1 — accepted

The owner answered "i approve ha" to the Human Acceptance 1 request. That
request asked the owner to confirm four items: aliased paths no longer
conflict, different repositories are still rejected, nothing outside
preflight changed, and CR-2 is accepted as delivered. Human Acceptance 1 is
accepted, including CR-2 without correction. Change Complete remains blocked
by CR-3 until `offer-paseo-session-handoffs` is completed and on `main`.

## Change Complete

The owner instructed "complete." after Human Acceptance 1. CR-3 is resolved:
`offer-paseo-session-handoffs` is archived and merged into `origin/main`
(`9b27ce27`), which contains this change's trusted base and all of that
change's later work.

- **Accepted checkpoint A:** `a87be025`. **Target T:** `origin/main`
  `9b27ce27`. The repository policy report shows `direct-eligible` with merge
  commits allowed. Publication policy is `balanced`.
- **Preflight:** ready, with OpenSpec 1.14.1.
- **Practice archive** against `origin/main`: `passed`. `git merge-tree`
  against T is clean, and the prospective diff contains only this change, its
  adopted improvement packet, and the two delivery files. No roadmap paths
  are touched.
- **Archive:** `openspec archive canonicalize-preflight-root-identity --json
  --yes` moved the change to
  `openspec/changes/archive/2026-10-15-canonicalize-preflight-root-identity`.
  It modified one requirement in `openspec-runtime-integration` and reported
  no warnings. The accepted requirement now carries canonical root identity
  and `root_unresolvable`. Its five earlier scenarios and three new scenarios
  are present.
- **Links:** two precomputed rewrites were applied. This proposal now links to
  the improvement packet from its archived location, and the packet's
  disposition now links to the archived proposal. Both targets resolve. No
  links to the retired active path remain.
- **Roadmap reconciliation:** not applicable. This is a standalone change
  with no roadmap relationship.
- **Paseo workspace and worktree:** retained, as ordinary completion
  requires.
