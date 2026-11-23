# Harness workspaces

Keep each change in its canonical workspace. Verify placement before editing,
resolve the configured model and approval before launching, and stop rather
than retry an uncertain operation. The procedures below define each check.

This standard owns the optional workspace adapter between governed Git lineage
and Paseo. Git placement remains authoritative. Paseo supplies a visible
workspace and owns its managed worktree; it does not decide whether governed
mutation is allowed.

## Classify target placement

After Governance acquires a target, classify its Git location before lifecycle
mutation. Qualified supporting direct or standalone documentation work belongs
on the qualified default/main branch. Roadmap work uses the narrowly qualified
isolated exception below, not the active change workspace. An existing
change belongs on `change/<identity>` in its exact registered worktree. Change
Initiate owns the existing route for creating a new change branch and
workspace. For change lifecycle work, if current and required placement differ, report both and use only
an already qualified handoff or stop. The frame never stores placement.

This classification does not decide a universal improvement branch or move an
agent between workspaces. The separate placement foundation owns improvement
topology, generalized Paseo movement, default return, duplicate worktree
handling, and cross-workspace reconstruction.

## Isolated roadmap workspace

For an exact strategic request from any working context:

1. Qualify the canonical repository/common directory and freshly verified
   published default checkpoint B through Operations. Record source worktree,
   branch, checkpoint, dirt and session to preserve.
2. Qualify one `roadmap/<identity>` branch in one unique isolated registered
   worktree, derived from B, for the selected collection and necessary approved
   links, plus only the confirmed roadmap plan's enumerated packet effects
   under [planning dispositions](improvement-proposals.md#disposition-packets-used-in-planning).
   In approved scope and the review packet, enumerate each full-use active
   source, intact archive destination, disposition and roadmap reference, or
   each partial-use rewritten remainder path. Preserve unique source, slug and
   collision checks, destination absence, intact bytes, exact source removal
   and link closure where applicable. A branch name grants no packet permission;
   exclude unrelated improvement/change files.
   Inspect branch/base/tip/history, ownership, occupancy and active
   operations. Reuse an exact destination only after reconciling these facts;
   ambiguous/colliding destinations stop without suffixes or metadata repair.
3. Admit Roadmap Develop only after actual destination qualification. Preliminary
   Governance default-branch placement evidence is informational and is
   superseded by this exception, not by a branch name alone. Its display leaves
   checkout admission to the receiving workflow. Wrong or unqualified placement
   still stops; change mutation never qualifies on a roadmap branch.
4. Preserve the active change's branch/files/dirt/checkpoint/session. Native Git
   staging may use an exactly authorized isolated worktree. Do not repurpose the
   change-only Paseo helper, presume automatic provider movement or launch an
   agent. The current session may write to the qualified roadmap worktree by
   running commands with that worktree as their working directory; it need not
   be restarted there.
5. If the installed host cannot safely create/enter that destination, return one
   owner-started handoff: qualified repository/source to preserve, exact strategic
   request/authority, B, eligible destination branch/path, ownership/creation
   limitations, fresh Governance/Git/actual-session checks, and return to the
   original unchanged change. Supply a runnable creation command only after
   installed public syntax and route postconditions are verified; otherwise
   state the exact missing capability. No new roadmap helper is required.

Only an owner-started fresh session under step 5 must have its actual startup
cwd and `PASEO_AGENT_CWD` identify the separately qualified roadmap workspace.
Otherwise the current session operates there by command working directory, except that governance commands run from the root of the checkout where the session started.
Existing change provisioning remains unchanged. Once the destination qualifies,
Roadmap Develop confirms strategy, authors, checkpoints and reviews normally;
default publication is a separate authorized effect.

## Paseo workspace provisioning

Keep the repository's primary checkout on its real default branch. Its
user-visible Paseo title is `default`; the title never changes Git branch
identity. Each governed change uses the canonical branch
`change/<change-name>` and the exact workspace title `change/<change-name>`.

### One project, one change workspace

#### Resolve project membership

On each host, resolve public inventory to one project named after the
repository, at its primary checkout (parent of the Git common directory).
Before provisioning or launching, verify workspace membership and canonical
cwd equal to the registered change worktree. Provision with
`--project <project-id>`; launches reuse the workspace ID, never create one.

If missing, create the project once with approved `paseo project create
<primary-checkout> --json`; verify path and name. Failure or ambiguity permits
read-only reconciliation, never another create. Duplicate projects/workspaces
stop creation and launch: report records and return the manual handoff; do not
merge, delete or archive them. Primary-title/archive rules remain separate.
Enforcement is local Linux only; elsewhere these rules remain guidance.

#### Select the provisioning route

Before provisioning, Operations establishes the repository, canonical branch
and checkpoint, registered worktrees, and absence of conflicting occupancy.

| Observed state | Permitted route |
| --- | --- |
| Exact existing workspace | Reuse it; no comparison-base gate. |
| Branch absent | Require absent target path and qualified local default ref equal to checkpoint; create once with branch-off below. |
| Branch at checkpoint, unoccupied | Create with checkout-branch and no base argument. |
| Branch in one registered non-Paseo checkout, no reusable workspace | No attachment or second checkout; preserve history and ownership, continue natively or report the Paseo-bound limitation. |

Never delete or recreate an existing checkout, accept a suffix, or repair
comparison metadata.

For an absent branch, invoke Paseo's public interface once:

```sh
paseo workspace create --json \
  --path <repository> --project <project-id> \
  --isolation worktree --mode branch-off \
  --base refs/heads/<qualified-default> \
  --new-branch change/<change-name> \
  --worktree-slug <change-name> \
  --title change/<change-name>
```

For an existing unoccupied branch, use the same repository, slug, and title
with `--mode checkout-branch --branch change/<change-name>` and no `--base`.
An already-checked-out foreign branch has no automatic Paseo creation route.
Existing-branch checkout success requires exact identity and checkpoint, but
comparison metadata may be inaccurate or unavailable; report that limitation
and use Git for exact history and diffs.

#### Run and verify the transition

Resolve a non-empty absolute `PASEO_CLI` first; otherwise resolve `paseo` on
`PATH`. Invoke Windows `.cmd` launchers through the native command processor
and Linux executables directly. The helper
`.openspec-kit/bin/paseo-workspace.mjs` exposes the structured precheck and
optional one-shot operation.

For a Paseo-hosted new change, Change Initiate first runs the helper's
read-only `--verify-session` on the current session. On `ready-for-scaffold`
that session is already the destination and continues to scaffold without
provisioning, a launch or a restart. Otherwise Change Initiate invokes that
helper as the one source transition. The helper verifies that the canonical branch is absent and
that the qualified local default ref still equals the authorized checkpoint.
With `--apply`, Paseo creates the branch and managed worktree together from
that ref; without `--apply`, the helper never creates or moves a ref. Native
initiation continues through Operations without requiring Paseo. The source
session never substitutes direct
`git worktree add`, destination scaffolding, or provider launch for this
transition. Provisioning ends with the exact copyable continuation, one eligible
manual command, or a stop; a separate approved launch may deliver the continuation
under [Owner-approved session launch](#owner-approved-session-launch).

A non-governed caller may pass `--branch-prefix <segment>` to provision
`<segment>/<change>`; governed workflows never pass it, and `change/` remains
the default.

The helper reports read-only Pi trust coverage as `result.piTrust` after
`--apply` has resolved the worktree and on every destination
`--verify-session`; trust never changes placement status. Handle that result as
follows:

- For `no-saved-decision` after provisioning, tell the owner once during that
  provisioning run that no saved decision covers the worktree. Name
  `piTrust.suggestedFolder`. Explain that the choice must be made when the
  destination session starts: Pi offers the destination folder or its immediate
  parent, and choosing **Trust parent folder** covers later worktrees there.
- For `declined`, report the saved decline without asking again. For `unknown`,
  report that Pi trust could not be checked, also without asking again.
- Do not block the handoff or launch on any trust status. Destination
  `--verify-session` reports the status again; if the extension does not load,
  confirmation reports the corresponding recovery instruction.
- Never write `trust.json` or grant Pi trust on the owner's behalf.

At every change lifecycle mutation boundary, transfer precedes mutation placement for
a Paseo-bound agent outside the canonical workspace. After Operations qualifies
the exact repository, branch and checkpoint, do not create or adopt a generic
Git worktree merely to satisfy placement. Provision only an eligible route or
reuse the exact workspace and return the destination handoff. Launch only under
[Owner-approved session launch](#owner-approved-session-launch), then stop. For an
occupied foreign checkout, retain the native route and report the Paseo-bound
limitation instead. Native non-Paseo entry continues through Operations' generic
worktree mechanics. Creating and using a qualified isolated roadmap worktree is
the roadmap lane, not a substitute for change placement.

The destination, started manually or through an approved launch, invokes the helper with `--verify-session`. Its
actual startup cwd and canonical `PASEO_AGENT_CWD` must equal the exact governed
worktree in addition to generic Git placement. A command-specific cwd is
insufficient. This read-only check makes no Paseo CLI or daemon call. Any
separate launch follows [Owner-approved session launch](#owner-approved-session-launch).

After the one create call, reconcile inventory and registered Git worktrees
read-only for at most 120 seconds. Success requires one workspace whose
worktree has the canonical branch and checkpoint. New-branch branch-off also
requires read-only observation of the qualified default's display name and
exact local ref in Paseo metadata; existing-branch checkout does not. Malformed, redirected, unsupported, or mismatching required metadata makes
new-branch creation unsuccessful without repair or cleanup. A failure or timeout may have succeeded
remotely, so it is `unresolved`, never an instruction to retry.

#### Return a manual continuation

If automation made no create call and a fresh precheck proves absence and
route-specific eligibility—absent branch/path/workspace with default ref at
the checkpoint, or existing unoccupied branch at the checkpoint without a
workspace—return one copyable platform-specific command for one owner-run
attempt. Bind the launcher, repository, branch, checkpoint, slug, title, JSON
request, and expected postconditions. After an unresolved automatic or manual
attempt, return the command only as recovery context and keep it ineligible
until later facts clear the ambiguity and still prove absence. Never fabricate
a command when the launcher or supported syntax cannot be established.

Verify manual creation with the same route-specific syntax and postconditions;
existing-branch checkout omits base selection, and attachment is unavailable.
Provisioning then ends: it never launches, selects a model or waits for an
agent. Without an approved supported launch, tell the owner to open the exact
workspace and start there. In that response, supply the complete copyable
continuation: lifecycle action, repository, change, canonical branch, exact
checkpoint, workspace/path, authority, unresolved evidence, and fresh generic
and actual-session placement checks before mutation. Never defer it.

## Model roles

Use a configured role when no explicit owner, controlling-plan or Direction
choice applies. An explicit owner-named model/reasoning pair or external choice
wins over the setting below. An owner-named pair needs both a model and a
reasoning level: if the owner names only a model, ask for the level instead of
taking it from a profile. Never use a provider default or substitute another
pair.

### Configure and resolve a role

Resolve the pair from these layers, highest priority first:

1. A model and reasoning level the owner names in chat, such as "execute with X
   at low". It covers that launch only.
2. A change overlay, `openspec/changes/<change>/model-roles.yaml`. It is read
   only for launches about that change and is archived with it.
3. The project overlay, committed `.osgk/model-roles.yaml`. It is the only
   `.osgk/` file read for selection, and upgrades leave it alone.
4. The host file, `$XDG_CONFIG_HOME/osgk/model-roles.yaml`, or
   `~/.config/osgk/model-roles.yaml` when `XDG_CONFIG_HOME` is unset. It
   applies to every project on that host. The OSGK updater creates it from
   the Kit defaults after a completed install or upgrade, including a
   local-only one, if nothing exists there, and never overwrites it. Windows
   has no host layer. macOS uses the same path, but its file waits for future
   launch support there.
5. The managed Kit defaults, `.openspec-kit/config/model-roles.yaml`.

The three overlay files carry no frame or session authority; retired
`governed-frame.yaml` is not an input.

Every layer file uses `version: 1`, block maps/lists and a `roles` map. Each
role names its `workflows` and a `default` tier. Optional `first-line` and
`extraordinary` tiers hold a complete `model`/`thinking` pair or `role: <name>`
reference. References resolve the same tier in the named role; cycles or
unknown roles make that tier unusable. An absent higher tier, including
through a reference, requires an owner-named pair. Model IDs must match the
live inventory exactly.

A seeded host file holds each role's tiers and the Kit's `launch-approval`,
but no `workflows` lists, so a later Kit release that adds a mapping is not
hidden by a stale copy. You may add `workflows` there. Once the host file
exists, it stops later Kit releases from changing that host's models or
`launch-approval`. To pick up new Kit defaults, compare the host file with
`.openspec-kit/config/model-roles.yaml` and edit it, or delete it and rerun
the updater to seed it again.

Merge and validate as follows, applying each rule to every overlay layer in
order:

- Replace only supplied `launch-approval`, each supplied role's `workflows`,
  and each named tier in full. Nothing deeper merges.
- An added role needs only its default tier. `workflows: []` removes a
  mapping and restores the ordinary question.
  A standard can name a role to choose the model for its own procedure, as
  the testing standard does with `live-check`. Such a role has
  `workflows: []` and a default tier, is read from the merged configuration,
  and never selects a session-launch model.
- Duplicate workflow mappings are malformed, including duplicates introduced
  by a Kit upgrade.
- A missing or malformed default, malformed file at any layer, incomplete
  pair, unknown tier or wrong version leaves no usable profile. Report
  `profile-invalid:<reason>` and ask for a pair; never ignore a malformed
  overlay.

Roles choose only the model and reasoning level. The review rules decide
whether review is isolated and require its fresh `pi-reviewer` session and
frozen packet; model selection does not change those safeguards.

Lifecycle entries map to configured roles. Isolated Stage 1 looks up
`stage-1-plan-review` for plan review or `stage-1-change-review` for change
review. The managed `.openspec-kit/config/model-roles.yaml` sets the shipped
mappings. If a tier is absent, the owner names the pair. Work launches are
unmapped and always require an explicit pair.

### Confirm the launch

`launch-approval` applies to lifecycle and isolated-review launches alike.
Missing or unknown values, including deferred `never-ask`, mean `always-ask`.

| Setting | Default tier | Higher tier |
| --- | --- | --- |
| `always-ask` | State the local launch and pair, then obtain yes; pass the yes as `--approval` | Record `--escalation-approval`; that approval also confirms this launch |
| `ask-on-escalation` | Launch the configured pair | Record `--escalation-approval` |
| `always-external` | Return the manual or External Advisory packet; do not start | Same |

Original request words alone do not confirm a default-tier `always-ask`
launch.

- Under `ask-on-escalation`, a lifecycle start may omit `--approval`. The packet
  header then records automatic provenance: `no launch approval needed under
  ask-on-escalation`, plus any escalation approval words. Pass
  `--note "<context>"` to name the covering act; the header shows it as an
  agent note.
- Non-change and work starts, and every start under `always-ask`, pass the
  owner's words once as `--approval "<words>"` (optional `--note`). The helper
  records them in the packet.
- `approval-missing` means: pass the existing request or recorded approval
  words. Ask the owner only for a session you start on your own outside
  governed work or an established procedure.

### Who approves which launch

| Owner act | Covers |
| --- | --- |
| Confirmed planning meaning (Change Initiate) | provisioning and the Initiate continuation |
| Confirmed plan or execution authority | every launch the plan names: Execute, the escalation to Plan Review and the return to the planner |
| Approved transition into a lifecycle workflow (for example completion) | that workflow's launch |
| Owner request to start a session ("start a session for X") | that launch, including its command and the task text the agent writes from the request (labelled as agent-written) |
| Yes to a stated launch (`always-ask`) or an escalation approval | that launch |
| Isolated-review route choice or role setting | that dispatch |

A non-change launch needs an owner request or a yes, or a plan that names it.
Escalation to a higher tier needs its own approval. An explicit owner-named pair counts as approval and bypasses this
table. Escalation is a situational recommendation with reasons, never automatic;
every escalation needs owner approval. For isolated review, selection order is
controlling plan → current Direction → review role under this setting →
local-or-external question. Under `always-ask`, state the local pair and offer
external as the alternative. If no usable role exists, recommend an available
pair with a task-based reason, list alternatives and ask; do not launch until
selected.

Before composing the launch statement, inspect the configuration and live IDs
without starting or changing a session:

```sh
node .openspec-kit/bin/session-handoff.mjs profile --entry <osgk-skill>
node .openspec-kit/bin/session-handoff.mjs profile --kind plan
```

The preview lists the layers it read and the layer that supplied each tier and
`launch-approval`. An owner-named pair reports `owner-named` and no layer.

### Bounded launch recovery

The shared helper validates exact provider/model/thinking inventory, then uses
a short title, `<Kind> #<n> [<marker>]`, capped at 200 characters. `<Kind>` is
`Plan` (initiate, plan review, change update and change review), `Execute`,
`Complete`, `Review` (an isolated reviewer) or `Work`. `<n>` is the number of
sessions of that kind, archived included, listed for the workspace's cwd
before the launch, plus 1; titles in the old `#<n> <workflow>` form are not
counted. Sessions whose cwd can't be resolved are not counted. If the listing
fails or can't be read, the title is `<Kind> [<marker>]`. The marker is eight hex characters. Neither the
change name nor handoff prose enters the title; handoff prose stays in the
packet. After a start failure or
unreadable result, it lists all sessions and matches marker plus canonical cwd.
It adopts one candidate only after inspection proves its ID, explicit
non-archived state, provider, model, thinking and canonical cwd match. Missing
fields, inspection/list failure or multiple candidates stop recovery.

No candidate alone proves that creation failed. Only the source-qualified
local pre-send title-validation signature permits one retry with a strictly
shorter label and the same marker. The normal capped title cannot
reach that rejection; unknown signatures, source drift, timeouts, transport
errors and delayed creation never permit retry. No recovery changes provider,
model, thinking, workspace, task, packet or approval. Packet sends never retry.
Results report selection and attempt records; no persistent registry is used.

## Owner-approved session launch

Use `.openspec-kit/bin/session-handoff.mjs` for eligible fresh-session
change-lifecycle handoffs into the verified change workspace, and for
Roadmap Develop and Improvement Capture launches into the project's default
workspace. Start every session through the helper. When a limit in
[Helper limits](#helper-limits) stops it, report the limit and give the owner the
packet; never use `paseo send` (except through the helper's return routes) or a direct `paseo run`.
Apply the configured
`launch-approval` policy in [Model roles](#model-roles) first. A fresh session
is used on entry into Change Initiate, Change Execute, and Change Complete from
Change Review. Plan-changing work from Execute goes back to the change's planner
(see [Return to the planner](#return-to-the-planner)). When the owner has approved the transition into that workflow, a default-tier
`ask-on-escalation` launch starts without a separate question; otherwise
offer it. An explicit
request for a fresh planner session is also covered. A request for an
independent Plan or Change Review is not a session launch: the current session
dispatches one isolated reviewer under
[Classify the review scope and choose Stage 1](review-and-response.md#classify-the-review-scope-and-choose-stage-1).
A Roadmap Develop or Improvement Capture launch is a side launch through the
helper's non-change form (step 4); approval follows the table above, and under
`always-ask` the agent first states the launch and pair. It lands in the primary checkout's `default`/`local` workspace and only while
that checkout is on the `origin/HEAD` branch, whatever checkout the caller is
in; otherwise the helper returns the manual handoff. It sets no role labels,
closes no session and never returns to a planner. The source session reports
the launch (session, workspace, status) and continues its own workflow.

Plan Review after Initiate or Change Update continues in the producing session.
Only Stage 1 leaves when Plan Review Preflight selects isolation. Change Update
stays in the Plan Review session whose Stage 2 confirmed the correction, with
one exception: a correction that Stage 2 expects to be `effectively new` runs in
a fresh planner session after the owner says yes (see
[Return to the planner](#return-to-the-planner)).

After Execute checkpoints delivery, it starts `--entry osgk-change-review` under the plan's confirmed
execution authority. The helper applies the planner return route (see
[Return to the planner](#return-to-the-planner)), so Change Review runs in the
change's planner; a fallback starts a fresh labelled planner with that entry.
Execute never runs Change Review. The planner runs Preflight and Stage 2. When
Preflight selects isolated Stage 1, the planner dispatches it under
[Freeze a contained packet](review-and-response.md#freeze-a-contained-packet)
and the findings return to it. Stage 2 routes automatically: a plan correction
goes to Change Update, then Plan Review, then a new executor; an implementation
correction goes to a new Change Execute session whose delivery returns to the
planner for the next review round. When the review is ready, the planner
presents Human Acceptance and asks the owner one question to approve
completion, and starts Change Complete in a fresh worker session only after yes.
No fresh session is offered for isolation. Under `launch-approval: always-ask`
each of these starts asks its launch question instead.

The owner approves proposed protected meaning, execution and completion, and any
new review issue that needs an owner decision; a protected-meaning yes covers
execution when the question states both. Every other transition routes
automatically.

For plan-changing feedback or an escalation during Execute, start Plan Review
the same way. The planner runs Update and the follow-up Plan Review, then a
fresh Execute session resumes delivery.

1. Identify approval from [the table](#who-approves-which-launch) and apply
   [Model roles](#model-roles), including `always-ask`. When none applies, no or
   silence means manual handoff, no launch.
2. Resolve the one project and change workspace above. The Paseo implementation
   is Linux/local-host only. On Windows, a remote configured host, missing or
   incompatible CLI, or an unresolved workspace, return the same complete manual
   packet with the exact reason. Never select or create a workspace at launch.
   Before any start, the helper checks host memory (see
   [Host memory admission](#host-memory-admission)); a refusal returns the same
   manual packet with the measured values. Retry later or close idle sessions;
   there is no queue.
3. Use `pi` for lifecycle work unless the owner names another installed
   provider; never use `pi-reviewer`. Resolve the pair, approval, and any
   unmapped-workflow or work-launch question through [Model roles](#model-roles).
   Never use the provider default.
4. Launch with one command from the change's worktree; the helper derives
   repository, branch, change and checkpoint:

   ```sh
   node .openspec-kit/bin/session-handoff.mjs start --entry <osgk-skill> \
     [--model <model> --thinking <level>] [--approval "<owner words>"] \
     [--note "<context>"] [--feedback-file <f>] \
     [--tier first-line|extraordinary] [--escalation-approval <words>]
   ```

   `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s.

   The helper checks the whole call before any Paseo command. A refusal with
   `attempts: []` launched nothing and lists every problem with a
   `correctedCommand`; correct the call from it and run it again under the same
   approval, up to 3 calls in total. When a start may have happened
   (`ambiguous`, `launch-outcome-unknown` or unreadable output), do not rerun at
   once: wait at least 60 s, list `paseo ls --all --json`, and look for the
   reported marker (the title's `[marker]`). If a session carries it, report it
   and do not rerun; only when none exists rerun, which counts as the next call.
   For `host-memory-insufficient`, close one of your own finished sessions with
   `close-source` and retry within the same limit. After 3 calls, or on a
   documented limit, report the cause and the packet. A correction never changes
   provider, model, thinking, workspace, task, approval meaning or the review
   values `--coverage`, `--round`, `--owner-decision`, `--owner-request` and
   `--baseline`. `--help` prints usage.

   Supply only what the receiving workflow needs: the owner's actual words and,
   where the receiver accepts them, specific questions, issues or initial ideas.
   Don't carry forward the sending workflow's limits, gates or disclaimers; the
   receiver takes its authority from its own skill, recorded approvals and
   repository policy.

   The helper composes the packet from these fields; it refuses free caller
   text. The packet only routes the session: this approval header, then
   `Invoke the <entry> skill (.agents/skills/<entry>/SKILL.md) for target <name>.`
   It restates no scope, files, tasks, procedure or plan content; the
   receiver's Governance and skill take those from the repository. Change
   Initiate alone adds a reference to its source session (Paseo agent, Pi
   session ID and file, read from the environment), because the confirmed
   meaning, the discovery behind it and any External Governed Work Packet are
   only there; without a readable session file the manual handoff applies.
   When it starts a planner or an executor, the helper adds a "Source session
   close" section naming older idle sessions of that role.
   Owner feedback the owner asks the receiver to assess may follow verbatim.
   For a roadmap or improvement session, run the non-change form from any
   checkout of the project; the target is named, not derived from the branch:

   ```sh
   node .openspec-kit/bin/session-handoff.mjs start \
     --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> \
     [--model <model> --thinking <level>] --approval "<owner words>"
   ```

   Under `always-ask` the approval is the owner's yes to your stated launch.

   Change Initiate takes the same `--target <name>` from any checkout, including
   the default branch, where no change branch exists to derive it from. With one
   registered `change/<name>` worktree at the default-branch commit (the state
   straight after provisioning), the helper binds the change, branch and
   checkpoint from it and launches there. With none, it launches into the default
   workspace and the receiving Initiate provisions the branch and worktree. The
   approval is Initiate's usual approval of the confirmed planning meaning, and
   the source-session reference stays required.

   To open such a session in another OSGK-governed project (for example OSGK
   itself from a hosted project), run that project's own helper from that
   project's primary checkout:

   ```sh
   cd <other project's primary checkout> && node .openspec-kit/bin/session-handoff.mjs start \
     --entry osgk-improvement-capture|osgk-roadmap-develop|osgk-change-initiate --target <name> …
   ```

   The helper derives everything from that checkout, so the session lands in
   that project's default workspace and its packet names the calling session as
   its source. Never fall back to a direct `paseo run` when that helper fits.

   Its packet is the same routing header with `for <improvement|roadmap> <name>`
   instead of `for change <name>`, the primary checkout's branch and commit, and
   the source-session reference when readable.

   ```text
   Launch approval: "<owner words>"[ (<note>)], for change <name> (submit `--target <name>`) / <authorized entry> at <branch>@<checkpoint> in workspace <id>.
   Provider/model/reasoning requested: pi | <provider>, <pair | unspecified>.
   Selection: <source>; role <role | none>; tier <tier>.
   This approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.
   ```

5. The helper uses [bounded launch recovery](#bounded-launch-recovery), then
   inspects the complete requested identity before sending the packet through a
   private temporary file outside the repository and removing it. It passes no
   `--cwd`, `--new-workspace` or remote host. Detach a lifecycle session when
   inspection shows a parent, so it can outlive its launcher. After success,
   end the source session with a short launch report (session, workspace,
   status), not a copyable continuation; after a non-change launch, report it
   briefly and continue the source session's own workflow instead. Never
   rename a workspace to pass the identity check; provisioning titles it with the branch.
6. On unresolved start, identity mismatch or failed send, return the complete
   manual packet, observed identity/reason and attempt record. Do not start
   again outside bounded recovery or retry a packet send. The receiver
   independently establishes Governance and admission; mismatched identity
   means approval does not apply and it asks the owner. Recorded approval and
   selection cover this handoff only, not reusable session authority.

### Host memory admission

Before the helper starts any Paseo session (lifecycle, work or isolated
review), it refuses with `host-memory-insufficient` when any of these is true:

- available memory (`MemAvailable`) minus the expected cost of one session is
  below the reserve;
- memory pressure (`some avg10` in `/proc/pressure/memory`) is above the limit.

There is no limit on the number of sessions: admission depends on memory
capacity only. A refusal lists each failed trigger, the measured values and the thresholds, and
returns the manual packet. An unreadable measurement is refused, not assumed
admissible; a kernel without pressure information skips only the pressure check
and the result says so. There is no queue, lock or retry.

| Setting | Kit file key | Environment variable | Default |
| --- | --- | --- | --- |
| Expected cost of one session (MiB) | `session-cost-mib` | `OSGK_SESSION_COST_MIB` | 1536 |
| Reserve (MiB) | `reserve-mib` | `OSGK_SESSION_RESERVE_MIB` | 3072 |
| Pressure limit (%) | `pressure-limit-percent` | `OSGK_SESSION_PRESSURE_LIMIT` | 20 |

The Kit file is `.openspec-kit/config/session-admission.yaml`. The variables are
per host and override it, because memory belongs to the host. A missing file or
key, or a value that is not a whole number, is refused as
`session-admission-config-invalid`. The check runs on Linux only; elsewhere it is
skipped and the result reports the skip.

The latest planner and the latest executor of a change stay open; older ones
close. A lifecycle packet that starts a planner or an executor has a "Source
session close" section listing each older idle session of that role, with its
role. A return packet and a Change Complete packet have none. After its placement check passes, the receiver runs
`node .openspec-kit/bin/session-handoff.mjs close-source --agent <id>` once per
listed agent and reports the results; a refusal does not stop its workflow. It
never closes a session whose packet has no such section.

`close-source` closes an agent only when it is not archived, runs in this
change's worktree and carries this change's `osgk-role=executor` or
`osgk-role=planner` label; titles are display text and are never read. Executors
started before labels existed carry none and are not closed. A busy session is
never named. Change Complete closes no session.

### Return to the planner

The helper labels each session it starts for a change in the local Paseo daemon,
and writes nothing to the repository: `osgk-change=<change>` plus
`osgk-role=planner` (Change Initiate, Plan Review, Change Update and Change Review) or
`osgk-role=executor` (Change Execute). A hand-started Initiate session labels
itself by running `node .openspec-kit/bin/session-handoff.mjs mark-planner`
once, before the `initiate:` checkpoint. A refusal does not stop Initiate; later
work then falls back to a fresh planner.

When this change's labelled executor starts `--entry osgk-plan-review` or
`--entry osgk-change-review`, the helper looks for the change's planner after the
checkpoint, worktree and workspace checks. If exactly one live, idle `pi`
planner of this change runs in this worktree, the helper sends it the packet
once with `paseo send` and reports `returned`. If that planner is busy, the
helper starts one detached waiter and reports `queued` (see Queued delivery
below). Either way it starts no session, runs no memory admission and keeps the
planner's model pair. These two return routes (to a change's planner, and
`return` to a work identity's planner) are the only `paseo send` to an
existing session that an agent may cause, whether the send is made at once or by
a queued return's one waiter.

The `launch-approval` setting applies as for a launch. `always-external` never
returns. `always-ask` returns only with the owner's yes as `--approval`. An owner-named
pair bypasses neither. A failed send reports `ambiguous`, is not retried, and
returns the manual packet.

Otherwise the helper starts a fresh labelled planner as before and adds
`plannerFallback` with one reason: `planner-not-found`, `planner-ambiguous`,
`planner-busy` (only when the waiter of a busy planner's return could not start),
`planner-is-sender` (the only planner is the calling agent itself),
`planner-wrong-worktree` (change route only; a work
return accepts any worktree of the same repository),
`planner-provider-mismatch`, `planner-lookup-failed`, or
`fresh-planner-owner-request` when the start carries
`--fresh-planner owner-request`. A returned packet is an automatic lifecycle
handoff: the planner re-runs placement and Governance and takes authority only
from the packet's recorded approval.

##### Queued delivery

A busy planner gets the packet once it is next idle. The sender never waits:

1. The helper writes the packet and a result file to
   `${XDG_STATE_HOME:-~/.local/state}/osgk/returns/` (one directory per return,
   mode 0700, files 0600), starts one detached process, and reports `queued`
   with `resultFile`.
2. The process runs `paseo wait` for the planner, up to 24 hours.
3. Under the planner's delivery lock, it checks again that exactly one planner
   is found, with the same id, provider `pi` and (change route) worktree, and
   that it is idle. If the same planner is busy again, it waits again.
4. It sends the packet at most once. Several returns to one planner are
   delivered one at a time.

The result file's `status` is `waiting`, then one of `returned`, `ambiguous`
(the send failed and is not retried), `planner-wait-timeout`,
`planner-wait-failed` or `planner-recheck-failed`. Every status except
`returned` carries the packet as `manualHandoff`.

After a failed wait or recheck, a change-route waiter reruns the sender's
original `start` once. That start skips the return, launches a fresh planner
under every launch check and reports the failure as `plannerFallback`; its
result is recorded as `fallbackLaunch`. A work-route waiter launches nothing,
so the sender's final report must carry the result-file path.

The next waiter removes final result directories older than seven days. If a
result file still says `waiting` after its `deadline` (the host rebooted or the
waiter was killed), read it and relay the packet from `packet.txt` in the same
directory by hand. A `waiting` result has no `manualHandoff`.

When Plan Review Stage 2 expects a correction to be `effectively new`, it asks
the owner (the protected-meaning approval serves when meaning changes), records
the decision, and starts `--entry osgk-change-update --fresh-planner
effectively-new`. The helper refuses Change Update without that option. The
owner's yes covers the fresh planner and the isolated Plan Review after it.

Whenever the helper starts a planner, the packet's "Source session close"
section also names each other live, idle planner of this change in this worktree;
starting an executor names older idle executors the same way. The latest of each
role stays open. The Kit does not measure planner context: context
size and compaction are managed by the host harness settings, which the owner
configures.

#### Work sessions

A project that orchestrates its own work sessions can use the same route under a
work identity it chooses. `start --work --work-id <id>` labels the session it
starts `osgk-work=<id>` and `osgk-role=<role>` (`--role`, or `worker`), never
`osgk-change`, so change routes and `close-source` never see it.

The session that launches the work is its planner. Before launching a worker
(any role except `planner`), `start --work --work-id <id>` labels the calling
session `osgk-work-planner-<id>=yes`, confirms it, and then launches. The id is
in the label key because Paseo replaces a label with the same key, so one
session can plan several work ids. The label leaves the caller's other labels
alone, so a change executor keeps `osgk-role=executor` and `close-source` and
the change routes are unaffected. An existing live planner for the id in the
target workspace's repository is kept and nothing is labelled. If no planner is
registered and the caller cannot be labelled (no `PASEO_AGENT_ID`, a caller that
cannot be inspected or runs outside the target workspace's Git repository, an
unconfirmed label, or a failed lookup), the helper starts nothing and refuses
with `work-planner-not-registered` and `manualHandoff`. `--role planner` starts
a planner session and does not label the caller.
When several planners are registered for the id, the helper starts nothing and
refuses with `work-planner-ambiguous` and the planner ids.
`mark-planner --work-id <id>` adds the calling session as a planner: it adds
the same label on any branch, with no role conflict, for a session whose cwd is
the current worktree. When another live planner is registered for the id it
refuses with `mark-planner-other-planner` and labels nothing. With `--replace`
it labels and confirms the caller first, then overwrites each other planner's
registration so that it no longer counts (Paseo cannot remove a label), and
reports `marked` with `replaced`, or `mark-planner-replace-incomplete` if another
is still registered. Existing planners labelled `osgk-work=<id>` and `osgk-role=planner` keep
working.

A worker then runs
`node .openspec-kit/bin/session-handoff.mjs return --work-id <id> --packet-file <f> [--approval "<owner words>"]`.
The helper composes a work-return packet around the file text and finds the
planner by either label style, counting only agents whose cwd is in the same Git
repository (same Git common directory) as the returning session, and an agent
with both styles once. The planner may run in any worktree of that repository;
a planner in another repository is not found. The helper then delivers through
the change route's planner checks (exactly one, `pi`), `launch-approval`
rules and single send, and queued delivery when the planner is busy. The change route keeps its exact-worktree check. Except for
this change's labelled executor, only `planner-not-found` with `--approval`
starts one fresh `planner` session (`plannerFallback: planner-not-found`);
every other reason starts nothing and returns `manualHandoff`, so a return
never starts a planner while one is found. When the caller is the change's
labelled executor, `planner-not-found` is refused
(`return-from-change-executor`) with or without `--approval`, with no manual
packet; the fix points to `start --entry osgk-plan-review` and
`start --entry osgk-change-review`. The only planner being the sender is `planner-is-sender`. Concurrent approved returns are not serialized: two that
both find no planner can each start one. Consumer contract: the planner, including a change executor that launched the
work, must end its turn after launching work and wait for the return without
polling. A busy planner gets the return once it is next idle (`queued`). A
sender that gets `queued` includes the result-file path in its final report to
the owner.

### Work transitions inside a stage

To continue or split work on the same change without changing the lifecycle
stage, such as a test session, show the owner the exact task text, or use text
the owner wrote. After the owner approves it verbatim, launch with:

```sh
node .openspec-kit/bin/session-handoff.mjs start --work --task-file <f> \
  (--role <role> | --model <model> --thinking <level>) --approval "<owner words>" \
  [--task-source owner|agent] [--workspace <registered workspace cwd>] [--work-id <id>]
```

`start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s.

The packet is a work-session header (not a lifecycle handoff; the receiver
establishes its own frame), the task under *Owner-approved task* (`--task-source
owner`) or *Task (written by the agent from the owner's request)* (default), and
the source-session reference. Show the owner the task text before launch only
when the owner did not ask for that session. Model: pass `--role <role>` (the
role's default tier) or `--model` with `--thinking`; when neither is clear from
the request, ask once. `--workspace` takes the cwd of any existing registered
Paseo workspace, including another project's; the helper starts the session
there, inspects its identity and only then sends the packet. `--role` also
resolves project roles (such as `planner`, `reviewer`, `worker`) defined in the
project's `.osgk/model-roles.yaml`.

The helper exposes `start`, `wait`, `collect`, `end`, `detach`, `close-source`,
`mark-planner`, `return` and read-only `profile`. `manual` returns the complete packet without Paseo effects. Paseo
supports `start`, `close-source`, `mark-planner`, `return` and `profile`: review start waits,
collects and ends; lifecycle start detaches; `close-source` stops and archives only
a labelled executor or planner of this change, and never sends to the agent or
deletes it; `mark-planner` labels only the calling agent, except that `--work-id <id> --replace`
overwrites other planners' registrations for that id; `return` sends to one work identity's planner. `manual` reports
`manual-unsupported` for all three. Recovery adopts only a session created by this attempt.
Other separate session operations are refused. Every unsuccessful start includes
`manualHandoff`. The helper is not a scheduler, delegated executor or monitoring
service: only one qualified title retry, no persistent session registry,
orchestration loop or Paseo MCP agent tools.

### Helper limits

The helper stops a launch only for these limits, each returning the complete
packet: Linux and the local Paseo host only (a session on another host is this limit: report it with the packet and never reach that host through other tools, such as a Windows host connection or remote command); existing workspaces only; host
memory admission (close your own finished sessions first); a provider or model
that is not installed; bounded-review and round-4 rules; owner approval for
higher tiers; Paseo unavailable.

## Workspace naming and duplicate primary records

Resolve membership under [One project, one change workspace](#one-project-one-change-workspace) before applying these presentation-only rules.

Identify the primary checkout from Git facts, then find Paseo records whose
cwd is exactly that checkout. Rename the sole record to `default`. When records
are duplicated, preserve the uniquely canonical or uniquely active/useful
record and archive only redundant inactive records that Paseo can safely
release without touching the primary checkout. If multiple records remain
active or useful, preserve them and request one owner selection. Rename or
archive failure is presentation debt and does not block unrelated work.

## Completion and retained workspaces

Change Complete and ordinary cleanup leave human-managed Paseo workspaces,
backing worktrees and held branches visible. Report retained state; do not
archive a workspace to finish integration or satisfy cleanup. Unknown membership
also retains state. Follow [Operations' cleanup assessment](operations-and-handoffs.md#assess-and-clean-integrated-residue)
for independently eligible plain Git residue.

Only the actor that created a workspace for a test, recorded it as temporary at
creation and holds exact teardown authority may use the qualified public harness
teardown after the test. Recheck ownership, integration, cleanliness, recovery,
occupancy, services, locks and Git operations; verify release and retained history.
This exception is not an ordinary cleanup-command bypass. Never delete a
Paseo-owned directory directly.

## Supported observations and limits

The reviewed public command surface is Paseo 0.11.2. Installed Windows/Linux
and Codex/Pi journeys determine compatibility for their exact conditions; a
version, daemon, provider, model, or mobile client identity is not a global
governance gate. A concrete incompatible public interface stops provisioning
and is recorded precisely. The current-process cwd does not prove the startup
cwd of a historical or replacement agent.
