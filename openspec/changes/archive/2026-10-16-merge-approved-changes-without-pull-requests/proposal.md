# Proposal

## Why

Owners currently approve publication separately and merge approved work on
GitHub by hand. Merged branches and worktrees can remain afterward. Roadmap item 1 delivers
the executable integration and cleanup shared by later items.

## What Changes

- Add `./osgk integrate`: integrate one approved tip into the freshly verified
  default branch in a temporary worktree, verify scope and parents, publish
  without force, read back, and run cleanup without changing the caller checkout.
- Add `./osgk branch-cleanup --branch <name>` and `--sweep`, with versioned JSON.
  Eligible prefixes are `improvement/*`, `roadmap/*`, `change/*`,
  `osgk/upgrade-*`, and owner-approved `osgk/install-*`. Preserve unsafe,
  uncertain and Paseo-held state. Never select `archive/*`, default or other refs.
- **BREAKING:** Replace every OSGK pull-request integration/intake route with
  direct integration or a truthful stop. GitHub-only capture returns a manual
  packet. Existing advisory Issue transport is unchanged.
- One disclosed approval covers capture, roadmap authoring/publication, install
  or upgrade writes, checkpoints, conditional integration, push and cleanup.
  Review and safety gates still apply; changed meaning requires new approval.
- Install and upgrade start from the verified default tip, not caller `HEAD`.
  Missing default/remote evidence stops the integrated route rather than guessing.
- Require cleanup after each integration and safe sweep at Capture/Roadmap entry.
  Change Complete retains its own A/C/T/M merge procedure, not `integrate`.
  Topic updates merge default history rather than rebase.

## Capabilities

### New Capabilities

- `default-branch-integration`: approved direct integration, safe scoped cleanup,
  stable CLI results, and caller-checkout preservation.

### Modified Capabilities

- `governed-work`: direct-only route, publication/cleanup ownership, retained
  Paseo state, merge-not-rebase and removal of external capture write exception.
- `improvement-reporting`: one-approval local capture/integration and manual
  GitHub-only handoff, retaining privacy, identity and advisory boundaries.
- `roadmap-development`: conditional one-approval publication through the command
  after existing review, plus entry sweep and final cleanup.
- `toolkit-installation`: verified-default preparation and direct integration.
- `toolkit-upgrade`: verified-default preparation, direct integration and cleanup.
- `change-completion`: direct-only policy handling and shared final cleanup,
  preserving acceptance, archive and its own merge algorithm.
- `change-initiation`: explain direct-only integration alongside unchanged cadence.

## Impact

Implementation affects the root CLI dispatcher, new bounded integration/cleanup
modules, existing GitHub policy and local-residue helpers, updater, consuming
skills, shared standards and installed/source guides. No new service, registry,
repository setting, credential store or dependency is planned. See
[design](design.md) for ownership and [tasks](tasks.md) for delivery work.

No implementation, live default integration, real leftover deletion, Windows
host action or roadmap write is authorized by this plan. DIRECT side work,
advisory Issue retirement and moving Completion onto `integrate` remain later
roadmap items. Publication cadence stays `manual`, `balanced`, or `always`;
policy facts alone never supply effect permission.

## Origin and planning authority

Origin: [direct integration roadmap, item 1](../../../../roadmaps/archive/2026-10-21-direct-integration-and-clean-branches/roadmap.md#1-direct-integration-and-required-cleanup),
read from verified published `main` at
`af1f49c2f947c05d7b0ee2a3dba1d4828ea92e4e` on 2026-10-15. Its
[review](../../../../roadmaps/archive/2026-10-21-direct-integration-and-clean-branches/review.md)
records stable strategy; item status is informational and dependencies are none.
The archived [advisory packet](../../../../improvements/archive/2026-10-15-merge-approved-changes-without-pull-requests/improvement.md)
is already adopted by that roadmap. Its opt-in, PR fallback and shared Completion
merge suggestions were superseded by the roadmap; no packet disposition is needed.

Source owner request: “Begin working on roadmap item 1” in
`roadmaps/direct-integration-and-clean-branches`. The exact approved preview was:

> Item 1 is **`merge-approved-changes-without-pull-requests`**. I’ve confirmed its roadmap scope; no project files have changed.
>
> I propose a plan covering:
>
> - **Safe integration:** add `./osgk integrate` to merge an approved tip into the verified default branch without disturbing the operator’s checkout. Stop on policy restrictions, drift, conflicts or unexpected paths.
> - **Required cleanup:** add `./osgk branch-cleanup` for eligible merged branches and plain Git worktrees. Preserve uncertain state and report Paseo workspaces rather than deleting them.
> - **Workflow adoption:** replace pull-request routes for capture, roadmap publication, install and upgrade. Build upgrades from the verified default tip. Change Complete retains its merge procedure and gains cleanup only.
> - **Proof:** rehearse the workflows against temporary repositories and a local bare remote, including refusal cases. No Windows actions are proposed.
>
> Guidance-only changes would be smaller, but would not deliver the roadmap’s executable safety checks and reliable cleanup. Existing leftovers, DIRECT rules, advisory Issue removal and moving Change Complete onto `integrate` remain excluded.
>
> **Approve creating the change’s planning artifacts and support records, checkpointing the complete plan, then handing it automatically to Plan Review?** This approves planning only—not implementation, real integration or deletion of existing leftovers. The roadmap will remain unchanged.

Owner answered “Approve”, then selected “Use Astra low” for the destination
planning session. Source Pi session: `01a1419c-5817-7594-b820-76d349bc12ea`.
The destination found that install creates `osgk/install-*` but the roadmap
cleanup allowlist excluded it. The owner answered “Approve” to including this
prefix under the same checks, without authorizing existing-leftover deletion.
This is change-local approved meaning; a separate Roadmap Develop reconciliation
is pending. No roadmap bytes belong to this checkpoint.

- **Scope:** First complete plan for the above outcome, including install cleanup.
- **Authority:** Owner's source planning approval and destination clarification.
- **Intended mutation surfaces:** This change's proposal, design, tasks,
  `specs/**/spec.md`, and necessary planning/review support records only.
- **Excluded authority:** Execution, acceptance, completion, publication,
  repository settings, live cleanup, roadmap mutation and Windows actions.
- **Authorized sequence:** First-plan authoring → validation → `initiate:`
  checkpoint → automatic Plan Review Preflight.

## Evidence and Acceptance Plan

### Automated Evidence 1: Integration preserves scope, history and the operator checkout

Run the actual CLI against disposable Git repositories and a local bare remote,
with a bounded injected GitHub-policy supplier at the existing process boundary.
Prove exact default and approved-tip parents, approved-path tree differences,
unchanged caller HEAD/index/files, non-force publication/read-back and cleanup.
Exercise default movement between caller assessment and the command’s first
fetch, as well as moved topic/default before push, conflict, out-of-scope paths, failed policy,
ambiguous remote outcome and existing integration. Refusals preserve recovery
state and never launch a PR or retry a potentially completed push.

### Automated Evidence 2: Cleanup removes only safe eligible state

Exercise single-branch and sweep through the real cleanup command. Cover each
prefix including install, manually merged tips, idempotent rerun, dirty/untracked
and ignored recovery content, unmerged/divergent/moved refs, occupied and locked
worktrees, missing metadata, ambiguous ownership, default/archive/other refs,
Paseo-held branches and unknown provider evidence. Verify local and remote
absence after successful deletion; keep and report every unsafe candidate.
Use production Git/harness observations and current exact release evidence:
a manually merged historical candidate explicitly released by its owner must
be removable; a clean contained candidate still needed by its owner, or lacking
current release, must remain. Pure all-true predicate inputs are insufficient.
No actual Paseo workspace is created or deleted by this rehearsal.

### Automated Evidence 3: All adopting workflows finish the approved journey

Rehearse capture, reviewed roadmap publication, install, upgrade from a topic
checkout, and Completion's retained merge procedure followed by cleanup; then
sweep after a simulated manual merge. Start at the real command/workflow entry,
not just a helper. Verify one disclosed approval boundary, unchanged unrelated
content, expected commits and no eligible non-Paseo residue. Pair executable
observations with a focused instruction walkthrough; prose searches alone do
not prove an agent followed a workflow. Updater recognition must read default
state even when caller topic managed bytes differ. Preserve release/runtime,
managed-block and generated-integration guards.

### Automated Evidence 4: Distributed interfaces and regressions remain coherent

Run focused new tests and affected policy/updater tests in short loops, then
`./osgk-test` and `./osgk-test --integration` once the integrated change is ready:
CLI dispatch, updater and distribution boundaries span both tiers. Validate
links, shipped command inclusion, strict OpenSpec deltas and `git diff --check`.
Record actual commands, results, exercised behavior and platform limits in
`evidence.md`; Linux proof is not native Windows proof.

### Human Acceptance 1: Approved work needs no GitHub merge step

After independent Change Review and any corrections, the owner inspects the
rehearsal's approval prompt, integration summary and retained-state diagnostics,
and confirms that the flow needs one informed approval and no manual GitHub
merge or routine Git bookkeeping. Use one disposable capture walkthrough if
the summary alone cannot establish usability. This is not permission for a
production capture or deletion of existing leftovers. The next separately
authorized real capture is a follow-up observation, not fabricated prior proof.

### Proof Method Gate

Claim: the integrated Git and workflow paths enforce scope and safe cleanup,
not merely that pure predicates return expected labels. Inspection and pure
checks cannot prove ref/worktree effects; a small disposable repository with
local bare remote is the cheapest safe faithful method. Reuse existing
policy/updater fixture patterns, not a new harness or live GitHub repository.
Proof-owned surfaces are focused test files and their temporary Git trees only.
The material burden is fixture setup, refusal injection, diagnosis and cleanup;
retain this group because incorrect deletion or default integration can lose
work. Trigger it on Git integration, updater, cleanup or caller-contract changes;
consolidate duplicated cases once a smaller shared boundary proves the risk.
Update `docs/testing.md` and the existing test inventory. No controlled scored
experiment or paid-agent run is needed. Stop/reframe if the fixture ceases to
exercise the production command or requires live permissions. Existing policy
and residue tests are discovery/regression inputs, not evidence that the new
end-to-end behavior already works.

## Approved review corrections

After Astra/medium isolated review, the owner approved the correction-and-review
sequence for Findings 2–4 in plan-review.md: bind the caller-assessed default tip;
use same-operation release evidence or explicit current owner release for
historical cleanup candidates, batched into the existing approval; and remove
stale external-PR and ordinary Paseo archive-decision instructions. No registry,
implementation, live cleanup, Issue transport change or roadmap mutation is
authorized. Unknown or contradictory release evidence retains state.

## Approved delivery-review correction

Owner approved Stage 2's consolidated correction after ae5ec95d: define native
ownership evidence (not launcher absence alone), preserve qualified default
imports without accepting unrelated topic effects, bind release identity to the
canonical repository/common directory, and require an explicit qualified local
default. Preserve original caller/primary worktrees, independently freeze updater
approval scope and complete the missing safety/manual-merge evidence. Design's
Owner-approved Change Review correction and findings.md contain exact realization.
No outcome, roadmap dependency, live/Windows effect or acceptance change is added.
The new task section tracks remaining remediation rather than treating the first
22 checked tasks as a successful independent review.

Automated Evidence 1 must cover merged-default topics plus hidden unapproved
history and protected source callers. Evidence 2 must exercise native absence
with exact release, unknown-provider retention, current/primary/nested/foreign /
missing/prunable/duplicate state, divergent/uncontained tips, remote movement,
protection/open intake and a genuinely manually merged sweep. Evidence 3 must
prove independent updater approval scope (including deletions/generated outputs),
cross-worktree release and explicit local-only default. Reuse valid earlier
observations but do not claim complete coverage until replacement proof exists.
Evidence 4 repeats only invalidated shared checks; Human Acceptance 1 stays pending.
