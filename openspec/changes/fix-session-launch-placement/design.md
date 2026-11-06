# Design

## Context

See proposal.md, "Why", for the failures. The relevant code:

- `main()` in `.openspec-kit/bin/session-handoff.mjs` merges `deriveTarget(cwd)`
  (the caller's repository, branch, change and HEAD) into the options it passes
  to `startLifecycle`.
- `startLifecycle` in `.openspec-kit/lib/session-handoff/paseo.mjs`:
  - picks `place()` (change worktree) or `placeDefault()` (primary checkout,
    default workspace). The choice depends only on whether the entry is in
    `NON_CHANGE_ENTRIES`.
  - `place()` needs `branch === change/<change>` and a single registered
    worktree whose HEAD equals `checkpoint`.
- Profiles, admission and `place()` all start from `repository` (the caller's
  toplevel) and resolve the repository root. They don't need the caller to be
  on the change branch.
- `--target` is already parsed into `fields.target` and used only for
  non-change entries.

## Goals / Non-Goals

**Goals:** see proposal.md, "What Changes". Design-level additions:

- The fix lives in `startLifecycle`, so injected-option tests and the CLI both
  use it.
- `place()` and its checks don't change.

**Non-Goals:** reworking `deriveTarget` for other entries, and any launcher or
workspace-resolution changes.

## Decisions

### D1. Resolve the Initiate target inside `startLifecycle`

`startLifecycle` handles a new case: the entry is `osgk-change-initiate` and
`options.target` is set.

1. Refuse with `initiate-target-invalid` before any Paseo command when the
   target fails `TARGET_NAME`.
2. Refuse with `initiate-target-branch-mismatch` when the caller's derived
   branch starts with `change/` and isn't `change/<target>`.
3. Find the registered worktrees for `change/<target>` with the existing
   `inspectCheckout` and `inspectWorktrees` hooks.
   - **Exactly one:** set `change = target`, `branch = change/<target>`, and
     `checkpoint` = that worktree's HEAD. Then continue on the ordinary
     lifecycle path, where `place()` re-checks everything.
   - **None:** treat the launch as non-change. Use `placeDefault()` and
     `composeNonChangePacket` with kind `change`, and set no role labels.
   - **More than one:** `place()` refuses as it does today
     (`packet-checkpoint-or-worktree-mismatch`).

These checks run before the identity guard at lines 145-147, so a
default-branch caller no longer reaches the null-change refusal. They also
run before admission, profile loading and any Paseo call.

**Alternative rejected:** making `deriveTarget` accept the target in `main()`.
Injected tests wouldn't cover it, and the worktree lookup would be split
across two modules.

**Alternative rejected:** a separate `--change` option. `--target` already
exists and means the same thing.

### D2. No-worktree packet

The default-workspace route reuses `composeNonChangePacket`. Its header reads
"for change `<name>` (submit --target `<name>`) / osgk-change-initiate at
`<default branch>@<head>`". The receiving session's Initiate admission then
provisions the branch and worktree.

The Initiate source-session reference is already composed for both packet
kinds (`sourceSession` is read for Initiate and for non-change entries). The
`source-session-unavailable` fallback also stays before any placement.

Model selection uses Initiate's existing `planner` role mapping. The
default-workspace route sets no role labels, as non-change launches do today.
The planner label is applied later, by `mark-planner` in the change worktree.

### D3. Hold-then-send for direct `paseo run`

This is documentation only. In `harness-workspaces.md`, the "Offered direct
launch" paragraph changes as follows:

- `paseo run` starts the session with a one-line hold message. It never
  carries the prompt.
- The agent checks the `Cwd` with `paseo inspect <id> --json`.
- On a match, the agent sends the prompt with `paseo send <id> --prompt-file`.
  `paseo send` is allowed here because it targets the session the agent has
  just started. The ban in the managed block covers sending to other sessions,
  so this needs no wording change there.

If Plan Review judges that `paseo send` conflicts with the managed block's
"Never use `paseo send`", the alternative is: start with the hold message,
verify the `Cwd`, and give the owner the prompt to paste.

### D4. Command-level tests

The tests drive `main(args, cwd)` against a fixture Git repository:

- a primary checkout on `main`, with `origin/HEAD` set through a local bare
  remote;
- optionally, a `git worktree add` for `change/demo`;
- optionally, a `change/other` worktree.

Paseo is a small stub executable set through `PASEO_CLI`. It answers `project
ls`, `workspace ls`, `provider ls`/models, `run`, `inspect`, `wait`, `send`
and `agent` from a JSON fixture file, and logs its argv.

Several settings come from `process.env`, saved and restored around each
test:

- `OSGK_PI_ACTION_CONTEXT` points to a temporary session file.
- The admission environment overrides are set to zero cost and zero reserve.
- `PASEO_AGENT_ID` is cleared.

These tests reuse the existing `admit`, approval and inventory shapes in
`tests/session-handoff.test.mjs`. They are cheap and deterministic, need no
daemon, and run in the existing `session-handoff` group, whose trigger is
unchanged.

### D5. Live check envelope

**Fixture:**

- a scratch clone of the delivered tip under `/tmp`, with a local bare
  `origin`;
- one scratch Paseo project, created with `paseo project add` or the kit's
  existing one-shot creation;
- its `default` workspace;
- the change workspace that Initiate's own `paseo-workspace --apply` creates.

**Run:** one Pi session in the scratch `default` workspace, on the
`live-check` role pair. The prompt is a short owner-style request to initiate
a one-line fixture change, with a planning-meaning confirmation pre-agreed in
the prompt.

**Pass:** the transcript shows `start --entry osgk-change-initiate --target
<name>` returning `launched`, and `paseo inspect` on the launched session
shows the change worktree `Cwd`.

**Budget:**

- 5 sessions;
- 1 hour;
- a 20-minute watchdog per session;
- 2 setup retries, under the recovery standard.

**Cleanup:**

- stop and archive every scratch session;
- remove the scratch workspaces and project through the public Paseo
  interface;
- delete the scratch directories.

## Risks / Trade-offs

- **Risk:** a stale registered worktree for `change/<name>` at an old HEAD
  sends the session to old state.
  **Mitigation:** the launch binds the worktree's actual HEAD and reports it
  in the packet. The receiver's `--verify-session` checks placement.
- **Risk:** `process.env` mutation in tests leaks between tests.
  **Mitigation:** save and restore in `try/finally`. The file's tests already
  run sequentially.
- **Risk:** the live check touches the real Paseo daemon.
  **Mitigation:** all its objects are scratch objects, named with a
  `osgk-livecheck-` prefix and removed in cleanup. Nothing in the real
  project's workspaces is touched.
- **Trade-off:** the no-worktree route launches into the default workspace
  rather than provisioning. Provisioning stays with Initiate, which owns it.

## Accepted owner reconciliation

- **Modified:** `governed-work` gets "Direct launches name the workspace and
  verify the cwd".
- **Added:** `governed-work` gets "Change Initiate launches name their target
  from any checkout".
- **Unchanged and compatible:**
  - "Covered lifecycle handoffs launch a Paseo session only with owner
    approval": Initiate is already covered.
  - "Initiate references its source session": the reference is still
    required.
  - "Non-change governed entries launch into the default workspace": its two
    entries are unaffected, and the Initiate default route reuses its
    safeguards.
  - "The Paseo implementation verifies placement before delivering a packet":
    `place()` is unchanged.
  - `change-initiation`: Initiate's provisioning and continuation rules are
    unchanged. Only the launch command gains `--target`.
