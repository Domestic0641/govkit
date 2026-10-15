## Context

Today a lifecycle handoff ends with a copyable packet. The owner then creates or
opens a Paseo workspace, starts an agent, chooses a model and pastes the
packet. Several accepted rules require this: provisioning must not launch a
provider (`governed-work`, `change-initiation`); destinations are
"owner-started" and reviews and Execute never launch an agent (`governed-work`
placement, `plan-review`, `change-review`, `change-execution`,
`change-completion`, `change-update`); isolated review never launches agent
CLIs or unregistered adapters, and its only automatic mechanism is the Pi
`osgk_isolated_review` adapter (`governed-review`, `openspec-runtime-integration`). After this branch merged
current `main` (`24cc0f59`, then `7f755e54` with `origin/main` `a7e9eb33`), these rules sit in many small accepted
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
Pi. A second Plan Review round (Round 2) narrowed launches to change-lifecycle
handoffs, made the local reviewer a contained Paseo profile (`pi-reviewer`),
let the owner choose only local or external review, and removed the Pi
isolated-review adapter.

The approved execution correction qualifies `origin/main` at `fdd14fab` as the
next integration base. That base adds strict projected-spec validation at
completion and archive rehearsal in every Plan Review round. Task 0.1 preserves
both requirements and the launch-pointer change when Execute integrates main;
Change Update itself does not merge implementation files. A rehearsal merge
conflict is reported, not a Plan Review defect; strict-validation, archive and
whitespace failures remain defects. Completion still stops on a rehearsal
conflict. No delta in this change replaces either new upstream requirement.

H9 is retired by an owner Stage 2 decision (option B). The wrapper probe
showed every profile flag reaches Pi unchanged and in order, and that Paseo
appends its own session-integration extension (no tools, no MCP servers, no
instructions). The owner allowed that extension and chose configured read-only
access plus the repository post-check instead of proven containment: no
per-host probe record, no version or bridge-digest matching, and no further
probe launches. The local reviewer is not an operating-system sandbox.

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
- A local isolated reviewer runs in a fresh, contained (read-only tools, no web, no
  project instructions). It loads only the verified Claude bridge extension and
  is checked for repository changes.
- One local reviewer mechanism: the Pi isolated-review adapter is removed.
- Build and verify against the latest Paseo release (0.11.2 at update time).

**Non-Goals**

- Remote Paseo hosts, Windows launch, Paseo MCP agent tools.
- Launches for Roadmap Develop or Improvement Capture.
- Contained profiles for other workers (explorers, execution workers); a later
  change may add them on the same pattern.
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
CLI use, the stub tests' argument vectors and host checks H1–H10 (see *Host checks*) are verified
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
| `wait` | wait for a session with a timeout |
| `collect` | return one bounded final result (review only) |
| `end` | stop and archive a review session |
| `detach` | detach a lifecycle session from its launcher |

The Paseo implementation exposes only `start`: a review start composes wait,
collect and end, and a lifecycle start composes detach, always for the session
that call started. Separate Paseo `wait`, `collect`, `end` and `detach` calls
are refused, so the helper never addresses a session it did not start (owner
decision on Change Review finding F4). `manual` returns the copyable handoff
for every operation.

Every isolated Stage 1 packet begins with the shared Stage 1 contract, read at
dispatch from `review-and-response.md` (*Stage 1 — inspect and challenge* to the
next level-2 heading). `review.mjs` inserts it for the local route; the external
packet carries the same text. After it comes a review identity block the
helper builds from structured fields, then owner feedback to assess, verbatim
under *Feedback to assess*, when there is some. Nothing else is added: no
presiding-agent focus, claim map, summary or return format (owner direction
after Human Acceptance: the first Stage 1 packet's own checklist displaced the
contract). The result must contain findings and a *Limitations* section inside
the result markers.

A lifecycle launch packet only routes the session: the approval header, then
`Invoke <skill> for target <name>.` The receiving Governance and skill take
scope, tasks and procedure from the repository, so a restated plan cannot
conflict with them. Change Initiate instead references its source session (Paseo agent ID,
Pi session ID and file, read by the helper from `PASEO_AGENT_ID` and
`OSGK_PI_ACTION_CONTEXT`), because the confirmed meaning and the discovery
behind it exist only there. A copied summary lost that discovery in Human
Acceptance launch 6. The owner chose the reference over a new handoff
contract; rigorous handoff packets belong to the later CLI roadmap. After a
successful launch the source ends with a short launch report, not the
copyable continuation, and provisioning always titles the workspace with its
branch (HA-P5, HA-P6). Work transitions inside a stage use the same
launcher with the owner-approved task text verbatim and a header saying they
are not lifecycle handoffs; direct Paseo starts are forbidden (HA-P11). Owner
feedback may follow verbatim. The helper composes the packet from request
fields and refuses free caller text.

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
   --provider pi|pi-reviewer [--model …] [--thinking …] "<holding prompt>"`, where the holding prompt is: "OSGK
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
   collect one result (command chosen under H1), then end the session (stop
   and archive).

### Host checks

Task 1.1 confirms each check against the installed Paseo and records any
difference here.

| Check | What is confirmed |
| --- | --- |
| H1 | The command that collects a finished session's final message (`logs` or `inspect`) and its bounded output |
| H2 | `run` flags used above; the `pi` provider exposes no modes, so no `--mode` is passed |
| H3 | `wait` timeout behavior and exit codes |
| H4 | `inspect --json` reports the session cwd and parent agent |
| H5 | `send --prompt-file` delivers a packet over 128 KB intact |
| H6 | `agent detach`, `stop` and `archive` behave as the sequence assumes |
| H7 | Project and workspace listing fields used by the resolver |
| H8 | The harness-residue allowlist for the post-check, initially `.pi/git/` |
| H9 | Retired (owner option B). The one wrapper observation is kept as evidence: profile flags reach Pi unchanged after Paseo's arguments, and Paseo appends its session-integration extension |
| H10 | The explicit verified Claude bridge restores its models in `pi-reviewer`; compare inventories and confirm the owner-selected pair. Other non-allowlisted extension models may remain absent and are not promised |

**Host check results (task 1.1, Paseo 0.11.2, Pi 1.2.0).** H1–H4 and H6–H7:
confirmed from CLI help and the task 3.3 smoke session (`inspect --json` cwd and
parent, logs, detach/stop/archive, workspace listing). H5 (over 128 KB send) and
H3 timeout exit codes were not exercised live; the helper's stub-CLI tests cover
them. H8: `.pi/git/` confirmed as the only harness residue. H9: retired (owner
option B); the wrapper observation is kept. H10: `pi-reviewer` lists 25 models,
14 from the Claude bridge, including the owner-selected GPT-6.1 Sol.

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

- an explicit owner request to start or open a new session for identified
  change-lifecycle work (acted on without asking again);
- in Change Initiate, approval of the confirmed planning meaning, which also
  covers provisioning and launching the continuation;
- for isolated review, the owner's local-or-external choice;
- otherwise, a yes to one offer at the handoff.

A request for independent review that doesn't ask for a session is not a launch
request. Launches use the Paseo `pi` provider unless the owner names another;
the owner may name a model and reasoning level from Pi's model list. The source
session always asks for the pair before a lifecycle or work launch; the helper
refuses a launch without both (`model-choice-required`), so it never falls back
to Pi's configured default. Automatic selection is deferred to a later phase.
Lifecycle launches never use the `pi-reviewer` profile. When asking, the agent
recommends one pair with a short reason based on the task's cognitive demand and
lists other options; only the owner's selection is used.

### Authority is the recorded approval for one handoff

The caller adds a header to the packet:

```
Launch approval: <approval source> ("<owner words>") at <handoff>, for change <name> (submit `--target <name>`) / <authorized entry> at <branch>@<checkpoint> in workspace <id>.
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
| Change Initiate continuation | `osgk-change-initiate`, after a verified helper result, only when the current session does not already pass `--verify-session` (HA-P14) | start, detach |
| Isolated Plan/Change Review Stage 1, local reviewer (`pi-reviewer`) | `review-and-response.md`, `osgk-plan-review`, `osgk-change-review` | start, wait, collect, end |
| Other change-lifecycle handoffs into the change workspace (Plan Review → Execute, Update or Complete transfers) | `operations-and-handoffs.md`, `osgk-change-execute`, `osgk-change-update`, `osgk-change-complete` | start, detach |

Roadmap Develop and Improvement Capture handoffs stay manual: they manage
their own placement and accepted rules forbid agent launches there. If an
offer gets no answer, the manual handoff stands. A review session asked
directly for independent review, without a request to start a session, still
gives the manual fresh-session instruction. On Windows, with a remote host or
without Paseo, no launch is made.

### Local reviewer: contained profile, owner chooses local or external

Review Preflight alone decides whether Stage 1 is isolated, using the existing
coverage and rigor rules. When it is, and neither the plan nor current
Direction answers, the agent asks one question: *"This review needs an
isolated reviewer. Do you want a local reviewer (I recommend <pair>, because
<reason>; or <other pairs>) or an external reviewer?"* There is no default
between them. The plan field is `Isolated Stage 1 reviewer: local,
<provider>/<model>, reasoning <level>` or `Isolated Stage 1 reviewer: external`.

- **Local** always uses the contained `pi-reviewer` Paseo session; the owner
  never chooses the mechanism.
- **External** uses the External Advisory handoff.
- **Local unavailable** (not Pi on a Linux local Paseo host, including native
  Codex, which is no longer supported for local review; profile or bridge missing or
  different; pair unavailable; start/wait/collect failure; post-check failure):
  no partial result; the external-reviewer handoff is returned with the reason.
  If that needs a push, the agent asks the owner first; a "local" answer does
  not authorize publication.

### Contained reviewer profile

`pi-reviewer` is a Paseo custom provider (`paseo.sh/docs/custom-providers`) in
the host's `~/.paseo/config.json`:

```json
"pi-reviewer": {
  "extends": "pi",
  "label": "Pi (OSGK reviewer, read-only)",
  "command": ["<pi binary>",
              "--no-extensions", "--extension", "<verified absolute Claude bridge entry>",
              "--no-skills", "--no-prompt-templates",
              "--no-context-files", "--no-mcp", "--no-themes",
              "--tools", "read,grep,find,ls"],
  "paseoTools": { "enabled": false }
}
```

The owner installs it (a user settings change); OSGK documents the snippet in
`isolated-agent-profiles.md`, checks before every dispatch that the profile's
command has exactly these flags and the single allowlisted bridge entry.
`paseoTools` is disabled (custom profiles don't
inherit that setting from `extends`), there is no `env`, and the binary is the
`pi` provider's Pi. It never edits Paseo configuration. Paseo appends its own
launch arguments and its session-integration extension; these were observed
once and are accepted. The guarantee is configured read-only access plus the
post-check, not a proven sandbox. Pi itself
removes write tools, web, `AGENTS.md` and skills; extension discovery is disabled
and only the explicitly verified Claude bridge is loaded, so the reviewer
starts no Governance setup. Records label it `paseo-session: contained
(pi-reviewer)`. Only isolated review uses it; other contained worker profiles
are a possible later change.

### Claude bridge allowlist exception

Keep `--no-extensions`: it disables automatic discovery. Use exactly one
explicit `--extension` argument for the already-installed, verified Claude
bridge entry. Paseo's own appended session-integration extension is also
accepted (owner option B). The allowlist is not a wildcard or an extensible
worker registry. Other extensions named in the profile, extra explicit entries
or a missing bridge entry refuse dispatch. Hosts without the verified bridge do not silently substitute another
profile or drop Claude support; they use the external-reviewer fallback.

The bridge's provider registration, hooks, optional tools and configuration
were inspected once (task 1.1 evidence). No per-dispatch identity or digest
check is required.

An extension has the process's operating-system permissions. The allowlist
qualifies trusted code; it does not provide an operating-system sandbox. The
repository post-check still cannot detect external writes or pushes. Record
these limits and retain the existing immediate containment-failure stop.
No bridge install, upgrade, global configuration change or new extension is
authorized by this exception. Ordinary Pi remains unchanged.

The post-check is a second guard behind the profile. Before dispatch and after
collection, snapshot HEAD, all refs including stash, the index, the working
tree including untracked and ignored files, the worktree list and the shared
Git config. Any difference rejects the result, except paths on a fixed
versioned harness-residue allowlist (initially `.pi/git/`, confirmed under H8).
The record states that pushes and writes outside the repository cannot be
detected.

No per-host probe record is kept. Dispatch checks only the profile command,
`paseoTools`, `env` and the bridge entry path against the snippet.

### No Pi protocol file

`.openspec-kit/config/pi-isolated-review-protocol.json` is deleted, not
renamed. Its review fields (`provider`, `profiles`) leave with the adapter, and
its other fields duplicate checks that already exist in code:

- the extension checks that it was loaded from the project's own bundled
  source (`realpath` comparison), which also makes a copy from another release
  fail closed;
- the minimum Pi version lives in `.openspec-kit/lib/pi-version.mjs` and is
  checked by the extension, preflight and release bundle;
- `extension.entry`/`source` are fixed paths and `kitVersion` is informational.

The extension, `pi-bundled-source.mjs`, the preflight, the updater (which
removes the old managed file on upgrade) and the release bundle stop reading it
in one step. Rejected: renaming it to `pi-extension-protocol.json` (one more
file to keep in step for no check that code doesn't already make).

Reference closure distinguishes live adapter support from historical migration
information. The 5.1.5 search admits only the three named test paths and the one
older-updater migration note in `.openspec-kit/docs/pi-integration-agent.md`.
Inspect matching lines, not just filenames; additional adapter mentions in that
documentation path are not allowlisted. Keep 5.2's note and all absence/removal
assertions. This changes the contradictory check, not the removal outcome.

### Minimum sufficiency

- **Outcome baseline:** launch for Initiate only. Reviews and general handoffs
  are kept because the owner named them; placement, the latest-version rule,
  the approval sources, the contained reviewer profile and the adapter
  removal were added by explicit
  owner decision.
- **Plan baseline:** inline `paseo run` calls; rejected above.
- **Removed:** remote hosts, agent tools, Windows, launching without approval,
  delegated execution, the `./osgk` action.
- **Removed by Round 2:** the Pi isolated-review adapter, so one local reviewer
  mechanism remains.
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
- **A reviewer mutates the repository.** Mitigation: the `pi-reviewer` tool
  allowlist, then the wider post-check.
- **Paseo adds arguments that undo the profile's flags.** Observed once: flags
  survive. Residual risk after Paseo upgrades is accepted; the post-check remains.
- **Removing the adapter breaks Governance context delivery.** Mitigation:
  extension tests on Linux and the Windows checks in task 5.3.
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
helper and guidance lines and reverting the resolver; restoring the Pi adapter
would need its own change. Owners install the `pi-reviewer` profile per host;
without it, isolated review goes to the external reviewer.

## Evidence and Acceptance Plan

**Automated evidence** (cheap unit tests with a stub `PASEO_CLI`). Use and
update the testing guide `docs/testing.md` and the inventory
`scripts/test-inventory.mjs`: `tests/session-handoff.test.mjs` joins the fast
tier with a new `session-handoff` row; the `pi-isolated-review` entry and row
become `pi-extension`; the `governed-workspace` row gains the resolver and
duplicate-record cases. Each case is written with the increment it proves; test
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
  `--project`.
- Local reviewer: profile check (missing, different flags, correct), external
  choice starts nothing, unavailable local routes to external.
- Adapter removal: the extension registers no `osgk_isolated_review` tool and
  Governance context still arrives; release-bundle and distribution tests pass.

**Human Acceptance** (Linux, local current Paseo; performed in Change Review,
not tracked in `tasks.md`):
1. Initiate launched into a new workspace straight from the owner's approval of
   the planning meaning, with no separate launch question: the session passes
   `--verify-session` and establishes its frame from the approval without
   asking again.
2. One isolated review where the owner chooses "local" and a Pi model (for
   example Claude through the Pi Claude bridge) returns its result; `inspect`
   shows a newly created session on `pi-reviewer` and the post-check passes.
3. One Plan Review → Execute launch: Execute establishes its frame from the
   approval and runs its own admission.
4. Before and after one provisioning and one launch, `paseo project ls` and
   `paseo workspace ls` show no new project and at most the one new change
   workspace.
5. Initiate started in an already-qualified change workspace session continues to scaffold in that session with no launch or restart (HA-P14).

## Anticipated permissions and effects

Change Execute requests every effect below once, together, at entry, as one
bounded envelope. Tasks reference this envelope and do not ask again; a task
whose effect was not granted is blocked and records that condition in
`evidence.md`, and independent tasks continue.

- **Paseo upgrade** on this host (task 1.1), only if a release newer than
  0.11.2 exists: a package download and a daemon restart. Approved in
  principle by the owner ("upgrade paseo as part of this change"); confirm
  before running it, and stop if it fails or a running session would be lost
  without warning.
- **Local Paseo session launches** for task 3.3 and Human Acceptance: real
  provider sessions that may incur paid model usage. Proposed bounded
  authorization for execution: up to seven short local launches on this host
  in this change's workspace on the `pi` or `pi-reviewer` provider (three used, including
  the retired H9 probes), using an owner-named pair
  or Pi's default; detach or end each when done; stop on any unexpected repository
  change or wrong workspace.
- **`pi-reviewer` profile installation** on this host (task 1.1): a user
  settings change.
- **Windows checks** (task 5.3): one read-only run per host on `rdp` and
  `work-laptop`, staged only through `~/.cache/paseo-windows/<server>/in` and
  `/out`, with no settings change. An offline host is recorded as not done
  and blocks no other task.
- **Project creation:** at most one `paseo project create`, only if this
  repository has no project on this host.
- **Recovery terms** (shared [recovery standard](../../../../.openspec-kit/standards/recovery.md)).
  Every launch and retry counts within the seven-launch cap; when the cap is
  exhausted, stop and ask. Before retrying a launch, run the fast checks first
  (`paseo provider` listing, profile JSON validation). Each retry needs a
  known cause; the shared stops apply.
  - *H9 probe:* retired by owner option B; no further probe launches.
  - *Paseo upgrade:* up to 2 additional attempts for known-cause install
    errors; stop before a restart that would interrupt a running session.
  - *Smoke check and Human Acceptance launches:* hold fixed the workspace ID,
    the provider, and no `--cwd` or `--new-workspace`. Up to 2 additional
    attempts each; 15 minutes per sequence.
  - *Windows checks:* hold fixed read-only use, the staging paths and no
    settings change. Up to 2 additional attempts per host; 30 minutes per
    host. Never re-run a `pending` or `uncertain` command.
  - *Linux Pi check:* up to 2 additional attempts; 15 minutes.
- **No publication** beyond the `balanced` policy under its own approval.
- **Owner decisions remaining:** Human Acceptance, and any change to the
  contract relaxations in the specs.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/harness-workspaces.md` | New subsection "Owner-approved session launch" after *Paseo workspace provisioning* (approval sources, `pi` provider and model choice, helper, platform gate, fallback, authority header); the one-project/one-workspace rule, linked from *Workspace naming and duplicate primary records*; reviewed CLI version in *Supported observations and limits* |
| `.openspec-kit/standards/review-and-response.md` (*Freeze a contained packet*) | Preflight decides isolation; the local-or-external question with one recommended pair and options; the contained label, post-check and external fallback; an owner-requested review session presides; every isolated packet begins with the Stage 1 contract, and additions cannot replace it |
| `.openspec-kit/standards/isolated-agent-profiles.md` | The Pi adapter section is replaced by "Local reviewer profile": the `pi-reviewer` snippet, Claude bridge and Paseo-integration exceptions and profile checks, no probe procedure or probe record, model IDs from the installed inventory, observed actuals via `inspect`, the isolation label, and the plan field for local or external |
| `.openspec-kit/standards/operations-and-handoffs.md` | One rule: covered change-lifecycle handoffs launch on an owner approval source, with one recommended pair when asking; roadmap and improvement handoffs stay manual; link to harness-workspaces |
| `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-review`, `osgk-change-execute`, `osgk-change-update`, `osgk-change-complete` skills | One pointer line each, replacing "never launch" wording with the approved-launch exception |
| `.agents/skills/osgk-roadmap-develop/SKILL.md` (step 3) | Isolated roadmap Stage 1 returns the frozen packet for manual or External Advisory review; the active-harness mechanism sentence is removed |
| `.openspec-kit/docs/pi-integration-agent.md` (upgrade note) | Upgrading from a release that shipped `pi-isolated-review-protocol.json` with the older updater reports `compatible-osgk-protocol-unavailable` once; rerun `pi-compatibility-preflight` after the upgrade to get the current result |
| `.openspec-kit/pi/package/README.md`, `.openspec-kit/docs/pi-integration-agent.md`, `.openspec-kit/docs/openspec-integration.md`, `README.md`, `docs/testing.md` | Remove the isolated-review adapter, the protocol file and Codex local review; keep Governance context delivery and extension qualification |
