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
> Governance refuses target work from an older Paseo workspace, identifies the
> exact qualified worktree and checkpoint, asks the owner once whether to
> resume there, and after approval opens a replacement Codex agent in that
> workspace without requiring the owner to administer Git.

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

A later incident exposed the opposite risk: an agent remained in an older
Paseo workspace and reported that checkout as the latest reviewed state even
though the exact successor plan was preserved in another clean worktree. The
agent found the successor only after the owner supplied the missing handoff and
challenged the stale conclusion. No Git data was lost, but command-directory
selection alone would not have corrected the files, changes, and context shown
to the owner in the existing Paseo session.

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

1. **Continue commands in the qualified worktree.** This can complete shell
   work, but the old Paseo session may still show stale files and context. The
   later incident demonstrates that this is not a complete owner-facing fix.
2. **Rebind the live session.** This would align the UI and command context,
   but the installed Paseo CLI exposes no supported rebinding operation.
3. **Fail closed and start a replacement agent after one owner confirmation.**
   Compare the active workspace with the exact worktree, branch, and checkpoint
   in the governed handoff. On a mismatch, do no target work. When exactly one
   clean match exists, ask whether to resume there; after approval, reuse or
   register that worktree under the existing repository project, start a Codex
   agent in it, pass the exact target, branch, checkpoint, and next action, and
   open the agent in Paseo Desktop.

Option 3 is the smallest complete correction. It uses the current Operations
inventory and supported Paseo commands. It adds no workspace manager, live
transfer API, registry, controller, hidden state, or Git mutation.

## Recommendation and likely value

Correct the shared Operations/harness boundary so governed work begins by
comparing the active Paseo workspace with the exact worktree, branch, and
checkpoint already named by the current handoff. The workflow may perform the
read-only discovery needed for that comparison, but it performs no target work
from an older workspace.

When exactly one clean match exists, ask the owner once whether to resume in
that workspace. After approval, reuse its registered Paseo workspace or
register that exact worktree beneath the one existing repository project, start
a replacement Codex agent there, pass only the target, branch, checkpoint, and
next governed action, and open it in Paseo Desktop. The replacement agent
rechecks those values before continuing. The old agent returns control without
changing the target.

The workflow still stops when no exact match exists; several worktrees or
parent projects are plausible; a branch or Git operation is inconsistent;
ownership or dirt is ambiguous; repository identity or checkpoint conflicts;
or the supported Paseo replacement operation is unavailable. It does not
search for an abstract latest branch, switch branches, pull, merge, rebase,
create a Git worktree, or infer that a newer-looking commit supersedes the
qualified handoff. Pi behavior remains outside this minimum correction.

Focused checks should prove refusal before target work, the one confirmation,
correct project/workspace reuse or registration, replacement-agent creation,
handoff verification, and truthful visible files and changes. Human Acceptance
should run one Codex-through-Paseo journey that starts in an older workspace,
opens the replacement agent after approval, continues at the exact checkpoint,
and leaves the starting checkout unchanged.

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
worktree, switch branches, search for or select an unqualified newer commit,
invent live-session rebinding, add hidden state, add a workspace registry, or
define a new harness API. A future adopted change may use the installed
harness's existing workspace-registration, replacement-agent, and open-agent
operations only after the owner confirms the exact qualified destination. It
does not weaken repository, worktree, branch, checkpoint, cleanliness,
overlap, authority, or review qualification. Pi and other harness behavior
remain outside this minimum correction.

Raw session transcripts, hidden reasoning, unrelated user content, and private
machine details are excluded. Session identifiers and minimum relevant message
events are retained in the evidence so a maintainer with authorized local
access can locate the original records.
