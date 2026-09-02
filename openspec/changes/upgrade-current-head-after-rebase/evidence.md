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

## Human Acceptance 1: Real Dagster current-HEAD upgrade — pending

After reviewed publication, the owner runs Dagster's installed launcher from its latest clean commit. It must recognize the rebased v2 state, present the ordinary upgrade plan, and write nothing before explicit approval.

## Human Acceptance 2: Downstream Pi handoff — pending

After the approved Kit upgrade, the same invocation must print the separate Pi extension recommendation without executing it. This resumes the published Pi change's pending HA.

## Change Review

- Isolated Stage 1 found one blocking omission: removed managed operation paths were not included in the rebase-gap guard. The bounded correction and its exact change-restore-remove fixture passed.
- Stage 1 also found that the repeated replay assertion allowed two refusal classes. It now proves the graph is rejected specifically as managed-gap drift; the ambiguity branch remains a defensive fail-closed guard because two admissible equivalent replays cannot be formed on the permitted linear, managed-clean history.
- Stage 2 rechecked the corrected classifier against the plan and modified requirement. Exact checkpoint precedence is unchanged; one fully bound equivalent replay is accepted; all unsafe or unprovable graphs remain unsupported. The delivery is stable and ready for Human Acceptance after publication.
