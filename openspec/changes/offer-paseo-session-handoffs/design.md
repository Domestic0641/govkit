## Context

Today a lifecycle handoff ends with a copyable packet. The owner then creates or
opens a Paseo workspace, starts an agent, chooses a model and pastes the
packet. Three accepted rules require this:

- `governed-work` › *Paseo provisioning creates one exact workspace with a
  qualified base*: provisioning must not launch a provider, choose a model or
  wait for an agent;
- `change-initiation` › *New-change initiation qualifies runtime then
  provisions the canonical branch*: no automatic provider launch;
- `governed-review` › *Isolated Stage 1 retains one bounded owner-selected
  profile without web*: the operating agent never launches agent CLIs or
  unregistered adapters; only the registered Pi adapter may create a child.

These rules were written to keep OSGK from becoming an orchestration system.
That concern still holds. This design adds exactly one registered,
owner-approved launch step and keeps everything else manual.

Source investigation: archived `make-paseo-placement-advisory-and-manual`
(superseded 2026-09-21), `.openspec-kit/standards/harness-workspaces.md`,
`.openspec-kit/standards/review-and-response.md`,
`.openspec-kit/standards/isolated-agent-profiles.md`,
`.openspec-kit/bin/paseo-workspace.mjs`, and the public Paseo docs
(`paseo.sh/docs/cli`, `/orchestration`, `/mcp`). Paseo CLI 0.8.0 is the
observed surface.

## Goals / Non-Goals

**Goals**

- One question at each covered handoff; "no" keeps today's behavior exactly.
- One shared, testable launch action that can be swapped for another harness.
- A launched session is admitted exactly like a manually opened one.
- A Paseo-hosted review is proven not to have changed the repository.

**Non-Goals**

- Remote Paseo hosts, Windows launch, Paseo MCP agent tools.
- Launching without the owner's approval, schedulers, registries, monitoring
  loops or persistent session state.
- Delegated execution (`persistent-delegated-change-execute-sessions`).
- Any change to how `paseo-workspace.mjs` provisions workspaces.

## Decisions

### One harness-neutral adapter behind an `./osgk` action

Add the action `session.handoff`, with its entry at
`.openspec-kit/bin/session-handoff.mjs` and its code in
`.openspec-kit/lib/session-handoff/`. Register it beside
`governance.confirm-frame` in `.openspec-kit/bin/osgk.mjs`. It has five
operations:

| Operation | Input | Result |
| --- | --- | --- |
| `start` | implementation, workspace path, packet file, optional provider/model/thinking, approval text | session id, observed cwd, status |
| `send` | session id, packet file | delivered / failed |
| `wait` | session id, timeout | finished / timed-out / failed |
| `collect` | session id | last assistant output (bounded) |
| `detach` | session id | detached / failed |

The JSON result always carries `implementation`, `status`
(`launched`, `completed`, `fallback`, `refused` or `ambiguous`), `reason`, and,
for any non-success result, the complete `manualHandoff` text, so a caller
never has to rebuild it.

- **`manual`** returns the packet as the copyable handoff. It is also what
  every refusal or failure returns.
- **`paseo`** wraps the public CLI only:
  - `paseo run --workspace <path> --provider <p> [--model <m>] [--thinking <t>] --detach --json` to start;
  - `paseo inspect <id> --json` to read cwd and status;
  - `paseo send <id> --prompt-file <file>` to deliver packets;
  - `paseo wait <id> --timeout <s>` to wait;
  - `paseo agent detach <id>` to detach.

  The exact flag spelling is checked against `paseo --help` output from the
  installed 0.8.0 build during task 2.1. Any disagreement is recorded, and the
  adapter follows the installed CLI. CLI resolution reuses the
  `PASEO_CLI` → `PATH` rule from `paseo-workspace.mjs`.

*Alternative rejected:* call `paseo run` inline in each skill. That approach
duplicates the fallback logic across skills and cannot be tested or swapped.
The owner asked for one adapter that can be swapped.

*Alternative rejected:* Paseo MCP agent tools. They are injected only into
some sessions, are not under OSGK's control, and would split behavior by
harness.

### Start, verify cwd, then send

`start` launches the session without a prompt. It then reads `inspect` and
requires the observed cwd (`PASEO_AGENT_CWD`) to equal the canonical workspace
path before it sends any packet. A mismatch sends nothing, reports the session
id for the owner, and returns the manual handoff. This also protects the
receiving session's own `--verify-session` check.

### Packets travel by file

Packets are written to a private temporary file outside the repository, sent
with `--prompt-file`, and deleted afterwards. This avoids Linux's
roughly 128 KB single-argument limit (`MAX_ARG_STRLEN`). Nothing is written
inside the repository.

### Authority is the recorded "yes", and nothing more

The caller adds a short header to the packet:

```
Launch approval: owner approved opening this session ("<owner words>") at <handoff>.
Model/reasoning requested: <pair | unspecified>.
This approval authorizes only this launch. Run your own placement, Governance and admission checks.
```

This works the same way as a pasted continuation: it is evidence of owner
direction, not a grant. The receiving session's Governance treats it like any
continuation. Human Acceptance journey 1 shows that a packet sent by an agent is
confirmed rather than auto-trusted.

### Lifecycle sessions are detached; review sessions are waited on and ended

- **Initiate and other lifecycle launches** run `start` → `send` → `detach`.
  The launching session then ends its turn with a short report: the session id
  and the workspace. Nothing is persisted.
- **Paseo review** runs `start` → `send` → `wait` (the existing 10-minute
  ceiling) → `collect`, and then archives or stops the reviewer session. The
  presiding agent then runs the read-only post-check.

### Reviewer read-only post-check

Before dispatch, record a snapshot of HEAD, the index and the working tree,
including untracked files. After collection, take the same snapshot and
compare. The executor chooses the exact Git commands; the snapshot must detect
a commit, a staged change, a modified tracked file and a new untracked file. Any difference
makes the result inadmissible. The difference is reported and the manual
packet route applies. Paseo cannot enforce read-only access, so this check is
what makes the route acceptable. The reviewer still receives the
`stage-1-reviewer` packet, which states that it is read-only.

### Covered transitions and where the offer lives

| Transition | Skill / standard that asks | Operations |
| --- | --- | --- |
| Change Initiate continuation | `osgk-change-initiate`, after a verified helper result | start, send, detach |
| Isolated Plan/Change Review Stage 1 (route chosen by the owner) | `osgk-plan-review`, `osgk-change-review` via `review-and-response.md` | start, send, wait, collect, end |
| Other lifecycle handoffs (e.g. Plan Review → Execute) | `operations-and-handoffs.md` handoff rule | start, send, detach |

The offer is a single question added to the existing handoff. If the owner
gives no answer, the manual handoff stands. On Windows, with a remote host or
without Paseo, the agent makes no offer and gives the manual handoff.

### Platform gate

The adapter refuses unless `process.platform === 'linux'` and the Paseo host is
local, meaning no `PASEO_HOST` or one that points to localhost. A refusal
returns `refused` with the manual handoff.

### Alignment with `require-owner-approval-for-fresh-context-review`

That advisory packet asks that fresh-context review require explicit owner
approval. The Paseo review route is selected only by an explicit owner
choice, so this design is consistent with it. The packet is not adopted.

### Minimum sufficiency

- **Outcome baseline:** launch for Initiate only. Reviews and general handoffs
  are kept because the owner named them as key transitions, and they reuse
  the same operations.
- **Plan baseline:** inline `paseo run` calls. This was rejected for the
  reasons given above.
- **Removed:** remote hosts, agent tools, Windows, launching without
  approval, and delegated execution.
- **Retained complexity:**
  - `wait` and `collect`, needed only for review;
  - the cwd check and post-check, which address named risks;
  - file delivery, which addresses the argument limit.

## Risks / Trade-offs

- **Launched session cwd differs from the workspace.** Mitigation: verify cwd
  before sending, and have the receiver run `--verify-session`. Proven in
  tasks 2.2 and 2.3.
- **The receiver over-trusts an agent-sent packet.** Mitigation: the header
  wording, plus the receiver's ordinary Governance. Proven in Human Acceptance journey 1.
- **A reviewer mutates the repository.** Mitigation: the post-check rejects
  the result. Proven by a stub test that simulates a change.
- **Paseo CLI flags drift.** Mitigation: verify against the installed CLI and
  fall back to manual on unrecognized output.
- **Overlap with `improve-governance-confirmation-performance-and-errors`.**
  Mitigation: an execution gate (task 0.1) rebases and reconciles after that
  change is integrated.
- **Roadmap drift.** Standalone was accepted by the owner. A later Roadmap
  Develop run reconciles the `cli-agent-actions` placement item.

## Migration Plan

No migration is needed. Existing manual handoffs are unchanged, and the new
offer appears only on Linux with a local Paseo host. Rollback is removing the
action registration and the guidance lines.

## Evidence and Acceptance Plan

**Automated evidence:** `node --test tests/session-handoff.test.mjs`, using a
stub `PASEO_CLI` script that records its arguments and returns scripted JSON.
- **Contract:** each operation's result shape. A non-success result always
  includes `manualHandoff`.
- **Manual implementation:** returns the packet unchanged.
- **Paseo invocation:**
  - the exact argument vectors for start, send, wait, inspect and detach;
  - the packet goes by `--prompt-file` and is never sent as an argument;
  - a packet larger than 128 KB is delivered intact.
- **Refusals and fallback:**
  - non-Linux, a remote host, or a missing CLI each returns `refused`;
  - a cwd mismatch means nothing is sent;
  - an ambiguous or timed-out start is not retried;
  - a failed send returns `fallback`.
- **Review post-check:** an unchanged repository is admitted; a modified file,
  an index change or a new untracked file each rejects the result.

These are cheap unit tests with no project testing guide; the testing
standard's threshold for a guide does not apply. Existing
`tests/governed-workspace.test.mjs` and `tests/pi-isolated-review.test.mjs`
must still pass unchanged.

Each automated case is written alongside the increment it proves (see
`tasks.md`), not in a final testing phase. Test internals, stub structure and
fixture layout are the executor's choice.

**Human Acceptance (Linux, local Paseo), performed in Change Review and not
tracked in `tasks.md`:**
1. Initiate: the owner approves a launch from a Paseo-hosted Initiate. A new
   session opens in the new workspace and passes `--verify-session` and
   Governance.
2. Review: the owner selects the Paseo reviewer route for one Plan or Change
   Review. The result returns to the presiding agent, and the post-check
   passes.
3. Plan Review → Execute: the owner approves a launch. The Execute session
   starts in the change workspace and runs its own admission.

The record for each journey captures the session id, the observed cwd and the
receiving session's admission outcome.

## Anticipated permissions and effects

- **Local Paseo session launches.** These are needed only for the delivery
  smoke check in task 2.3 and for the Human Acceptance journeys. Each launch
  starts a real provider session and may incur paid model usage.
  - **Proposed bounded authorization for execution:** up to five short local
    launches on this Linux host, in this change's workspace or a throwaway
    workspace, using an owner-named pair or the provider default.
  - **Safeguards:** detach or end each session when its check is done.
  - **Stop conditions:** stop on any unexpected repository change or a
    session outside the target workspace.
- **No network downloads, publication, remote hosts or service changes** are
  needed. Pushing or opening a pull request follows the `balanced` policy
  under its own approval.
- **Genuinely consequential decisions remaining for the owner:** the Human
  Acceptance outcome, and any change to the contract relaxation in the specs.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/harness-workspaces.md` | New subsection "Owner-approved session launch" after *Paseo workspace provisioning*: the offer, adapter, platform gate, fallback, and how it differs from provisioning |
| `.openspec-kit/standards/review-and-response.md` (contained-packet dispatch, ~line 286) | Add the registered Paseo reviewer route, the owner-choice requirement and the post-check |
| `.openspec-kit/standards/isolated-agent-profiles.md` | Add Paseo to the supported harness choices for `stage-1-reviewer`, with its read-only limit |
| `.openspec-kit/standards/operations-and-handoffs.md` | One rule: covered handoffs may carry the launch offer; link to harness-workspaces |
| `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-review` skills | One line each that points to the offer, without duplicating the standard |
| `.openspec-kit/distribution.txt` | Include the new bin and lib files if the payload boundary needs explicit entries |
