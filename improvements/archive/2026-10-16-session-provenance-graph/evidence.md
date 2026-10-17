# Evidence: Pi-native session provenance graph

Recording evidence grants no lifecycle or implementation authority.

## Direct observations

- **Helper on the unpublished branch** (`change/configurable-recoverable-session-handoffs`
  at `3221b7d7`, read only):
  - `launch.mjs` `buildTitle` builds `OSGK <label> <change> [marker]` with a
    200-character limit. A rejected title is shortened only in the change
    name.
  - An uncertain launch is resolved by `paseo ls --all --json` and a
    `[marker]` match in the session name, followed by `paseo inspect`.
  - Lifecycle launches use the entry as the label. Stage 1 review launches use
    `review <kind>`, and the helper stops and archives those sessions
    afterwards.
  - The helper sets no `--label`.
- **Paseo 0.11.2** (CLI help and read-only listing on this host):
  - Labels can be set with `paseo run --label k=v`,
    `paseo agent update <id> --label k=v` and
    `paseo import <id> --provider --cwd --label k=v`.
  - `paseo ls -a -g --label k=v` filters, including archived sessions.
  - Neither `paseo ls --json` nor `paseo inspect --json` returns labels.
    Labels exist in Paseo's private agent files, for example
    `paseo.parent-agent-id`.
- **Pi** (installed coding-agent docs and code):
  - The session header has an optional `parentSession`. It is set by `/fork`,
    `/clone`, `--fork`, `SessionManager.create(cwd, dir, { parentSession, id })`
    and `newSession({ parentSession })`.
  - Custom entries (`appendEntry`) persist outside model context.
  - `_persist` writes the session file only once the session has a user or
    assistant message.
  - The CLI has `--session-id` and `--fork`.
- **OSGK Pi extension.** It records working-state confirmations as
  `osgk.action` custom entries. This log is already used by archived
  evidence runners.

## Provenance

Observed on 2026-10-16 on the Linux development host, from:

- read-only command help and listings;
- installed package files;
- the change worktree at `3221b7d7`.

External sources were fetched on the same date:

- `@yishan-io/pi-subagents` 0.2.6, `src/runtime/sessionRelationship.ts`: a
  child-side `pi-subagent-parent` entry and parent-side `pi-subagent-child`
  started and completed entries, versioned.
- The pi-ohm design document, `docs/content/docs/subagents/how-subagents-work.mdx`:
  - lineage through native `parentSession`;
  - versioned parent lifecycle entries;
  - an optional child identity entry;
  - session files as the source of truth, with no sidecars and any database
    only a rebuildable cache.

  This is a target design, not confirmed as shipped.
- Claude Code issues #32175 and #71773, which request parent-session lineage
  for subagents and spawned sessions.

## Reproduction or comparison

- To see the label gap, launch with `--label`, then compare
  `paseo ls --label` filtering against `paseo ls --json` and
  `paseo inspect --json` output.
- Pi-native creation followed by `paseo import` has not been run. That is
  Phase 0.

## Limitations

- No session was created, imported or labelled during capture.
- Model and thinking behaviour after import, import of a session with no
  reply, and starting the first turn without `paseo send` are unknown.
- Paseo's rules for label keys were not checked.
- External projects are evidence of common practice, not proof for OSGK.
- Absolute session paths and agent IDs were deliberately left out.
