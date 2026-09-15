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
> Codex-through-Paseo continues there without requiring a new owner-created
> session merely because the session began in another workspace.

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

## Exploration, ideas, and options

Three credible responses were considered:

1. **Always require a fresh session.** This preserves a simple placement rule
   but repeats the observed owner burden even when the existing session can use
   the exact qualified worktree.
2. **Transfer the complete live session automatically.** This could align the
   UI workspace and command context, but it depends on version-sensitive
   harness behavior and is unnecessary for the reproduced cases.
3. **Distinguish command-directory selection from session transfer and Git
   worktree mutation.** Continue repository work by setting the exact verified
   worktree as the working directory for subsequent commands when the active
   Codex-through-Paseo environment supports it. Retain a fresh-session handoff
   when an essential session-bound facility cannot follow safely.

Option 3 is the smallest complete correction. It uses the current Operations
inventory and safety checks and adds no workspace manager, transfer API,
registry, controller, or hidden state.

## Recommendation and likely value

Correct the shared Operations/harness boundary and its Change Review consumer
so they name three different operations:

1. **Command-directory selection:** run repository-scoped commands with an
   already-qualified existing worktree as their working directory. This is the
   normal continuation path for supported Codex-through-Paseo sessions.
2. **Session or UI-workspace transfer:** rebind the harness session and its
   displayed context. This remains optional and version-sensitive.
3. **Git workspace mutation:** create, attach, move, remove, or change the
   branch of a worktree. Existing Operations qualification and stops continue
   to govern these effects.

When the session begins outside the target worktree, the agent should inventory
the worktrees, select exactly one match, verify its repository common directory,
branch, checkpoint, cleanliness, active operations, and target artifacts, and
then use that path for subsequent repository commands. Its declaration and
handoff should report the selected worktree truthfully.

The workflow should still stop when no match exists and creation is not
authorized; several worktrees are plausible; a branch or Git operation is
inconsistent; ownership or dirt is ambiguous; repository identity or checkpoint
conflicts; or an essential facility in the installed harness cannot safely use
the selected working directory. Pi's stricter current rule should remain until
its complete context-rebuild behavior is directly established.

Focused source checks should prove that shared instructions and Change Review
do not equate command-directory selection with moving a reviewer workspace,
while preserving every unsafe or ambiguous stop. Human Acceptance should run a
genuine Codex-through-Paseo journey that starts outside an existing clean target
worktree, continues all repository commands in that worktree without another
owner prompt, verifies declarations and committed effects against it, and
confirms the starting checkout remains unchanged.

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

This proposal does not authorize implementation. It does not add automatic
workspace creation, branch switching, session transfer, UI rebinding, hidden
state, a workspace registry, or a harness API. It does not weaken repository,
worktree, branch, checkpoint, cleanliness, overlap, authority, or review
qualification. It does not claim that a shell `cd` is sufficient for Pi or for
every future Codex/Paseo version.

Raw session transcripts, hidden reasoning, unrelated user content, and private
machine details are excluded. Session identifiers and minimum relevant message
events are retained in the evidence so a maintainer with authorized local
access can locate the original records.
