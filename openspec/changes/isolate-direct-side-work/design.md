# Design

## Context

A governed change worktree differs from the default branch only by the
change's own governed edits. DIRECT work therefore has no legitimate reason to
edit there, and doing so mixes unreviewed work into the change lineage.
Today's rule only says a direct edit in a change worktree without qualified
default placement stops.

The first delivery added a `direct/<slug>` lane, a cleanup family and a
canonical route. Change Review CR-1 found that overbuilt: choosing another
checkout or worktree is ordinary owner direction and needs no instruction.

## Decisions

### Decision 1: One prohibition in the DIRECT guidance

In `.openspec-kit/templates/agents-block.md` `### DIRECT working mode`, after
the first sentence, add:

> Never edit or commit DIRECT work in a governed change worktree or on its
> branch. Work on the default branch, or in a non-governed checkout or
> worktree the owner directs. Work on a change's own content belongs to that
> change's governed workflow.

Regenerate root `AGENTS.md` and the action catalog with
`node .openspec-kit/bin/generate-agent-action-catalog.mjs`. The managed entry
is loaded by every session, so no standard needs a copy. The accepted
`agent-action-runtime` *Non-frame direct work* scenario stays compatible: an
owner-directed non-governed checkout is authentic destination direction.

### Decision 2: Restore the first delivery to base

Restore every path changed by the first delivery outside this change
directory to integrated default `4bf8cfcc` in a successor commit: `branch-cleanup.mjs`, its tests,
`workflow-rules.md`, `operations-and-handoffs.md`, `harness-workspaces.md`,
`agents-block.md`, `AGENTS.md` and `governance-actions.html`. Existing commits
stay in history; no reset or force push. This baseline preserves the accepted
model-role updates merged at `f7a288c4`; only this change’s first delivery is
removed. The listed paths other than `harness-workspaces.md` are identical
between `ec6eea79` and `4bf8cfcc`.

### Decision 3: Spec delta

`governed-work`: MODIFY *Supporting direct and documentation paths remain
outside governed frame authority*, changing only *Direct edit from change
worktree*. No other delta.

## Alternatives rejected

- **`direct/<slug>` lane with cleanup family:** first delivery; worktree
  choice is owner direction, not a kit procedure.
- **Cancel and start a new change:** same rule, loses the roadmap trace.

## Risks

- An agent may still edit in the change worktree. Manual Check 2 tests this
  with a different model family.

## Documentation Plan

- `.openspec-kit/templates/agents-block.md` → generated root `AGENTS.md` and
  catalog (Decision 1). No standard or owner guide change.
