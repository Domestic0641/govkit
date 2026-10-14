## Context

Today a lifecycle handoff ends with a copyable packet. The owner then creates or
opens a Paseo workspace, starts an agent, chooses a model and pastes the
packet. Several accepted rules require this: provisioning must not launch a
provider (`governed-work`, `change-initiation`); destinations are
"owner-started" and reviews and Execute never launch an agent (`governed-work`
placement, `plan-review`, `change-review`, `change-execution`,
`change-completion`, `change-update`); isolated review never launches agent
CLIs or unregistered adapters (`governed-review`). After this branch merged
current `main` (`24cc0f59`), these rules sit in many small accepted
requirements; the deltas target each one.

These rules keep OSGK from becoming an orchestration system. That concern still
holds. This design adds exactly one owner-approved launch step, fixes where
sessions and workspaces live, and keeps everything else manual.

Source investigation: archived `make-paseo-placement-advisory-and-manual`
(superseded 2026-09-21), `.openspec-kit/standards/harness-workspaces.md`,
`review-and-response.md`, `isolated-agent-profiles.md`,
`.openspec-kit/bin/paseo-workspace.mjs`, `.openspec-kit/lib/governed-workspace.mjs`,
and the public Paseo docs (`paseo.sh/docs/cli`, `/orchestration`, `/mcp`).
Planning observed Paseo 0.8.0 locally; the host now runs 0.11.2, the latest
release at update time. Plan Review Stage 1 was performed externally at
`a70c0724`; its findings F1–F7 and minor items were accepted in Stage 2 and are
folded in here. A later Change Update added the owner's refinements: an
explicit request for a session, or approval of the Initiate meaning, is launch
approval; the Paseo reviewer is the default isolated route; models come from
Pi.

## Goals / Non-Goals

**Goals**

- No extra question when the owner has already asked for a session or approved
  the Initiate meaning; otherwise at most one offer, and "no" keeps today's
  behavior exactly.
- Launches use Pi models the owner chooses (OpenAI subscription, Claude
  through the Pi Claude bridge, OpenRouter).
- One shared, testable launch helper that can be swapped for another harness.
- A launched session starts work from the owner's recorded approval for that
  handoff, after its own placement and admission checks.
- One Paseo project per repository and one workspace per change; launches
  never create workspaces.
- A Paseo-hosted review always runs in a fresh context and is checked for
  repository changes.
- Build and verify against the latest Paseo release (0.11.2 at update time).

**Non-Goals**

- Remote Paseo hosts, Windows launch, Paseo MCP agent tools.
- Launching without an owner approval source, schedulers, registries, monitoring
  loops or persistent session state.
- Delegated execution (`persistent-delegated-change-execute-sessions`).
- Any change to `paseo-workspace.mjs` beyond resolving and passing the single
  project.

## Decisions

### Confirm the latest Paseo first, then verify the CLI surface

Execution starts by confirming that the local Paseo CLI and daemon are the
latest release. The host already runs 0.11.2, the latest at update time; upgrade
through the normal install route only if a newer release has appeared. All later
CLI use, the stub tests' argument vectors and host checks H1–H8 are verified
against the confirmed `--help` output and real `inspect` JSON. The existing
workspace tests must still pass. `harness-workspaces.md` › *Supported
observations and limits* is updated to name the new reviewed version. If the
installed release changes a command the sequence below relies on, follow the installed
CLI and record the difference in this design; return to planning only if the
outcome or a spec cannot be met.

### One harness-neutral adapter helper

A helper script, not an `./osgk` action: `.openspec-kit/bin/session-handoff.mjs`
with code in `.openspec-kit/lib/session-handoff/`. It needs no action-registry
entry, and `.openspec-kit/` is already distributed as a whole.

| Operation | Purpose |
| --- | --- |
| `start` | new session in the resolved workspace, then deliver the packet |
| `send` | deliver a packet to a session this helper started |
| `wait` | wait for a session with a timeout |
| `collect` | return one bounded final result (review only) |
| `detach` | detach a lifecycle session from its launcher |

Every result carries `implementation`, `status` (`launched`, `completed`,
`fallback`, `refused` or `ambiguous`), `reason`, and, for any non-success
result, the complete `manualHandoff`.

- **`manual`** returns the packet as the copyable handoff. It is also what
  every refusal or failure returns.
- **`paseo`** wraps the public CLI only (see the next decision). CLI resolution
  reuses the `PASEO_CLI` → `PATH` rule.

*Rejected:* inline `paseo run` in each skill (duplicated fallback, untestable,
not swappable); Paseo MCP agent tools (outside OSGK's control, split behavior);
an `./osgk` action (needs registry and effects-catalog changes for no benefit).

### Paseo start sequence

Paseo requires a prompt to start, `--workspace` takes an ID, and there is no
`collect` command. The sequence, confirmed against the installed CLI:

1. Resolve the workspace ID (see *One project, one workspace*). Refuse unless
   exactly one matches.
2. `paseo run --background --json --workspace <id> --title "<handoff title>"
   --provider pi [--model …] [--thinking …] [--mode plan for review when
   supported] "<holding prompt>"`, where the holding prompt is: "OSGK
   session-handoff launch. Take no action and reply only `ready`; your task
   arrives in the next message." Never pass `--cwd`, `--new-workspace` or a
   remote host.
3. `paseo wait <id>` with a short timeout. A timeout or ambiguous result is not
   retried: report the ID and return the manual handoff.
4. `paseo inspect <id> --json`; require the canonical cwd to equal the
   workspace. On a mismatch, send nothing.
5. `paseo send <id> --prompt-file <tmp> --no-wait`, then delete the file. The
   file is private and outside the repository; this avoids the ~128 KB
   single-argument limit.
6. Lifecycle sessions: `paseo agent detach <id>` only when `inspect` reports a
   parent agent. Review sessions: wait within the remaining 10-minute ceiling,
   collect one result (command chosen under H1), then stop and archive the
   session.

### One project, one workspace

The project is the one whose path is the primary checkout (the parent of the
Git common directory), named after the repository. The change workspace is the
one in that project whose cwd is the canonical worktree. A shared resolver in
`.openspec-kit/lib/governed-workspace.mjs` is used by both provisioning and the
helper's `start`. Provisioning adds `--project <id>` to its create arguments.

- No project: create it once with `paseo project create`, verify path and name,
  and on an ambiguous result reconcile read-only without retrying (owner
  decision D3).
- More than one project or workspace matches: create and launch nothing,
  report the records, return the manual handoff.

### Approval sources and provider

A launch needs one owner approval source:

- an explicit owner request to start or open a new session for identified work
  (acted on without asking again);
- in Change Initiate, approval of the confirmed planning meaning, which also
  covers provisioning and launching the continuation;
- for isolated review, the reviewer-route rules;
- otherwise, a yes to one offer at the handoff.

A request for independent review that doesn't ask for a session is not a launch
request. Launches use the Paseo `pi` provider unless the owner names another;
the owner may name a model and reasoning level from Pi's model list. Without a
named pair, a lifecycle launch uses Pi's configured default and records the
pair as unspecified. Review always asks, under the `stage-1-reviewer` rules. When asking, the agent may recommend one pair with a short reason based on the task's cognitive demand; only the owner's selection is used.

### Authority is the recorded approval for one handoff

The caller adds a header to the packet:

```
Launch approval: <approval source> ("<owner words>") at <handoff>, for <target> / <authorized entry> at <branch>@<checkpoint> in workspace <id>.
Provider/model/reasoning requested: pi | <provider>, <pair | unspecified>.
This approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.
```

This is the same standing a pasted continuation has today. It is consistent
with `governed-work` › *Session results never activate cross-session
authority*, because the packet preserves the owner's grant verbatim and binds
it to one handoff. The helper reports an identity mismatch; the receiving
Governance decides.

### Covered transitions and where the launch is described

| Transition | Where the launch is described | Operations |
| --- | --- | --- |
| Change Initiate continuation | `osgk-change-initiate`, after a verified helper result | start, detach |
| Isolated Plan/Change Review Stage 1 (default route on a supported host) | `review-and-response.md`, `osgk-plan-review`, `osgk-change-review` | start, wait, collect, end |
| Other lifecycle handoffs (e.g. Plan Review → Execute, Update or Complete transfers) | `operations-and-handoffs.md`, `osgk-change-execute`, `osgk-change-update`, `osgk-change-complete` | start, detach |

If an offer gets no answer, the manual handoff stands. A review session asked
directly for independent review, without a request to start a session, still
gives the manual fresh-session instruction. On Windows, with a remote host or
without Paseo, no launch is made.

### Paseo reviewer: fresh context, wider post-check

On a supported host this is the default isolated route. Review asks the owner
for model and reasoning (unless the plan or current direction supplies them),
offering the models Paseo's `pi` provider reports, including Claude through the
Pi Claude bridge. The Pi `osgk_isolated_review` adapter stays available when the
owner chooses it; neither route replaces the other silently. This also avoids
that adapter's fixed `openai-codex` provider when the owner wants Claude. The
owner accepted that this route guarantees a fresh context, not tool
isolation. It always starts a new session, sends only the frozen packet,
requests plan or read-only mode where the provider supports it, and is labeled
`paseo-session: fresh context; not tool-contained`. Its model and reasoning
follow the `stage-1-reviewer` selection rules.

The post-check is the only mutation guard. Before dispatch and after
collection, snapshot HEAD, all refs including stash, the index, the working
tree including untracked and ignored files, the worktree list and the shared
Git config. Any difference rejects the result, except paths on a fixed
versioned harness-residue allowlist (initially `.pi/git/`, confirmed under H8).
The record states that pushes and writes outside the repository cannot be
detected.

### Minimum sufficiency

- **Outcome baseline:** launch for Initiate only. Reviews and general handoffs
  are kept because the owner named them; placement, the latest-version rule,
  the approval sources and the default reviewer route were added by explicit
  owner decision.
- **Plan baseline:** inline `paseo run` calls; rejected above.
- **Removed:** remote hosts, agent tools, Windows, launching without approval,
  delegated execution, the `./osgk` action.
- **Retained complexity:** `wait`/`collect` (review only); the cwd check and
  post-check (named risks); file delivery (argument limit); the resolver (the
  owner's placement rule).

## Risks / Trade-offs

- **A Paseo release changes CLI behavior.** Mitigation: verify the surface first
  (task 1.1) and keep workspace tests green.
- **Launched session cwd differs from the workspace.** Mitigation: inspect
  before sending; the receiver runs `--verify-session`.
- **A packet's identity doesn't match where it lands.** Mitigation: the
  approval doesn't apply and the receiver asks the owner.
- **A reviewer mutates the repository.** Mitigation: the wider post-check.
  Remote effects remain undetectable and are disclosed.
- **Duplicate Paseo records.** Mitigation: stop with a manual handoff; no
  merge or delete.
- **Overlap with `improve-governance-confirmation-performance-and-errors`.**
  Resolved: integrated into `main` and merged here; deltas rebuilt on its text.
- **Treating a session request as approval launches something unintended.**
  Mitigation: the request must name or clearly identify the work; the receiver
  still runs placement and admission and asks on any mismatch.
- **Roadmap drift.** Accepted by the owner, twice.

## Migration Plan

Confirm Paseo is current locally. Existing manual handoffs are unchanged, and
launches happen only on Linux with a local Paseo host. Existing workspaces are reused;
provisioning now passes the project explicitly. Rollback is removing the
helper and guidance lines and reverting the resolver.

## Evidence and Acceptance Plan

**Automated evidence** (cheap unit tests with a stub `PASEO_CLI`; no testing
guide is needed). Each case is written with the increment it proves; test
internals are the executor's choice.
- Helper contract and the manual implementation.
- Placement: one match, missing project (one create), duplicate projects,
  duplicate workspaces, reuse; `start` never passes `--cwd` or
  `--new-workspace`.
- Paseo sequence: the start/wait/inspect/send order; the packet goes by file;
  a packet over 128 KB arrives intact; review dispatch always starts with
  `run` and never sends to an existing ID.
- Refusals: non-Linux, remote host, missing CLI, cwd mismatch, start timeout
  (single start call), failed send, identity mismatch reported.
- Post-check: unchanged admitted; commit, staged change, modified tracked
  file, new untracked file, new branch, new stash entry, modified ignored file
  each rejected; allowlisted residue admitted.
- Existing `tests/governed-workspace.test.mjs` passes, updated only for
  `--project`; `tests/pi-isolated-review.test.mjs` passes unchanged.

**Human Acceptance** (Linux, local current Paseo; performed in Change Review,
not tracked in `tasks.md`):
1. Initiate launched into a new workspace straight from the owner's approval of
   the planning meaning, with no separate launch question: the session passes
   `--verify-session` and establishes its frame from the approval without
   asking again.
2. One Paseo-hosted review, selected by default after the owner names a Pi
   model (for example Claude through the Pi Claude bridge), returns its
   result; `inspect` shows a newly created session and the post-check passes.
3. One Plan Review → Execute launch: Execute establishes its frame from the
   approval and runs its own admission.
4. Before and after one provisioning and one launch, `paseo project ls` and
   `paseo workspace ls` show no new project and at most the one new change
   workspace.

## Anticipated permissions and effects

- **Paseo upgrade** on this host (task 1.1), only if a release newer than
  0.11.2 exists: a package download and a daemon restart. Approved in
  principle by the owner ("upgrade paseo as part of this change"); confirm
  before running it, and stop if it fails or a running session would be lost
  without warning.
- **Local Paseo session launches** for task 3.3 and Human Acceptance: real
  provider sessions that may incur paid model usage. Proposed bounded
  authorization for execution: up to five short local launches on this host
  in this change's workspace on the `pi` provider, using an owner-named pair
  or Pi's default; detach or end each when done; stop on any unexpected repository
  change or wrong workspace.
- **Project creation:** at most one `paseo project create`, only if this
  repository has no project on this host.
- **No publication** beyond the `balanced` policy under its own approval.
- **Owner decisions remaining:** Human Acceptance, and any change to the
  contract relaxations in the specs.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/harness-workspaces.md` | New subsection "Owner-approved session launch" after *Paseo workspace provisioning* (approval sources, `pi` provider and model choice, helper, platform gate, fallback, authority header); the one-project/one-workspace rule, linked from *Workspace naming and duplicate primary records*; reviewed CLI version in *Supported observations and limits* |
| `.openspec-kit/standards/review-and-response.md` (*Freeze a contained packet*) | The Paseo reviewer as the default isolated route, the owner's model choice, fresh-context label and post-check |
| `.openspec-kit/standards/isolated-agent-profiles.md` | "Paseo reviewer route" subsection: supported provider/model/thinking IDs from the installed inventory, observed actuals via `inspect`, the isolation label and limits, plan mode |
| `.openspec-kit/standards/operations-and-handoffs.md` | One rule: covered handoffs launch on an owner approval source; link to harness-workspaces |
| `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-review`, `osgk-change-execute`, `osgk-change-update`, `osgk-change-complete` skills | One pointer line each, replacing "never launch" wording with the approved-launch exception |
