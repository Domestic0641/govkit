# Design

## Context

The kit's `stopAndArchive` ends an idle agent's process. Revival comes from later calls on the closed agent: `hostLastReply` (session wait and status), `hostLog` (reviewer-dispatch) and `recordSize` (the wait's stall check) call `paseo logs`; `deliver` calls `paseo send`. `paseo ls` and `inspect` do not revive (research report 7). The kit never calls `paseo wait`. Closed state is read from Paseo's agent record (`~/.paseo/agents/*/<id>.json`, field `archivedAt`), as `openAgentsIn` already does.

## Goals / Non-Goals

Goals: the kit never restarts a session it, or anyone, has closed (done item 1); the kit ends no other agent's process (done item 3, held because it ends none); `osgk cleanup` lists archived agents still running (done item 4).
Non-goals: ending revived agents automatically (done item 2, dropped by the owner); upgrading Paseo (idea `paseo-upgrade`); fixing Paseo upstream; Windows.

## Decisions

### 1. One closed check before any Paseo log read or send
A helper `isClosed(reference)` reads the agent record file only. `hostLastReply`, `hostLog`, `recordSize` and `deliver` call it first. Closed: `hostLastReply` returns the reply from Pi's session file or null; `hostLog` returns ''; `recordSize` returns the file's size or null; `deliver` returns `{ok: false, detail: 'the session is closed'}`. Callers already handle these values, with one exception kept on purpose: a return to a target whose planner session is closed reopens that session by delivering to it (`bringBack` in `session.mjs`). That call passes `{reopen: true}`, which skips the refusal; the send un-archives the session, so its process belongs to an open session and is not left running unseen. Closed reviewers and workers are never reopened. Rejected: dropping the reopen (it changes accepted behaviour; the owner kept it).

The process scan behind Decision 2 lives in the session adapter (`archivedRunning`), the one module that may name the harness; the cleanup list calls it. Rejected: removing every log read (open sessions need them); a check by `paseo inspect` (a slower call for what a file read gives).

### 2. Cleanup reports leftovers
`osgk cleanup` adds a list: archived agents whose `pi` process (found by `PASEO_AGENT_ID` in /proc) still runs, with id, title and memory. Read-only, with no recommended command to end them. Rejected: an automatic end on session start or close (owner chose the minimal option).

## Execution direction

none. A simple change, executed in this planner session.

## Files and state it may change

`.openspec-kit/bin/lib/session-adapter.mjs`, `.openspec-kit/bin/session.mjs` (the reopen option only), `.openspec-kit/bin/check-limits.json`, `.openspec-kit/trace/table/rules.md`, `.openspec-kit/bin/cleanup.mjs` and the library that builds its list, their `bin/check-*.mjs` cases or tests under `tests/`, `.openspec-kit/framework.md` and the files rendered from it, this change folder.

Specification impact: none

## Documentation

One sentence in `framework.md`'s session contract, worded without harness names (a closed session stays closed: its last reply is read from its own record and nothing is sent to it, except a deliberate reopen of a planner session) and one item in the cleanup list contract; rendered copies regenerated.

## Effect envelope

- Editing, building, testing and recording inside the paths above, in this change's worktree on this host, within the test-run budget of `docs/testing.md`.
- One live check on this host: start two throwaway agents (claude-bridge/claude-haiku-5-5), close them through the kit, run the kit's reads and a delivery on them, show no process restarts and `cleanup` lists a deliberately revived one, then delete both agents.
- No Paseo upgrade, no signals to any process, no Windows host.
- At completion, integration into the default branch and publication to this repository's GitHub remote through the kit's completion route, after the owner's yes there.

## Risks / Trade-offs

- Something outside the kit (the Paseo app, a daemon restart; not tested) may still revive agents; `cleanup` shows them, and the owner ends them. Reconsider an automatic end if leftovers appear in real use.
- Agents revived before this change stay running until ended by hand.
- Overlap: active change `kit-upgrade-and-release-bundle` also changes `framework.md` (and may change `.openspec-kit/bin/`), `decision-point-tests` changes `framework.md`; different sections, merged at integration by whichever lands second.

## Owner answers

approval: answered: "Yes, I approve the minimal option where we also have the ability to identify sessions that are sitting there for cleanup as well."
done item 1 (the kit never revives a closed agent): answered: "Yes, I approve the minimal option where we also have the ability to identify sessions that are sitting there for cleanup as well."
done item 2 (a kit check ends kit-closed agents found running again): dropped
done item 3 (the kit never ends another agent's process): answered: "Yes, I approve the minimal option where we also have the ability to identify sessions that are sitting there for cleanup as well."
done item 4 (osgk cleanup lists archived agents still running, report only): answered: "Yes, I approve the minimal option where we also have the ability to identify sessions that are sitting there for cleanup as well."
done item 1, reopen exception (a return may still reopen a closed planner session on purpose): answered: "Yes"
follow-up `2026-12-02-archived-sessions-keep-running` taken by this change: answered: "Yes, I approve the minimal option where we also have the ability to identify sessions that are sitting there for cleanup as well."

## Self-check

Checked against the what-solution list: (a) justified by research reports 3-5, 7, 8; (b) simpler options compared with the owner, minimal chosen; (c) overlaps stated; (d) done items 1, 3, 4 reached, 2 dropped by the owner; (e) live check tied to done item 1; (f) one change; (g) envelope names the live agents; (h) plain wording.
Uncertain: whether Pi's session file is known for every kit session (else "no reply available" is shown). Differs from the approval: none; the reopen exception, the adapter placement, the harness-neutral sentence and the added paths were approved with "Yes" after disposition entry 8. Outside this change, the owner's separate "yes" ended leftover reviewer pid 2801855 by SIGTERM (no signal is part of this change's envelope).
