# Harness workspaces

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
   links, plus only exact separately owner-authorized same-workflow improvement
   adoption/disposition paths under [Improvement Proposals](improvement-proposals.md#adopt-or-disposition-a-packet-intact).
   Enumerate the selected active source, intact archive destination, disposition
   and roadmap reference in the approved scope and review packet. A branch name
   grants no packet permission; exclude unrelated improvement/change files.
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
Otherwise the current session operates there by command working directory.
Existing change provisioning remains unchanged. Once the destination qualifies,
Roadmap Develop confirms strategy, authors, checkpoints and reviews normally;
default publication is a separate authorized effect.

## Paseo workspace provisioning

Keep the repository's primary checkout on its real default branch. Its
user-visible Paseo title is `default`; the title never changes Git branch
identity. Each governed change uses the canonical branch
`change/<change-name>` and the exact workspace title `change/<change-name>`.

### One project, one change workspace

On each host, use the single project whose path is the repository's primary
checkout (the parent of the Git common directory), named after the repository.
Resolve it and the change workspace from public inventory before provisioning
or launching. The workspace must belong to that project and its canonical cwd
must equal the registered change worktree. Pass the resolved project ID as
`--project <project-id>` when provisioning; launches reuse the workspace ID and
never create a workspace.

If the project is missing, create it once with `paseo project create
<primary-checkout> --json` under the applicable approval. Verify its path and
name before proceeding. If the call fails or its result is ambiguous, reconcile
read-only; never retry the create. Duplicate projects or target workspaces stop
creation and launch: report the records and return the manual handoff, without
merging, deleting or archiving them. Existing primary-title reconciliation and
archive rules remain separate. Enforcement added here is local Linux only;
other hosts retain these rules as guidance.

Before provisioning, Operations must establish the repository, exact canonical
branch/checkpoint facts, registered worktrees, and absence of conflicting
occupancy. Reuse an exact existing workspace without a comparison-base gate.
When the branch is absent, also require the target path to be absent and the
qualified local default ref to equal the checkpoint. When the branch exists at
the checkpoint and is unoccupied, create a checkout-branch workspace without a
base argument. When it occupies one exact registered non-Paseo checkout without
a reusable workspace, do not attach or create a second checkout. Preserve its
history and ownership; continue native Git work or report the exact Paseo-bound
session limitation. Never delete or recreate it, accept a suffix, or repair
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

If automation made no create call and a fresh precheck proves absence and
route-specific eligibility—absent branch/path/workspace with default ref at
the checkpoint, or existing unoccupied branch at the checkpoint without a
workspace—return one copyable platform-specific command for one owner-run
attempt. Bind the launcher, repository, branch, checkpoint, slug, title, JSON
request, and expected postconditions. After an unresolved automatic or manual
attempt, return the command only as recovery context and keep it ineligible
until later facts clear the ambiguity and still prove absence. Never fabricate
a command when the launcher or supported syntax cannot be established.

The manual command uses the eligible route's exact public syntax and receives
the same route-specific postcondition verification. Existing-branch checkout
commands omit base selection; no automatic attachment command is offered.
Provisioning ends after postcondition verification. With no approved supported
launch, tell the owner to open the exact workspace and start an agent there. In that same successful
response, include the complete copyable receiving-agent continuation: lifecycle
action, repository, change, canonical branch, exact checkpoint, workspace/path
identity, applicable authority, unresolved evidence, and the requirement to
requalify generic and actual-session placement before mutation. Do not defer the continuation until another owner request. Provisioning itself
never launches a provider, chooses a model or waits for an agent; only the
separate approved launch below may do so.

## Model roles

Use a configured role when no explicit owner, controlling-plan or Direction
choice applies. An explicit model/reasoning pair or external choice wins over
the setting below. Never use a provider default or substitute another pair.

### Configure and resolve a role

The managed `.openspec-kit/config/model-roles.yaml` supplies Kit defaults.
Put project overrides in committed `.osgk/model-roles.yaml`; upgrades leave it
alone. This is the only `.osgk/` file read for selection. It carries no frame
or session authority; retired `governed-frame.yaml` is not an input.

Both files use `version: 1`, block maps/lists and a `roles` map. Each role names
its `workflows` and a `default` tier. Optional `first-line` and `extraordinary`
tiers hold a complete `model`/`thinking` pair or `role: <name>` reference.
References resolve the same tier in the named role; cycles or unknown roles
make that tier unusable. An absent higher tier, including through a reference,
requires an owner-named pair. Model IDs must match the live inventory exactly.

Merge only these fields: the overlay replaces `launch-approval` when present,
replaces a role's `workflows` when present, and replaces each named tier in
full. It may add a role with only its default tier. Nothing deeper merges.
Use `workflows: []` to remove a mapping and restore the ordinary question.
A workflow mapped by two roles makes the merged file malformed, including
when a Kit upgrade creates the duplicate. A missing or malformed default,
malformed overlay, incomplete pair, unknown tier or wrong version leaves no
usable profile: report `profile-invalid:<reason>` and ask for a pair. Do not
silently ignore a malformed overlay.

Lifecycle entry names map to their configured roles; `stage-1-review` maps to
the reviewer role. Work launches have no mapping and always need an explicit
pair. The shipped reviewer references the planner at each tier; the planner's
extraordinary tier is deliberately absent, so escalation there asks the owner.

### Confirm the launch

`launch-approval` applies to lifecycle and isolated-review launches alike.
Missing or unknown values, including deferred `never-ask`, mean `always-ask`.

| Setting | Default tier | Higher tier |
| --- | --- | --- |
| `always-ask` | State the local launch and pair, then obtain yes; record `--approval-source launch-statement-yes` and `--owner-words` | Record `--escalation-approval`; that approval also confirms this launch |
| `ask-on-escalation` | Launch the configured pair | Record `--escalation-approval` |
| `always-external` | Return the manual or External Advisory packet; do not start | Same |

Original request words alone do not confirm a default-tier `always-ask`
launch. An explicit owner-named pair counts as approval and bypasses this
table. Escalation is a situational recommendation with reasons, never automatic;
every escalation needs owner approval. For isolated review, selection order is
controlling plan → current Direction → reviewer role under this setting →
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

### Bounded launch recovery

The shared helper validates exact provider/model/thinking inventory, then uses
a short title with an eight-hex attempt marker, capped at 200 characters.
Handoff prose stays in the packet, never the title. After a start failure or
unreadable result, it lists all sessions and matches marker plus canonical cwd.
It adopts one candidate only after inspection proves its ID, explicit
non-archived state, provider, model, thinking and canonical cwd match. Missing
fields, inspection/list failure or multiple candidates stop recovery.

No candidate alone proves that creation failed. Only the source-qualified
local pre-send title-validation signature permits one retry with a strictly
shorter change component and the same marker. The normal capped title cannot
reach that rejection; unknown signatures, source drift, timeouts, transport
errors and delayed creation never permit retry. No recovery changes provider,
model, thinking, workspace, task, packet or approval. Packet sends never retry.
Results report selection and attempt records; no persistent registry is used.

## Owner-approved session launch

Use `.openspec-kit/bin/session-handoff.mjs` for a fresh-session change-lifecycle
handoff into the verified change workspace: an Initiate continuation or a
handoff between Plan Review, Change Execute, Change Review, Change Update and
Change Complete. Roadmap Develop and Improvement Capture remain manual.
A request to start a fresh session for the same Plan or Change Review is
covered; a request for independent review alone is not a launch request and
keeps the review's fresh-session instruction.

1. Identify the owner's approval source: an explicit request to start/open a
   session for identified change-lifecycle work; approval of Initiate's confirmed
   planning meaning (also covering provisioning and its continuation); the review
   rules' local-or-external choice or configured reviewer role under
   [Model roles](#model-roles); or a yes to one offer at the handoff. Apply
   Model roles' launch confirmation, including its `always-ask` yes. No, silence or no answer keeps the
   existing manual handoff and runs no launch command.
2. Resolve the one project and change workspace above. The Paseo implementation
   is Linux/local-host only. On Windows, a remote configured host, missing or
   incompatible CLI, or an unresolved workspace, return the same complete manual
   packet with the exact reason. Never select or create a workspace at launch.
3. Use provider `pi` for lifecycle work unless the owner names another installed
   provider; never use `pi-reviewer` for lifecycle work. Resolve the pair and
   approval through [Model roles](#model-roles). For an unmapped workflow or
   work launch, ask for an available pair with a short task-based recommendation
   and alternatives. Never use the provider's configured default. Isolated
   Stage 1 follows [Review and response](review-and-response.md#freeze-a-contained-packet).
4. Launch with one command from the change's worktree; the helper derives
   repository, branch, change and checkpoint:

   ```sh
   node .openspec-kit/bin/session-handoff.mjs start --entry <osgk-skill> \
     [--model <model> --thinking <level>] --approval-source <source> \
     --owner-words <words> --handoff <handoff> [--feedback-file <f>] \
     [--tier first-line|extraordinary] [--escalation-approval <words>]
   ```

   The helper composes the packet from these fields; it refuses free caller
   text. The packet only routes the session: this approval header, then
   `Invoke the <entry> skill (.agents/skills/<entry>/SKILL.md) for target <name>.`
   It restates no scope, files, tasks, procedure or plan content; the
   receiver's Governance and skill take those from the repository. Change
   Initiate alone adds a reference to its source session (Paseo agent, Pi
   session ID and file, read from the environment), because the confirmed
   meaning, the discovery behind it and any External Governed Work Packet are
   only there; without a readable session file the manual handoff applies.
   Owner feedback the owner asks the receiver to assess may follow verbatim.
   The manual handoff is the same packet.

   ```text
   Launch approval: <approval source> ("<owner words>") at <handoff>, for change <name> (submit `--target <name>`) / <authorized entry> at <branch>@<checkpoint> in workspace <id>.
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
   status), not a copyable continuation. Never rename a workspace to pass the
   identity check; provisioning titles it with the branch.
6. On unresolved start, identity mismatch or failed send, return the complete
   manual packet, observed identity/reason and attempt record. Do not start
   again outside bounded recovery or retry a packet send. The receiver
   independently establishes Governance and admission; mismatched identity
   means approval does not apply and it asks the owner. Recorded approval and
   selection cover this handoff only, not reusable session authority.

### Work transitions inside a stage

To continue or split work on the same change without changing the lifecycle
stage, such as a test session, show the owner the exact task text, or use text
the owner wrote. After the owner approves it verbatim, launch with:

```sh
node .openspec-kit/bin/session-handoff.mjs start --work --task-file <f> \
  --model <model> --thinking <level> --approval-source <source> \
  --owner-words <words> --handoff <handoff>
```

The packet is a work-session header (not a lifecycle handoff; the receiver
establishes its own frame), the task under *Owner-approved task*, and the
source-session reference. Ask for the model/reasoning pair before every work
launch; reuse an earlier pair only when the owner says so. Both `--model` and
`--thinking` remain required. All launch safeguards above apply.

Always use the helper for governed work and handoffs when a lifecycle or work
launch fits, and never use direct Paseo commands to get around it.

**Offered direct launch.** When the owner asks for a handoff or new session
that the helper cannot start, or when a new session would help fulfil the
owner's request, consider whether a direct `paseo run` would work. If it would,
offer it without waiting to be asked. State exactly what the session will do
(working directory or workspace, workflow and target), the full prompt it will
receive, and the provider, model and thinking level, with a recommendation.
Then ask for approval. The raw command need not be shown. One offer may list
several sessions. Run only the approved launches, each exactly as described.
If the owner declines or does not answer, return the prompt for the owner to
start. The launched session establishes its own Governance and admission and
inherits no authority. `paseo send` to an existing session remains prohibited.

The helper exposes `start`, `wait`, `collect`, `end`, `detach` and read-only
`profile`. `manual` returns the complete packet without Paseo effects. Paseo
supports `start` and `profile` only: review start waits, collects and ends;
lifecycle start detaches. Recovery adopts only a session created by this attempt.
Other separate session operations are refused. Every unsuccessful start includes
`manualHandoff`. The helper is not a scheduler, delegated executor or monitoring
service: only one qualified title retry, no persistent session registry,
orchestration loop or Paseo MCP agent tools.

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
Paseo-owned directory directly. Existing Issue transport is unchanged.

## Supported observations and limits

The reviewed public command surface is Paseo 0.11.2. Installed Windows/Linux
and Codex/Pi journeys determine compatibility for their exact conditions; a
version, daemon, provider, model, or mobile client identity is not a global
governance gate. A concrete incompatible public interface stops provisioning
and is recorded precisely. The current-process cwd does not prove the startup
cwd of a historical or replacement agent.
