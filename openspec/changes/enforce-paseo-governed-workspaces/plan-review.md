# Plan Review

## Preflight

- **Entry provenance:** Human-supplied External Governed Work Packet for
  owner-operated external Plan Review Stage 1, inspected against exact planning
  checkpoint `ae1a23761990f1cd6dbbdf16b5eb745f36b0d1b3` and comparison base
  `cd25161674b7541bf38c50a7c3c952388273947f`.
- **Target and lifecycle:** Complete standalone plan
  `enforce-paseo-governed-workspaces`; no roadmap lifecycle effect. The exact
  planning commit is the clean tip of
  `change/enforce-paseo-governed-workspaces` in Paseo workspace
  `wks_972868e2da6029f9`.
- **Complete-plan readiness:** OpenSpec 1.8.0 compatibility preflight is
  healthy. Status selects the package `spec-driven` schema, reports proposal,
  seven full-path delta files, design, and tasks complete under the repo-local
  action context, and reports `isPlanningComplete: true`. Strict validation
  passes. The proposal has one sequential Evidence and Acceptance Plan, the
  design has one Documentation Plan, and the CLI-tracked delivery ledger is
  complete. The plan remains ineligible for stability because the direct
  archive-applicability comparison found the contradiction recorded as Review
  Finding 1.
- **Delta inventory:** `openspec show --deltas-only` reports exactly eight
  operations: four `ADDED` requirements and four `MODIFIED` requirements
  across seven capability surfaces. The modified blocks retain their named
  scenarios, but retaining scenarios within the modified Change Review block
  does not resolve the separate accepted requirement contradicted by the new
  universal remote-publication rule.
- **Coverage:** `new`. This is the first independent review of the complete
  plan. Scope, exact checkpoint, changed planning paths, adopted improvement
  dispositions, affected accepted specifications, evidence dependencies, and
  limitations are reconstructable.
- **Rigor and Stage 1 mode:** Deep challenge. The plan changes repository and
  harness architecture, lifecycle entry behavior, publication dependencies,
  provider placement, cleanup, and real-provider proof. The owner-operated
  external route supplied one read-only Stage 1 packet; the presiding workflow
  did not dispatch another reviewer or repeat unaffected external analysis.
- **Local-only evidence:** Installed OpenSpec is exactly 1.8.0. Installed
  Paseo CLI is 0.8.0, while the running daemon reports 0.6.1 and
  `desktopManaged: false`; Codex and Pi are available. The current branch has
  one canonical Paseo worktree workspace. The overlapping
  `change/confirm-governed-frame` branch has advanced to published checkpoint
  `44fc2c819db8fef517b4a4f4925c198042450489`, so implementation-time overlap
  reconciliation remains mandatory.
- **Evidence dependencies and limitations:** No provider launch, replacement
  transition, Desktop tab opening, archive, temporary repository journey, or
  other local effect was performed during read-only Stage 1. The installed
  CLI exposes `paseo run --workspace` and `paseo agent open`, but command
  availability does not prove the owner-facing transition, especially with
  the observed CLI/daemon version mismatch and unmanaged Desktop state.
- **External source preservation:** This record preserves the packet's seven
  material findings, recommendations, alternatives, owner decisions,
  limitations, and local-verification conditions needed for correction and
  later review. Those normal owning records are sufficient; retaining a
  separate copy of the full packet would duplicate the canonical review
  record and is not required.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: universal remote-only review contradicts accepted Change Review behavior

- **Stage 1 claim:** The delta requires every isolated Stage 1 reviewer to use
  a published remote checkpoint, while a separate unchanged accepted Change
  Review requirement permits a same-repository isolated reviewer without
  publication when no cross-machine dependency exists.
- **Stage 2 assessment:** Verified and blocking. Strict validation cannot
  detect this cross-requirement contradiction, so archive applicability fails.
  Requiring publication for internal review also adds credentials, remote
  availability, latency, and private-repository failure modes without evidence
  that they are needed to prevent reviewer workspace clutter.
- **Disposition and route:** `accept`; plan correction through Change Update
  and return to Plan Review. Preserve checkout-free isolated review, but keep
  internal isolated Stage 1 on the existing sanctioned frozen-packet harness
  path. Reserve verified remote publication for genuinely cross-machine or
  owner-operated external review. Correct every affected proposal, design,
  delta, task, documentation, evidence, and acceptance statement.

### Review Finding 2: the plan makes Paseo a universal prerequisite without deciding that outcome

- **Stage 1 claim:** Accepted harness architecture supports native Codex and Pi
  independently and treats Paseo as optional, while the plan requires every
  active-change mutation to use Paseo and simultaneously leaves broader native
  harness behavior outside scope.
- **Stage 2 assessment:** Verified and blocking. Evidence proves the placement
  defect when Paseo is the active outer harness; it does not prove that removing
  supported native Codex/Pi operation is necessary. Universal Paseo would be a
  breaking platform and installation decision with additional absence,
  compatibility, recovery, documentation, and acceptance consequences.
- **Disposition and route:** `pending owner decision`; plan correction. The
  minimum sufficient recommendation is to scope canonical Paseo admission to
  cases where Paseo is the active or selected outer harness and retain native
  Codex/Pi adapters. Making Paseo mandatory is also possible, but requires the
  owner to choose that protected outcome explicitly and authorize its broader
  consequences.

### Review Finding 3: a published-default base can omit an authorized local prerequisite

- **Stage 1 claim:** The design allows legitimate unpublished default-branch
  commits but always branches a new change from fetched `origin/<default>`, so
  a roadmap-derived or otherwise predecessor-dependent change can omit its
  trusted local prerequisite.
- **Stage 2 assessment:** Verified and blocking. This weakens the accepted
  trusted-checkpoint rule in a case the design itself acknowledges.
- **Disposition and route:** `accept`; plan correction in the same Change
  Update. Independent new changes use the fetched published default checkpoint.
  A change with a qualified dependency uses the exact trusted prerequisite
  checkpoint; publication occurs first only when separately authorized and
  actually required. Add direct fixture and evidence coverage for a legitimate
  local default branch ahead of its published remote.

### Review Finding 4: the repository publication declaration is stale

- **Stage 1 claim:** The plan relies on `balanced`, but root `AGENTS.md`
  declares legacy `Policy: publish-on-reliance`.
- **Stage 2 assessment:** Verified and blocking because the plan's publication
  behavior and repository configuration disagree.
- **Owner decision and route:** `accept`; plan correction. The owner selected
  `balanced`. Change Update must add the direct root-policy replacement to the
  plan and must not add compatibility, migration, fallback, or another policy
  abstraction for `publish-on-reliance`.

### Review Finding 5: replacement-agent creation does not prove the owner-facing transition

- **Stage 1 claim:** Process creation and an `open` command do not prove that a
  replacement can be created in another workspace, surfaced as a visible
  destination-workspace tab, and used normally by the owner while the old
  process stops target work.
- **Stage 2 assessment:** Verified and blocking. Local inspection confirms the
  relevant CLI commands exist but also finds a Paseo 0.8.0 CLI with a 0.6.1
  daemon and unmanaged Desktop, so no supported end-to-end behavior may be
  inferred. Plan Review did not create an agent or trigger UI effects.
- **Owner decision and route:** `accept`; plan correction. Before the corrected
  design is stabilized, run a bounded installed-Paseo feasibility observation
  that creates the replacement in the exact other workspace, opens it as a
  visible destination tab, confirms normal interaction and actual workspace,
  branch, and checkpoint context, and verifies the old session cannot continue
  target-relative governed work. Follow the observed supported behavior. If it
  fails, preserve the failure and choose the smallest supported unambiguous
  transition; do not invent session-routing infrastructure.

### Review Finding 6: test-family and executable-inventory ownership is missing

- **Stage 1 claim:** The plan proposes new fixtures and provider-placement
  tests without deciding whether they extend an existing test family or
  require a justified new family and executable inventory entry.
- **Stage 2 assessment:** Verified and blocking because the repository's
  testing guidance makes family purpose and `scripts/test-inventory.mjs`
  executable ownership explicit.
- **Disposition and route:** `accept`; plan correction. Reuse the smallest
  faithful existing family when its protected risk and apparatus fit, updating
  `docs/testing.md` only if family meaning changes. Otherwise justify the
  minimum new family and update the executable inventory. A new helper alone
  is not justification for a new family.

### Review Finding 7: real-provider journeys lack a bounded proof venue

- **Stage 1 claim:** The plan requires disposable governed-change journeys but
  does not say whether they may create branches, lifecycle records,
  workspaces, publication, and completion effects in this source repository.
- **Stage 2 assessment:** Verified and blocking. Real-provider evidence is
  appropriate, but its venue and cleanup ownership must be explicit.
- **Disposition and route:** `accept`; plan correction. Run the journeys in a
  bounded disposable repository/project configured with the delivered OSGK
  and installed Paseo versions, limited to effects needed for each claim, with
  explicit setup and supported-owner cleanup. Use the source repository only
  if a separately qualified necessity and its lifecycle/external effects are
  added to the plan.

## Minimum-sufficiency reconciliation

- **Baseline:** Preserve the thin stateless adapter, one shared admission
  result, Git/OpenSpec/Paseo as existing state owners, exact existing-branch
  reuse, host-owned retirement, and the boundary that leaves broader native
  harness and cross-platform restoration work active.
- **Material correction:** Remove universal remote publication for internal
  review; distinguish independent published-default initiation from qualified
  prerequisite checkpoints; replace the stale repository policy with
  `balanced`; prove the owner-visible replacement transition before fixing its
  contract; reconcile tests with existing family/inventory ownership; and
  bound real-provider journeys to a disposable project.
- **Remaining choice:** Decide whether Paseo admission applies only when Paseo
  is the active outer harness, as recommended, or whether OSGK intentionally
  makes Paseo mandatory and accepts the larger breaking-platform scope.
- **Complexity removed or avoided:** No persistent registry/controller, no
  legacy publication-policy compatibility, no universal remote dependency for
  internal reviewers, no speculative session router, no new test family by
  default, and no incidental governed-change lifecycle in the source
  repository for acceptance apparatus.
- **Retained complexity:** Installed-version capability checks, deterministic
  admission parsing, guarded recovery, real Codex and Pi journeys, and
  completion cleanup remain necessary to prove the owner-visible placement and
  lifecycle outcome.

## Stability, authority, and next route

- **Stage 2 result:** The plan is not stable or Apply-ready. Findings 1 and 3–7
  are accepted as blocking plan corrections. Finding 2 awaits one exact owner
  decision.
- **Proof preview:** Automated Evidence 1, 3, 4, 6, and 7 remain useful after
  focused correction. Evidence 2 must cover qualified prerequisite bases.
  Evidence 5 must preserve sanctioned internal frozen-packet review while
  separately covering true remote review. Human Acceptance must use a bounded
  disposable project and must prove an interactable destination-workspace tab,
  not merely a process working directory.
- **Correction boundary:** All corrections remain within this standalone
  change if the recommended conditional-Paseo outcome is selected. A mandatory
  Paseo outcome expands installation, compatibility, recovery, documentation,
  and acceptance scope but remains a change-layer choice only after explicit
  owner confirmation; no roadmap effect is currently established.
- **Route after decision:** One confirmed correction packet goes to Change
  Update, then returns automatically to Plan Review. No implementation,
  acceptance, completion, merge, publication, or other lifecycle authority is
  granted.
