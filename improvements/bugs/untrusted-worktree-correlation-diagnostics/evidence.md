# Evidence: untrusted-worktree native correlation failures

Supports [improvement.md](improvement.md). Observed on 2026-10-16 in a hosted
dagster-etl project with kit v2.3.0 installed. Kit code inspected at canonical
`main` `e2f6f0be`. Host-specific identifiers are reduced to workspace roots.

## Symptom

In a dagster-etl Paseo worktree, `./osgk governance.confirm-frame` reported:

> History recorded: false. Use the project-trusted Pi/Paseo bash wrapper;
> native correlation is unavailable.

Change Execute admission blocked. The shell had `PI_SESSION_ID`,
`PASEO_AGENT_ID` and related Pi/Paseo variables. It did not have
`OSGK_PI_ACTION_CONTEXT` or `OSGK_PI_CONFIRMATION_TRANSPORT`.

## Session-log findings

Recent Pi session logs under `~/.pi/agent/sessions` showed:

- Both claude-bridge and openai-codex sessions call Pi's `bash` tool
  (`"toolName":"bash"`). The provider bridge does not bypass the extension.
- claude-bridge sessions in trusted locations, such as the primary project
  checkout and kit worktrees, reported `History recorded: true`.
- The failure followed the worktree, not the provider. The same dagster-etl
  worktree also failed under openai-codex, and a second worktree under the
  same Paseo workspace root failed the same way.

## Trust configuration

`~/.pi/agent/trust.json` trusted:

- the kit's Paseo workspace root, as a parent folder;
- one specific dagster-etl worktree;
- the primary dagster-etl checkout.

It did not trust the dagster-etl Paseo workspace root, so newer worktrees under
it were not covered. After the owner trusted that root as a parent folder, a
new session in the affected worktree reported `History recorded: true`.

## Code

- `lib/agent-action-runtime/session.mjs:11` returns the fixed message when
  `OSGK_PI_ACTION_CONTEXT` is absent.
- `pi/package/extensions/index.ts` sets the context variables in Pi's bash tool
  hook. It runs only when Pi loads project extensions.
- A search of `lib/`, `bin/` and `pi/` found no reads of `trust.json` and no
  handling of untrusted paths.

## Misdiagnosis

The agent first blamed the claude-bridge provider and recommended relaunching
on another provider. That diagnosis was wrong, and it shows that the current
message doesn't point to the cause.
