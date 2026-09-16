# Make Pi and Paseo resume established OpenSpec change worktrees

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Make Pi and Paseo resume established OpenSpec change worktrees
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Working on an existing OpenSpec change through Pi and Paseo can leave the agent
in a stale or differently named workspace instead of the change's established
Git worktree. Pi binds a session to its startup directory, while Paseo may
create a convenient workspace whose branch identity does not match the
Governance Kit's `change/<change-name>` lineage.

This affects owners and agents resuming governed planning, execution, or review.
They may need several sessions, manual worktree discovery, duplicate environment
setup, cleanup, and long handoff prompts before work can continue safely.
Commands may also run in the session's original checkout even after the agent
has identified the correct worktree.

The desired outcome is:

> Resuming an existing OpenSpec change through Pi and Paseo reliably starts Pi
> in the one qualified worktree for the established change branch and
> checkpoint, or stops with an exact fresh-session handoff before any
> change-relative command runs.

## Current understanding and evidence

A reproduced change had three relevant checkouts:

- the main checkout on the default branch;
- a Paseo workspace on a generated branch at an older reviewed-plan
  checkpoint; and
- the established `change/<change-name>` worktree at the current execution
  checkpoint.

Three Pi sessions exposed the failure mode:

1. A session rooted in the Paseo workspace correctly saw the OpenSpec change,
   but it was operating from the generated branch at the older checkpoint.
2. A later session was explicitly told to use the established branch and newer
   checkpoint. It found the correct dedicated worktree, but its first setup
   command still ran from Pi's original Paseo checkout and created an ignored
   virtual environment there before the mistake was detected and cleaned up.
3. A session started from the default-branch checkout created the correct
   governed worktree, then had to stop and ask for a fresh Pi session because
   changing directories could not safely rebuild Pi's directory-bound context.

Git inspection confirmed that the generated Paseo branch and established
change branch were separate refs at different checkpoints. OpenSpec status also
differed by checkout: the active change was absent from the default-branch
checkout and present in the Paseo worktree.

Pi version `0.84.4` documents that sessions are stored by working directory and
that `--session <path|id>` resumes a selected session. The Governance Kit
correctly warns that shell `cd`, `process.chdir()`, or an extension must not be
assumed to rebuild commands, Git identity, context files, extensions,
autocomplete, and displayed branch. The remaining defect is that the combined
Pi/Paseo route does not provide a reliable, direct transition from an existing
change identity to a Pi process rooted in its established worktree.

The evidence is a bounded local reproduction. It does not establish behavior
for every Pi or Paseo version, platform, configuration, or invocation path.
Private paths, host identity, domain information, raw sessions, and unrelated
logs are intentionally omitted.

## Exploration, ideas, and options

The credible options are:

1. **Keep the current manual handoff.** Agents can discover the correct
   worktree, stop, and tell the owner to start another Pi session there. This is
   safe but repeatedly shifts routine repository placement back to the owner.
2. **Allow live-session directory transfer.** This would be convenient, but a
   shell directory change is unsafe unless the installed Pi version proves that
   every directory-bound resource is rebuilt consistently.
3. **Bind before Pi starts.** Resolve the established branch, checkpoint, and
   worktree first, then launch or resume Pi with that directory as its process
   root. If an already running session is rooted elsewhere, produce or execute
   one explicit fresh-session transition rather than continuing through
   `git -C` and shell `cd` workarounds.
4. **Add a workspace registry or controller.** This could coordinate tools but
   would duplicate Git and OpenSpec state and conflict with the Kit's existing
   source-of-truth boundaries.

## Recommendation and likely value

Use option 3 as the smallest complete correction. Add a version-qualified
Pi/Paseo resumption adapter or documented launcher contract that:

1. accepts an existing OpenSpec change identity;
2. resolves the qualified `change/<change-name>` branch and current checkpoint;
3. reuses exactly one matching clean worktree or creates one only under the
   existing lineage rules;
4. starts or resumes Pi with that worktree as the actual startup directory;
5. verifies inside the new Pi process that repository root, common Git
   directory, branch, checkpoint, dirt, OpenSpec status, loaded context, and
   displayed workspace agree; and
6. refuses stale, generated, ambiguous, or differently named Paseo workspaces
   unless their branch and checkpoint are explicitly adopted through the
   existing reconciliation rules.

A live Pi session must not claim successful transfer based only on `cd` or
`git -C`. When complete rebuilding of Pi's directory-bound state is not
supported and verified for the installed version, the adapter should perform
or return one exact fresh-session transition.

This keeps Git and OpenSpec authoritative, adds no workspace registry, and does
not change lifecycle authority. It should reduce wrong-checkout effects,
repeated environment setup, manual branch reconstruction, and handoff overhead
while preserving the existing safety boundary.

## Related proposals and roadmap fit

The active `durable-agent-session-provenance` proposal concerns retaining and
retrieving session evidence by finalized Git checkpoint. It does not solve
startup-directory or worktree binding, so this bug remains a separate,
independently useful correction.

No matching active bug packet or open Governance Kit pull request was found.
No current roadmap relationship was established. Adoption should proceed
through Change Initiate unless later portfolio inspection identifies a genuine
multi-change roadmap dependency.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This packet does not authorize changes to Pi, Paseo, Governance Kit workflows,
OpenSpec behavior, project repositories, session storage, worktrees, branches,
roadmaps, or active changes. It does not authorize publication, a pull request,
implementation, migration, or cleanup.

The proposal does not require transparent live-session transfer, a persistent
workspace registry, automatic branch movement, or support for unavailable
unpublished checkpoints. Any implementation must retain the existing refusal
rules for ambiguous, dirty, occupied, divergent, missing, or conflicting
workspaces and must remain version-qualified for Pi and Paseo behavior.
