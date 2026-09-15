# Continue in an existing qualified worktree

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Continue in an existing qualified worktree
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Codex sessions running through Paseo have repeatedly stopped at the beginning
of Change Review after discovering exactly one clean existing worktree for the
requested change. The agent reported that its session was rooted in another
workspace, told the owner to open or resume a session in the target worktree,
and then continued successfully as soon as the owner directed it to run the
same work from that worktree.

This is unnecessary owner-facing Git and workspace administration. It also
contradicts the intended Governance Kit experience: the owner works with the
change while the agent performs routine workspace selection.

The desired outcome is:

> When exactly one existing worktree safely matches the governed target,
> a supported Codex or Pi harness continues there without requiring the owner
> to administer Git or repair the harness workspace. When the visible harness
> workspace must change, the target worktree remains a child workspace of the
> already registered repository project rather than becoming a second project.

## Current understanding and evidence

Three sessions on 2026-09-14 and 2026-09-15 reproduced the same sequence. Each
agent found the exact clean `change/confirm-governed-frame` worktree and target
checkpoint, classified the current session's different starting workspace as
a blocker, and returned control. In two sessions, a short owner correction
caused the agent to select the target worktree as the command working directory
and proceed successfully. The third returned a fresh-session handoff despite
having found the same usable local worktree. Detailed sanitized observations
are preserved in [evidence.md](evidence.md).

The current instruction set leaves an important distinction unclear:

- Operations requires reuse of exactly one matching safe workspace.
- The harness adapter discusses transferring or freshly starting a session.
- Change Review says to stop rather than create or move a reviewer workspace
  when workspace facts conflict.

The affected agents treated execution of repository commands with the selected
worktree as their working directory as if it were a session transfer or Git
workspace mutation. The successful continuations show those operations are not
equivalent in the observed Codex-through-Paseo environment.

This evidence establishes the unnecessary stop and the available continuation
path. It does not prove that every Codex or Paseo version can safely redirect
every session-bound facility, or that Pi can rebuild its complete live context
after a directory change.

A later Paseo probe exposed a second part of the same defect. Registering an
existing linked worktree with `paseo workspace create --path <worktree>` caused
Paseo to infer the linked worktree as a separate project. The intended result
was a workspace under the already registered source project. The installed CLI
accepts an explicit `--project <id>` for workspace creation, can start an agent
in an existing workspace with `paseo run --workspace`, and can open that agent
in Paseo Desktop. Its supported agent-update command does not expose workspace
or working-directory rebinding.

Paseo exposes both Codex and Pi behind the same workspace selection interface.
Native Pi accepts its starting working directory and explicit session
identifiers, but current evidence does not show that an already-running native
Pi session can safely change every project-bound facility merely because later
shell commands use another directory.

## Exploration, ideas, and options

Three credible responses were considered:

1. **Always require a fresh session.** This preserves a simple placement rule
   but repeats the observed owner burden even when the existing session can use
   the exact qualified worktree.
2. **Transfer or rebind the complete live session automatically.** This could
   align the UI workspace and command context, but the installed Paseo CLI
   exposes no supported rebinding operation and native Pi equivalence remains
   unproved.
3. **Distinguish command-directory selection from session transfer and Git
   worktree mutation.** Continue repository work by setting the exact verified
   worktree as the working directory for subsequent commands when the active
   harness supports it. When owner-visible files and diffs must follow the
   worktree, register the worktree under the existing repository project and
   start a replacement agent there. Retain a fresh-session handoff when an
   essential session-bound facility cannot follow safely.

Option 3 is the smallest complete correction. It uses the current Operations
inventory and safety checks and adds no workspace manager, transfer API,
registry, controller, or hidden state.

## Recommendation and likely value

Correct the shared Operations/harness boundary and its Change Review consumer
so they name four different operations:

1. **Command-directory selection:** run repository-scoped commands with an
   already-qualified existing worktree as their working directory. This is the
   normal continuation path for supported Codex-through-Paseo sessions.
2. **Harness workspace selection:** associate the verified worktree with the
   already registered source-repository project. Resolve that parent from Git
   common-repository identity and require exactly one match; never infer a new
   project from the linked worktree's leaf directory.
3. **Session or UI-workspace transfer:** rebind an existing agent only when the
   harness exposes a supported operation. Otherwise create a replacement agent
   in the selected workspace, carry an exact governed handoff, and open that
   agent so owner-visible files and diffs match the checkout. Do not describe
   replacement as rebinding.
4. **Git workspace mutation:** create, attach, move, remove, or change the
   branch of a worktree. Existing Operations qualification and stops continue
   to govern these effects.

When the session begins outside the target worktree, the agent should inventory
the worktrees, select exactly one match, verify its repository common directory,
branch, checkpoint, cleanliness, active operations, and target artifacts, and
then use that path for subsequent repository commands. Its declaration and
handoff should report the selected worktree truthfully.

The workflow should still stop when no match exists and creation is not
authorized; several worktrees or parent projects are plausible; a branch or
Git operation is inconsistent; ownership or dirt is ambiguous; repository
identity or checkpoint conflicts; or an essential harness facility cannot use
the selected working directory safely. Exercise the shared contract with both
Codex-through-Paseo and Pi-through-Paseo. Native Pi may use a replacement
session rooted in the worktree until safe live rebinding is established.

Focused source checks should prove that shared instructions and Change Review
do not equate command-directory selection with moving a Git worktree, while
preserving every unsafe or ambiguous stop. Verify that the worktree is
registered below the correct existing project, no duplicate project is
created, and the replacement agent's visible files and diffs come from that
worktree. Human Acceptance should run one Codex-through-Paseo journey and one
Pi-through-Paseo journey that start outside a clean target worktree, continue
without another owner correction, verify effects against the target, and leave
the starting checkout unchanged.

This correction should remove repeated false blockers, reduce owner prompting,
and make the implemented one-change/one-lineage workflow behave as intended.

## Related proposals and roadmap fit

The archived
[`governed-change-git-lineage`](../../archive/2026-09-15-governed-change-git-lineage/improvement.md)
packet proposed the broader architecture whose principal behavior has since
been implemented. It is preserved as historical evidence and superseded by
this proposal only for the narrow continuation defect; this proposal does not
reopen that complete feature design.

The deterministic Governance action-packets roadmap used the earlier packet as
support for its completed worktree trial. The present defect concerns accepted
reusable Governance Kit behavior and does not require a roadmap strategy or
sequence change. It is suitable for a standalone corrective change if adopted.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not authorize implementation. It does not create a Git
worktree, switch branches, invent live-session rebinding, add hidden state, add
a workspace registry, or define a new harness API. A future adopted change may
use the installed harness's workspace-registration, replacement-agent, and
open-agent operations for truthful UI alignment. It does not weaken repository,
worktree, branch, checkpoint, cleanliness, overlap, authority, or review
qualification. It does not claim that a shell `cd` is sufficient for Pi or
every future harness version.

Raw session transcripts, hidden reasoning, unrelated user content, and private
machine details are excluded. Session identifiers and minimum relevant message
events are retained in the evidence so a maintainer with authorized local
access can locate the original records.
