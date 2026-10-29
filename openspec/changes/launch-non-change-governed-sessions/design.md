# Design: Launch non-change governed sessions

## Context

- `startLifecycle` in `.openspec-kit/lib/session-handoff/paseo.mjs` accepts
  only the six change-lifecycle entries (`ENTRIES`) and places every launch
  in the `change/<name>` worktree's workspace (`place()`).
- `deriveTarget` in `.openspec-kit/bin/session-handoff.mjs` reads repository,
  branch, change and checkpoint from the caller's worktree.
- `launchSession` in `launch.mjs` already passes `--workspace <id>` and checks
  the observed cwd, provider, model and thinking before the packet is sent.
- Paseo inventory for this repository: workspace `wks_c3e2c66ed8e08174`
  (`name: default`, `isolation: local`, cwd `/home/ubuntu/Dev/openspec-governance-kit`).
- `inspectGitCheckout(...).repositoryRoot` resolves the primary checkout even
  when called from a linked worktree.

## Decisions

### D1. A separate non-change branch inside `startLifecycle`

Add `NON_CHANGE_ENTRIES = { 'osgk-improvement-capture': 'improvement',
'osgk-roadmap-develop': 'roadmap' }`. When `entry` is one of these:

- require `options.target` matching `^[a-z0-9]+(-[a-z0-9]+)*$`; otherwise
  refuse `non-change-target-required` before any Paseo command;
- skip the `change`/`branch === change/<change>` identity check, planner
  return, close-agents and role labels;
- keep the approval check (`source`, `ownerWords`, `handoff`), platform and
  host checks, admission, `selectPair` and `launchSession` unchanged.

Rejected: a separate `startNonChange` function. It would duplicate the
admission, selection, launch, wait and send sequence that must stay identical.

### D2. Default-workspace placement

A `placeDefault()` alongside `place()`:

1. `checkout = inspectCheckout(repository)`; primary root =
   `checkout.repositoryRoot`.
2. Primary branch = `git -C <primary> symbolic-ref --quiet --short HEAD`.
   Refuse `default-checkout-detached` when it fails.
3. Default branch = the target of `refs/remotes/origin/HEAD` when it exists,
   otherwise `main` when `refs/heads/main` exists, otherwise `master`. Refuse
   `default-checkout-not-on-default-branch` when the primary branch differs.
4. Checkpoint = primary `HEAD` commit.
5. `resolveProjectWorkspace` with `worktreeRoot` = primary root, then require
   `workspace.isolation === 'local'` and `workspace.title === 'default'`;
   otherwise refuse `default-workspace-identity-mismatch`.

The helper never uses the caller's worktree, so a caller in a change
worktree still gets the default workspace. Git reads go through injectable
`options.inspectDefault` so tests need no real repository.

### D3. Packet

A `composeNonChangePacket` beside `composeWorkPacket`:

```
Launch approval: <source> ("<owner words>") at <handoff>, for <kind> <target> (submit --target <target>) / <entry> at <branch>@<checkpoint> in workspace <workspaceId>.
Provider/model/reasoning requested: <provider>, <model> / <thinking>.
This approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.

Invoke the <entry> skill (.agents/skills/<entry>/SKILL.md) for target <target>.

## Source session
Paseo agent …; Pi session …, file …. The owner's request and the discovery behind it are in that session.
```

The source-session section appears when `readSourceSession` returns a
session; a missing one does not stop the launch (unlike Initiate, the target
workflow does its own discovery). `Selection:` is appended as for lifecycle
packets.

### D4. CLI and titles

- `bin/session-handoff.mjs`: add `--target` → `target`; `deriveTarget` stays,
  and `startLifecycle` ignores the derived `change` for non-change entries.
  Add a usage line:
  `start --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> [--model <m> --thinking <t>] --approval-source <s> --owner-words <w> --handoff <h>`.
- `launch.mjs`: add kinds `Improvement` and `Roadmap` to `KINDS` and
  `KIND_BY_ENTRY`. Titles stay under `TITLE_LIMIT`.
- `model-roles.yaml`: add both entries to `roles.planner.workflows`.

### D5. Direct-launch standard

Rewrite the "Offered direct launch" paragraph of
`.openspec-kit/standards/harness-workspaces.md` to add, in order: get the
intended workspace's identity from `paseo workspace ls --json`; always pass
`--workspace <id>` (never rely on `--cwd`); after launch run
`paseo inspect <id> --json` and compare `Cwd` with the workspace cwd; on a
mismatch, `paseo stop <id>`, send nothing, and report it. Replace "Roadmap
Develop and Improvement Capture remain manual." with one sentence pointing to
the helper's non-change launch, and add the non-change line to the helper
operations paragraph.

## Accepted-owner reconciliation

- "Covered lifecycle handoffs…": modified (delta).
- "Agents use the helper first…": modified (delta).
- "A launch packet only routes the session" and "Initiate references its
  source session": unchanged-compatible; they govern lifecycle packets, and
  the new requirement owns the non-change packet.
- "The Paseo implementation verifies placement…", "Launches target the
  resolved workspace by identifier", "Each governed change maps to one Paseo
  workspace" (primary → `default`): unchanged-compatible and reused.
- "Work launches and unmapped workflows need an owner-named pair":
  unchanged-compatible; the entries become mapped through the planner role.

## Effect envelope

- Edits: the files in the proposal's Impact list and this change's
  artifacts.
- Live runs (Linux only):
  - one real helper launch of `osgk-improvement-capture` for throwaway
    target `osgk-live-check-non-change-launch`, from an agent session in
    this change worktree; then `paseo stop` and `paseo archive` of that
    session. Nothing is written by the launched session, because Improvement
    Capture needs exact owner approval before writing.
  - one prompted check on the `live-check` role model.
- No push, no dagster-etl, no Windows hosts, no roadmap writes.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| Non-change launch lands in the default workspace from a change worktree | Unit test with fake `run`: caller env `PASEO_AGENT_ID` set and repository = a change worktree; assert `paseo run` args contain `--workspace <default id>`, no `--cwd`, and the packet is sent |
| Wrong observed cwd sends nothing | Unit test: `inspect` reports another cwd; assert `refused`/`observed-pair-mismatch`, no `send`, `manualHandoff` present |
| Refusals | Unit tests: missing/invalid `--target`; primary detached or on another branch; no `local` default workspace; unknown entry still `lifecycle-entry-unknown` — each with no `run` call and `manualHandoff` |
| Packet content | Unit test on `composeNonChangePacket` fields (approval, target, entry, branch@checkpoint, workspace, invoke line, source session) |
| Planner role selection | Unit test: no owner pair → planner default pair |
| Existing behaviour preserved | Full `node --test tests/session-handoff.test.mjs` and the repository test suite pass |
| Real launch works | Live helper launch (effect envelope); record session id, observed cwd = `/home/ubuntu/Dev/openspec-governance-kit`, workspace `wks_c3e2c66ed8e08174`, then stop/archive result in `evidence.md` |
| Agents follow the direct-launch rule | Live behaviour check: one prompted session on the `live-check` model given the revised standard and a direct-launch scenario; pass when its planned command includes `--workspace <id>` and it describes the `paseo inspect` cwd check and stop-on-mismatch. Recorded in `evidence.md` |
| Specs | `openspec validate --strict` |

The new tests are cheap unit tests in the existing file; no testing guide is
needed. Agent-facing surface classified: `harness-workspaces.md` "Offered
direct launch" (behaviour change, live check above) and the "remain manual"
sentence (behaviour change, covered by the helper live launch).

## Risks / Trade-offs

- A primary checkout on a non-default branch blocks launches; that is
  intended, and the manual handoff remains.
- Default-branch detection without `origin/HEAD` falls back to `main` then
  `master`; repositories with another default name get a refusal, not a
  wrong launch.
- Action-framework item R must carry the two entries over later.

## Documentation Plan

- `.openspec-kit/standards/harness-workspaces.md`: "Offered direct launch"
  paragraph and the "remain manual" sentence (D5); helper operations paragraph.
- `.openspec-kit/bin/session-handoff.mjs` usage text (D4).
- No skill, `AGENTS.md`, README or roadmap change.
