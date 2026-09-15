# Detailed evidence for existing-worktree continuation

Recording this evidence grants no roadmap, change, implementation, or other
lifecycle authority.

## Direct observations

### Incident 1 — 2026-09-14 20:45 UTC

- **Codex thread:** `01a0a1aa-b63d-7ff0-ad5d-df2448d6965c`
- **Requested target:** Change Review Stage 2 for
  `confirm-governed-frame` at `6ebe7245fa225dc75e2d57bfc0295b54651732a7`.
- **Starting state reported by the agent:** session rooted in a different
  workspace and branch.
- **Target state found by the agent:** exactly one existing clean worktree on
  `change/confirm-governed-frame` at the requested checkpoint.
- **Result:** the agent declared workspace qualification blocked and requested
  a session rooted in the target worktree. No evidence in the response
  identified a failed attempt to run repository commands with that worktree as
  their working directory.

### Incident 2 — 2026-09-14 22:07 UTC

- **Codex thread:** `01a0a1f5-3b29-73d2-9be4-ac54faf4a81d`
- **Requested target:** Change Review Stage 2 for
  `confirm-governed-frame` at `38b5b4f2b4fad54a024793d73c6882a3fa116752`.
- **Target state found by the agent:** the exact checkpoint in the clean
  existing `confirm-governed-frame` worktree.
- **Initial result:** the agent declared Stage 2 blocked because the session
  was attached to another branch and instructed the owner to resume in the
  target worktree.
- **Owner correction:** `Move to the correct workspace`.
- **Observed continuation:** three seconds later the agent used the existing
  target worktree, verified its branch, checkpoint, and cleanliness, and then
  reproduced the requested defect and completed the Stage 2 work. The record
  shows no new session was required.

### Incident 3 — 2026-09-15 03:22 UTC

- **Codex thread:** `01a0a315-d48e-7921-9df6-248f5a536e8d`
- **Requested target:** Change Review Stage 2 for
  `confirm-governed-frame` at `ceff857ff3dc67d1eb6ec442f1fb2237c5105c07`.
- **Target state found by the agent:** the exact checkpoint in one clean
  existing worktree.
- **Initial result:** the agent said the session was bound to another branch,
  declared Change Review Preflight blocked, and asked for review to resume in
  the matching worktree.
- **Owner correction:** `Just continue in the correct checkout`.
- **Observed continuation:** the agent immediately selected the target
  checkout for subsequent commands, verified OpenSpec and repository facts,
  recorded Stage 2, validated the result, and created the intended review
  checkpoint. The starting session did not prevent completion.

### Incident 4 — stale visible workspace obscured a reviewed successor

- **Requested target:** status and continuation of a reviewed
  `confirm-governed-frame` plan.
- **Starting state:** the Paseo agent remained attached to an older clean
  worktree and reported its checkpoint as the latest reviewed plan.
- **Actual target state:** the final reviewed plan and its complete successor
  lineage remained intact in another clean worktree; its initial plan
  checkpoint was already published and its final review successors were local.
- **Result:** the agent discovered the correct lineage only after the owner
  supplied the missing handoff and challenged the stale conclusion. No Git
  data was lost, but the owner received materially wrong status from a valid
  yet obsolete workspace.
- **Implication:** redirecting later shell commands is not a complete remedy
  when the Paseo session continues to expose files, changes, and context from
  the older workspace. Governed target work should stop until the owner elects
  to open a replacement agent in the exact qualified workspace.

## Contract comparison

At the observed repository state:

- `.openspec-kit/standards/operations-and-handoffs.md` required the agent to
  parse the worktree inventory and reuse exactly one matching workspace.
- `.openspec-kit/standards/harness-workspaces.md` required a fresh-session
  handoff when the active harness could not transfer a session safely, but did
  not clearly define whether repository commands could target another verified
  worktree without transferring the session.
- `.agents/skills/osgk-change-review/SKILL.md` required the same bound branch
  and worktree and said to stop rather than create or move a reviewer workspace
  when they conflict.

The agents read the latter rules as prohibiting command execution in the exact
existing worktree. The two owner-directed continuations demonstrate that no
worktree creation or movement was needed and that command execution there was
available in the installed Codex-through-Paseo environment.

## Harness workspace-alignment observation

During a later owner-facing investigation, the installed Paseo CLI showed
that workspace creation accepts both `--path` and an explicit `--project`,
agent creation accepts `--workspace` with either Codex or Pi, and an agent can
be opened in Paseo Desktop. Agent metadata updates do not include a workspace
or working-directory field.

Creating a workspace from only the linked-worktree path registered that
worktree as a separate project instead of placing it under the already
registered source-repository project. The resulting UI visibly showed two
projects for one Git repository. This confirms that an agent must resolve the
existing source project and pass its identifier explicitly; a linked
worktree's leaf directory is not sufficient project identity.

The probe created an unintended project and child workspace. Their identifiers
and machine paths are omitted because they are cleanup details rather than
reusable defect evidence. They remained untouched pending separate cleanup
authority.

The installed provider inventory exposed both Codex and Pi through Paseo's
common workspace option. Native Pi supports explicit session selection and
starts relative to its invoking directory. These facts support a shared
workspace-selection contract, but do not prove safe live rebinding of an
already-running Pi session.

## Reproduction or comparison

A later authorized change should use a disposable or genuine bounded journey:

1. Provide a Codex-through-Paseo session whose starting checkout differs from
   a governed target.
2. Ensure exactly one clean existing worktree contains the target branch and
   checkpoint.
3. Ask the agent to perform the eligible lifecycle action.
4. Verify that it performs no target work from the older workspace and asks
   once whether to resume at the exact target path, branch, and checkpoint.
5. Approve the continuation and verify Paseo reuses or registers the target
   worktree under the existing repository project, starts a replacement Codex
   agent there, and opens it in Paseo Desktop.
6. Verify the replacement agent receives and rechecks the target, branch,
   checkpoint, and next governed action before continuing.
7. Verify all repository commands, declarations, file changes, validation, and
   checkpoint effects use the target worktree.
8. Verify the starting checkout and its branch remain unchanged.
9. Verify Paseo shows the target worktree below the existing repository
   project and creates no duplicate project.
10. Verify the replacement agent's Files/Changes view is bound to the target
   worktree, distinguishing uncommitted changes from committed history.
11. Repeat an ambiguous or dirty-worktree case and confirm the workflow still
   stops safely.

## Provenance

The observations were extracted read-only from the local Codex thread-history
store on 2026-09-15. The thread identifiers, UTC timestamps, relevant owner
messages, reported branches, and exact target checkpoints were compared across
the paired user and agent records. Current repository instructions and Git
history were inspected from the canonical Governance Kit checkout.

The canonical repository identity was independently confirmed as
`Domestic0641/openspec-governance-kit`, with `main` as its default branch. No
open pull request matched this bug proposal at capture time.

## Limitations

The stored records demonstrate behavior in the installed Codex-through-Paseo
environment; they are not a compatibility claim for every version or harness.
The evidence does not establish safe live-session rebinding, Pi equivalence,
or automatic selection of a latest branch. The proposed minimum correction
instead starts a replacement Codex agent only after the owner approves one
exact qualified worktree and checkpoint.

Raw transcripts are intentionally not copied into this packet. They contain
large unrelated owner packets and operational history unnecessary to reproduce
or assess this defect. No hidden reasoning or sensitive credentials were read
or preserved.
