# Title, close and resume job workers

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Title, close and resume job workers
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

A downstream project's `etl-change` controller starts every project session
through `session-handoff.mjs start --work`: the project planner, and one
worker for each job. In the first two real projects (2026-11-11), three
problems showed up:

1. **Every session is titled "Work #n".** The planner was "Work #1" and its
   workers "Work #2" and "Work #3". The owner could not tell the planner from
   a worker in the Paseo list. The `osgk-role=planner` and
   `osgk-role=worker` labels separate them, but the title does not.
2. **Old workers pile up.** When the planner relaunches a job after an
   escalation, the kit starts a new worker and leaves the old one idle. One
   project kept an idle "Work #2" beside its replacement "Work #3".
   `close-source` cannot help: by design it closes only the caller's own
   source session, never a worker.
3. **A relaunch starts from nothing.** The new worker gets the packet but not
   what the previous worker learned. The kit has no route for sending a
   follow-up to an existing worker, and `paseo send` is reserved for the
   kit's return routes.

Desired outcome: sessions are titled by role, a replaced worker is closed
safely, and a planner can resume an existing worker when that is safe.

## Current understanding and evidence

- On `main` at `44b62dd3`, `session-handoff` titles change-lifecycle
  sessions by entry ("Plan #n", "Execute #n", "Complete #n"). A `--work`
  start with no entry is always "Work #n" (`tests/session-handoff.test.mjs`,
  the titling cases).
- No `start` option names sessions to replace, and no route resumes an
  existing worker.
- The downstream project carries three stopgaps, which this feature would
  retire:
  - **S1 (for K1):** the controller renames only the calling session, from
    exactly "Work #n [marker]" to "Plan #n [marker]". The kit then counts
    only workers as "Work #".
  - **S2 (for K2):** after a fresh start, a passed result review or a
    superseded close, the controller runs `paseo stop` and `paseo archive`
    itself on the job's earlier workers. It closes only session ids recorded
    in the job's own launch records, under the K2 safeguards below. The
    project owner approved this interim use explicitly.
  - **S3 (for K3):** a relaunch rewrites the packet with a "Continue from the
    previous worker" section. The section holds the escalation and its
    resolution, the last attempt's reasons and the previous worker's session
    file.
- **Limitation:** S2's real close path had not yet run on a real idle worker
  when this packet was written. Its tests use stand-ins for the Paseo CLI.

## Exploration, ideas, and options

### K1. Titles by role

`start --work` takes the session's role, or reads the `osgk-role` it already
applies, and titles the session by role: for example "Plan #n [marker]" for
the planner and "Work #n [marker]" for a worker. Each role is numbered
separately within the workspace.

### K2. Close the previous worker on a fresh start

When `start --work` starts a worker that replaces earlier workers of the
same work identity, it closes each of them with the same safeguards as
`close-source`. The caller names them, for example with
`--replaces <session-id>`.

A replaced session is closed only when all of these hold:

- the work and worker labels prove it belongs to that work identity;
- it runs in the same workspace;
- it is idle and not archived;
- it is not the caller.

A busy or unverifiable session is reported and left alone. The result lists
each closed and skipped session.

### K3. Resume an existing worker

A route sends a new task file to an existing idle worker of the same work
identity, instead of starting a new one. For example:
`resume --work-id <id> --session <session-id> --task-file <file>`, returning
`resumed`, `worker-busy` or `fallback-fresh` with the reason.

**Resume** only when all of these hold:

- the job's basis and approved plan are unchanged since the worker started;
- the worker pair (provider, model and thinking level) is unchanged;
- the worker is idle, not archived and reachable;
- the escalation was resolved without changing the plan;
- the worker's context is within the kit's limit.

**Start fresh** when any resume condition fails, when the worker reached its
attempt limit, or when the planner asks for a fresh start (for example after
the previous worker went down a wrong path). A fresh start closes the
previous worker through K2.

### Alternatives considered

- **Keep the project stopgaps.** They work, but each consuming project would
  repeat them. S2 also reaches Paseo outside the kit's session rules.
- **Close workers through `close-source`.** Rejected: that command is
  deliberately limited to the caller's own source session.

## Recommendation and likely value

Deliver K1 and K2 first. They are small, use the kit's existing labels and
close safeguards, and remove the owner-visible confusion and the idle
sessions. Deliver K3 after the resume rules above are agreed, because it
changes how work moves between sessions.

Value: the owner can identify sessions at a glance, idle workers no longer
accumulate, and a relaunched worker can keep what it learned. The downstream
project can then remove S1 and S2, and use S3 only as the fresh-start
fallback.

Please also confirm that the interim S2 use of `paseo stop` and
`paseo archive` on kit-labelled workers, under the K2 safeguards, does not
conflict with the kit's session rules.

## Related proposals and roadmap fit

- `improvements/bugs/kit-work-return-across-worktrees` covers work
  *returns* to the planner (self-return reporting and cross-worktree routes).
  It is complementary, not overlapping: this packet covers titles, closing
  and resuming workers.
- The archived `session-provenance-graph` packet concerns session lineage,
  not titles or worker lifecycle.
- No active kit roadmap item clearly fits. Roadmap placement is left to the
  kit maintainers.

## Optional supporting material

- Detailed evidence: inline above.
