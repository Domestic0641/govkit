# Design

## Context

Item 1 delivered `./osgk integrate` (any approved branch tip into the default
branch, from a temporary worktree) and `./osgk branch-cleanup` (removes
eligible merged branches and their plain worktrees). Neither filters on a
`direct/*` family except cleanup's `eligibleBranch`
(`.openspec-kit/lib/branch-cleanup.mjs:15`), which rejects it. DIRECT rules
today say only that a direct edit in a change worktree without qualified
default placement stops (governed-work, *Direct edit from change worktree*).

## Decisions

### Decision 1: One route rule, owned by workflow rules

Add a short section `## Isolate DIRECT side work during a governed change` to
`.openspec-kit/standards/workflow-rules.md`, after the state-declaration
section. Settled content:

1. Applies when the owner approves DIRECT work while a governed change is
   active in the session or checkout and the work is not part of that change.
2. Create `direct/<slug>` from the freshly verified default tip in a new
   temporary plain Git worktree (`git worktree add -b direct/<slug> <path>
   <default-tip>`), outside the change worktree. This lane is the qualified
   default placement for side work: it starts from the verified default tip
   and reaches the default branch only through `./osgk integrate`. Never
   commit side work on the change branch or edit it in the change worktree.
3. The owner's DIRECT approval for the exact side fix covers the commit,
   `./osgk integrate` and cleanup of the side branch and worktree. The
   approval preview names all three. Item 1's
   [Integrate approved work directly](operations-and-handoffs.md#integrate-approved-work-directly)
   and cleanup procedures apply unchanged, with the side branch and worktree
   as same-operation release candidates.
4. The change branch picks the fix up only on its next ordinary merge of the
   default branch. Never cherry-pick or rebase the fix onto it, and do not
   merge the default branch into it automatically because of the side fix.
5. Stop and keep state on any integrate or cleanup stop; report it. Work that
   belongs to the change goes back to the change's workflow and is never
   committed on the change branch outside it. Stop if neither route can be
   qualified.

DIRECT work with no active governed change keeps its current rules.

### Decision 2: Consumers link, not restate

- **Managed entry:** in `.openspec-kit/templates/agents-block.md`
  `### DIRECT working mode`, add one sentence: during an active governed
  change, side work follows the linked workflow-rules section. Regenerate
  root `AGENTS.md` and the action catalog with
  `node .openspec-kit/bin/generate-agent-action-catalog.mjs`.
- **Operations:** add `direct/*` to the family list in
  `### Assess and clean integrated residue` step 3, and add one sentence to
  `### Integrate approved work directly`'s opening paragraph naming DIRECT
  side work as a caller, linked to the workflow-rules section.
- **Placement:** in `.openspec-kit/standards/harness-workspaces.md`
  *Classify target placement*, add one sentence after the roadmap exception:
  DIRECT side work during an active governed change uses the isolated
  `direct/<slug>` lane, linked to the workflow-rules section. The accepted
  `agent-action-runtime` scenario *Non-frame direct work* ("qualified default
  placement") stays unchanged and compatible, because Decision 1 defines this
  lane as qualified default placement.

### Decision 3: Cleanup family

Change `eligibleBranch` to
`/^(?:(?:improvement|roadmap|change|direct)\/.+|osgk\/(?:upgrade|install)-.+)$/u`
and the `CLEANUP_HELP` `Eligible:` line to include `direct/*`. All other
guards (containment, clean unoccupied plain worktree, release evidence,
Paseo retention) apply unchanged. `integrate.mjs` needs no change.

### Decision 4: Spec deltas

- `default-branch-integration`: MODIFY *Cleanup selects only approved branch
  families* to list `direct/*`.
- `governed-work`: ADD *DIRECT side work during a governed change is
  isolated*; MODIFY *Supporting direct and documentation paths remain outside
  governed frame authority* so its *Direct edit from change worktree*
  scenario routes unrelated work to the new requirement, returns work that
  belongs to the change to its workflow, and stops if neither route can be
  qualified.

## Alternatives rejected

- **`./osgk direct` command:** Git plus `integrate` already cover it; a new
  command adds an interface to maintain for no new guarantee.
- **Cherry-pick onto the change branch:** duplicates commits and changes the
  change lineage outside its workflow.
- **Automatic change-branch merge:** moves the change lineage without the
  change workflow's decision.

## Risks

- An agent could still commit on the change branch by habit. The rule is
  reached from the DIRECT guidance in the managed entry, which every session
  loads.
- `direct/*` cleanup could remove a branch someone still needs. The existing
  release-evidence and containment guards apply; prefix alone proves nothing.

## Testing guidance

The added cases extend the existing `tests/branch-cleanup.test.mjs` fixtures;
no new testing guidance is needed. The rehearsal is change-local evidence,
not a durable test.

## Documentation Plan

- `.openspec-kit/standards/workflow-rules.md`: new section (Decision 1).
- `.openspec-kit/standards/operations-and-handoffs.md`: two edits (Decision 2).
- `.openspec-kit/standards/harness-workspaces.md`: one placement sentence
  (Decision 2).
- `.openspec-kit/templates/agents-block.md` → generated root `AGENTS.md` and
  catalog pages (Decision 2).
- No owner guide change: the route is agent procedure, and the owner sees it
  only through the approval preview.
