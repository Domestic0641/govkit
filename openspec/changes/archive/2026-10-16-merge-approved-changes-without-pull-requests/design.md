# Design

## Context

See [proposal](proposal.md) for the outcome and authority. At base
`af1f49c2f947c05d7b0ee2a3dba1d4828ea92e4e`, the CLI dispatches in
`.openspec-kit/bin/osgk.mjs`. `osgk-updater.mjs` derives its base from the
caller branch/HEAD and `publishPrepared()` creates a PR. The existing
`lib/github-repository-policy.mjs` supplies bounded policy facts and
`lib/local-residue.mjs` supplies conservative pure cleanup predicates, but
neither executes integration or complete cleanup. Reuse those boundaries.

The primary use path is owner approval → isolated preparation/review →
verified default integration → safe cleanup report. The owner supplies intent,
approval and authentication when missing; the system resolves refs, scopes,
parents, worktrees, publication and cleanup. Do not make the owner merge on
GitHub or calculate routine Git inputs.

## Goals / Non-Goals

Use two small commands with shared Git helpers, not a new lifecycle engine. Calling workflows own approval, semantic review and
accepted scope. The commands own executable Git safety and observable results.
No persistent state registry, daemon, hook installation, force update, automatic conflict
resolution, configurable PR fallback or new package dependency is needed.
OpenSpec continues to own plan/apply/archive mechanics unchanged.

## Decisions

### 1. Command interfaces and ownership

Add small front doors `.openspec-kit/bin/integrate.mjs` and
`branch-cleanup.mjs`, shared implementation under `.openspec-kit/lib/`, and
explicit dispatch before updater fallback in `bin/osgk.mjs`. Root Bash/CMD
entry points continue to dispatch the same Node implementation. Preserve the
existing CLI JSON transport where applicable; its `result` contains the
versioned command object. Human output leads with integrated/retained/stopped.

Integration inputs: `--branch`, `--tip`, `--base`, required `--expected-default <T>`, repeatable `--path`, and
`--json`, optional `--release-file` and matching `--operation-id`; use `--target` for a qualified repository if needed by the updater.
`--base` is the reviewed source base B, not a guessed current default.
`--tip` must name the exact approved commit H held by the named branch.
`--expected-default` binds the exact default commit assessed by the caller;
it is distinct from source base B. Missing or mismatched T stops before merge
or worktree creation and reports expected/observed tips for caller requalification.
Paths are literal repository-relative file paths, including both sides of a
rename/deletion; reject absolute paths, traversal, option-like values and
ambiguous wildcards. Callers derive this explicit set from their approved
scope and verified committed diff. Do not accept an approval boolean as proof
of owner authority: the workflow owns that gate.

Result schema `osgk-integrate/v1`: status (`integrated`, `already-integrated`,
`stopped`, `partial`), repository, remote, defaultBranch, sourceBranch,
base B, approvedTip H, expectedDefaultTip, observedDefaultTip, targetTip T,
mergeTip M or null, changedPaths,
publication (`verified`, `not-attempted`, `uncertain`), cleanup result or null,
reason and recoverable worktree when present. Exit nonzero for stopped or
partial; verified integration with intentionally retained cleanup reports both
facts, not a claim of residue-free success.

Cleanup inputs: exactly one of `--branch <name>` or `--sweep`, optional
`--json`, `--dry-run` for observation only and optional `--release-file <path>`
with matching `--operation-id` for the transient assessment defined below, with the same target selection.
Absent release evidence retains candidates even in effect mode. Completion may supply `--integration-tip <M> --default-branch <name> --local-only`
for its separately qualified local-only result; that mode performs no remote
mutation and does not claim published containment. Result `osgk-branch-cleanup/v1`: repository,
mode, defaultBranch/defaultTip, status and per-candidate branch, observed tips,
worktree paths, local/remote dispositions (`removed`, `absent`, `retained`),
reason and verification outcome. Rerun reports absence, never repeats an
unverified deletion. Exit nonzero for operation errors/uncertainty; ordinary
safe retention is reported distinctly from failure. Schemas are the stable
interface for later roadmap items; avoid exporting a general orchestration API.

### 2. Integration from exact facts, without caller-checkout mutation

1. Resolve one repository/common directory and one unambiguous named remote
   with compatible fetch/push identity. Resolve remote symbolic default and
   fetch its exact current tip T. Compare T with required caller-qualified
   `--expected-default` before any worktree/merge effect; mismatch returns both
   tips without silently adopting the new default. The caller reassesses affected
   meaning and authority before another invocation. Verify B is an ancestor of H and branch still
   equals H. Qualify exactly one merge base S of H and T. Check S..H scope,
   then every commit reachable from H but neither B nor T. For a non-merge,
   compare its tree with its parent; for a two-parent merge with a parent
   reachable from T, compare against that qualified default parent, otherwise
   compare against its first parent while also inspecting all topic-exclusive
   ancestors. Refuse ambiguous merge bases or octopus ancestry rather than
   guess. This excludes only proven default history, not unapproved topic work
   hidden by later reverts. Preserve the final T..M tree check. Reject unrelated
   inherited topic effects and active Git operations that affect this action.
2. Obtain a fresh bound `direct-eligible` report through the existing policy
   supplier. Retain `pull-request` as an observed restriction token if useful,
   but every non-direct result stops; it is not an executable fallback. Never
   change protection, merge settings, credentials or host configuration.
3. If H is already contained by qualified default history, verify scope and
   report `already-integrated`, then run only independently eligible cleanup.
   Otherwise create one owned detached temporary worktree at T. Snapshot caller
   HEAD, branch, index and working state; never stash, switch or reset it.
4. Perform a no-fast-forward merge of H. Verify M parents are exactly T then H,
   B/H ancestry is preserved, and T..M changes only approved paths. Check the
   actual merged tree, not just source diff. Conflict or unexpected content
   retains the temporary worktree and exact facts without resolving or aborting
   away recovery state. The owning workflow requalifies meaningful default drift.
5. Recheck source H, default T, policy and scope before publication. Ordinary
   non-force push uses an exact refspec. Close the check-to-push expected-tip
   window with a command-local pre-push verifier: its stdin remote-ref tuple
   must report exactly T for the one intended default update. Git's receive
   compare-and-swap then rejects movement after that advertisement. This is a
   temporary hook directory selected only for this invocation, never installed
   in the repository. It rejects extra refs and cannot approve non-fast-forward
   updates; do not use `--force`, `--force-with-lease` or `+` refspecs. Qualify
   this thin path early against a local bare remote before building consumers.
6. Independently read back the exact remote ref and M/tree/parents. An ambiguous
   command outcome triggers read-back, never a blind second push. Preserve a
   verified published result even if later cleanup fails; no rollback push.
7. Run shared cleanup after verified publication, remove only the command-owned
   clean temporary integration worktree, and return exact residual state.
   Carry the original canonical caller checkout and primary checkout as protected
   paths into every cleanup assessment/recheck; a release never authorizes their
   deletion. Do not advance a checked-out local default or overwrite caller dirt.

A standalone operation starts only after the owner has approved its disclosed effects.
The command enforces mechanics, not provenance. A changed source tip, scope,
meaning or default premise returns to its workflow; no hidden rebase/retry.

### 3. Conservative cleanup, including manual merges

Qualify current remote default and local Git/worktree facts on demand. For
Completion’s explicit local-only mode, verify its supplied M against the
caller-qualified local default named by required --default-branch and withhold
all remote effects instead. Require refs/heads/<name> to equal M; reject missing,
invalid or mismatched input without assuming origin or primary's current branch. Select
only the five approved prefixes. An explicitly named default, archive or other
branch is retained/refused; sweep ignores it. Prefix membership is not proof
of safety. Require exact tip containment, clean state (including untracked or
ignored recovery files), no unresolved operation, no worktree lock, no active
owner/dependency/recovery value and no ambiguity. Never remove the current
checkout, primary checkout, nested/foreign checkout or a missing/prunable
administrative record as if it were a plain worktree.

Use NUL-delimited Git inventories and canonical paths. Reuse the existing
public Paseo evidence adapter to identify held worktrees/branches. If provider
ownership cannot be established, retain affected state; do not infer plain
Git ownership from an unavailable daemon or a path name. Paseo-held branches
and worktrees are reported, not removed. Ordinary native repositories need no live Paseo service only under this exact
absence rule: launcher discovery returns launcher-not-found (not a configured
invalid launcher), no PASEO_* session/provider signal exists, and no relevant
registered candidate Git directory carries Paseo metadata. In addition, the
current bound release entry must assert native ownership with nativeOwnership
kind creator-native (same-operation creationIdentity and endOfUse required) or
owner-native (historical owning-user attestation), and nonempty provenance.
Launcher absence alone never qualifies. Configured/installed-but-unavailable,
malformed or contradictory provider evidence remains unknown and retains state;
positive native release never overrides observable provider membership. Inventory
without native evidence remains diagnostic retention, not a grant.
The temporary-test exception remains with the harness test's creation record
and qualified public teardown, not a general cleanup-command bypass. No live
Paseo test is planned here.

#### Release evidence for non-Git facts

Git supplies identity, containment, dirt, locks and operation state, not proof
that another actor no longer needs the checkout. Use this evidence contract:

1. **Same-operation temporary state:** its creator supplies the in-memory
   creation identity and an end-of-use release only after all work and child
   operations using it have ended. Bind repository/common directory, canonical
   path, branch and expected local/remote tips. This evidence expires with the
   operation; a later run cannot infer it from a prefix or leftover directory.
2. **Historical candidates:** run read-only inventory first. In the existing
   workflow approval, the owning user explicitly identifies which exact listed
   candidates are no longer used and have no outstanding dependency or recovery
   need. Branches without a worktree also need that release. Missing or withheld
   release retains the candidate; do not infer non-use from age or process names.
3. **Transport:** pass an ephemeral assessment through `--release-file` (or the
   same in-memory object for a library caller), with canonical repository/common-directory
   identity and a candidate array. Canonical repository is the registered primary
   checkout identity, not the invoking or neutral worktree; the common directory
   must also match. Identity mismatch is reported explicitly, not as missing
   release. This allows an unchanged assessment to travel across same-repository
   worktrees without substituting a candidate. Each entry carries canonical worktree path or
   null, branch, expected local/remote tips, source kind `same-operation` or
   `owner-release`, release source/provenance and the current operation identity.
   Same-operation entries reference the creator's current-run creation/end-of-use
   evidence; historical entries reference the exact current owner approval and
   previewed candidate identity. This object transmits the workflow's qualified
   assertion; it is not authentication, a boolean bypass, a persistent registry
   or an authority grant. Remove the transport file after its owning operation.
4. **Freshness and precedence:** consume only current-operation evidence and
   exact identities; reobserve Git and qualified public harness membership before
   every removal. Moved tips/paths, active use, dirt, lock, dependency, recovery
   evidence or Paseo membership override a positive release. Missing, stale or
   contradictory observations retain affected candidates. Never substitute a new
   observed candidate into an earlier approval. Unknown Paseo membership retains.
5. **Effect boundary:** run removals from a safe neutral checkout, never the
   active or primary checkout. Start-of-run sweep may remove already-qualified
   candidates; otherwise it inventories and batches historical release into the
   upcoming existing approval. Final cleanup uses same-operation release where
   applicable. A standalone cleanup approval must cover both release and exact
   deletion effects; it does not override contradictory evidence.

The system cannot authenticate arbitrary assertions or prove the absence of
all external filesystem users. The workflow owns truthful release qualification;
the command binds it and enforces observable contradictions. Report that limit.
Tests use real Git/harness observations plus explicit release/withheld-release
input through this production boundary, not injected all-true safety booleans.

For each plain worktree, recheck immediately before ordinary non-force removal;
then delete only the unchanged contained branch using expected-old-OID ref
semantics. Do not use `branch -D`, recursive filesystem removal or automatic
prune. Local deletion must check containment against the qualified integration
target rather than the operator branch. Ref disappearance is already-absent;
a moved ref is retained. Independently verify worktree registration/path and
local ref absence. Report partial removal rather than claiming all state was
retained if an earlier safe step already succeeded.

Remote deletion additionally requires disclosed authority, exact remote tip
containment in published default, no protection/ownership/recovery conflict,
and expected-tip recheck. Use a normal deletion refspec with the same
command-local pre-push expected-old verifier and server compare-and-swap,
not a force flag. Read back absence. A different remote tip is never silently
substituted. Unknown/open historical intake ownership is retained; old PR
records can be inspected for safety, but no PR is created or merged.

There is no repository-wide lock. Immediate rechecks and Git ref transactions
protect observed refs; arbitrary concurrent filesystem writers cannot be made
atomic with worktree removal. Require exclusive qualified ownership of each
removable plain worktree and retain when that cannot be established. Test
observable changes at each boundary rather than claim universal race freedom.

### 4. One approval, with existing gates intact

The shared procedure lives at Operations' new
`### Integrate approved work directly`. Consumer skills state their local
approval/review/scope and call that procedure, not copied Git recipes.
The initial preview names write/checkpoint, default integration, publication
and safe cleanup as one conditional sequence. Review still runs before
roadmap publication. Approval is reused only while result, scope and relevant
facts remain unchanged. An owner may authorize local preparation only; that
must not silently become integration permission.

Capture and Roadmap entry inspect/sweep eligible state under applicable
cleanup authority; when authority is missing, inventory only and include sweep
in the same upcoming approval. Failed/retained unrelated residue is diagnostic,
not a block on unrelated new work. Existing historical leftovers are not
removed during delivery of this change. The future installed workflow may
sweep only after its own scope/authority qualification.

Capture preserves canonical Kit routing, unique packet identity, privacy,
fidelity, advisory status and history-preserving enhancement commits. Replace
PR matching with exact packet/branch identity; existing conflicting intake
state stops rather than being adopted or deleted implicitly. GitHub-only or
fork-only actors return the complete manual packet to a qualified local actor.
Remove only the capture write exception from External Advisory, leaving Issue
return/read-back/closure and every other advisory duty intact.

Roadmap retains B/R/T/P and stable review, approved packet-adoption paths,
unrelated-default preservation and separate roadmap lineage. The same initial
approval can authorize publication conditional on stable review. No change
A/C archive machinery moves into that lane.

Completion retains A/C/T/M, available pre-archive integration guards, archive,
historical-roadmap protection, semantic requalification and existing merge
procedure. Remove its PR alternative in accordance with direct-only scope.
At its eligible cleanup boundary call `branch-cleanup`; do not migrate its
merge/push to `integrate`. For local-only manual completion, report remote
cleanup unavailable without expanding permission. Required final cleanup means
attempt and honest disposition, not permission to delete unsafe state.

### 5. Updater starts from default, even when called on a topic

Change `resolveGitHubTopology()` to bind repository, remote and symbolic
default rather than caller branch. Fetch/verify T before reading committed
managed state, selecting already-current, collision inspection or transformation.
Recognize the default-tree installation in the isolated destination; the
operator checkout remains an overlap input, never the transformation base.
Keep release acquisition, manifest verification, managed-byte drift, block
preservation, incoming exact runtime admission and narrow generated integration.

Before target writes, freeze approved paths independently of resulting status:
union incoming manifest destinations, predecessor inventory deletions, managed
AGENTS/state, and exact generated OpenSpec files enumerated from the selected
contract's discovery roots and the custom generation profile's workflow list.
Map propose/explore/new/continue/apply/update/ff/sync/archive/verify to the ten
openspec-{propose,explore,new-change,continue-change,apply-change,update-change,ff-change,sync-specs,archive-change,verify-change}/SKILL.md files.
For bootstrap also disclose openspec/config.yaml; an unsupported workflow or
unknown discovery root stops instead of approving a directory wildcard. Disclose
these categories and exact files/removals in the one approval. Unknown output
inventory stops rather than wildcard approval. Reject staged/committed effects
outside that frozen set and pass the independent set to integrate; never turn
actual changedPaths into its own approval. Prepare `osgk/install-*` or
`osgk/upgrade-*` from T, validate and checkpoint only disclosed paths, then invoke the shared integration implementation using those
facts, including caller-qualified `--expected-default T`. Replace
`publishPrepared()` PR creation with this call. Normal approval
covers preparation through integration/cleanup; exact release, target, intended
scope and conditional effects are disclosed before mutation. Prepare-only
remains local and does not gain publication authority. No remote/default means
no integrated route; report the missing prerequisite, never silently target HEAD.
Existing absent-target bootstrap may remain local-only with explicit disclosure;
it cannot claim the new integrated outcome until a qualified default exists.

### 6. Minimum sufficient design and proof

Outcome baseline: direct integration and safe cleanup for the named consumers.
Plan baseline: one shared integration command, one cleanup command, thin caller
adoption, direct contract changes, documentation and bounded real-Git proof.
Guidance-only misses executable safety and has already failed the user's need.
One command without standalone sweep cannot catch manual merges. Per-workflow
implementations would duplicate the risky ref/worktree logic. Retain the
command-local pre-push verifier because a separate `ls-remote` alone cannot
bind the push's advertised old tip; retain ownership checks because merged
history does not prove a worktree is disposable. No service, persistent hook,
new registry, score-based experiment or live production cleanup is justified.

Repository-shaped tests are necessary for actual Git ancestry, worktrees and
ref races. Reuse existing updater/policy fixtures and test inventory. A policy
fake supplies only external observations, never bypasses production predicates.
Instruction walkthrough plus Human Acceptance covers the approval burden;
automation does not prove arbitrary agent judgment. Linux-only execution is
explicit; no Windows, live GitHub mutation, paid session or Paseo deletion is
part of planned verification.

## Documentation Plan

### Canonical integration and cleanup procedure

Audience: workflow agents. Add the complete ordered route to
`.openspec-kit/standards/operations-and-handoffs.md#integrate-approved-work-directly`:
approval inputs → current facts → integrate → verified publication → cleanup →
retained-state recovery. Replace obsolete PR-route sections, retain publication
cadence and independent lifecycle duties. Put cleanup invocation, five-prefix
boundary and reporting in the same owner; link executable help/result contracts.
Proof: walk the approved path and refusal path with actual command results;
check links and no contradictory live PR directions.

### Workflow consumers and entry points

Audience: agents entering Capture, Roadmap, Initiate or Completion. Update
`.agents/skills/osgk-improvement-capture/SKILL.md`,
`osgk-roadmap-develop/SKILL.md`, `osgk-change-initiate/SKILL.md`,
`osgk-change-complete/SKILL.md` and the corresponding shared
`improvement-proposals.md`, `roadmaps.md`, `external-advisory.md`,
`harness-workspaces.md` standards. Keep local review, approval, identity,
Paseo-retention and stop rules; replace duplicated integration recipes with the
Operations anchor. Remove GitHub-only capture writes, not Issue transport.
The managed entry template and root AGENTS need changes only if their existing
wording directly contradicts the new route; preserve project-owned policy.
Proof: entry-to-result walkthroughs for each caller and focused link checks.

### Installed users and source maintainers

Audience: owners who approve capture/setup/publication, and maintainers.
Update `.openspec-kit/docs/governed-git-lineage.md`,
`install-or-upgrade.md`, `improvement-proposals.md`, `getting-started.md`,
`.openspec-kit/README.md`, and `docs/toolkit-setup.md` to explain one approval,
direct-only stops, verified-default preparation, manual external capture and
retained Paseo state. Human guides summarize results and point to Operations,
not duplicate its full agent algorithm. Update `docs/README.md` navigation only
where a changed entry/link needs it; no new guide is required. Preserve exact
command tokens in help and examples. Proof: follow each entry point and ensure
no ordinary user is sent to a PR merge or hidden extra approval.

### Maintained tests and delivery evidence

Audience: maintainers. Update `docs/testing.md` for the new Git group and revised
policy/updater risks, burden, trigger and limitations; put file/tier membership
only in `scripts/test-inventory.mjs`. Preserve actual observations and stable
proposal labels in change-local `evidence.md` during Execute. No accepted
substantial external document draft exists; this design defines ownership and
required content rather than prescribing verbatim replacement prose.

## Risks / Trade-offs

- Concurrent ref movement → exact old-tip verifier and server compare-and-swap;
  conflict/ambiguity stops with recoverable state, no automatic retry.
- Concurrent filesystem writers → qualified exclusive ownership or retention;
  do not claim a cross-process filesystem transaction.
- Protected repositories lose PR support → deliberate breaking change, actionable
  stop with policy reason, no fallback or settings mutation.
- Cleanup can retain state → distinguish successful integration from incomplete
  cleanup; unsafe retention is correct, not a reason to weaken guards.
- Many accepted requirements mention the retired route → explicit deltas and
  [contract reconciliation](contract-reconciliation.md) account for replacements
  and preserved scenarios before Plan Review.
- Default-state recognition differs from caller state → early updater topic test
  verifies no topic commits or managed content leak into preparation.

## Migration Plan

Ship both commands and consumer changes together in the ordinary kit payload.
Do not edit generated OpenSpec skills, mutate installed projects, or publish a
release during this change. Existing PRs and leftovers are not auto-migrated;
report exact pending state and use a separately authorized transition. Keep
read-only PR discovery where duplicate/ownership safety needs it. Existing
cadence declarations require no migration; legacy policy tokens keep their
explicit migration gate. Rollback of a delivered kit uses the existing release
recovery route, never reverses a verified default merge or resurrects deleted
refs automatically. Merging default into an active topic preserves relied-upon
checkpoints; no rebase, squash or force update is introduced.

## Verification recovery limits

Cheap local build/test loops follow the shared Recovery standard. For each broad
suite or combined rehearsal, allow at most two additional attempts within a
30-minute cumulative window starting with its first attempt. Keep the approved
claim, Git safety boundaries and temporary-only effect scope fixed; implementation
and fixture setup may be corrected for a known cause. Confirm corrections with
the cheapest faithful check first. Stop earlier if the same failure returns after
aimed correction, two corrections leave the same failure point, containment fails
or the fix needs new scope. A possible completed remote operation is read back,
never retried blindly. These are proposed Execute limits, not run authority.

## Owner-approved Change Review correction

Owner answered “Approve” to the consolidated Stage 2 request recorded in
findings.md after ae5ec95d. The sequence is Update → stable Plan Review → bounded
Execute remediation → originating Change Review. The native absence criterion,
default-history attribution, canonical release identity and explicit local-only
default above replace the incomplete first realization. Current/primary protection,
independently approved updater paths, help and missing production-path proofs are
required corrections, not new outcomes. No headless approval flag is added.

Native assertions are workflow-qualified, not authentication or proof of arbitrary
filesystem non-use. Existing provider uncertainty still wins. No new service,
registry, force/retry route, live cleanup, Windows action, accepted-spec write or
roadmap effect is included. Automated Evidence 1–4 and Human Acceptance 1 retain
identity and obligations; findings.md records withdrawn/limited first-delivery
claims. Documentation Plan additionally requires native evidence fields, canonical
identity/mismatch, protected caller paths and --default-branch help/consumer wiring.
