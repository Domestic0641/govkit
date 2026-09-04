# Execution evidence

## Automated Evidence 1: Bounded checkpoint classification — passed

- `node --test --test-name-pattern='v2 recognition accepts one linear rebased checkpoint' tests/toolkit-sync.test.mjs` passed the selected owning case in about 9.9 seconds.
- The compact fixture creates a real v2 install checkpoint, removes it from ancestry, and cherry-picks the identical managed change after product work. Recognition selects the recreated checkpoint and produces an upgrade plan from latest clean `HEAD`.
- The same case refuses an intervening managed change followed by restoration, a merge gap, a wrong managed identity, a repeated replay attempt, and an applied-from baseline outside current first-parent ancestry.
- Review added and passed the missing removed-path boundary: recorded managed operation paths remain guarded even when their checkpoint result is deletion and therefore no final managed identity exists.

## Automated Evidence 2: Retained upgrade safety — passed

- The affected Toolkit Sync family ran through all ten preceding lifecycle, v1/v2, managed-block, worktree, and replay cases with visible passes before the runner yielded; the new rebase case passed independently; `node --test --test-name-pattern='assessment and apply fail closed' tests/toolkit-sync.test.mjs` passed the remaining refusal case in about 2.7 seconds.
- Existing evidence therefore remains current for normal exact checkpoints, later project commits, current managed drift, public-plan/state damage, approval/apply replay, checkpoint creation, worktree containment, and `already-current`.
- Limitation: the combined runner's final exit status was not retained after its tool-yield boundary, so the complete family is reported as these observed constituent results rather than one claimed monolithic pass.

## Automated Evidence 3: Documentation and structure — passed

- `node --test tests/toolkit-sync.test.mjs tests/toolkit-documentation.test.mjs` visibly passed all four documentation checks and all prior Toolkit Sync cases before yielding; the affected later cases passed separately as recorded above.
- Canonical setup guidance explains linear content-preserving rebase recognition and exact refusal limits. Installed guidance tells owners that latest clean `HEAD` remains upgradeable without adding a repair command.
- In-context writing evaluation passed: the existing command and route remain primary, the new text states the outcome before technical limits, and trust/recovery detail remains in the canonical guide. No Fresh Reader was warranted because no new route, command, approval, or user choice was introduced.

## Validation and proportionality

- Syntax, strict selected-change OpenSpec, inventory, and `git diff --check` validation passed.
- The modified requirement preserves every accepted clause and scenario and adds only linear rebase recognition and bounded refusal scenarios; it is archive-applicable and does not conflict with the active Pi delta.
- No new test file, source-free acquisition journey, release fixture, integration tier, publication, Dagster mutation, state rewrite, or repair mechanism was added.

## Human Acceptance 1: Real Dagster current-HEAD upgrade — passed

The owner published `v1.9.2` at delivery commit `e46bc837b55767640939916fc1d0a3d828dd83dc` and ran Dagster's installed launcher from its latest clean project commit. It recognized rebased checkpoint `23c96c190d80971afedfc8a5f6719fd46140478e`, disclosed the ordinary 78-path upgrade plan, wrote nothing before explicit `approve`, and created verified checkpoint `d2ecf7926a4f95f31243e51b1fd0f40f16e82695` with acquisition cleanup removed. A subsequent invocation returned `already-current` at the same source commit/tree without approval or mutation. This supports the confirmed rebase-upgrade outcome.

## Human Acceptance 2: Downstream Pi handoff — contradicted on first upgrade

The approved upgrade invocation did not print the separate Pi extension recommendation. The invocation began with Dagster's previously installed acquisition coordinator, which predates `appendPiCompatibility`; installing the incoming payload cannot retroactively add post-upgrade behavior to that already-running module. The owner then manually installed the recommended immutable Pi package `v1.9.1`. A subsequent `already-current` invocation used the newly installed coordinator and correctly printed `Pi extension is current. No action required.` with recommendation `none`, Pi `0.84.4`, compatible protocol, and cleanup removed. This proves current-state classification but does not satisfy the promised same-invocation first-upgrade handoff; that downstream Pi delivery requires a bounded correction.

## Change Review

- Isolated Stage 1 found one blocking omission: removed managed operation paths were not included in the rebase-gap guard. The bounded correction and its exact change-restore-remove fixture passed.
- Stage 1 also found that the repeated replay assertion allowed two refusal classes. It now proves the graph is rejected specifically as managed-gap drift; the ambiguity branch remains a defensive fail-closed guard because two admissible equivalent replays cannot be formed on the permitted linear, managed-clean history.
- Stage 2 rechecked the corrected classifier against the plan and modified requirement. Exact checkpoint precedence is unchanged; one fully bound equivalent replay is accepted; all unsafe or unprovable graphs remain unsupported. The delivery is stable and ready for Human Acceptance after publication.

## Supersession disposition

The owner directed this change to close as superseded after
`simplify-toolkit-setup-and-upgrade` completed. Automated Evidence 1–3 and
Human Acceptance 1 remain `passed` as historical results: the bounded
rebase-specific implementation worked and the real Dagster journey proved its
intended outcome. They do not describe current production ownership.

Human Acceptance 2 remains factually `contradicted` for the historical first
upgrade and is terminal here as `superseded`. Its unmet Pi recommendation is
owned only by the surviving `bind-pi-extension-upgrades-to-releases` change;
supersession does not convert that observation into a pass.

The accepted current-state updater compares managed bytes and manifests
without reconstructing checkpoints, ancestry, or rebase gaps. It therefore
owns the same confirmed user outcome more generally and has removed the old
mechanism from production. No further implementation, publication, Dagster
mutation, or rebase-specific acceptance is applicable. The corrected plan is
behavior-preserving against the current accepted specifications, uses
`skip_specs: true`, and removes its obsolete delta so completion cannot regress
the accepted architecture.

The in-context writing evaluation found the disposition explicit: the reader
can distinguish successful historical proof, the contradicted Pi observation,
the current architecture owner, and the required archive-without-spec-update
route. No Fresh Reader is warranted because this is an internal lifecycle
record with no new user route, permission, or safety instruction.

## Supersession Change Review

Human-entry Change Review inspected the stable supersession plan at
`31860ca`, the accepted `toolkit-upgrade` specification, current updater
implementation, historical evidence, and surviving Pi change. Coverage is
bounded and context-integrated. The retired `toolkit-sync.mjs` owner is absent;
the accepted requirement explicitly recognizes unchanged managed state after
rebase, squash, cherry-pick, or unrelated history rewrite without locating a
checkpoint or walking ancestry.

Stage 1 found no critical issue, warning, or suggestion. No delivery correction
is required: the current implementation and accepted specification already
own the confirmed outcome, while this change's update touches only its own
records and removes its delta. Stage 2 accepts the supersession disposition.

Terminal evidence results are:

- Automated Evidence 1–3: `passed` for the historical bounded implementation;
  `superseded` for current production ownership.
- Human Acceptance 1: `passed` for the real historical Dagster rebase journey;
  `superseded` for current production ownership.
- Human Acceptance 2: the first-upgrade observation remains `contradicted` and
  is `superseded` in this change by the separately active Pi change. It is not
  represented as passed.

The owner explicitly directed this exact terminal disposition and closure.
The confirmed outcome is preserved by the accepted replacement architecture,
no remaining work is shifted to the user, all blocking review findings remain
resolved, and no new Human Acceptance is useful or applicable here. The change
is acceptance-ready for Change Complete using archive-without-spec-update.
Strict selected-change validation and `git diff --check` pass; accepted specs,
implementation, and current documentation remain untouched by this review.

## Change Complete

Fresh OpenSpec 1.8.0 completion diagnostics confirmed complete planning, seven
completed tasks, a skipped specs artifact, zero deltas, strict validity, and
the accepted supersession review. The owner-authorized canonical archive
transaction ran once with `--skip-specs` and moved the change to
`openspec/changes/archive/2026-09-04-upgrade-current-head-after-rebase` with
`specsUpdated: false`.

The accepted-spec tree remained byte-identical to pre-archive tree
`10cecec11c17c49f529d5165b61abe94c6c31a83`. No implementation,
documentation, roadmap, link, publication, external repository, or Pi package
effect occurred. Post-archive strict validation and `git diff --check` passed.
The pre-existing untracked `dist/osgk-release.tar.gz` remained unstaged.
