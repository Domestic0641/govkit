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

## Keep one governed Git lineage

A governed change uses one ordinary branch from Initiate through Completion.
Its deterministic default is `change/<change-name>`. The first plan handoff
records the change name, branch, trusted base, and initial tip. Git and OpenSpec
remain the live sources for later operational and lifecycle state: rediscover
the current tip, worktree, cleanliness, and relevant OpenSpec status at entry,
resumption, handoff, completion, and cleanup. Do not maintain a registry,
controller, or parallel disposition state machine in prose. A branch reports
location; it is not authority, a lock, or proof that its tip is trusted.

Before creating, adopting, switching, publishing, integrating, or removing a
workspace:

1. Resolve the repository with `git rev-parse --show-toplevel` and the shared
   repository identity with `git rev-parse --git-common-dir`. Inspect
   `git symbolic-ref --quiet --short HEAD` (or record detached HEAD),
   `git rev-parse HEAD`, active Git operations, and
   `git status --porcelain=v1 --untracked-files=all`.
2. Parse `git worktree list --porcelain -z` as NUL-delimited records. Compare
   canonical paths, exact `HEAD`s, branches, detached state, and prunable
   annotations; do not parse the human display.
3. Reuse exactly one matching workspace. An eligible current detached
   tool-created worktree may attach the governed branch only when its `HEAD`
   is the qualified tip and the branch is not checked out elsewhere. An
   eligible tool-created branch may be adopted only after its base, tip,
   ownership, and name are reconciled and recorded.
4. Refuse duplicate or nested worktrees, an occupied branch, wrong repository
   or common directory, missing path, dirty or ambiguous ownership, unresolved
   Git operation, divergent tip, or more than one plausible workspace. Retain
   and report state; never force a second checkout or silently move a ref.
5. Create a workspace only when none can be adopted. Initial creation starts
   the default branch at the verified trusted base. First publication and
   resumption are different operations: publication resolves and verifies an
   authorized same-named destination independently of any unsuitable upstream;
   resumption uses the qualified local or published change checkpoint. If an
   unpublished checkpoint is unavailable on this machine, stop instead of
   recreating it from the default branch.

Apply version-sensitive Codex, Pi, and Paseo workspace and session behavior
through the [harness workspace adapters](harness-workspaces.md). These tools may
be nested or concurrent rather than mutually exclusive. Harness convenience
never overrides the common checks.

When Paseo is the active outer harness, supply this section's repository,
branch, checkpoint, worktree, cleanliness, publication, and Git-operation
facts to the canonical
[Paseo workspace admission](harness-workspaces.md#paseo-workspace-admission).
Operations does not reinterpret its compatibility, placement, or archive
result. References here to occupied branches, worktrees, and cleanup state
retain their Git and resource-safety meanings.

## Preserve relied-upon checkpoints and correct with successors

One lifecycle workflow normally produces one working commit. Amendment remains
allowed only while the expected working commit is unpublished `HEAD`, has its
expected parent and tree, has no dependent commit, contains only run-owned
paths, passes validation, and has not become a substantive review or other
reliance boundary. Narrating a provisional hash before substantive review is
not reliance. Substantive review using it as a baseline or result, publication,
reference, acceptance, handoff, downstream use, or any other dependency makes
the identity immutable.

After reliance, keep every predecessor reachable and put each coherent,
qualified correction or explicit acceptance-record batch into one explicitly
linked successor on the same governed branch. Do not create a commit per
finding or restart complete review by default. Keep known pending review and
acceptance records in the current safe tip until a qualified remote consumer
needs that exact tip. If that tip has itself become relied upon, preserve it
and use the next normal linked batch; this is ordinary continuation, not an
override or a lineage-wide successor quota. Record which assumptions and
checks the batch invalidates and repeat only those checks; preserve unaffected
evidence. Apply the rule to the combined correction batch and return
plan-changing effects through the owning review and update route.

## Compose two changes without moving either lineage

Sometimes two unfinished changes may affect the same behavior. To check whether
their exact current versions work together, pin both change names and tips plus
their common or trusted base, then combine them in a temporary detached
worktree (or a verified test-only branch when a tool requires one). Do not move
either change's branch. Record the inputs, method, order, result, limitations,
publication facts, and any conflict, dirt, or recovery owner. The result is
evidence only; it does not establish correctness, acceptance, completion,
dependency, or integration for either change.

The earlier change owns a deferred observation. Ordinary qualification may
select a later independently valuable change to satisfy it, without a
reciprocal dependency, scheduler, or future-change registry. A fixture, probe,
example, or test application with no independent outcome stays inside the
change it verifies. After a successor, repeat only composition checks whose
inputs or assumptions changed. Remove a clean reproducible composition
worktree only after verifying both canonical refs are unchanged; retain dirty,
failed, conflicted, or ambiguous state with exact recovery facts.

## Publish, integrate, and close deliberately

### Select a repository publication policy

Qualify one repository policy: `manual`, `balanced`, or `always`. A durable
selection has one location: a `Repository publication policy` heading in the
project-owned portion of root `AGENTS.md`, outside the managed OSGK block,
containing `Policy: <value>`. `balanced` is recommended, never selected by
default. `manual` needs exact authority for every OSGK-issued remote action; `balanced`
keeps speculative work local and publishes only for remote reliance; `always`
publishes each durable checkpoint. Both `balanced` and `always` close a
successful completion by publishing the integrated default tip and may delete
an eligible integrated remote topic branch after verification. Pull-request
collaboration is a separate repository rule or owner choice, not a publication
policy. Repository-configured
automatic head deletion may occur during an authorized pull-request merge under
any cadence and must be disclosed before that merge.

The legacy values `local-only`, `publish-on-reliance`, and `pull-request` are
migration inputs only. They do not authorize the new completion publication or
remote deletion. Change Initiate obtains an explicit change-scoped or standing
selection before treating a legacy declaration as authority. An absent
declaration follows the same choice; a declined persistent selection remains
change-scoped. A selection never supplies credentials, permits a pull request,
repository-setting change, force operation, or an unlisted remote effect.

A remote-aware view or review keeps three roles separate: the qualified
published default or prerequisite ref is the comparison base, the local change
branch is the governed lineage, and the same-named remote topic branch is the
publication destination. Tracking configuration, `pushRemote`, and an older
topic checkpoint never change the first role. Before representing a governed
branch as bounded to its own change, verify that the consumer's comparison base
contains the qualified local base. `balanced` and `always` publish the exact
authorized checkpoint needed to make the view truthful; `manual` performs an
exact publication only when separately authorized. A verified sufficient
relationship is current; only an insufficient or unknown relationship that
cannot be corrected safely is reported as unable to establish a bounded diff.

### Resolve one publishing destination

Every publisher uses this one rule. Resolve the canonical repository, then
select `branch.<name>.pushRemote`, `remote.pushDefault`, or
`branch.<name>.remote`, in that order. If none is configured, use the sole
remote whose fetch and push endpoints match the already-qualified repository.
Use the same-named remote branch. Require exactly one fetch URL, one push URL,
matching endpoints, and the complete remote-head mapping. Stop when no unique
safe destination exists, including multiple compatible remotes, incomplete
mappings, differing endpoints, or detached or conflicting state. Do not ask
the owner to choose routine Git mechanics.

Every authorized push uses explicit local and remote refs without force,
verifies the expected remote predecessor and exact resulting tip, and stops on
ambiguity, divergence, missing authority, or failed verification. Tracking may
be configured afterward for convenience but is not a first-publication
prerequisite. Consumers reference this rule instead of restating it.

For a qualified GitHub repository, inspect its effective integration policy
with:

```sh
node .openspec-kit/bin/github-repository-policy.mjs --repository OWNER/REPO
```

The read-only report resolves the default branch, repository merge strategies,
all active rules GitHub returns for that branch, applicable classic branch
protection, and `delete_branch_on_merge`. Active rules include applicable
organization rulesets. The result is only `direct-eligible`, `pull-request`,
`incompatible`, or `unresolved`. An empty repository-ruleset list is
insufficient by itself because classic protection is separate. A 404 from
classic-protection inspection does not establish absence for a branch reported
as protected. Stop before integration when the report is unresolved or
incompatible with the required checkpoint-preserving merge commit. Re-run it
immediately before integration; settings constrain the route but grant no
credentials, acceptance, push, pull-request, merge, bypass, deletion, or
setting-change authority.

### Integrate accepted change checkpoints

Completion names accepted checkpoint **A**, authorized completion descendant
**C**, qualified target **T**, and no-fast-forward merge **M** with parents
**T** then **C**. Before archive, inspect executable dependencies and incoming
references to the exact retiring active-change path; use a durable accepted or
archived source after the move, or stop before the transaction. Before
integration and cleanup, reconcile the live change tip, **A**, **C**, and every
recovery checkpoint from this completion journey. Necessary recovery ancestry
must be in **C**; intentionally excluded recovery content remains an explicit
retained recovery container rather than a closure claim. Immediately before
integration, re-read every target, policy, authority, overlap, and safety
guard. On a permitted direct route, create and verify **M** locally. On a
required-pull-request route, publish **C** according to its cadence and
separate authority, use an authorized merge-commit pull request, then verify
the host-created **M**, its exact parents **T** then **C**, and the published
default tip. Squash, rebase, linear history, a disabled merge-commit strategy,
or an unverifiable result does not satisfy this governed-change integration
boundary. Do not change settings or bypass a rule.

### Clean integrated local state

Local cleanup is eligible only when the actual local or remote integration
identities above pass, the worktree is contained in the intended repository
and clean including untracked files, no operation or ambiguity remains, and no
active workspace needs the branch. For a Paseo-owned worktree, eligibility
does not authorize removal: Change Complete retains the workspace by default
and OpenSpec archival proceeds independently. Only later exact owner Direction
for the named workspace, after worktree/session/teardown consequence disclosure
and fresh safety qualification, permits Paseo archival. Verify inactive state,
worktree release, and retained history before any remaining eligible branch
cleanup. For other eligible state, update the qualified local target to a
verified remote merge when needed and safe, then use ordinary
`git worktree remove <exact-path>` followed by ordinary merged local-branch
deletion; never force cleanup.

Before an authorized GitHub pull-request merge, inspect
`delete_branch_on_merge`. If it is enabled and recovery still depends on the
topic ref, stop until another qualified recovery container preserves that
state. After merge, inspect the actual remote ref. Record verified absence
without sending a duplicate deletion. If it remains, `balanced`, `always`, or
separate exact `manual` authority may delete it only after expected-tip,
containment, protection, and recovery checks pass. Configuration alone never
proves deletion; an unknown or unsafe result retains the ref.

On a permitted direct route, `balanced` and `always` push and verify the exact
integrated default tip once, then reconcile the remote topic ref. The verified
merge/default ref and independently verified topic-ref presence or absence are
the completion result; do not create another evidence commit or publication.
A required-pull-request route sends no bypassing default push and opens no
second change-specific pull request; the durable GitHub pull-request and merge
record plus independently verified refs carry the result. Never force, retry
automatically, or roll back a safe integration publication.

### Retain and report recovery state

At entry and completion, inventory relevant state read-only. Durably record
only the initial binding, relied-upon checkpoints, consequential publication,
integration, and cleanup results, and facts needed to recover from an abnormal
stop. For dirty, untracked, failed, unmerged, occupied, missing, or ambiguous
state, report repository, worktree, branch, tip, cleanliness, publication,
failed operation, and recovery owner.

### Maintain historical containers explicitly

Historical cleanup is a separately invoked maintenance operation, not an
ordinary Change Complete stage, prerequisite, or proof obligation. It begins
with an exact read-only inventory of worktree paths, branches, tips, occupancy, dirt, merge
reachability, remote refs, and recovery dependencies. Remove only a clean,
contained worktree and then its branch when that branch is merged into the
selected local target. A remote ref additionally needs standing or exact
authority, current inspection, and containment in the published default branch.
Dirty, occupied, unmerged, divergent, missing, or ambiguous state is retained
and reported. `git worktree prune` is reserved for inspected administrative
records whose directories are already missing: run `git worktree prune --dry-run`
first and mutate only under exact cleanup authority. Pruning never replaces
worktree removal or branch deletion.

## Reuse owner-operated external advisory work

An owner may ask an external advisory agent to perform the
read-only thinking owned by Improvement Capture, Roadmap Develop, Change
Initiate, Plan Review Stage 1, or Change Review Stage 1. No other workflow is
eligible under this procedure. The named skill remains the workflow owner, and
the presiding governed agent retains its local duties and every authority or
mutation decision.

The owner may start with the presiding governed agent or directly with the
external advisory agent.

### Select the route and prepare an outbound assignment

For governed-agent-first work, the presiding governed agent performs only the
current or local qualification needed to prepare an accurate assignment. After
successful publication and verification, its final response is the brief
handoff, with no introduction, trailing commentary, Governance status, or
instruction to extract part of the response. Transient progress updates may
precede that final response only when higher-priority runtime instructions
require them; they do not become part of the transferable handoff. Use this
exact outer structure so the external agent can tell what belongs to its
assignment:

```markdown
# External Governed Advisory Handoff

This entire response is the assignment for the external advisory agent. It
permits only read-only advisory work and grants no lifecycle, mutation,
acceptance, or publication authority.

<brief handoff content>

— End of External Governed Advisory Handoff —
```

The brief handoff content:

- names the workflow, target, repository, and exact externally inspectable Git
  checkpoint;
- tells the external agent to read root `AGENTS.md`, this section, the named
  `osgk-*` skill, and the sources that skill requires for the assigned work;
- asks it to perform only the skill's eligible read-only work, discuss needed
  clarifications or confirmations with the owner, make no repository change or
  unavailable local effect, and claim no lifecycle or mutation authority; and
- asks it to return the
  [External Governed Work Packet](../docs/templates/external-governed-work-packet.md).

### Classify direction and publish the outbound checkpoint

Before preparing or consuming a packet, determine the direction from the
owner's request and supplied material:

- An explicit request to send, assign, or hand work to an external agent is
  outbound.
- A supplied External Governed Work Packet together with a request to
  continue is inbound.
- If the wording or material supports both readings, ask the owner to choose
  outbound or inbound. Produce or consume neither packet type until the
  direction is clear.

An explicit route does not need a redundant direction confirmation. For a
governed-agent-first outbound route, a clear, qualified owner Direction to
produce the handoff authorizes exactly one safe, non-force publication attempt
needed to expose the exact checkpoint. The workflow consumes that authority;
it does not create it. Do not retry after a failed or ambiguous attempt
without renewed qualification. Inbound continuation does not publish the
packet or the inbound work.

Immediately before returning an outbound handoff, perform this sequence:

1. Capture the exact committed checkpoint that the handoff will name. A dirty
   worktree, uncommitted content, or prompt text is never included in the
   publication.
2. Apply [Resolve one publishing destination](#resolve-one-publishing-destination)
   to the attached branch. A detached, conflicting, absent, or ambiguous
   destination stops before handoff production.
3. Inspect the committed reachability that the update would expose. Fetch the
   selected remote when the topology permits it, enumerate commits not yet
   reachable from its mapped heads, and reject unintended, sensitive, or
   otherwise unsafe committed history. A clean worktree is not evidence that
   the proposed reachability is safe.
4. Require a safe non-force update. If the remote branch exists, verify that
   its current ref is an ancestor of the exact checkpoint with
   `git merge-base --is-ancestor`; if it does not exist, treat creation as a
   new branch and verify the destination remains unambiguous. Do not merge,
   rewrite history, or use force semantics.
5. Push the exact checkpoint to the same named remote branch with ordinary
   `git push` semantics. Authentication failure, push failure, or an unsafe
   result stops before the handoff is composed.
6. Verify the remote ref independently with `git ls-remote` and compare its
   resolved object ID with the exact checkpoint. A missing, changed, or
   unverifiable result stops before the handoff is returned.

Only after all six steps succeed may the brief handoff identify the externally
usable repository, remote ref, and exact checkpoint. This bounded authority
does not authorize a force push, tag, merge, pull request, release, prompt
publication, unrelated branch update, inbound publication, or any later
external effect. Deleting a remote ref would be a separate destructive effect
and cannot retract objects already fetched by another party.

Do not restate the skill in the handoff. The outbound prompt is transport, not
governed state: do not write, version, publish, lock, or clean it up. When an
actual review target is not externally visible, use an existing authorized
repository publication or frozen-snapshot route; this procedure creates no
special publication route for the prompt.

### Perform and return external advisory work

For external-agent-first work, the owner may begin without a presiding
governed-agent session.
The external advisory agent identifies the repository and exact Git checkpoint it
actually inspects, reads root `AGENTS.md`, follows its link here, and reads the
named `osgk-*` skill and the sources required for its assigned work. It performs
only eligible read-only work, discusses needed clarification or confirmation
with the owner, makes no repository change or unavailable local effect, claims
no lifecycle or mutation authority, and returns the packet. Improvement
Capture, Roadmap Develop, and Change Initiate may begin from a proposed target
that does not yet exist as a repository artifact; the packet binds the result
to the project-context checkpoint and proposed target for later local routing.

Before returning, the external advisory agent re-reads this section and the named
skill's applicable work. It corrects omitted assigned work, excess role or
authority claims, unclear completed-versus-local work, missing material
evidence or limitations, and missing checkpoint or skill identity. This is a
producer self-check, not another reviewer or evaluation framework.

One requested External Governed Work Packet returns as ordinary Markdown, not
in the whole-response outbound handoff envelope. When an assignment explicitly
requests several independent packets, each may be returned in a separate
copy-pastable Markdown code block with minimal surrounding text. This is a
transport choice, not a packet schema.

### Qualify returned work and validate the host

When the owner returns the packet and directs continuation, the presiding
governed agent checks its
repository, target or proposed target, exact checkpoint, eligible workflow,
shared procedure and governed-skill basis, eligible work performed,
workflow-specific result, completed and remaining work, evidence, assumptions,
decisions, required local checks, authority boundaries, and limitations. Judge
these observable facts; do not try to prove hidden reasoning or rerun the
workflow merely to test compliance. The packet is advice, not approval,
acceptance, lifecycle state, or mutation authority. An owner decision recorded
in it may be reused only when Governance accepts its source and scope and the
owner's continuation direction covers the same unchanged decision.

If external-first work proposes the wrong eligible workflow, qualify the
current route locally, correct only the affected routing or content, and
preserve reusable analysis. The external recommendation does not establish the
authoritative lifecycle route.

Check current local facts only where they can materially change the result:
relevant HEAD, branch or worktree identity, dirt, local commits, tool and
harness versions, platform or runtime constraints, dependencies, private or
generated artifacts, test capability, and project configuration. Do not expose
private state to make the external view complete. If these checks agree, treat
the applicable external reasoning as completed prior work. Do not repeat it
merely because another agent performed it.

When behavior or compatibility can materially change the result, use the least
elaborate faithful fact, command, smoke invocation, integration exercise,
generated-artifact load, runtime observation, or visual observation. Host
validation is not limited to static repository facts.

### Adopt validated substance without redesign

An external advisory agent completes each material conclusion that owner direction, the
inspected checkpoint, accepted specifications, Governance Kit standards,
repository-visible evidence, and proportionate available external evidence can
support. It does not leave architecture, alternatives, scope, requirements,
tasks, evidence, corrections, or other supportable reasoning for the receiving
agent merely because that agent owns local writes. Local work is limited to
observable applicability and facts that are genuinely unavailable externally
or current only on the host.

For a consequential host-only check, state proportionately the unknown fact,
why it is unavailable, the conclusion that depends on it, the expected result
when supportable, what remains settled if that result is confirmed, and exactly
what dependent material reopens if it is contradicted. The local check is a gap
check, not a second semantic review.

After applicability and current/local gap checks succeed, treat applicable
artifact or correction realization as completed prior substantive work. The
receiving agent may adapt host-established mechanics such as current schema
paths, supported syntax, direct accepted-spec operation classification, code
locations, command names, test invocation, and required formatting. It may not
use translation to simplify away, broaden, replace, re-decompose, or reinterpret
settled design, requirement, task, evidence, correction, or rationale. A
substantive contradiction reopens only dependent material; unaffected advisory
work remains settled. A new consequential choice returns through the owning
workflow.

Validated realization remains a write-time source alongside confirmed
protected meaning, host-validation results, and explicit governed divergences.
A concise confirmation or workflow summary does not replace the detailed
realization. Actual writers use all four inputs together.

Reopen only the affected conclusion when there is a concrete mismatch: wrong
workflow, target, repository, or checkpoint; relevant drift; unavailable
required evidence; conflicting current evidence; material local or
environmental evidence; a missing required result; an improper authority
claim; or a materially incomplete or contradictory packet.
Preserve the packet's unaffected work. A determination that the governing
workflow requires to be independent or local remains local.

### Preserve the source proportionately

When external work is incorporated into a durable governed result, preserve
its material conclusions, reasons, credible alternatives and trade-offs,
boundaries, deferrals, limitations, applicable owner decisions, and revisit
conditions to the extent needed for the current decision and reasonably
foreseeable reuse. Simplify and summarize freely when meaning survives. Do not
silently change or discard material source reasoning merely because the owning
artifact should be concise. When current facts, Governance, or an owner
decision changes an external conclusion, preserve useful unaffected reasoning
and make the material divergence visible.

Put every current constraint in its normal canonical owner. Separately, before
finishing durable incorporation, decide proportionately whether those owning
records preserve the packet's useful source reasoning. If they do, the normal
records are sufficient and no separate packet needs to be retained. If
substantial original reasoning would otherwise be expensive to reconstruct,
or would make the canonical artifact difficult to use if included there,
preserve the complete curated External Governed Work Packet as a linked,
attributed, checkpoint-bound, noncanonical source in an existing support or
reference boundary appropriate to the workflow. Record one of these two
results in the workflow's existing record or support-material decision, and
include the packet locator in a retention result. The consuming workflow
remains incomplete and must not report durable incorporation complete until
that result is recorded. Do not create a universal packet store, registry,
completeness matrix, semantic-diff process, fidelity score, transcript archive,
or raw chain-of-thought record.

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
Apply [Resolve one publishing destination](#resolve-one-publishing-destination)
to the current branch. A repository with no compatible remote may proceed as
local-only; any ambiguous destination makes amendment unsafe.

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
