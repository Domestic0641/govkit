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
  | Session cap | `session-cap` | `OSGK_SESSION_CAP` | 10 |

  Every value must be a non-negative integer, and the cap must be at least 1.
  Any other value from either source is refused as
  `session-admission-config-invalid`. A missing file is also refused. The Kit
  ships the file, so a missing file is a broken install.
- **Measurements.** It reads `MemAvailable` from `/proc/meminfo` and
  `some avg10` from `/proc/pressure/memory`. If the pressure file is missing,
  for a kernel without PSI, it records `pressure: 'unavailable'` and applies
  the other two checks. It counts open agents with `run(['ls', '--json'])`.
  That command excludes archived agents by default and is host-wide, because
  no `--cwd` is passed.
- **Refusal.** It refuses when any of these is true:
  - `MemAvailable − cost < reserve`
  - `avg10 > limit`
  - `open ≥ cap`

  `failed` lists every trigger that fired. A failure to read `/proc/meminfo`
  or to list the agents is a refusal with the same reason and
  `measured.<field>: 'unreadable'`. Admission is never assumed.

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

`composeLifecyclePacket` adds one section when `env.PASEO_AGENT_ID` is set and
the launch is not a work launch:

```text
## Source session close

Source Paseo agent <id> ended its work at this handoff. After your placement check passes, run `node .openspec-kit/bin/session-handoff.mjs close-source --agent <id>` once and report its result; a refusal does not stop your workflow.
```

Under the current lifecycle, every lifecycle handoff ends the source session
with a launch report, so the source owes no further work. Work packets and
review packets never carry this section:

- a work launch leaves its source working;
- a review is ended by the helper itself.

For Initiate, the existing source-session reference stays as it is, and this
section is added after it.

Roadmap item B will add an expected-return case, the planner. That change
must omit this section for such launches. The section is therefore the one
place the "no remaining work" rule is decided, and "a planner awaiting a
return is never closed" holds because its packet carries no closing line.

### D3: `close-source` operation

`close-source` is a new operation in `index.mjs` `OPERATIONS`. It is accepted
only with the `paseo` implementation. The CLI form is
`session-handoff.mjs close-source --agent <id>`. The new function
`closeSource({ agent, env, platform, run })` in `paseo.mjs` works as follows:

1. If the platform is not Linux, or `PASEO_HOST` is set, return `fallback`
   with the existing reasons.
2. Refuse `close-source-self` when `agent === env.PASEO_AGENT_ID`.
3. Run `inspect <agent> --json`. Refuse `close-source-unknown` if the agent is
   missing or the call fails, and `close-source-already-archived` if
   `Archived` is true.
4. Run `wait <agent> --timeout 120 --json`, which is bounded and runs once.
   If the agent is not idle, refuse `close-source-still-running`. Never force.
5. Run `stop <agent>`, then `archive <agent>`.
6. Inspect again, and report `closed` only when `Archived` is true. Otherwise
   report `ambiguous`.

It never calls `send` or `delete`, and it never addresses any agent other than
the named one. It stores nothing. The result reports `MemAvailable` before and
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

- **Owner-approved session launch, step 2.** Add: "Before any start, the
  helper checks host memory (see [Host memory admission](#host-memory-admission));
  a refusal returns the same manual packet with the measured values. Retry
  later or close idle sessions; there is no queue."
- **New subsection `### Host memory admission`,** before "Work transitions
  inside a stage". It contains:
  - the three triggers;
  - the settings table from D1;
  - a statement that the variables are per host and override the Kit file;
  - "Linux only; elsewhere skipped and reported";
  - the count covers every open agent, including long-lived planners.
- **Same subsection, a receiver paragraph:** a lifecycle packet with a
  "Source session close" section means that the source's work ended at the
  handoff. After its placement check, the receiver runs `close-source` once.
  It never closes a session whose packet has no such section.
- **Helper operations paragraph.** Change "Paseo supports `start` and
  `profile` only" to "Paseo supports `start`, `close-source` and `profile`".
  `close-source` stops and archives only the source agent named by the
  packet, never sends to it and never deletes it.

`.openspec-kit/config/session-admission.yaml` gets a header comment with a
link to the subsection and a list of the environment variables.

## Evidence design

- **Unit tests.** Add cases to `tests/session-handoff.test.mjs` with an
  injected `readFile` (fake `/proc/meminfo` and PSI text), an injected `env`
  and a fake `run` that records calls. A refusal must show no `run` call
  beginning with `run` (session start). Proposal § Automated evidence 1 lists
  the cases.
- **Real use.**
  - D4 assumption check.
  - Refusal: run `OSGK_SESSION_RESERVE_MIB=999999 node .openspec-kit/bin/session-handoff.mjs start --work ...` with a trivial owner-approved task. Expect a refusal; no agent is created.
  - Admission: run the same launch without the override (and with enough
    agents archived, see Risks). Expect it to be admitted. Close it afterwards
    with `close-source` or the D4 means.
  - `close-source` on a real source: the Plan Review → Execute handoff of this
    change, or a scratch lifecycle launch. Record the before and after
    process and `MemAvailable`.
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
  - at most three scratch Pi agents started in this change's workspace;
  - `paseo stop` and `paseo archive` on those scratch agents, and on real
    handed-off sources of this change named by a packet's close section;
  - readings of `/proc`.
  - No `paseo delete`, no `paseo send` to an existing agent, no OS settings,
    no archiving of agents the owner hasn't approved. The owner archives
    other idle agents themself, or approves a list.
- No push or publication beyond what the repository policy (`balanced`)
  requires at Change Complete.

## Risks / Trade-offs

- **The default cap (10) is below today's open count (20).** Every Kit launch
  on this host is refused until idle agents are archived or
  `OSGK_SESSION_CAP` is raised. This is intended. The refusal lists the count,
  and the standard says what to do. The executor reports it to the owner
  rather than archiving foreign agents.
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

- **ADDED:** host admission, and the close-source step.
- **MODIFIED:** "The Paseo implementation exposes only start" now adds
  `close-source`. "A launch packet only routes the session" now allows the
  closing section.

The following were reconciled and are unchanged-compatible:

- "not an orchestration framework": no registry, no loop; the one bounded
  wait is not monitoring;
- "Linux-local only";
- "Agents use the helper first", which still prohibits `paseo send`;
- "Human-managed Paseo workspaces": workspaces are untouched, and only agents
  are archived;
- "Initiate references its source session".
