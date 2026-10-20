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
`evidence.md` holds actual proof, completion, archive, and roadmap-transition
results. Review execution, checkpoint and finding, and each acceptance result,
have one authoritative existing change-local entry; `evidence.md` may reference
that entry rather than duplicate it. Keep material findings and dispositions
in their owning record; do not create an empty `findings.md`.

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

## Check duplication before creating a target

Apply this procedure only when creating a new canonical change, improvement or
roadmap identity. An existing target's qualification, continuation or preflight
has no creation-scan dependency and may proceed offline. A clean scan is evidence,
not permission to create, adopt, resurrect, check out or publish anything.

1. Resolve the exact target kind, date-free identity and owning GitHub repository
   under the receiving workflow's authority. Qualify the repository against its
   trusted remote/owner sources; a branch name or supplied packet cannot choose it.
2. Before the first new branch, worktree, scaffold, collection write or
   preparatory remote Git object, obtain one bounded read-only observation of the
   default branch, all accessible live branch heads and every open unmerged PR
   head, including drafts and necessary fork heads. Exhaust pagination and pin
   content reads to immutable object IDs. Inspect canonical active and archive
   marker paths for the same kind/identity; improvement identity is unique across
   bug and feature classes. Equal immutable objects may share a content read.
   Default-index code search or fetched local refs alone cannot establish this
   coverage. Inaccessible necessary sources, truncated trees, incomplete pages,
   authentication/rate limits or uncertain identity stop new-target creation.
3. Present exact active, archived, canonical-branch or PR matches and their source
   revisions. Stop duplicate creation pending an informed owner reuse/checkout or
   disposition decision; do not silently resurrect an archived identity. Report
   materially similar differently named opportunities for owner judgment when
   observed; do not invent a semantic similarity classifier.
4. Bind the observation to repository, kind/identity, default branch, live branch
   membership and object IDs, PR membership/state/draft/head IDs and complete
   content coverage/result. An observation obtained directly for the impending
   creation decision may suffice. Before using earlier evidence, recheck its
   mutable dependencies. Changed or unverified dependencies invalidate dependent
   clearance; obtain and assess a fresh bounded observation or stop. Time alone
   is not freshness. This check detects observed duplication, not an atomic
   reservation or global uniqueness guarantee.
5. With complete applicable coverage and no demonstrated duplicate, continue the
   receiving workflow's independent authority, placement, source and write gates.
   Keep local and remote evidence separately attributable in the owning record.
   The scanner creates no lifecycle decision, standing network dependency or
   permission. Do not poll, fetch, move refs or check out a remote-only match.

### Qualified checkout route

Use the repository-root read-only front door after qualifying read access:

```sh
./osgk target-creation-check --repository OWNER/REPO --kind change --identity proposed-slug --json
```

Use `improvement` or `roadmap` for the other kinds. Windows uses `osgk.cmd`.
The command uses normal `gh api` authentication against GitHub, with no credential
copying. It returns `clear`, `collision`, `changed` or `incomplete` and finite
coverage limits. Only `clear` is eligible evidence; every other result stops
creation. The complete JSON retains revisions, sources, collisions and limits.

For a retained observation, add `--previous <trusted-observation.json>`. This
performs a fresh bounded scan and compares membership/revisions with that exact
prior result. `changed` invalidates earlier clearance; assess the new evidence
before any creation effect. A self-consistent JSON file is not authentic owner
approval or trusted evidence by itself. Never treat a saved timestamp as a lease.

### GitHub-only Improvement Capture route

GitHub-only and fork-only Capture advisors return complete sanitized candidate
substance manually. They create no repository object, ref, commit or PR. The
qualified local receiver runs the applicable creation observation and [canonical
capture procedure](improvement-proposals.md#choose-the-repository-before-capture).
Read-only historical PR discovery remains part of collision/ownership safety;
Issue return transport is unchanged and is not an intake alternative.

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
5. Create a workspace only when none can be adopted. A lifecycle-specific
   harness route may narrow these generic mechanics: whenever a qualified
   Paseo-bound lifecycle assigns destination placement to Harness Workspaces,
   transfer precedes mutation placement and the source must not substitute
   direct `git worktree add`. Initial creation starts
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

For every change-relative mutation, verify from Git that the process is in the
one registered non-primary worktree for the canonical branch and required
checkpoint. Missing, wrong, duplicate, detached, or primary-checkout placement
stops mutation. Ordinary authorized dirt is neutral to placement; each
lifecycle phase applies its separate cleanliness and checkpoint rules. The
[Paseo provisioning adapter](harness-workspaces.md#paseo-workspace-provisioning)
may create or open the exact workspace but never decides placement authority.

When an active topic must incorporate a qualified default update, merge default
history; do not rebase or rewrite relied-upon checkpoints. Requalify only affected
meaning, scope, proof and authority. This does not authorize conflict resolution
or publication beyond the calling workflow's grant.

## Preserve relied-upon checkpoints and correct with successors

Before amending a commit, check whether another actor or artifact needs that
exact identity to recover, verify, compare, reference, accept, or continue.
Substantive review using it as a baseline or result, evidence or package
dependencies, acceptance, exact-state transfer, downstream implementation,
and dependent commits are meaningful reliance. Publication is separately
amendment-unsafe because unknown external consumption cannot be disproved.
Preserve a published identity even without a named consumer. Merely mentioning
a hash in commentary or a pre-review packet is neither kind of reliance.

If anyone has relied on the commit, preserve it—even if it remains unpublished
`HEAD` with no dependent commit. Put authorized follow-up work in a new commit
linked to it on the same governed branch, keeping every earlier commit
reachable. Apply the same rule to each later commit. There is no lifetime limit
of one successor, but each later batch still needs its own authorization and
must stay within the existing correction limits.

If no one has relied on the commit, amendment is allowed only after every
existing safety check passes. Those checks require the expected unpublished
`HEAD`, a reliable parent and tree, no dependent commit, only run-owned paths,
passing validation, and current publication evidence. Missing or ambiguous
evidence stops amendment; creating another commit does not bypass that stop.

Group related corrections or explicit acceptance records into one authorized
batch rather than creating a commit for each finding or record. Keep pending
review and acceptance records in the current commit while it remains
provisional and safe, unless a qualified remote consumer needs that exact
commit. Once someone relies on it, preserve it and use the next authorized
batch. Permission to create another commit does not authorize more work.

Assess the corrections together. Record which assumptions and checks they
invalidate, repeat only those checks, and preserve unaffected evidence. Do not
restart complete review by default. Route changes to the plan through the
owning review and update workflows.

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
an eligible integrated remote topic branch after verification. Required pull requests are an observed policy restriction, not a publication
cadence or executable alternative. They stop direct integration without fallback;
policy facts never grant effect authority.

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

### Integrate approved work directly

Use this procedure for Capture, stable Roadmap publication, installation,
upgrade and Change Complete's publishing route. Completion keeps its A/C/T
checks, rehearsal, archive and reconciliation; it passes the planning base B,
completion tip C, qualified T and every path reported by the read-only
`./osgk integrate-paths` to `./osgk integrate`.
Only Completion's local-only route keeps its own merge and local-only cleanup.
Commands enforce Git mechanics, not owner authority.

1. The calling workflow previews one conditional sequence: exact local writes,
   checks/checkpoint, review where required, default integration, publication and
   safe cleanup. Obtain approval for that sequence before effects. Local-only
   approval remains local. Include historical cleanup release/deletion only for
   exact inventoried candidates the owner no longer needs; missing release
   retains them. New meaning, scope or relevant facts require requalification.
2. Resolve the approved source base B, branch and exact tip H, the literal file
   paths from the reviewed committed diff, and freshly qualified symbolic
   default T. For Completion, obtain paths instead from
   `./osgk integrate-paths --tip <C> --base <B> --expected-default <T> --json`;
   require `ok` and pass every reported path unchanged. Completion computes no
   Git paths itself and keeps its A/C rechecks and rehearsal as scope safeguards. Include both sides of renames/deletions. Reconcile meaningful
   default drift in the calling workflow before passing T. Require a uniquely
   compatible repository/remote and direct-eligible current policy. Required-PR,
   incompatible or unresolved policy stops; there is no PR fallback or bypass.
3. Invoke the root command from the qualified repository, using exact facts:

   ```sh
   ./osgk integrate --branch <branch> --tip <H> --base <B> \
     --expected-default <T> --path <file> [--path <file> ...] --json
   ```

   The command fetches and compares T before worktree/merge creation, verifies
   source/history scope excluding only proven default imports, builds a detached
   no-ff merge, checks exact T/H parents
   and actual tree scope, rechecks source/default/policy, and uses one non-force
   push with a command-local advertised-old-tip verifier. It does not switch,
   stash, reset or advance the caller checkout. Neutral cleanup also protects
   the original caller and primary paths from removal, even if a release names
   them. Embedded published cleanup may fast-forward a clean, idle primary
   checkout that is not the caller, as described below. A moved
   default returns to the
   caller for semantic/authority requalification, never silent adoption.
4. Read `result` (`osgk-integrate/v1`) and preserve its bound tips, changed paths,
   publication and recovery state. `integrated` means independently verified
   publication; `already-integrated` means exact H was contained without a new
   merge/push. `stopped` or `partial` is not success. A possible completed push
   is read back, never blindly repeated. Retain a conflicted/unverified worktree
   and report its exact path; do not force, auto-resolve or roll back publication.
5. Record the command's embedded shared cleanup assessment after verified integration;
   do not invoke cleanup a second time.
   Report verified publication separately from retained or failed cleanup.
   Paseo-held state remains human managed. Calling workflows preserve their
   own acceptance, review, privacy, identity and evidence duties.

Use `./osgk integrate --help` for the bounded interface. Its result records
expected/observed default, source/base/merge tips, publication, cleanup and a
recoverable worktree. Missing prerequisites or uncertain verification stop the
affected operation; command arguments and policy facts grant no permission.

### Assess and clean integrated residue

1. At Capture/Roadmap entry, run `./osgk branch-cleanup --sweep --dry-run
   --json`. Inventory is read-only except fetching current default objects; unlike
   published cleanup, it never changes the local default.
   It grants no release or deletion authority. Batch exact historical candidate
   release and deletion into the existing upcoming workflow approval; unrelated
   retained residue does not block new work. Standalone effect mode needs its
   own exact release/deletion approval.
2. Bind the transient assessment to canonical primary repository/common
   directory, a current operation ID and each exact candidate: branch, canonical worktree path or
   null, expected local/remote tips, source kind and release provenance. Historical
   entries require the owning user's current release of all use, dependency and
   recovery need. Same-operation entries additionally identify creation and
   end-of-use after all child work ends. These are workflow assertions, not
   authentication or a persistent registry. Repository is the registered primary
   checkout identity, not the inventory/invoking/neutral worktree; commonDirectory
   is its canonical Git common directory. The unchanged assessment can therefore
   cross same-repository worktrees. Identity mismatch is a specific retention/stop
   diagnostic, never substitution of a new candidate. Transport uses:

   ```json
   {"repository":"<canonical-primary-repository>","commonDirectory":"<common-dir>",
    "operationId":"<current-id>","candidates":[
      {"branch":"improvement/example","worktreePath":null,
       "expectedLocalTip":"<H>","expectedRemoteTip":null,
       "sourceKind":"owner-release","provenance":"<exact approval>",
       "operationId":"<current-id>"}]}
   ```

   Native hosts without a launcher require additional exact release evidence:
   nativeOwnership with kind creator-native (same-operation creation/end-of-use)
   or owner-native (owning user's historical native-ownership attestation), plus
   nonempty provenance. Launcher-not-found, no PASEO_* session/provider signal
   and no relevant Git-directory Paseo metadata must all agree. Absence alone
   grants nothing. Installed/configured but unavailable inventory remains unknown
   and retained; native assertions never override membership or contradictory
   evidence. The system cannot authenticate the assertion or prove all external
   filesystem users absent. For example:

   ```json
   {"nativeOwnership":{"kind":"owner-native",
     "provenance":"<owner's exact native ownership and release>"}}
   ```

3. From a safe neutral checkout invoke `./osgk branch-cleanup --branch <name>
   --release-file <assessment.json> --operation-id <current-id> --json`, or
   `--sweep` in place of `--branch`. Delete the transport file when its operation
   ends. The command binds current facts, containment and release, retaining
   current/primary/nested/foreign, dirty/recovery, locked, ambiguous, moved,
   still-needed and Paseo-held state. Missing/unknown provider evidence retains.
   Only improvement/*, roadmap/*, change/*, osgk/upgrade-* and osgk/install-*
   qualify; default/archive/other branches never do. Prefixes alone prove nothing.
4. Inspect every candidate in `osgk-branch-cleanup/v1`: local/remote disposition,
   observed tips, worktree removal and verification. Ordinary retained state is
   not an operation error; partial/uncertain effects are. Never force, prune,
   recursively remove or substitute a new candidate under old approval. Remote
   deletion additionally requires published containment, exact old tip, authority
   and resolved protection/intake ownership. A successful prior removal remains
   reported even if a later step fails. Rerun reports verified absence.
   - Published cleanup then fast-forwards the local default to the verified
     published tip when it has no local commits. An unoccupied branch uses an
     atomic ref update. A primary checkout must not be the invoking/startup
     checkout, must have no tracked changes or Git operation in progress, and
     must have no untracked or ignored files in the way. Its fast-forward runs
     post-merge hooks. Other holders and unsafe state are retained. Inspect
     `localDefault`: a `retained` outcome is a note to pass on to the owner in
     the workflow handoff, never a stop; even update failures do not change
     cleanup or integration status or exit codes. Inventory and local-only
     cleanup make no local-default change.
5. Completion may supply `--local-only --integration-tip <M> --default-branch <name>` only after its
   own qualified local default integration. The workflow supplies the qualified
   branch; cleanup requires that local ref to equal M, never assumes origin or
   primary occupancy and performs no remote query. This performs no remote mutation
   and claims no publication. Commands cannot prove arbitrary filesystem non-use;
   truthful exclusive release belongs to the workflow. Paseo workspaces remain
   human managed and are never archived by these commands.

Integration invokes this assessment after verified publication. Pass the same canonical
release file and operation ID to `integrate` when cleanup is covered. A retained
candidate does not undo a verified merge or authorize a more destructive retry.

### Publish reviewed roadmap-only work

This is Roadmap Develop's separately authorized Git effect, not Change Complete.
Use the narrow Harness roadmap destination and one publishing destination above.
Inputs: verified default-base **B**, stable reviewed roadmap-only tip **R**, fresh
current default **T**, and resulting published merge **P**. A roadmap: checkpoint
or push of R is not publication to default or change acceptance.

1. Verify R's exact stable review result, owner publication authority, repository,
   branch/worktree ownership, full B..R history and changed paths. Admit only the
   selected roadmap-owned collection and necessary approved links, plus only
   the confirmed roadmap plan's enumerated packet effects under
   [planning dispositions](improvement-proposals.md#disposition-packets-used-in-planning).
   For full use, verify selected active source, unique slug/collision checks,
   absent archive destination before adoption, intact archived bytes, disposition,
   exact source removal and required roadmap reference against its approved
   predecessor and review evidence. For partial use, verify the exact remainder
   paths against the confirmed preview and the standard's reconciliation and
   validation rules. Packet-use confirmation does not grant publication authority. Reject unrelated improvement edits,
   unauthorized/historical unreviewed packet effects, unfinished change files,
   sensitive/unintended history or ambiguous scope.
2. Refresh T, effective direct-only policy, expected remote tips, occupancy,
   operations, overlap and cleanliness. If T advances, reconcile only changed
   strategy/directly invalidated review claims under existing Roadmap Develop
   Authoring/Review; harmless unrelated default changes do not require re-review.
   Recheck every enumerated packet path, including active remainders, for
   changed-default overlap. Apply the canonical used-packet comparison against
   planning base B and stop for reconciliation if changed; a stale T comparison
   authorizes no effect.
3. Invoke [shared direct integration](#integrate-approved-work-directly) with
   source base B, stable tip R, exact approved strategy/link/packet paths and
   caller-qualified `--expected-default T`. That command owns merge/push/read-back
   and cleanup mechanics. Preserve B/R/T/P: P must have parents T then R and only
   approved reviewed changes. Inspect the resulting packet tree and, as
   applicable, intact bytes, source absence, reconciled remainder and reference
   closure. A conflict or unexpected content stops
   with recoverable state, not automatic overwrite.
4. Required-PR, incompatible or unresolved policy stops publication; retain R
   pending with no PR fallback, bypass, squash, rebase or force substitution.
   Reuse the initial approval only if it disclosed this conditional sequence
   and remains sufficient. Report verified publication separately from retained
   cleanup; a still-needed or Paseo-held roadmap branch remains untouched.

Do not invent change A/C, run OpenSpec archive, cherry-pick mixed history, edit the
active change or synchronize branch-local strategy. Review/pending publication
and an unrelated initiated change retain independent authority and truth.

### Protect historical roadmap content in change integration

Before archive when the unsafe condition is knowable, and again immediately
before direct integration, compare the actual three-way prospective
T/C merge tree against freshly qualified T across all roadmap-owned paths and
necessary strategy links. Inspect historical additions, edits and deletions,
not only the latest commit's changed paths; conflict-free is not safety proof.
Admit exactly one completion-owned difference: the recorded origin item's
whole Status entry at T (marker line plus indented continuation lines, ending
before the next list item, heading or blank line) replaced by one Done line
linking the archived change, prepared from T under Change Complete. Record the
admitted item, path, T and replacement in completion evidence. Every other
roadmap difference still requires preservation of T or a stop, unless distinct
confirmed/reviewed roadmap publication explicitly authorizes it. Change
acceptance alone never authorizes other strategy edits.

Inspect attributable accompanying roadmap-owned packet-effect history too: use confirmed-plan scope/authority, disposition destinations,
roadmap references and source/archive/remainder changes across the complete
inherited history, not just links remaining after roadmap preservation. Match any prospective packet effect to
exact current authorization and accepted result. Preserving roadmap paths alone
must not promote unauthorized active-source removals, archived packets,
dispositions or remainder rewrites. Reuse existing scope guards only when
evidence demonstrates this exact distinction; otherwise stop recoverably before archive/integration with
packet identities, paths and the missing authority. Preserve legitimate
change-owned confirmed packet effects and accepted non-roadmap meaning. Do not
restore whole improvement trees, silently repair packets or introduce a generalized file
filter. A genuine accepted-result conflict retains its owning correction route.

When policy and exact authority permit a source-bounded preservation resolution,
construct M with parents T then C without changing relied-upon A/C. Inspect
accepted non-roadmap result, unrelated T content, source overlaps, exact tree,
ancestry and evidence before publication. Do not use wholesale tree replacement
to hide actual accepted-result conflicts, automatically resolve conflicts,
rewrite history or put strategic repair in C or a second post-merge publication.
The sole automatic-resolution exception is Change Complete's
[mechanically verified resolution](../../.agents/skills/osgk-change-complete/SKILL.md#mechanical-resolution-and-judged-stops):
only its eligible whitespace, generated output and pinned rehearsal-byte classes,
with its changed-base, verification and lineage safeguards. Every other conflict
still stops for its owning route.
A genuine accepted-result conflict routes to its owner; unavailable resolution
retains exact refs/tree differences and stops recoverably.

Required-PR, incompatible or unresolved policy stops before archive/integration.
Retain exact refs and prospective-tree differences without bypass or settings
changes. Changed T invalidates only affected safety/meaning/authority checks.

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
guard, including the historical-roadmap prospective-tree check above. Resolve
used packet paths and planning base from the change's origin and confirmed-plan
records; missing or ambiguous evidence stops affected integration. Apply the
[used-packet drift check](improvement-proposals.md#disposition-packets-used-in-planning)
against qualified T before integration. A changed packet stops for reconciliation
and affected review, not overwrite. Verify each confirmed, enumerated archive
or active-remainder effect against the complete inherited history and actual
prospective tree; unrelated packet effects remain excluded. Default
drift reopens genuine change-owned prerequisites, accepted requirements,
compatibility, approved effects, evidence premises or accepted results; a later
roadmap-only status/pointer/item-link/strategy revision is not itself a veto.
On the authorized publishing route, use [Integrate approved work directly](#integrate-approved-work-directly)
with **B**, **C**, **T** and the paths from `integrate-paths`; the command
creates and verifies **M**, publishes, reads back and runs cleanup. Only the
local-only route creates and verifies **M** locally. Every non-direct policy
result stops without a PR fallback. Squash, rebase, linear history, disabled
merge commits or an unverifiable result do not satisfy this boundary. Do not
change settings or bypass rules.

### Clean integrated local state

On the publishing route, record `./osgk integrate`'s embedded cleanup result;
do not invoke separate cleanup. `balanced` and `always` publish and verify
integrated default once before that cleanup. Under `manual`, publishing requires
exact remote authority. Successful published completion leaves the local default
current, or reports why it was retained without blocking.

Only after a separately qualified local-only merge, invoke
[shared cleanup](#assess-and-clean-integrated-residue) for the completed branch
with exact current release and disclosed authority, using
`--local-only --integration-tip <M> --default-branch <name>`. This performs no
remote mutation or publication claim.

Both routes retain current/Paseo-held/unsafe state and report why. Do not archive
a human-managed workspace to satisfy cleanup. Verified merge/default and topic
presence/absence carry the result; do not create another evidence commit or
second default publication. Never force, retry blindly or roll back publication.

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
with an exact read-only inventory of producer, worktree paths, branches,
expected tips, occupancy, dirt, divergence, remote refs, integration evidence,
and dependency or recovery value. Store no cleanup registry.

Use [shared cleanup assessment](#assess-and-clean-integrated-residue) for the
five approved families. Historical state requires exact current owner release;
cleanliness or merged history alone never proves non-use. Missing release or
unknown ownership retains the candidate. Preserve producer, expected tips,
containment, dependency/recovery and partial-effect evidence without a registry.
Remote deletion and misroute repair require their exact disclosed authority.
No force, recursive removal or automatic prune is allowed. Paseo-held state
remains human managed; ordinary cleanup does not archive or release it.

## External advisory work

External advisory semantics are owned by [External advisory work](external-advisory.md). Operations owns the generic checkpoint, publication, exact-state transfer, and recovery mechanics that external advisory and other agent handoffs reuse.

### Return an external advisory packet through an Issue

Substantive advisory reasoning is read-only. The advisory role and transport
credentials grant no governed-file, branch, review, lifecycle, merge, release,
or Issue-write authority by themselves. An exact owner-authorized external Improvement Capture intake follows the existing [improvement-proposal procedure](improvement-proposals.md#choose-the-repository-before-capture), not this Issue-return procedure. An outbound assignment requires no Issue. Issue return
is a separately authorized transport effect, not an Improvement Capture packet,
roadmap decision, or change approval. Use the steps below for one exact return.

1. **Qualify the proposed effect.** Show the owner the repository, complete exact
   agent-facing payload, and designated existing Issue or proposed creation of
   one dedicated return Issue. Disclose whether the same Direction would also
   cover later conditional state-only closure of that Issue. Obtain Direction
   for the exact publication before writing. External Advisory owns the direct
   owner question after the preview. A changed preview needs renewed Direction.
   Verify private access and the connector's actual read and write operations.
2. **Choose a supported return surface.** Prefer an ordinary Issue comment only
   when that exact operation and independent comment read-back are available; a
   PR conversation comment does not prove Issue-comment support. Otherwise use
   a designated `## Advisory response` body section only when whole-body
   replacement and independent read-back are safe. Otherwise return the
   complete packet manually and state the limit. The approved response is one
   complete payload. For external Plan or Change Review, include the full packet
   with minimal assignment and provenance framing; keep the Executive Summary
   and owner-only negotiation outside it. Convert chat-only formatting to
   portable Markdown before preview. Keep a new Issue number in transport
   framing, not in previously approved substantive text.
3. **Bind the destination.** For a new Issue, create only the disclosed title and
   initial body: short assignment and checkpoint provenance followed by one
   empty final `## Advisory response` section. Verify repository, number, title,
   assignment, and response boundary. For an existing Issue, bind authority to
   its exact number and verify the same facts. Labels, assignees, milestones,
   PRs, other objects, and cleanup need separate disclosure and authority. On
   ambiguous creation, inspect exact remote state before any retry; do not
   choose the newest similar Issue or create a duplicate. Preserve and report
   any visible partial object.
4. **Check immediately before a body write.** Coordinate single-writer ownership,
   reread the Issue, and verify repository, number, assignment, expected body,
   and one unambiguous response boundary. Preserve the request and unrelated
   body text exactly. The current connector has no conditional-version update
   argument: pre-read and later read-back cannot prevent an intervening edit.
   When concurrent editing is credible, stop and use manual return or a
   separately proven method that cannot overwrite another writer. Do not
   induce a race to test this rule.
5. **Publish the exact approved payload.** On a proven comment path, post the
   authorized comment. On the body path, replace only the authorized response
   section. Do not shorten the return, add owner-only negotiation, or overwrite
   unrelated text. A revision needs a new preview and Direction. Preserve a
   relied-on earlier response in full or at a recoverable locator; a successor
   Issue needs its own exact authority.
6. **Read back the whole result.** Independently fetch and compare repository,
   number, assignment, workflow, target, checkpoint, unrelated text, and the
   entire extracted response with the approved preview. Define line-ending
   normalization before comparing; do not silently trim or edit. A substring,
   token, or write receipt is insufficient. On mismatch, truncation, missing
   markers, wrong identity, unexpected body, or ambiguous update, report the
   residual state and keep manual return available. Read before any retry and
   retry only when the original authority still covers the exact action.
7. **Hand off verified work.** After full read-back, use External Advisory's
   [receiver handoff presentation](external-advisory.md#return-advisory-work) and
   leave a production Issue open. The receiver first qualifies its
   workflow, then packet applicability and material host facts, performs local
   confirmation or Stage 2, records the accepted, narrowed, rejected, or
   superseded disposition, and preserves useful source reasoning. Retrieval
   alone is not consumption; adopting every recommendation is not required.
8. **Close only when eligible.** Require separate qualified authority or the
   exact publication Direction that disclosed conditional closure. For that
   route, require the caller's recorded disposition, sufficient repository-local
   preservation, and the stable terminal gate for authorized resulting work.
   The calling workflow judges semantic preservation. Rejected, superseded, or
   no-mutation outcomes need separate closure authority; older Issue approvals
   gain none retroactively. Before closing, verify exact repository, Issue
   number, assignment, and retained complete response. Close only Issue state,
   then independently read back identity, closed state, and unchanged content.
   Changed content, missing evidence, failure, or ambiguity stops without blind
   retry and leaves the observed residual state visible.

Manual return remains available whenever capability, permission, destination,
single-writer ownership, or verification is missing. No automatic close,
deletion, replacement, or duplicate is authorized as cleanup. Closure is
transport housekeeping, not acceptance or lifecycle completion; failure to
close does not undo substantive use. A disposable test Issue may be closed only
within its explicit test authority.

### Read a complete advisory return Issue

When an advisory receiver has an Issue locator, bind the exact repository and
Issue number before interpreting content. Retrieve the current Issue body and
every comment page. Preserve the body as published, and identify each comment
by ID, author, creation and update timestamps, and returned order. Check the
pagination to completion using the available next-page signal or exhaustive
page traversal, and compare a reported comment count when available. A default first page, selected comment, or Issue
body alone is not complete receipt. Report an unavailable page, failed read,
identity mismatch, or uncertain order as incomplete rather than silently
dropping it. Do not claim consumption, disposition, or closure readiness from
an incomplete source set.

Immediately before the receiver's first disposition write, retrieve the
comment set again and compare IDs, timestamps, and order with the earlier read.
Return newly arrived or changed material to the receiver for semantic
qualification before that write. Record the exact body identity and comment
set the receiver actually used. [External Advisory](external-advisory.md#receive-returned-advisory-work)
owns packet-versus-conversation interpretation, owner authority, applicability,
and lifecycle consequences; this read procedure grants no such authority and
creates no watcher, polling loop, or transcript store.

## Apply bounded completion whitespace checks

Use this policy only for qualified pre-archive and final integration checks.
Ordinary workflow-owned edits still require clean `git diff --check` results.
A policy `passed` result permits continuation; it does not assert that raw Git
returned zero. Never ignore whitespace globally or add broad attribute exclusions.

1. Identify immutable captured outputs from the reviewed evidence role, not
   their extension or directory. Pass each exact regular-file source beneath
   `openspec/changes/<name>/evidence/` with repeatable
   `--preserved-evidence <source-path>` to the rehearsal helper. Editable
   fixtures, scripts and planning documents are not captured-output exceptions.
   For later checks of the same change, reuse preserved-evidence source paths
   recorded in `plan-review.md`, `findings.md` or `evidence.md`. Requalify the
   role only when it changes; the helper re-proves byte identity on every run.
   The helper derives the destination from the actual archive result and proves
   exact blob equality against trusted HEAD, including line endings. Missing,
   changed, nonregular, ambiguous or unqualified evidence blocks; never trim it.
2. Record the full helper result in the change evidence: raw statuses and Git
   path/line/messages, policy dispositions, source checkpoint, mappings and blob
   identities. Only findings on proven byte-identical captures may be
   `preserved-evidence` non-blocking. Unknown diagnostics remain blocking.
3. Record findings labelled `preserved-evidence-candidate` or
   `completion-correctable`; do not raise them as review findings, propose an
   edit or ask the owner about them. Qualify evidence candidates with
   `--preserved-evidence` under step 1; never trim captured evidence.
   Completion alone corrects its own eligible output under the steps below.
   Unlabelled findings keep their existing owners and blocking rules.
4. For editable completion-owned outputs only, correct supported formatting
   without another routine formatting decision. Preserve the original failure,
   exact byte diff and proof. Supported cases are surplus terminal blank lines
   in Markdown specs outside code and hard breaks, or trailing JSON whitespace
   outside a valid top-level value. Also supported are a missing final newline
   and trailing spaces or tabs on Markdown lines outside code that do not form
   a hard break (two or more trailing spaces). Indentation and internal blank
   lines are not eligible. Compare bytes after stripping only these supported
   differences; never use `git diff -w` as this proof. Preserve all other bytes,
   line-ending style and one ordinary final newline. Parse JSON before and after and compare
   semantic values; evidence is never eligible. Unknown meaning or substantive
   corrections stop and return to the existing correction owner.
5. Before archive, inspect the exact synchronized-spec correction using
   `--normalize-spec-eof` on a second rehearsal. It edits only the disposable
   copy, retains original terminal bytes, and reruns strict validation and tree
   checks. Record that exact intended post-sync edit before real archive.
   After synchronization, compare generated bytes with the recorded original,
   apply only the recorded correction, then rerun strict validation. Output
   drift voids the proof and stops; never alter a delta to conceal the defect.
6. After actual archive, link and evidence edits, check the final prepared
   commit against current T using the same exported checker. Use accepted
   checkpoint A, never the mutable destination, as the evidence baseline:

   ```js
   import { checkTree } from './.openspec-kit/bin/openspec-archive-rehearsal.mjs';
   const output = checkTree(process.cwd(), C, T, process.env, {
     sourceRef: A, change: name, archivePath: actualArchivePath,
     preservedEvidence: qualifiedSourcePaths,
   });
   console.log(JSON.stringify(output, null, 2));
   if (output.status !== 'passed') process.exitCode = 1;
   ```

   Supply exact qualified commit identities and the actual archive destination.
   Merge objects remain quarantined. Repeat after any final-tree or T change;
   rehearsal cannot certify later unseen writes. A broad raw check may still
   return 2 for preserved evidence: record its verified disposition, not a new
   veto, clean result or waiver. All other findings must pass or receive the
   bounded correction above. Existing archive, validation, conflict, setup,
   authority and acceptance stops remain unchanged.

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
   Update before the current gate can pass. Run any temporary-copy archive
   with the rehearsal helper under [Apply bounded completion whitespace
   checks](#apply-bounded-completion-whitespace-checks). It adds evidence but
   never replaces the direct comparison or mutates the active change or
   accepted specifications.

Change Update invokes this protocol before checkpointing a changed delta.
Plan Review repeats it independently before declaring the plan stable. Change
Review repeats it before acceptance readiness. Change Complete retains its
completion guard; an upstream pass does not waive that final check.

## Checkpoint one governed workflow run

A **governed workflow run** begins with an owner invocation or automatic
handoff, includes one lifecycle workflow's mutation, required review, and
authorized corrections owned by that same workflow, and ends stable, stopped,
or handed to another lifecycle workflow. Before meaningful reliance, its initial
mutation, review record, consolidated correction batch, bounded recheck in the
presiding context, and at most one newly introduced-defect follow-up finalize
as one durable commit while amendment remains safe. Reliance preserves that
checkpoint; later authorized work follows the linked-batch rule above. A
review-to-correction transition in the same context does not itself require a
separate durable commit. A recipient who must recover exact intermediate state
does require a checkpoint before transfer.

Every governed checkpoint requires the current applicable owner direction,
confirmed determination and workflow scope. Prior session context and historical
snapshots supply no permission. No tracked frame file, snapshot command or
replacement receipt is required.

Stage only the workflow's exact authorized paths and preserve canonical plans,
review records and evidence. When a batch contains materially different earlier
planning, review or correction contributions, reference their existing governed
records so attribution remains reconstructable; stop if attribution is missing
or conflicting. Preserve relied-upon predecessor commits. Neither a successor
nor an amendment retroactively authorizes predecessor effects. Git provides only
commit/tree/blob content association: file presence does not authenticate
Governance, review or acceptance. Add no sidecar, trailer, note, extra ref,
receipt, ledger or commit-per-action mechanism.

### Choose the checkpoint action

Immediately before a review or correction Git effect, record in the existing
review or scope packet: entry route; source mutation owner; current prefix and
message; whether the identity is provisional, reviewed, otherwise relied on,
published, or unresolved; required durability; selected action; resulting
owner and prefix; and why any exact identity must remain. Choose among safe
amendment, same-context continuation without an interim commit, one correction
successor, a terminal record successor, the manual `review:` exception, or a
stop. An unresolved classification stops. Follow the numbered Git procedure.
Mentioning a hash alone does not count as reliance; substantive review of that
commit does. Passing Git checks cannot make a reviewed commit amendable.

**No working commit exists for this run**

Stage only mutation-owned paths and any exact incoming Review-owned record
content qualified for the same-context batch; validate and create the first
mutation-prefixed working commit.

**An approved non-lifecycle local write has no checkpoint yet**

After its disclosed commit effect, fidelity, validation, and overlap checks pass, stage only its exact paths and create the approved prefixed commit. Each later approved write creates a new commit rather than amending its predecessor.

**Someone has relied on the working commit**

Preserve it. Put the current separately authorized coherent correction or acceptance-record batch in one explicitly linked successor. A package manifest embedding the source commit is a genuine dependency: preserve that source and use one coherent successor for package evidence and automatic review.

**Review routes an already-authorized correction in the same context**

Preserve the reviewed target. The Review owner may write its exact record and
continue directly to Change Update or Execute without an intermediate record
commit when the same agent, branch, worktree, and authority continue and no
recipient needs an intermediate SHA. Before mutation, identify the incoming
Review-owned record paths, their exact content change and provenance, the
destination owner's paths, and the combined checkpoint path set. Check
ownership, overlap, unexpected dirt, and every placement and safety predicate.
The mutation owner may include only that qualified record content in its
checkpoint; it cannot edit Review's disposition. Unrelated, conflicting, or
ambiguously owned dirt stops this route. Checkpoint the corrected plan or
delivery before substantive review.

If a durable local record is needed first but no actor relies on its exact
identity, one correction-prefixed provisional successor may contain the
Review record. Amend it with the authorized mutation only if every ordinary
amendment check passes. If that identity becomes relied on or published,
preserve it and use the next qualified successor. A different session, agent,
machine, or recovery step requiring exact intermediate state receives a
checkpoint before transfer.

**No one has relied on the working commit**

Amend it only if it is the expected dependency-free `HEAD`, its parent and tree
are reliable, all dirt is run-owned, validation passes, and the current-ref
publication procedure below passes. Automatic review and bounded same-run
corrections may amend it while these conditions hold. Preserve its lifecycle
prefix and message.

**Commentary or a pre-review packet merely names a provisional working hash**

Narration alone does not freeze the identity. Apply every remaining amendment-safety check before amending.

**The current correction commit is still provisional**

Amend it only while no meaningful reliance has used it and every remaining safety check passes.

**Someone has relied on the correction commit too**

Preserve it. A later independently authorized coherent batch may use the next explicitly linked successor; existing lifecycle gates and correction limits still apply.

**The candidate is not `HEAD`, contains unrelated paths, or base, tree, ownership, validation, publication, dependency, overlap, or current-state evidence is unresolved or unreliable**

Preserve state and follow the existing stop or qualification rule. An unsafe fact does not automatically authorize a successor, even after reliance.

**A human invokes review outside an active mutation/review run and only the review record changes**

The manual record-only exception may create one `review:` commit.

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

Run this check only if no one has already relied on the commit. It checks
current publication; it cannot prove that no review or other activity has
relied on the commit. A passing result cannot override known reliance.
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
2. Name exact mutation-owned paths, any qualified incoming Review-owned record
   paths and content, and evidence dependencies. Resolve overlap.
3. Record run id, lifecycle workflow, target, review baseline, session label,
   immutable base, expected working/final tree, prefix/message, and predecessor
   and successor links.
4. Review every owned file and relevant diff. Run focused validation and
   `git diff --check`.
5. Stage only exact qualified paths; inspect staged names and diff.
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
8. Immediately before amendment, confirm that no substantive review or other
   meaningful reliance has used the candidate identity. If reliance exists,
   preserve it and select the qualified successor or stop action above. Only
   for a still-provisional candidate, run
   [Establish current publication evidence before amendment](#establish-current-publication-evidence-before-amendment).
   Stop unless that fresh check passes.
9. Verify all of the following. Missing evidence fails closed:
   - no substantive review or other meaningful reliance has used the identity;
   - expected working commit is unpublished `HEAD` with expected tree/parent;
   - the immediately preceding publication-evidence procedure passed and no
     dependent commit names it as parent;
   - staged, unstaged, untracked, and deleted paths are mutation-owned or exact
     incoming Review-owned record content qualified for the same-context batch;
   - immutable base remains an ancestor and evidence dependencies are reliable;
   - focused validation and `git diff --check` pass.
10. When the selected table action calls for amendment, amend only that safe
   working commit and preserve its lifecycle prefix
   and message. Report immutable base and current tree during the run; report
   final commit only after the last amendment.
11. A first-plan mutation, its Plan Review record, and successive Change Update
    corrections share one working commit only before substantive review or
    another meaningful dependency relies on its identity and while all safety
    checks pass. A provisional route between Plan Review and Change Update
    alone does not finalize it. Once review uses that identity as its baseline
    or result, preserve it and checkpoint the authorized contributions through
    the applicable linked batch above. Preserve a relied-upon successor too;
    later independently authorized work may use the next successor. Do not
    rewrite reviewed history to keep a run in one commit or create a commit
    per finding. Finalize when stable or stopped. For a cross-owner correction,
    use the qualified same-context batch above or finalize exact intermediate
    state before a durable transfer. Mutation to substantive review always
    supplies a committed target.
12. Report final commit, evidence, predecessor/successor links, limitations,
    and remaining dirty paths.

A governed skill invocation includes local checkpoint permission for its exact
owned paths. It never implies push, publication, deployment, destructive
recovery, history rewriting outside the safe working commit, or permission to
include unrelated dirt. Do not commit failed validation, unsafe partial state,
or inseparable overlap unless the owning lifecycle explicitly requires an
evidence-only recovery record.

## Hand off exact state between agents or environments

Use the smallest transfer that gives the receiving agent or environment the
exact governed state it needs. A handoff does not itself authorize publication
or the next lifecycle action.

For a covered fresh-session change-lifecycle handoff into the change workspace,
launch on the owner's named approval source under [Owner-approved session
launch](harness-workspaces.md#owner-approved-session-launch); when asking,
recommend one model/reasoning pair with a short reason and list options. No,
silence, unsupported placement or launch failure keeps the complete manual
handoff. New-session roadmap and improvement handoffs stay manual; Change
Complete’s permitted same-session Roadmap Develop continuation launches no
agent. This exception grants
only that handoff, not publication or the receiver's workflow admission.

Current-session stop, hold, and no-write directions remain in the active
workflow context without a new record or frame amendment. If the owner
explicitly directs what must happen at a later workflow boundary, the owning
workflow carries only that exact meaning in its existing record or handoff.
Apply and discharge a workflow-local direction when its named boundary is
reached; transfer it only when it genuinely applies to the receiver. Do not
copy normal workflow rules or create a directive registry. A receiving
workflow checks the exact predecessor result and its own gate under the
unchanged originating authorized entry, even if its name differs from that
entry.

For example, an owner may authorize execution after a named plan passes Plan
Review. Record that exact future-boundary permission in the existing plan
handoff, then apply it only at Execute's independent gate and discharge it.
An owner direction to keep a stated scope limit through Plan Review travels
with the Initiate handoff because it still applies to the receiver. A direction
to hold only the current Initiate write is discharged when that hold ends; it
is not copied into the Plan Review handoff. A current-session no-write request
also needs no repository write merely to preserve it.

### Choose how the receiving agent can access the state

#### Supported same-environment or session transfer

Use [Harness Workspaces](harness-workspaces.md) for supported session or
workspace transfer. Do not publish remotely merely because another agent is
taking over.

#### Shared local repository or workspace

Immediately before a runnable handoff, verify the recipient's exact local
access with read-only Git checks. Confirm that the named repository is the
qualified repository; the named worktree is registered, accessible, and on the
named branch; and the exact required checkpoint exists locally. Confirm that
the shared worktree and current qualified state are at that checkpoint. If
they have moved, requalify and report the actual checkpoint rather than
presenting stale state. Refuse a runnable handoff while an active Git
operation, divergence, occupancy conflict, or other ambiguity makes that
access unreliable. Apply the ordinary placement and cleanliness guards to
these facts.

After the checks pass, hand off the exact repository, worktree, branch,
checkpoint, cleanliness, lifecycle state, and next governed action. Use the
calling workflow's required checkpoint when durable state is needed. Verified
shared-local access does not require a remote push or grant lifecycle authority.

#### Different machine or environment without access

Only when separately authorized, publish the exact committed checkpoint so the
receiving environment can inspect it. "Separately authorized" means authority
supplied outside this generic transfer procedure, by a qualified calling
workflow or exact owner Direction. The need for a handoff does not itself
authorize publication. The calling workflow determines whether its owner's
Direction supplies that authority; this procedure does not add an approval
gate or infer authority for generic handoffs.

### Make a committed checkpoint remotely inspectable

The calling workflow supplies the authority and explains why publication is
required. This procedure supplies only the mechanics:

1. Identify the exact committed checkpoint. Never publish dirt, uncommitted
   content, or transient prompt text.
2. Use [Resolve one publishing destination](#resolve-one-publishing-destination)
   to select one valid remote and same-named branch.
3. Inspect all committed history the update would newly make reachable and
   reject unintended or sensitive history.
4. Require safe non-force ancestry. If the remote ref exists, verify that it
   is an ancestor of the checkpoint. If it does not exist, verify that creation
   remains unambiguous.
5. Publish the exact checkpoint with explicit ordinary push semantics.
6. Independently verify the resulting remote object ID and require it to equal
   the checkpoint.

Stop on an absent or ambiguous destination, unsafe ancestry, unintended
history, authentication or push failure, or an unverifiable result. Do not
force, retry automatically, merge, tag, open a pull request, publish a prompt,
or update another ref unless separately authorized.

### Receive an exact published checkpoint

Before assessing local branch/checkpoint availability or provisioning a
workspace, fetch the named canonical remote branch. Verify that the referenced
commit exists and is contained by the fetched same-named branch. A newer remote
tip may contain the checkpoint but never substitutes for it. Continue from the
referenced checkpoint only after this verification, preserving ordinary local
tip, worktree, dirt, occupancy, and non-force guards. Stop on failed fetch,
missing or wrong commit, divergent local state, or unverifiable ancestry; do
not reset, force, recreate from default, or choose another branch identity.

### Report the handoff

Report:

- phase, lifecycle gate, target, and roadmap relationship;
- completed result and project-owned files changed;
- artifacts and visible support records;
- validation, real-use evidence, review or acceptance status, and limitations;
- repository, worktree, branch, checkpoint, cleanliness, and unrelated dirt;
  and
- exactly one recommended next governed action plus required owner permission.

End with the Governance footer unless Governance requires the complete final
response to be a qualified whole-response handoff. A handoff reports the
current frame; its presentation does not activate a gate or authorize the next
action.
