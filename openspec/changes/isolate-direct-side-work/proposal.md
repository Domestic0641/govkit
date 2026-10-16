# Proposal

## Why

When a small unrelated fix comes up during a governed change, DIRECT work
today has no route of its own. The fix either lands as a direct commit on the
change branch, mixing unreviewed work into the change's lineage, or the agent
stops. `./osgk branch-cleanup` also refuses any side branch, so a side branch
would be left behind. Roadmap item 2 of
[direct integration and clean branches](../../../roadmaps/direct-integration-and-clean-branches/roadmap.md#2-direct-side-work-during-governed-changes)
asks for this change. Item 1 has already delivered `./osgk integrate` and
`./osgk branch-cleanup`.

## What Changes

- **Side work gets its own branch and worktree.** DIRECT side work during an
  active governed change goes on `direct/<slug>`, created from the verified
  default tip in its own temporary plain Git worktree. It never goes on the
  change branch or in the change worktree.
- **One approval covers the whole route.** The owner's DIRECT approval for the
  exact side fix covers its commit, `./osgk integrate` and cleanup of the
  side branch and worktree. Item 1's integration and cleanup procedures apply
  unchanged.
- **The change branch picks the fix up later.** It does so only on its next
  ordinary merge of the default branch. No cherry-pick, rebase or automatic
  merge into the change branch takes place.
- **Cleanup accepts `direct/*`.** `./osgk branch-cleanup` (`--branch` and
  `--sweep`) adds `direct/*` to its eligible families, with all existing
  guards unchanged.

## Non-goals

- DIRECT work with no active governed change is unchanged.
- No new command or option; `./osgk integrate` needs no change.
- No automatic merge of the default branch into the change branch.
- No Paseo workspace handling; the side worktree is a plain Git worktree.
- No cleanup of existing leftover branches and no roadmap writes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `default-branch-integration`: cleanup's eligible families include
  `direct/*`.
- `governed-work`: DIRECT side work during an active governed change uses an
  isolated `direct/<slug>` route.

## Impact

- **Code:** `.openspec-kit/lib/branch-cleanup.mjs` (`eligibleBranch` and the
  help text) with focused tests in `tests/branch-cleanup.test.mjs`.
- **Kit standards:** `.openspec-kit/standards/workflow-rules.md` (route rule),
  `.openspec-kit/standards/operations-and-handoffs.md` (cleanup family list
  and a short side-work route section),
  `.openspec-kit/standards/harness-workspaces.md` (one placement sentence).
  The accepted `agent-action-runtime` *Non-frame direct work* scenario stays
  unchanged: the side lane is defined as qualified default placement.
- **Managed entry:** `.openspec-kit/templates/agents-block.md` DIRECT working
  mode guidance, regenerated into root `AGENTS.md` and the action catalog.
- **Accepted specs:** the two capabilities above.
- **Item 3 overlap:** item 3 (`govern-improvement-lifecycle-and-deduplication`,
  archived) changed the improvement-proposal standard and skills. None of
  those files or rules is touched here, so no reconciliation is needed.

## Origin and planning authority

Origin: [roadmap item 2](../../../roadmaps/direct-integration-and-clean-branches/roadmap.md#2-direct-side-work-during-governed-changes),
read at default `main` `7b83bbb5`. Item status is informational. Its
dependency, item 1 (`merge-approved-changes-without-pull-requests`), was
archived on 2026-10-16.

Packet scan at `7b83bbb5`: no active packet concerns DIRECT side work or
branch-cleanup families. None was used and none is changed:
`session-provenance-graph`, `cross-platform-line-endings`,
`documentation-family-authoring-in-planning`,
`windows-paseo-workspaces-and-session-handoffs`,
`optimize-harness-context-compaction`, `add-bounded-cheap-classifier`,
`resume-completion-after-unrehearsed-archive`, `harden-release-command`,
`untrusted-worktree-correlation-diagnostics`,
`preserve-working-state-after-refused-confirmation`.

Source sessions: owner planning in Pi session
`01a1464d-9938-75b1-9479-ba1ec4bfccc5`; authoring in Paseo workspace
`wks_e0694574581f70a9`. The owner confirmed the outcome, plan, non-goals and
rejected alternatives summarized above, approved the launch with "yes", and
directed: "once completed planning route to opus 5.5 medium reviewer".

- **Scope:** first complete plan for the outcome above.
- **Authority:** the owner's confirmation of the planning meaning.
- **Intended mutation surfaces:** this change's `proposal.md`, `design.md`,
  `tasks.md` and `specs/**/spec.md`.
- **Excluded authority:** execution, acceptance, completion, publication,
  roadmap writes, packet changes, backlog cleanup, Windows actions.
- **Authorized sequence:** first-plan authoring → validation → `initiate:`
  checkpoint → automatic Plan Review Preflight
  (`claude-bridge/claude-opus-5-5`, thinking medium).
- **Publication policy:** `balanced`, already recorded in root `AGENTS.md`.

## Smallest complete outcome

- **Outcome baseline:** one route rule (where side work goes, what the
  approval covers and how the change branch picks it up) plus one cleanup
  family.
- **Plan baseline:** a one-family regex change with tests, the rule written
  once in workflow rules and referenced from Operations and the DIRECT
  guidance, two spec deltas, and one scratch rehearsal.
- **Rejected:** a new `./osgk direct` command (the existing Git steps plus
  `integrate` already suffice); cherry-picking the fix onto the change branch
  (it duplicates commits and breaks checkpoint lineage).
- **Retained complexity:** the scratch-repository rehearsal is kept because
  the outcome concerns branch state across two lineages, which unit tests of
  `eligibleBranch` do not show.

## Evidence and Acceptance Plan

### Automated Evidence 1: Cleanup accepts `direct/*` and nothing else new

Extend `tests/branch-cleanup.test.mjs` so `eligibleBranch` accepts
`direct/a` and still rejects `direct` and `directx/a`, and the existing
removal fixture includes a merged `direct/a` branch with a plain worktree.
Run `node --test tests/branch-cleanup.test.mjs`.

### Automated Evidence 2: Structure stays valid

Run `openspec validate isolate-direct-side-work --strict`,
`node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`, the
existing catalog tests (`tests/governance-fact-catalog.test.mjs`,
`tests/agent-action-runtime.test.mjs`) and `git diff --check`.

### Manual Check 1: Scratch-repository rehearsal

In a temporary repository with a local bare remote, using the stub `gh`
on `PATH` that `tests/default-branch-integration.test.mjs` uses to report a
`direct-eligible` policy, create `change/x` with one commit and its worktree. Then follow the delivered
route: create `direct/fix` from the default tip in a separate temporary
worktree, commit, run `./osgk integrate` and `./osgk branch-cleanup`. Record
in `evidence.md`: the fix is on the default branch, `change/x`'s commit list
and tip are unchanged, and no `direct/*` branch or side worktree remains.
Then merge the default branch into `change/x` and show it now contains the
fix. Also record the cleanup release transport (same-operation entries with
creation identity and end-of-use), the operation ID and the Paseo-membership
source. If the policy check cannot be satisfied locally, record the exact
limitation and the steps that were proven.

### Human Acceptance 1: Owner accepts the rehearsal and route

The owner reviews the evidence and the route rule after Change Review.
