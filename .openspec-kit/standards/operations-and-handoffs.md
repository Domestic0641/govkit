# Operations and handoffs

Use this standard for support records, Git checkpoints, and governed-action
handoffs. Governance owns approval, scope, lifecycle, continuation, stops,
safety, declarations, and control return. The review standard owns review
Preflight, stages, dispositions, and correction routing.

## Keep durable records in their owning location

Roadmap Develop Review uses one dedicated project-owned record linked from the
roadmap and support brief. It is operational evidence, not a second source of
strategy, state, or authority.

Schema artifacts remain authoritative. A change may use plainly named support
records such as `research.md` or `findings.md` when material content would
obscure them. These records are not mandatory placeholders, transcripts,
hidden state, or a parallel task system.

Before execution, `plan-review.md` records material plan input, Stage 1 packet,
Stage 2 dispositions, owner decisions, corrections, validation, and result.
After execution begins, `findings.md` holds material input and dispositions;
`evidence.md` holds actual proof, review returns, acceptance, completion,
archive, and roadmap-transition results.

Give each material item a readable section, not a Markdown table. Keep
`tasks.md` to implementation, documentation, cleanup, validation, and evidence
preparation. Review, acceptance, completion, archive, and roadmap transitions
belong to their lifecycle workflows and records.

## Resolve overlap proportionally

Before planning, Apply, isolated Stage 1, and completion or archive, resolve:

- exact files or repository state the action may change; and
- minimum files or state its validation, review, acceptance, or completion
  evidence depends on.

Important overlap exists when concurrent work changes either set. If it cannot
affect the named claim, record that boundary and continue. If it makes evidence
unreliable, repeat only the affected check. If work cannot be separated safely,
sequence it or return one owner decision. Do not create a repository-wide lock,
inventory, hidden state file, controller, or default managed worktree.

## Reuse owner-operated external advisory work

An owner may ask an external, owner-operated advisory agent to perform the
read-only thinking owned by Improvement Capture, Roadmap Develop, Change
Initiate, Plan Review, or Change Review. No other workflow is eligible under
this procedure. The named skill remains the procedure, and the presiding Codex
agent retains its local duties and every authority or mutation decision.

Before the owner starts that session, Codex prepares a brief handoff that:

- names the workflow, target, repository, and exact externally inspectable Git
  checkpoint;
- tells the external agent to read root `AGENTS.md`, this section, the named
  `osgk-*` skill, and the sources that skill requires for the assigned work;
- asks it to perform only the skill's eligible read-only work, discuss needed
  clarifications or confirmations with the owner, make no repository change or
  unavailable local effect, and claim no lifecycle or mutation authority; and
- asks it to return the
  [External Governed Work Packet](../docs/templates/external-governed-work-packet.md).

Do not restate the skill in the handoff. Use this route only when the checkpoint
actually exposes the assigned repository state. Material dirty, private,
generated, or runtime-only state stays local unless an existing safe snapshot
route exposes it.

### Publish and link one handoff safely

When the target is already externally inspectable, use it without publishing
anything. Otherwise, publication requires either a separate owner approval for
the exact push or an owner direction that already authorizes the exact commit,
push, verify, and handoff sequence. Neither route authorizes later pushes or
gives publication authority to the external agent.

Keep the advisory target commit immutable. Refuse overlap if project-root
`EXTERNAL_AGENT_HANDOFF.md` already represents an active handoff. Otherwise,
write the brief prompt there and create one child transport commit that differs
from its target only by that file. The file names the workflow, target,
repository, and target commit. Its immutable repository URL identifies the
transport commit; a commit cannot contain its own hash.

Before the push, freshly fetch the approved remote and qualify one destination
branch ref. Resolve the current branch's push remote, the repository default
push remote, then its configured remote; stop if the destination remains
ambiguous, fetch and push URLs disagree or are multiple, or the fetch mapping
does not expose the destination branch. Record the freshly observed remote tip
and require it to be an ancestor of the immutable target. Verify that the
transport commit's parent is the target and that no other path or commit has
entered the sequence. Push the exact transport commit to the exact branch
without force. Stop instead if the remote moved, the push is not a fast-forward,
or any fact is missing or inconsistent.

After the push, fetch again and verify that the destination resolves to the
exact transport commit, the target remains its parent, and both exact commits
are reachable through the external repository. Check the immutable handoff URL
through the owner's available authenticated repository view when anonymous
access is unavailable. Provide the link only after these checks pass. A failed
push or visibility check preserves the observed state and stops; it grants no
force-push, remote deletion, alternate destination, or retry against changed
facts.

When a usable returned packet has been preserved in the workflow's existing
owning record, remove the temporary file in that record's next authorized
checkpoint. If the owner cancels, publication or verification fails, no usable
packet returns, or result preservation cannot complete, stop the advisory
route. The owner may authorize one exact cleanup checkpoint that removes only
the stale handoff file and does not claim the external work completed. Until
preservation or cleanup completes, the path remains active and another handoff
must not replace it.

When the owner returns the packet and directs continuation, verify its workflow,
target, repository, checkpoint, completed and remaining work, evidence,
assumptions, decisions, required local checks, and limitations. The packet is
advice, not approval, acceptance, lifecycle state, or mutation authority. An
owner decision recorded in it may be reused only when Governance accepts its
source and scope and the owner's continuation direction covers the same
unchanged decision.

Check current local facts only where they can materially change the result:
relevant HEAD, branch or worktree identity, dirt, local commits, tool and
harness versions, platform or runtime constraints, dependencies, private or
generated artifacts, test capability, and project configuration. Do not expose
private state to make the external view complete. If these checks agree, treat
the applicable external reasoning as completed prior work. Do not repeat it
merely because another agent performed it.

Reopen only the affected conclusion when there is a concrete mismatch: wrong
workflow, target, repository, or checkpoint; relevant drift; unavailable
required evidence; conflicting current evidence; material local or
environmental evidence; or a materially incomplete or contradictory packet.
Preserve the packet's unaffected work. A determination that the governing
workflow requires to be independent or local remains local.

## Use structured OpenSpec diagnostics

Workflow operators use these commands to establish whether a selected change
may safely proceed.

Before a governed workflow mutates OpenSpec artifacts or lifecycle records,
run a fresh kit compatibility preflight for the selected change. A successful
check admits only that mutation boundary; do not reuse it as proof for a later
governed mutation in the same agent run. Generated workflows retain the bare
`openspec` command, so this is an admission check rather than a continuous
full-run executable binding. The preflight
resolves the exact runtime, consumes `doctor --json`, and stops on an explicit
unhealthy or error result. Preserve unfamiliar Doctor warnings exactly in the
result and apply normal governance disposition when they are consequential;
do not silently upgrade them or turn them into a local health-classification
table.

Use Status as the ordinary source for the selected root and action context.
Run `context --json` only when Status leaves the root, store, or member
relationship absent, ambiguous, or inconsistent. Continue only when Context
resolves the same selected relationship; otherwise return the exact ambiguity
for a decision. Do not run a mutating workflow while the relationship remains
unresolved, and do not create a competing root selector.

Runtime or generated-integration requalification also records `schemas
--json` and `templates --schema <schema> --json`. Match the Status-selected
schema's artifact IDs and source with every resolved template path and source.
Stable ordinary workflows consume current trusted requalification provenance
instead of adding redundant schema and template calls.

## Verify delta archive applicability

Archive applicability means confirming that a delta preserves or explicitly
replaces every applicable requirement and scenario in the current accepted
specification. A delta specification is the changed artifact; a delta
requirement is each operation block examined within it.

Use this protocol whenever a governed workflow plans or reviews changed delta
specifications before a plan checkpoint, plan stability, acceptance readiness,
or completion:

1. Record the exact OpenSpec CLI version used for status, instructions, and
   validation. Run `openspec show <change> --json --deltas-only` and preserve
   its changed requirement/scenario inventory.
2. Identify every changed delta requirement from that inventory and its current accepted-spec
   counterpart. For each `MODIFIED` requirement, compare the complete accepted
   scenario set with the delta rather than relying on matching titles or a
   passing validator.
3. Preserve every accepted scenario that remains valid. When the intended
   result replaces a requirement or its scenario set, express that intent with
   explicit operations supported by the installed OpenSpec version, such as
   `RENAMED`, `REMOVED`, and `ADDED`, instead of using omission inside an
   incomplete `MODIFIED` block.
4. Retain focused judgment for notes, warnings, migration or retirement
   meaning, authority, recovery, and unresolved applicability; Show does not
   establish those facts.
5. Run strict validation after the direct comparison. If validator behavior
   and archive applicability disagree, fail closed, record the version and
   mismatch, and route the plan defect through the owning review and Change
   Update before the current gate can pass. A temporary-copy archive may add
   evidence but never replaces the direct comparison or mutates the active
   change or accepted specifications.

Change Update invokes this protocol before checkpointing a changed delta.
Plan Review repeats it independently before declaring the plan stable. Change
Review repeats it before acceptance readiness. Change Complete retains its
completion guard; an upstream pass does not waive that final check.

## Checkpoint one governed workflow run

A **governed workflow run** begins with an owner invocation or automatic
handoff, includes one lifecycle workflow's mutation, required review, and
authorized corrections owned by that same workflow, and ends stable, stopped,
or handed to another lifecycle workflow. Its initial mutation, review record,
consolidated correction batch, bounded recheck in the presiding context, and at
most one newly introduced-defect follow-up finalize as one durable commit.

### Choose the checkpoint action

Choose the action below before performing the numbered procedure. A hash
mentioned in commentary or a review packet is provisional narration, not Git
dependency evidence.

| Observed state | Required action |
| --- | --- |
| No working commit exists for this run | Stage only run-owned paths, validate, and create the first mutation-prefixed working commit. |
| An approved non-lifecycle local write has no checkpoint yet | After its disclosed commit effect, fidelity, validation, and overlap checks pass, stage only its exact paths and create the approved prefixed commit. Each later approved write creates a new commit rather than amending its predecessor. |
| The expected working commit is dependency-free `HEAD`, its base and tree are reliable, all dirt is run-owned, and the current-ref publication procedure below passes | Amend it through automatic review and bounded same-run correction; preserve its lifecycle prefix and message. |
| Commentary or a review packet names that safe working hash, but no publishing ref or dependent commit exists | Treat the identity as provisional and amend the same commit. |
| The working commit is genuinely published, has a dependent commit, is not `HEAD`, contains unrelated paths, or otherwise fails amendment safety | Preserve it and stop that run. Qualified remaining work may create one explicitly linked consolidated successor. A package manifest that embeds the source commit is a genuine dependency: preserve that immutable source and put package evidence plus automatic review into the one successor. |
| A safe consolidated successor already exists | Amend that successor through stability. |
| The consolidated successor also fails amendment safety | Stop; do not create another correction commit. |
| A human invokes review outside an active mutation/review run and only the review record changes | The manual record-only exception may create one `review:` commit. |

Automatic review never creates a separate `review:` commit. Immediately before
every amendment, repeat the safety checks in step 8 below. These instructions
add no helper, wrapper, hook, controller, or executable enforcement, and
structural tests of their ownership do not certify universal agent behavior.
The approved non-lifecycle local-write row uses the same exact-path staging,
diff inspection, validation, commit, and failure-stop procedure below. Its
consumer supplies the approved prefix/message, paths, evidence dependencies,
and stop conditions. A failed check, unavailable Git or identity, failed
commit, or inseparable overlap leaves the exact state uncommitted. Local commit
authority grants no branch, push, merge, publication, or lifecycle effect.

### Establish current publication evidence before amendment

Immediately before amendment, capture the predecessor commit and intended tree.
Resolve one publishing remote by this precedence: the current branch's
`branch.<name>.pushRemote`, `remote.pushDefault`, then its
`branch.<name>.remote`. A repository with no configured remote may proceed as
local-only. Stop as ambiguous when more than one destination remains plausible,
fetch and push endpoints differ, either endpoint has multiple URLs, the fetch
refspec restricts or excludes remote heads, or the remote lacks the complete
`refs/heads/*:refs/remotes/<remote>/*` mapping.

For the supported common topology, run one fresh fetch of the selected named
remote and test whether the captured predecessor is an ancestor of any mapped
remote-tracking branch. Record the command class, sanitized remote identity,
observed containment, result, and limitation. Containment, a failed fetch, an
unavailable or ambiguous fact, or stale evidence makes amendment unsafe. No
containment establishes only that the predecessor is not currently reachable
from the declared freshly observed publishing refs; it cannot prove that the
commit was never published historically or sent elsewhere.

Another process can publish after this check and before or during amendment;
the procedure does not perform a second publication recheck after the commit or
claim to close that interval. User-controlled fast-forward-only pull is defense
in depth for later discovery, not a replacement for this check.

### Use the ordinary, inspectable Git procedure

After selecting the action, use these ordinary, inspectable Git commands:

1. Resolve the Git root and inspect branch, commit, staged, unstaged, deleted,
   and untracked state.
2. Name exact run-owned paths and evidence dependencies. Resolve overlap.
3. Record run id, lifecycle workflow, target, review baseline, session label,
   immutable base, expected working/final tree, prefix/message, and predecessor
   and successor links.
4. Review every owned file and relevant diff. Run focused validation and
   `git diff --check`.
5. Stage only exact owned paths; inspect staged names and diff.
6. Apply the selected table action. When it calls for the first commit, create
   one unpublished **working commit** with `roadmap:`, `initiate:`,
   `update:`, or `execute:`. A manual record-only review may use `review:`;
   completion uses `complete:`.
7. Give Review Preflight the factual mutation packet: immutable base, exact
   working commit/tree, target-specific baseline, changed paths and effects,
   affected claims and evidence, limitations, and uncertainty. Preflight alone
   applies the shared review procedure to classify scope, select Stage 1, and
   when required resolve and dispatch one isolated reviewer. The mutation
   workflow does not choose review mode or a reviewer configuration. Stage 2
   writes records, routes corrections, and decides stability.
8. Immediately before amendment, run
   [Establish current publication evidence before amendment](#establish-current-publication-evidence-before-amendment).
   Stop unless that fresh check passes.
9. Verify all of the following. Missing evidence fails closed:
   - expected working commit is unpublished `HEAD` with expected tree/parent;
   - the immediately preceding publication-evidence procedure passed and no
     dependent commit names it as parent;
   - staged, unstaged, untracked, and deleted paths are run-owned;
   - immutable base remains an ancestor and evidence dependencies are reliable;
   - focused validation and `git diff --check` pass.
10. When the selected table action calls for amendment, amend only that safe
   working commit and preserve its lifecycle prefix
   and message. Report immutable base and current tree during the run; report
   final commit only after the last amendment.
11. A first-plan mutation, its Plan Review record, and successive Change Update
    corrections for that same unpublished plan are one governed correction
    run. While amendment remains safe, every Update return and bounded recheck
    amends the same working commit; do not finalize merely to cross between
    Plan Review and Change Update. Finalize when the plan becomes stable or the
    run stops. For other cross-owner handoffs, finalize before the next
    workflow begins.
    **Published, depended-on, or otherwise unsafe-to-amend working commit ->
    preserve it; create one explicitly linked consolidated successor for all
    remaining plan corrections; never create one commit per correction.**
12. Report final commit, evidence, predecessor/successor links, limitations,
    and remaining dirty paths.

A governed skill invocation includes local checkpoint permission for its exact
owned paths. It never implies push, publication, deployment, destructive
recovery, history rewriting outside the safe working commit, or permission to
include unrelated dirt. Do not commit failed validation, unsafe partial state,
or inseparable overlap unless the owning lifecycle explicitly requires an
evidence-only recovery record.

## Hand off exact state

Report:

- phase, lifecycle gate, target, and roadmap relationship;
- completed result and project-owned files changed;
- artifacts and visible support records;
- validation, real-use evidence, review/acceptance status, and limitations;
- checkpoint and unrelated dirt; and
- exactly one recommended next governed action plus required owner permission.

End with the Governance footer. A handoff reports the current frame; it does
not activate a gate or authorize the next action.
