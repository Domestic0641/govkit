# Evidence for change origins and workspace-preserving cleanup

Recording this evidence grants no lifecycle or implementation authority.

## Direct observations

### Branch origin and comparison

Git reflog inspection showed that the observed generated workspace branch was
created from an existing governed topic branch and renamed seconds later. At
creation, the two branches resolved to the same commit. The topic branch itself
had been created from local `main` and had added one commit.

This explains why comparing the generated branch with its source branch showed
no unique commit, while comparison with local `main` showed the governed
change. It does not prove which actor chose the source branch, whether the
workspace operation was intended as new work or continuation, or the exact UI
comparison algorithm.

### Accumulated local state

The shared repository initially reported 36 registered worktrees, 53 local
branches, 17 remote refs, and 21 local branches whose configured upstream no
longer existed. Most temporary directories remained present, so `git worktree
prune --dry-run` found no missing-directory records to prune.

An owner-authorized maintenance run removed clean integrated temporary
worktrees and merged local branches through ordinary, non-force Git commands.
It retained unique commits, active workspaces, named development worktrees,
and one dirty release worktree containing an untracked archive. This showed
that the cleanup predicates are usable and that directory existence alone does
not distinguish valuable state from obsolete state.

### Delivered Governance Kit behavior

The archived changes
`preserve-reviewed-checkpoints-and-trial-isolated-change-work`,
`repair-governed-git-continuation-and-recovery`, and
`correct-governed-branch-publication-and-cleanup` delivered much of the active
`governed-change-git-lineage` packet. Current accepted behavior includes one
ordinary branch from Initiate through Completion, exact workspace reuse,
preserved checkpoints, no-fast-forward integration, changed-base
reconciliation, publication-aware comparison bases, eligible local and remote
cleanup, and retained recovery state.

Current Operations requires local cleanup only after integration and recovery
predicates pass and no active workspace needs the branch. The harness adapter
says Paseo archive or teardown runs only when those guards permit it. Neither
contract yet defines or proves the owner-visible transition that releases Git
resources while preserving access to a completed Paseo workspace and nested
Pi or Codex conversations.

Historical cleanup is separately invoked and deliberately age-independent.
The observed historical inventory therefore does not by itself prove a breach
of ordinary Change Complete behavior.

## External research

Sources were inspected on 2026-09-13.

### Paseo

[Paseo's Git worktree documentation](https://paseo.sh/docs/worktrees)
distinguishes `branch-off` from `checkout-branch`, recommends using an explicit
`origin/main` rather than a possibly stale local `main`, and says Paseo runs
teardown and removes a worktree after the last workspace using it is archived.
This supports explicit new-change bases and host-owned cleanup.

[Paseo's data model](https://github.com/getpaseo/paseo/blob/main/docs/data-model.md)
describes workspace identity as separate from `cwd`, persists `baseBranch`,
`worktreeRoot`, `mainRepoRoot`, archive state, and merge-triggered archive
metadata, and describes worktree recreation during recovery. This makes a
workspace-preserving cleanup adapter plausible. Documentation alone does not
prove the installed version preserves the exact conversation and diff journey
required here.

### Codex

[Official Codex worktree documentation](https://learn.chatgpt.com/docs/environments/git-worktrees)
states that managed worktrees normally use detached `HEAD`, supports Handoff
between local and worktree contexts, protects pinned, running, and permanent
worktrees from automatic removal, and saves a snapshot before automatic
deletion so an associated chat can restore its work. These are the preferred
mechanisms to validate before adding Governance Kit-specific storage.

### Pi

[Pi's coding-agent documentation](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/README.md)
states that sessions are saved under the Pi agent directory and organized by
working directory by default. It supports resuming a session by path or ID and
an explicit `--session-dir`. This supports session preservation but creates a
path-coupling risk that must be tested when a worktree is removed or recreated.

### Git

[Git worktree documentation](https://git-scm.com/docs/git-worktree) separates
worktree removal from pruning missing administrative records and enforces that
one branch cannot be checked out in multiple worktrees. These constraints
support workspace reuse or detached review copies rather than durable alias
branches.

## Reproduction and acceptance basis

A later adopted change should use disposable repositories and supported host
interfaces to verify:

1. new change creation from an explicitly fetched remote default branch while
   another topic branch is selected;
2. refusal or qualified recording of a topic-branch base;
3. resumption of an established change without a second durable branch;
4. verified integration followed by host-owned branch and worktree release;
5. continued access to the Paseo workspace, conversations, accepted result,
   and original-base diff after release and after restoration;
6. native Pi and Codex session resumption after eligible cleanup;
7. nested Pi and Codex behavior when Paseo owns the backing worktree;
8. retained dirty, running, shared, ambiguous, and recovery-dependent state
   with an exact pending reason and successful later retry;
9. cleanup and restoration on supported Windows and Linux paths, including
   spaces, filesystem locks, executable-mode differences, shell-independent
   invocation, and delayed release; and
10. linked-worktree runtime safety when `.git` is a file or directory,
    including Git-based root resolution, per-worktree setup and teardown,
    generated state, stopped services, and confirmation that no live agent
    remains in a removed working directory.

## Limitations

The observations were made in one local repository and one installed Paseo
environment. Paths, personal identity, unrelated logs, and repository content
not needed for this proposal are omitted. No local observation establishes a
general Paseo, Pi, or Codex defect, and no upstream source proves the complete
cross-harness outcome without version-qualified local tests.
