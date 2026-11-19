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
