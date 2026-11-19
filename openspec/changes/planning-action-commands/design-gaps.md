# Design gaps found while building the action commands

Change `planning-action-commands` (roadmap item C3b). Each entry is a case
the adopted design text does not settle. The tool takes the interim
behaviour below and does not invent an answer. The entries are in the form
of C2's (`openspec/changes/archive/2026-11-18-build-ledger-layer/design-gaps.md`).
A suggested destination is a suggestion only.

Short names: K is `openspec-kit2/`, F is `K/framework.md`, S is the
session interface's later item.

## G1. The default branch of a project with no remote

- **Passage:** F, helper `active-changes` ("the qualified default"); F,
  command `session`, "`start`" ("It derives ... the default branch from
  Git").
- **Case:** a project with no remote has no `origin/HEAD`, so "the
  qualified default" cannot be read as F reads it.
- **Interim behaviour:** `K/bin/lib/project.mjs`, `qualifiedDefault`,
  takes `origin/HEAD` when it is set; otherwise the branch the primary
  checkout has checked out, and the helpers' output says so.
- **Suggested destination:** S, with `session start`'s default branch.

## G2. No fetch before the helpers read

- **Passage:** F, helper `active-changes` ("Under a policy that permits
  remote reads it fetches first").
- **Case:** the test checkout has no remote, and fetching under the
  publication policy is not built.
- **Interim behaviour:** the helpers read the remote-tracking refs as
  they are and print `no fetch: the remote-tracking refs were read as
  they are.`
- **Suggested destination:** `checkpoint-publish`, with the policy's
  remote reads.

## G3. The owner's direction to enter

- **Passage:** F, command `admission` ("the owner's direction to
  enter").
- **Case:** until R2 that direction is the owner naming the command in
  the conversation, which no record holds.
- **Interim behaviour:** `K/bin/lib/admission.mjs` checks the records,
  the label and the placement only.
- **Suggested destination:** R2.

## G4. `change.write`'s Definition still commits `meaning written`

- **Passage:** F, command `change.write`, Definition.
- **Case:** the Definition still has that command commit the `meaning
  written` route's records, which this change gives to
  `change.propose`'s route (design D9).
- **Interim behaviour:** `change.propose`'s route makes the commit;
  `change.write` is not built.
- **Suggested destination:** C4.

## G5. Open pull requests are not read

- **Passage:** F, helper `target-creation-check` ("every open unmerged
  pull request head (drafts and necessary forks included)").
- **Case:** reading pull requests needs a forge and its API, and T has no
  remote to prove such a read on.
- **Interim behaviour:** `K/bin/lib/change-place.mjs`,
  `targetCreationCheck`, reads the default branch, every local and
  remote-tracking `change/<name>` and `archive/change/<name>`, and every
  registered worktree. Its coverage line says `open pull requests are not
  read`.
- **Suggested destination:** `checkpoint-publish`, with the policy's
  remote reads.

## G6. Where a change's worktree is put with no harness workspace

- **Passage:** F, helper `worktree` ("creates or reuses the change's
  branch and worktree"); S, a workspace for each target.
- **Case:** F does not say where the worktree goes when no harness
  workspace is made for the target.
- **Interim behaviour:** `<primary checkout>/.osgk-worktrees/<name>`,
  with `/.osgk-worktrees/` added to `.git/info/exclude` when it is
  missing, so the primary checkout's `git status` stays clean. No Paseo
  workspace is made.
- **Suggested destination:** S, with a workspace for each target.

## G7. The bootstrap preflight is not run before `openspec new change`

- **Passage:** F, `change.propose`, `write-meaning` (the change folder is
  `change.propose`'s scaffold); the bootstrap preflight
  (`openspec-preflight`).
- **Case:** `openspec-preflight` is not built, so nothing checks the
  OpenSpec runtime before the folder is made.
- **Interim behaviour:** `worktree create` ends by printing the call
  `openspec new change <name>`, to be run inside the new worktree; no
  preflight runs.
- **Suggested destination:** C4.
