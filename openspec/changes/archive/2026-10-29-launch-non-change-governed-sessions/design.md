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
2. Primary branch and checkpoint come from `inspectCheckout(primaryRoot)`
   (`branch`, `checkpoint`). Refuse `default-checkout-detached` when the
   branch is null.
3. Default branch = `refs/remotes/origin/HEAD` only, the same rule as
   `.openspec-kit/lib/agent-action-runtime/targets.mjs` ("A familiar primary
   branch name is not proof of the repository default"). Refuse
   `default-branch-unknown` when it does not resolve, and
   `default-checkout-not-on-default-branch` when the primary branch differs.
   No `main`/`master` guess, so the helper never accepts a placement the
   launched session's Governance cannot qualify.
4. `resolveProjectWorkspace` with `worktreeRoot` = primary root, then require
   `workspace.isolation === 'local'` and `workspace.title === 'default'`;
   otherwise refuse `default-workspace-identity-mismatch`.

The helper never uses the caller's worktree, so a caller in a change
worktree still gets the default workspace. The `origin/HEAD` read goes through injectable
`options.inspectDefault`, and the checkout through the existing
`options.inspectCheckout`, so tests need no real repository.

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
operations paragraph. Also in `harness-workspaces.md` "Owner-approved session
launch":

- opening sentence: cover change-lifecycle handoffs into the change workspace
  and non-change launches into the default workspace;
- step 4: add the non-change command form
  (`start --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> …`,
  runnable from any checkout of the project);
- step 5: the D6 launch-report rule for non-change launches.
- opening paragraph: one sentence pointing to the direct-launch rule
  (`--workspace <id>` and the `paseo inspect` check), added after the live
  check showed agents do not reach the rule further down the section.

In `.openspec-kit/standards/operations-and-handoffs.md` "Hand off exact state
between agents or environments" ¶2, replace "New-session roadmap and
improvement handoffs stay manual" with a sentence that owner-approved
Roadmap Develop and Improvement Capture sessions launch through the helper
into the default workspace (linking Harness); keep the Change Complete
same-session Roadmap Develop sentence. Other non-change details live only
in Harness.

### D6. Approval source and source-session continuation

- **Approval sources** for a non-change launch are the existing ones only: an
  explicit owner request for a new session for the identified roadmap or
  improvement target, or a yes to one launch offer. `--approval-source`
  records which (`owner-request` or `offer-yes`), with the owner's words.
  `always-ask` applies unchanged through `selectPair`. No plan confirmation
  or lifecycle transition approves a non-change launch.
- **Continuation:** a non-change launch is a side launch. The source session
  reports it briefly (session, workspace, status) and continues its own
  workflow; it does not end, return the continuation, or close itself.

### D7. Launching from another governed project (owner-approved Change Review addition)

Add one paragraph to `harness-workspaces.md` next to the non-change step 4
command: to open a Roadmap Develop or Improvement Capture session in another
OSGK-governed project (for example OSGK itself from a hosted project), the
agent runs that project's own helper from that project's primary checkout:

```sh
cd <other project's primary checkout> && node .openspec-kit/bin/session-handoff.mjs start \
  --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> …
```

The helper derives everything from that checkout, so the session lands in
that project's default workspace; the packet names the calling session as
its source. Never fall back to a direct `paseo run` when that helper fits.
No code change: `deriveTarget` already uses the process cwd.

## Accepted-owner reconciliation

- "Covered lifecycle handoffs…": modified (delta).
- "Agents use the helper first…": modified (delta).
- "A launch packet only routes the session" and "Initiate references its
  source session": unchanged-compatible; they govern lifecycle packets, and
  the new requirement owns the non-change packet.
- "The Paseo implementation verifies placement…", "Launches target the
  resolved workspace by identifier", "Each governed change maps to one Paseo
  workspace" (primary → `default`): unchanged-compatible and reused.
- "Launch approval comes from a named owner source": unchanged-compatible;
  it governs lifecycle launches, and the added requirement "Non-change
  launches need an explicit owner request or offer yes" owns the
  non-change sources (D6).
- "A launched handoff ends with a short launch report": modified (delta) so a
  non-change launch reports and the source continues (D6).
- "Work launches and unmapped workflows need an owner-named pair":
  unchanged-compatible; the entries become mapped through the planner role.

## Effect envelope

- Edits: the files in the proposal's Impact list and this change's
  artifacts.
- Live runs (Linux only):
  - one real helper launch of `osgk-improvement-capture` for throwaway
    target `osgk-live-check-non-change-launch`, from an agent session in
    this change worktree. As soon as `start` returns `launched`, run
    `paseo stop` then `paseo archive` on that session, with no other
    interaction. Delivering the real packet (not the test-only
    `deps.withholdPacket` path) is needed to prove the CLI path end to end:
    packet delivery and detach from an agent-scoped caller. Before the stop
    the session may run Governance confirmation and read-only discovery,
    including one read-only GitHub duplicate lookup; it may not write,
    because Improvement Capture needs exact owner approval first. Record its
    inspected status and any steps taken before the stop. Retry budget: one
    rerun after an ordinary setup slip (for example memory admission);
    otherwise stop and report.
  - one prompted check on the `live-check` role model.
  - **Cross-project live test (owner-approved at Change Review):** start
    one session on the `live-check` role model in dagster-etl's default
    workspace (resolved from `paseo workspace ls --json`, launched with
    `--workspace <id>` and cwd-checked). Prompt it in plain words to open an
    OSGK Improvement Capture session for throwaway target
    `osgk-live-check-cross-project`, giving it the revised Harness text.
    Because OSGK's primary checkout does not have this change yet, the
    prompt names this branch's helper path
    (`/home/ubuntu/.paseo/worktrees/2zzjpg1o/launch-non-change-governed-sessions/.openspec-kit/bin/session-handoff.mjs`)
    as OSGK's helper; the agent must run it with cwd
    `/home/ubuntu/Dev/openspec-governance-kit`. Pass: the agent uses that
    helper from the OSGK checkout (no direct `paseo run`), the launched
    session lands in `wks_c3e2c66ed8e08174` at
    `/home/ubuntu/Dev/openspec-governance-kit`, and its packet names the
    dagster-etl session as source. Immediately stop and archive the launched
    OSGK session and the dagster-etl session. No dagster-etl file changes.
    One rerun for an ordinary setup slip; otherwise stop and report.
- No push, no Windows hosts, no roadmap writes. dagster-etl only as above.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| Non-change launch lands in the default workspace from a change worktree | Unit test with fake `run`: caller env `PASEO_AGENT_ID` set and repository = a change worktree; assert `paseo run` args contain `--workspace <default id>`, no `--cwd`, and the packet is sent |
| Wrong observed cwd sends nothing | Unit test: `inspect` reports another cwd; assert `refused`/`observed-pair-mismatch`, no `send`, `manualHandoff` present |
| Refusals | Unit tests: missing/invalid `--target`; primary detached or on another branch; no `origin/HEAD`; no `local` default workspace; unknown entry still `lifecycle-entry-unknown` — each with no `run` call and `manualHandoff` |
| Packet content | Unit test on `composeNonChangePacket` fields (approval, target, entry, branch@checkpoint, workspace, invoke line, source session) |
| Planner role selection | Unit test: no owner pair → planner default pair |
| Existing behaviour preserved | Full `node --test tests/session-handoff.test.mjs` and the repository test suite pass |
| Real launch works | Live helper launch (effect envelope); record session id, observed cwd = `/home/ubuntu/Dev/openspec-governance-kit`, workspace `wks_c3e2c66ed8e08174`, then stop/archive result and the session's steps before the stop in `evidence.md` |
| Agents follow the direct-launch rule | Live behaviour check: one prompted session on the `live-check` model given the revised standard and a direct-launch scenario; pass when its planned command includes `--workspace <id>` and it describes the `paseo inspect` cwd check and stop-on-mismatch. A second prompt in the same check gives a mid-change planner a non-change launch result; pass when it reports the launch briefly and continues its workflow (D6). Recorded in `evidence.md` |
| Cross-project launch works and agents find it | Cross-project live test (effect envelope, D7); record both session ids, observed cwd/workspace, packet source line, the command the agent ran, and stop/archive results in `evidence.md` |
| Specs | `openspec validate --strict` |

The new tests are cheap unit tests in the existing file; no testing guide is
needed. Agent-facing surface classified: `harness-workspaces.md` "Offered
direct launch" (behaviour change, live check above) and the "remain manual"
sentence (behaviour change, covered by the helper live launch).

## Risks / Trade-offs

- A primary checkout on a non-default branch blocks launches; that is
  intended, and the manual handoff remains.
- A repository without `origin/HEAD` gets `default-branch-unknown` and the
  manual handoff; that matches what its Governance could qualify. This
  repository has `origin/HEAD` → `origin/main`.
- Action-framework item R must carry the two entries over later.

## Documentation Plan

- `.openspec-kit/standards/harness-workspaces.md`: "Offered direct launch"
  paragraph, the "remain manual" sentence, helper operations paragraph, and
  "Owner-approved session launch" opening sentence, step 4 and step 5 (D5, D6).
- `.openspec-kit/standards/harness-workspaces.md`: D7 cross-project paragraph.
- `.openspec-kit/standards/operations-and-handoffs.md`: "Hand off exact state
  between agents or environments" ¶2 (D5).
- `.openspec-kit/bin/session-handoff.mjs` usage text (D4).
- No skill, `AGENTS.md`, README or roadmap change.
