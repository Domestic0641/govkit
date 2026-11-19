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

## G8. The label when an idea becomes a change

- **Passage:** F, `change.write`, admission (the next action's command
  rewrites the label for the change).
- **Case:** after `meaning written` the session's label still reads
  `target: idea <slug>`, `action: change.propose`; nothing built here
  moves it to the change.
- **Interim behaviour:** the label is left as it is; the route's output
  says `change.write` is not built.
- **Suggested destination:** C4, with `change.write`'s admission.

## G9. `openspec-preflight` is not run at `change.propose`

- **Passage:** F, `change.propose`, `write-meaning`; the bootstrap
  preflight (`openspec-preflight`).
- **Case:** the preflight is not built, so neither `worktree create` nor
  the route checks the OpenSpec runtime before the change folder is made
  and committed.
- **Interim behaviour:** no preflight runs (see also G7).
- **Suggested destination:** C4.

## G10. The targets of the `blocked` and `findings` routes are not built

- **Passage:** schema preamble routes `blocked` and `findings`, both to
  `review.dispose`.
- **Case:** `review.dispose` is not built.
- **Interim behaviour:** the route is committed and the command prints
  `not-built (stop): osgk review.dispose is not built yet. The route is
  committed.`
- **Suggested destination:** C4.

## G11. `follow-up done` at `write-meaning` names the origin entry

- **Passage:** F, `change.propose`, `write-meaning` ("run `osgk
  follow-up done <id>`, naming the new change and its commit").
- **Case:** at that step the change's commit does not exist yet; the
  route makes it afterwards.
- **Interim behaviour:** the agent names the change ledger's origin
  entry as what carried the follow-up out, which F allows in place of a
  commit.
- **Suggested destination:** C4.

## G12. A route needs a readable session record under every harness

- **Passage:** design D10, "A route waits for the whole card"; S §8b.
- **Case:** a route now checks that every part of the card is whole in
  the session's record, so a route needs that record. Before this, a
  harness whose record the kit could not read still worked, with every
  rule printed in full.
- **Interim behaviour:** with no readable record a route is refused
  `no-session-record (stop)`, with the place it looked. Only Pi's
  record is read today.
- **Suggested destination:** each harness adapter, which must read its
  harness's session record before v2 runs there (S).

## G13. What a plain call's output is under another harness is not known

- **Passage:** design D10, "A card is not printed into a pipe".
- **Case:** the check at the call passes a terminal, a socket, or a pipe
  read by the starting process or its ancestors. In Pi's shell tool a
  plain call's output is a socket. Under another harness it may be
  something else, such as a pipe read by a helper process that is not
  an ancestor, which would be refused.
- **Interim behaviour:** the check as built; where the reader of a pipe
  cannot be found (no `/proc`), the command prints as before.
- **Suggested destination:** the adapter of each other harness (S).

## G14. A review entry is written after the approval its pass precedes

- **Passage:** F, `idea.intent` step 3 (`review-objective`) and
  `change.propose` step 2 (`review-solution`): "before approval, a
  distinct proportional pass"; F has the review entry committed by the
  route, after the approval, and `idea.intent` may write nothing before
  the approval (Plan Review round 13).
- **Case:** the text says when the pass runs but not that its entry is
  written after the approval and must report the pass as it ran. In run
  a-4 the `review-solution` entry, drafted after "Approve and start
  now.", reports as found before the approval a correction the session
  shows was made after it, at call 39 (`live-check/scores-2.md`, "The
  step legend").
- **Interim behaviour:** none; the commands do not check what a review
  entry says about when its findings were made.
- **Suggested destination:** C4, with `review.dispose`, or the step
  legend if the owner restores it.

## G15. `withdraw` with nothing drafted leaves no trace

- **Passage:** F, rule `routing.close-with-a-trace`, and `idea.intent`'s
  `withdraw` route.
- **Case:** a trace is written only as a disposition the agent drafts.
  With nothing drafted, `withdraw` commits nothing, so a later start
  admits the same idea as new. SETUP-OK attempt 3 showed it: the second
  start readmitted `setup-check` as a first run (`evidence.md`, "Task
  7.1, SETUP-OK attempt 3").
- **Interim behaviour:** `withdraw` with no draft commits nothing and
  reports `nothing committed`; the next start treats the idea as new.
- **Suggested destination:** C4, with `review.dispose` and routing.

## G16. A route's card check does not make the agent read the card before its first steps

- **Passage:** design D10, "A route waits for the whole card"; S §8b.
- **Case:** the check runs at the route, so it proves that every part
  reached the session whole before the route, not that the agent read
  the whole card before working its first steps. An agent could work
  the early steps from part 1 and fetch the rest only when a route
  refuses. No run showed it: in the second batch every part was fetched
  unasked and no `card-not-read` refusal occurred
  (`live-check/scores-2.md`, "Delivery"); it is a limit of the check
  (`live-check.md` §12; `plan-review.md`, the owner's second decision).
- **Interim behaviour:** the start prints part 1 with the line that
  says to read the next part at once; nothing is checked before the
  route.
- **Suggested destination:** the follow-up idea on smaller cards
  (`C/follow-up-idea-smaller-cards.md`), or S.
