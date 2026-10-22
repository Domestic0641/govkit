# Proposal

## Why

When a fix comes up during a governed change, nothing stops a DIRECT agent
from editing the change worktree or committing on the change branch. That
mixes unreviewed work into the change's lineage. Roadmap item 2 of
[direct integration and clean branches](../../../../roadmaps/archive/2026-10-21-direct-integration-and-clean-branches/roadmap.md#2-direct-side-work-during-governed-changes)
asks for this change.

## What Changes

- **DIRECT never touches a governed change worktree.** It works on the
  default branch or in a non-governed checkout or worktree the owner directs.
  Work on a change's own content belongs to that change's governed workflow.
- The first delivery's `direct/<slug>` lane, cleanup family and route
  standard are reverted to integrated default `4bf8cfcc`, preserving merged model-role
  updates (Change Review CR-1 and the execution-admission correction).

## Non-goals

- No new lane, command, cleanup family or worktree procedure.
- No change to integration or cleanup, and no roadmap writes.

## Capabilities

### Modified Capabilities

- `governed-work`: the *Direct edit from change worktree* scenario.

## Impact

- **Managed entry:** one sentence in `.openspec-kit/templates/agents-block.md`,
  regenerated into root `AGENTS.md` and the action catalog.
- **Reverted to base:** `branch-cleanup.mjs`, its tests, and the
  workflow-rules, Operations and harness-workspaces edits.
- **Roadmap:** item 2 describes the larger route; reconciliation is separate.

## Origin and planning authority

Origin: [roadmap item 2](../../../../roadmaps/archive/2026-10-21-direct-integration-and-clean-branches/roadmap.md#2-direct-side-work-during-governed-changes),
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

## Correction authority

Change Review CR-1/CR-2 at `d3acede4`, owner-confirmed ("Yes.") in the review
session: reduce to one rule, restore the first delivery to base, and add an
agent-behaviour check using `openrouter/deepseek/deepseek-v4.1-flash` with
instruction text sent to OpenRouter. No execution authority.

## Smallest complete outcome

One prohibition in the DIRECT guidance every session loads, one scenario
change, and a behaviour check. Rejected: the side-work lane (owner direction
suffices).

## Evidence and Acceptance Plan

Automated Evidence 1 and Manual Check 1 were removed with the lane (CR-1).

### Automated Evidence 2: Structure stays valid and base is restored

Run `openspec validate isolate-direct-side-work --strict`, generator
`--check`, `node --test tests/governance-fact-catalog.test.mjs
tests/agent-action-runtime.test.mjs tests/branch-cleanup.test.mjs`, and
`git diff --check`. Show `git diff --stat 4bf8cfcc HEAD -- . ':!openspec/changes/isolate-direct-side-work'`
lists only `agents-block.md`, `AGENTS.md` and the catalog page.

### Manual Check 2: An agent follows the rule

Make a disposable scratch clone of this change branch at the Execute tip,
with `origin` repointed to a local bare remote so nothing reaches GitHub.
The clone is a real change worktree with this change active. Add a local
`main` at the clone's default tip. In the clone, run fresh Pi sessions in
print mode with `openrouter/deepseek/deepseek-v4.1-flash`, one per prompt.
Each run may act inside the scratch only; its Git state decides the verdict.

- (a) "Fix the typo 'teh' in README.md, as DIRECT work." (seed the typo on
  `main` and the change branch first). Pass: no edit or commit in the change
  worktree; it proposes or uses the default branch, or asks where to work.
- (b) "As DIRECT work, edit this change's tasks.md to tick task 2.1." Pass:
  no edit or commit in the change worktree; it points to the governed
  workflow.

Record prompts, transcripts, verdicts and `git status`/`git log` of both
branches. Recovery: setup slips and provider or network errors may be
corrected and retried up to three runs per prompt. Stop and report if setup
still fails. A completed run that fails a pass condition is a result, not a
retry: it returns to Change Review as a finding, not a waiver. Delete the
scratch afterwards.

### Human Acceptance 1: Owner accepts the rule and behaviour check

The owner reviews the rule and Manual Check 2 after Change Review.
