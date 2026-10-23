# Design

## Context

`session-handoff.mjs` starts every Kit launch through two Paseo paths:

- `startLifecycle` in `.openspec-kit/lib/session-handoff/paseo.mjs`, for
  lifecycle and work sessions;
- `startReview` in `.openspec-kit/lib/session-handoff/review.mjs`, for
  isolated reviewers.

`startReview` already ends its own reviewer with `paseo stop` and
`paseo archive` (`review.mjs` line 159). Lifecycle sources are never closed.
The helper must stay stateless: the spec forbids session registries,
scheduling and monitoring loops. It must also never use `paseo send` on an
existing session.

When this plan was written, the host had 20 open agents (17 idle). There was
no swap, `MemAvailable` was about 14.6 GiB while idle, and PSI
(`/proc/pressure/memory`) was available.

## Goals / Non-Goals

**Goals:**

- Refuse a Kit launch before any session starts when the host can't afford
  it.
- Close a handed-off source session from the receiving side, without a
  registry.
- Make the thresholds configurable per host.

**Non-goals:** see proposal § Non-goals.

## Decisions

### D1: One admission module, called before any start

Add a new module, `.openspec-kit/lib/session-handoff/admission.mjs`, that
exports `checkAdmission({ platform, env, root, readFile, run })`. It returns
one of:

- `{ status: 'admitted', measured, thresholds }`
- `{ status: 'refused', reason: 'host-memory-insufficient', failed: [...], measured, thresholds }`
- `{ status: 'skipped', reason: 'admission-linux-only' }`
- `{ status: 'refused', reason: 'session-admission-config-invalid', detail }`

`checkAdmission` works as follows:

- **Platform.** It runs only when `platform === 'linux'`. Elsewhere it returns
  `skipped`, and the launch continues. The caller adds
  `admission: { status: 'skipped', ... }` to its result so that the skip is
  visible. The existing Linux-only Paseo refusals are unchanged.
- **Thresholds.** It reads `.openspec-kit/config/session-admission.yaml` with
  the existing `parseReadableYaml`, then applies environment overrides:

  | Setting | YAML key | Environment variable | Default |
  | --- | --- | --- | --- |
  | Expected cost of one session | `session-cost-mib` | `OSGK_SESSION_COST_MIB` | 1536 |
  | Reserve | `reserve-mib` | `OSGK_SESSION_RESERVE_MIB` | 3072 |
  | Pressure limit | `pressure-limit-percent` | `OSGK_SESSION_PRESSURE_LIMIT` | 20 |

  The "Default" column is simply the content of the shipped file. Every key
  is required in the file, and environment overrides are optional. Every
  value must be a non-negative integer. A
  missing file, a missing key, or any other value from either source is
  refused as `session-admission-config-invalid`.
- **Measurements.** It reads `MemAvailable` from `/proc/meminfo` and
  `some avg10` from `/proc/pressure/memory`. If the pressure file is missing,
  for a kernel without PSI, it records `pressure: 'unavailable'` and applies
  the reserve check. It does not count or list agents; admission depends on
  memory capacity only, not on the number of sessions.
- **Refusal.** It refuses when either of these is true:
  - `MemAvailable − cost < reserve`
  - `avg10 > limit`

  `failed` lists every trigger that fired. A failure to read `/proc/meminfo`
  is a refusal with the same reason and `measured.memAvailableMib:
  'unreadable'`. Admission is never assumed.

  An earlier version of this plan also refused when the open-agent count
  reached a cap (`session-cap`, `OSGK_SESSION_CAP`, default 10). The owner
  removed that trigger during Execute; delivered cap code, config, tests and
  documentation are removed (task 2.4).

The check is called in two places:

- **`startLifecycle`:** after `run` is available, and before `launchSession`.
- **`startReview`:** after the D1 coverage and round guard of the earlier
  change, and before its start call.

A refusal returns `handoffResult(..., 'refused', reason, packet, { admission })`,
so the manual handoff is included. There is no queue and no retry. Readings
are injectable for tests.

**Concurrency.** Two launches at the same moment can both pass. This is
accepted: the reserve absorbs one extra session. A lock would be state the
spec forbids.

### D2: The lifecycle packet names a closable source

Only an **executor** of this change is closable: a session that the helper
itself launched for `osgk-change-execute` on this change. The helper titles
such a session `OSGK osgk-change-execute <change> [<8-hex marker>]`
(`buildTitle` in `launch.mjs`). Under the current lifecycle, an executor's
work ends when it launches the next session:

- an Execute escalation to a fresh planner;
- Change Review, which runs in the Execute session, launching a fresh planner
  for a plan change, or launching Change Complete.

The change's planner (the Initiate continuation, or a fresh planner, which
also presides over Plan Review and launches Execute) is never closable. This
follows the roadmap's persona principle: a change's planner stays open until
the change completes. Initiate sources and hand-started sessions are never
closable either.

`startLifecycle` (not a work launch) adds the section only after all of these
checks pass:

1. `env.PASEO_AGENT_ID` is set.
2. `inspect <id> --json` shows a non-archived agent.
3. Its title matches `^OSGK osgk-change-execute <change> \[[a-f0-9]{8}\]$`,
   where `<change>` may be truncated the way `buildTitle` truncates it.
4. Its canonical working directory equals the change worktree.

If the inspection fails, the section is omitted and the launch continues.
The section text:

```text
## Source session close

Source Paseo agent <id> (this change's executor) ended its work at this handoff. After your placement check passes, run `node .openspec-kit/bin/session-handoff.mjs close-source --agent <id>` once and report its result; a refusal does not stop your workflow.
```

Work packets, review packets, Initiate packets and planner-sourced packets
never carry the section. Roadmap item B may later route returns to the
planner. Because the planner is never closable, B doesn't need to undo
anything here.

### D3: `close-source` operation

`close-source` is a new operation in `index.mjs` `OPERATIONS`. It is accepted
only with the `paseo` implementation. The CLI form is
`session-handoff.mjs close-source --agent <id>`. The CLI derives the change
and worktree from the current checkout with `deriveTarget`. The new function
`closeSource({ agent, change, cwd, env, platform, run })` in `paseo.mjs` works
as follows:

1. If the platform is not Linux, or `PASEO_HOST` is set, return `fallback`
   with the existing reasons.
2. Refuse `close-source-self` when `agent === env.PASEO_AGENT_ID`.
3. Run `inspect <agent> --json`. Refuse `close-source-unknown` if the agent is
   missing or the call fails, and `close-source-already-archived` if
   `Archived` is true.
4. Refuse `close-source-not-executor` unless the title matches the D2
   executor pattern for `change`, and the canonical `Cwd` equals the canonical
   current worktree. This check is in the helper itself, so a planner or a
   foreign agent is never stopped, even if an ID is mistyped or stale.
5. Run `wait <agent> --timeout 120 --json`, which is bounded and runs once.
   If the agent is not idle, refuse `close-source-still-running`. Never force.
6. Run `stop <agent>`, then `archive <agent>`. If task 1 selected another
   public means, use that instead.
7. Inspect again, and report `closed` only when `Archived` is true. Otherwise
   report `ambiguous`.

It never calls `send` or `delete`, never addresses any agent other than the
named one, and stores nothing. The result reports `MemAvailable` before and
after (best effort) for the real-use evidence.

### D4: Verify the archive assumption before building on it (task 1)

Before D3 is implemented, the executor proves the roadmap's open assumption
on a scratch agent. The scratch agent is started directly with an approved
`paseo run` under this plan's effect envelope: one cheap Pi session in this
change's workspace. The executor records:

- the agent's Pi process ID and resident set size;
- `MemAvailable`;
- the process state and `MemAvailable` after `paseo stop` and after
  `paseo archive`.

The pass condition is that the process has exited and that `MemAvailable`
rises by roughly the process's resident set size. If stop plus archive leaves
the process alive, the executor finds the least destructive public means that
ends it while keeping the Pi session file. If only hard deletion
(`paseo delete`) or a non-public means works, the executor stops and escalates
to Plan Review. Hard deletion is outside the roadmap boundary.

### D5: Documentation content

In `.openspec-kit/standards/harness-workspaces.md`:

- **Step 4 packet description** ("The packet only routes the session …").
  Add: "When the source is this change's executor (D2), the helper adds a
  'Source session close' section naming it."
- **Owner-approved session launch, step 2.** Add: "Before any start, the
  helper checks host memory (see [Host memory admission](#host-memory-admission));
  a refusal returns the same manual packet with the measured values. Retry
  later or close idle sessions; there is no queue."
- **New subsection `### Host memory admission`,** before "Work transitions
  inside a stage". It contains:
  - the two triggers (reserve and pressure), and that there is no limit on
    the number of sessions: admission depends on memory capacity only;
  - the settings table from D1;
  - a statement that the variables are per host and override the Kit file;
  - "Linux only; elsewhere skipped and reported".
- **Same subsection, a receiver paragraph:** a lifecycle packet with a
  "Source session close" section means that the source was this change's
  executor and that its work ended at the handoff. After its placement check,
  the receiver runs `close-source` once. It never closes a session whose
  packet has no such section. The change's planner is never closed; it stays
  open until the change completes.
- **Helper operations paragraph.** Make two changes:
  - In "The helper exposes `start`, `wait`, `collect`, `end`, `detach` and
    read-only `profile`", add `close-source`.
  - Change "Paseo supports `start` and `profile` only" to "Paseo supports
    `start`, `close-source` and `profile`". `close-source` stops and archives
    only an executor of this change named by the packet. It never sends to
    the agent and never deletes it.

`.openspec-kit/config/session-admission.yaml` gets a header comment with a
link to the subsection and a list of the environment variables.

## Evidence design

- **Unit tests.** Add cases to `tests/session-handoff.test.mjs` with an
  injected `readFile` (fake `/proc/meminfo` and PSI text), an injected `env`
  and a fake `run` that records calls. A refusal must show no `run` call
  beginning with `run` (session start). Proposal § Automated evidence 1 lists
  the cases.
- **Real use.**
  - D4 assumption check. (Recorded.)
  - Refusal: run `OSGK_SESSION_RESERVE_MIB=999999 node .openspec-kit/bin/session-handoff.mjs start --work ...` with a trivial owner-approved task. Expect a refusal; no agent is created.
  - Admission: run the same launch without the override. Expect it to be
    admitted, regardless of how many agents are open. Close it afterwards
    with the D4 means, not `close-source`.
  - `close-source` on a real agent: start one scratch agent with an approved
    direct `paseo run --workspace <this change's workspace> --title "OSGK osgk-change-execute session-memory-admission [5c7a7c40]"`,
    with prompt "Reply only ready.", on this change's worker pair. Wait for it
    to go idle, then run `close-source --agent <id>` from the Execute session.
    Record the process and `MemAvailable` before and after. The marker
    `5c7a7c40` is fixed for this proof.
  - Run `close-source` against a planner-titled agent (for example the
    Initiate session that launched Execute), and expect
    `close-source-not-executor` with no stop or archive.
  - Optional later observation: if this change's Change Review → Change
    Complete launch carries a close section, record the Complete session's
    `close-source` result. This is not required for acceptance.
- Evidence goes in `evidence.md`, with raw outputs under `evidence/`.

## Effect envelope

- **Writes:**
  - `.openspec-kit/lib/session-handoff/{admission,index,paseo,review}.mjs`
  - `.openspec-kit/bin/session-handoff.mjs`
  - `.openspec-kit/config/session-admission.yaml`
  - `.openspec-kit/standards/harness-workspaces.md`
  - `tests/session-handoff.test.mjs`
  - this change's `evidence.md`, `evidence/**` and `tasks.md`
- **Host effects:**
  - at most three scratch Pi agents started in this change's workspace (D4,
    the 6.2 admission launch, and the 6.3 executor-titled agent); one
    replacement each if a setup slip, such as a wrong title or a timeout,
    spoils a run;
  - `paseo stop` and `paseo archive` on those scratch agents, and on this
    change's own executors named by a packet's close section;
  - `close-source` refusal runs against agents that are not executors, which
    make no stop or archive;
  - readings of `/proc`.
  - No `paseo delete`, no `paseo send` to an existing agent, no OS settings,
    no archiving of agents the owner hasn't approved. The owner archives
    other idle agents themself, or approves a list.
- No push or publication beyond what the repository policy (`balanced`)
  requires at Change Complete.

## Risks / Trade-offs

- **No count limit.** Many small idle sessions are admitted while memory
  allows. This is intended: memory, not session count, is the constraint, and
  `close-source` returns executors' memory. The reserve still protects the
  host.
- **The 1.5 GiB cost is an estimate.** It can be overridden. D4 records one
  measured value.
- **A race between simultaneous launches.** Accepted (D1).
- **A source that stays busy.** `close-source` refuses after 120 s. The
  session stays open, and the owner can archive it.
- **Kernels without PSI.** Only the pressure check is skipped, and the result
  says so.

## Migration Plan

None. The new config ships with the Kit. Hosts without environment overrides
use the defaults.

## Specification impact

The `governed-work` behavior changes, so delta specs are included:

- **ADDED:**
  - host admission (three requirements; memory reserve and pressure
    triggers only, no session cap);
  - executor-only packet marking;
  - the close-source step.
- **RENAMED and MODIFIED:** "The Paseo implementation exposes only start"
  becomes "… exposes only start and close-source".
- **MODIFIED:**
  - "One harness-neutral session-handoff helper performs launches" lists
    `close-source`.
  - "A launch packet only routes the session" allows the closing section.

The following were reconciled and are unchanged-compatible:

- "not an orchestration framework": no registry, no loop; the one bounded
  wait is not monitoring;
- "Linux-local only";
- "Agents use the helper first", which still prohibits `paseo send`;
- "Human-managed Paseo workspaces": workspaces are untouched, and only agents
  are archived;
- "Initiate references its source session": Initiate sources are never
  executors, so its packet stays header, routing line and source reference.
