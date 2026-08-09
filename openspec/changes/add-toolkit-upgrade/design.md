## Context

See [proposal.md](proposal.md) for motivation and scope. The accepted
installation delivery already supplies one source-driven Toolkit Sync helper,
an allowlisted classifier, private/public canonical plans, exact OpenSpec 1.8.0
admission, contained generation, callback-neutral Git, isolated worktree
mutation, installed state, and linked source/Finance proof. Its apply route
accepts only `clean-install`; all other classes stop with an upgrade handoff.

Three facts shape this design:

- The incoming trusted source must remain authoritative because a target's
  older helper may be missing, damaged, or unsafe.
- Repository-wide upgrade discovery cannot rely only on known paths, but broad
  text and content reads need a separate privacy decision before any write
  decision.
- The current target identity and CLI defaults overfit the Finance acceptance
  run: they require a GitHub remote and default every caller to Finance's
  worktree. The accepted generic installation contract needs a local-only
  target identity and explicit per-target worktree selection.

The roadmap fixes two real upgrade paths: normal Finance upgrade and one
bounded `finance-tracker` Roadmap Kit 0.2.0 migration. No target read or write
is authorized during planning. The complete but unexecuted
`strengthen-project-exploration` plan overlaps the distributed workflow
inventory; upgrade executes first against the current accepted baseline, and
that other plan must later requalify against the accepted upgrade.

## Goals / Non-Goals

**Goals:**

- Extend the existing narrow helper instead of adding an upgrader beside it.
- Separate inventory, content-read, plan approval, and apply authority so each
  effect is visible and replayable.
- Combine versioned known signals with bounded agent judgment while requiring
  complete explicit dispositions.
- Preserve project-owned and unresolved state and write success provenance
  only after the whole approved result validates.
- Support targets with one safe GitHub remote or no remote without persisting a
  private local path.
- Require explicit target worktree path and branch inputs for installation and
  upgrade.
- Make the three owner pathways executable through copyable, tested commands
  and clear agent prompts.

**Non-Goals:**

- Create GitHub repositories, add remotes, publish branches, or manage hosting.
- Turn the kit source into a project template or copy source maintenance state
  into a target.
- Build a general migration framework, compatibility matrix, merge engine,
  package manager, release resolver, or self-updater.
- Promise support for legacy states other than the observed bounded
  `finance-tracker` Roadmap Kit 0.2.0 state.
- Read private target contents, mutate either real target, or perform recovery
  without the separately required execution-time Direction.

## Decisions

### Extend Toolkit Sync through explicit operation modes

Keep `.openspec-kit/bin/toolkit-sync.mjs` as the one deterministic engine and
`.agents/skills/osgk-toolkit-sync/SKILL.md` as its authority-owning wrapper.
Replace the ambiguous `assess|apply` surface with explicit modes whose names
make effects visible:

- `install-assess` and `install-apply`;
- `upgrade-inventory`;
- `upgrade-plan`, which consumes the exact approved inspection record and
  disposition input but writes neither repository; and
- `upgrade-apply`.

The skill, not the helper, obtains approval and conducts only the exact
approved searches and content reads between inventory and plan. The helper
emits the content-free inventory, validates the supplied inspection manifest
and complete dispositions, constructs canonical plans, replays the approved
write set, and produces mechanical preservation evidence. This keeps privacy
and judgment with the agent-facing governance boundary while keeping replay
and mutation deterministic.

The old command forms are removed rather than silently reinterpreted. The
quickstart uses the skill through a selected Codex session; it does not teach
owners to invoke mutation helpers around the approval workflow.

**Alternative:** Add a second upgrade executable. Rejected because source
trust, Git containment, runtime admission, payload derivation, generated setup,
worktree safety, canonicalization, installed state, and recovery are shared
security boundaries that would diverge.

### Keep source trust hosted and make target identity a tagged union

The source retains one exact canonical GitHub identity. Target identity becomes
one of:

- `{ kind: "github", identity: "owner/repository" }`; or
- `{ kind: "local-only" }`.

The private execution payload also binds target realpath, Git common directory,
commit, tree, branch, status, and remote snapshot. The public payload and
installed state retain the kind, safe GitHub identity only when present, and
non-secret Git object facts. They never store the local path or a hash of it.
Remote changes are ordinary project-owned Git changes and therefore plan drift;
Toolkit Sync never creates or edits them.

This preserves the reason the original GitHub rule existed—safe public
identity and ambiguous/credential remote rejection—without requiring a hosted
target. Commit and tree bind content for replay; the private canonical root
binds the exact local execution target.

**Alternative:** Hash the local path into public state. Rejected because it is
machine-specific, can leak identity through guessing, and falsely resembles a
portable repository identity.

### Require worktree path and branch on every operation

Remove Finance constants as general defaults. Assessment requires absolute
target and worktree roots plus a valid new branch name. It canonicalizes the
roots privately, proves the worktree path and registration are absent, proves
the branch is absent, and binds all three plus the common Git directory in the
execution plan. Public plans retain the branch and baseline but not local
roots.

The Finance real-use path supplies its already recorded values explicitly.
Disposable tests choose isolated temporary values. The quickstart uses shell
variables and requires the owner to choose a sibling worktree path and branch.

**Alternative:** Derive a sibling path and branch automatically. Rejected
because collision, privacy, cleanup, and owner intent differ by repository;
the exact write outside the target checkout must be approved visibly.

### Make upgrade a four-gate evidence sequence

Use four durable in-memory/file-backed packet types without introducing a
lifecycle database:

1. **Inventory packet:** immutable source/target facts and content-free paths,
   types, sizes, modes, and Git statuses.
2. **Inspection manifest:** owner-approved patterns, roots, candidate selection,
   exclusions, private outputs, and observed candidate evidence. It records
   what was authorized and observed, not unapproved contents.
3. **Upgrade plan:** complete dispositions plus private execution and public
   payload identities.
4. **Apply result:** operation ledger, validation, preservation, checkpoint
   candidates, success-state result, and recovery choices.

Each successor binds the prior packet identity. Apply recomputes inventory and
inspected file identities using only the approved scope. Any changed candidate
or plausible new path invalidates the plan. The workflow reports the new
inventory and returns to the appropriate approval gate.

**Alternative:** One assessment that scans everything. Rejected because it
collapses privacy and write-plan decisions and makes refusal impossible before
private contents are opened.

### Use agent judgment for relationships and deterministic validation for completeness

The helper retains known fingerprint and installed-state predicates but never
treats them as the complete upgrade inventory. After approved search and reads,
the agent proposes candidates and relationships. The inspection manifest
binds every inspected path and observation source. The helper then validates:

- every content-free plausible candidate is included or explicitly explained;
- every inspected candidate has exactly one disposition;
- every replace/remove names proved ownership and a successor or retirement;
- every merge provides exact resulting bytes or one narrowly supported managed
  composition operation;
- unresolved and project-owned paths receive no write; and
- every write is ordered and represented in preservation and recovery proof.

The only built-in merge is the existing marked `AGENTS.md` managed block.
Other overlaps either use exact approved resulting bytes or remain unresolved;
there is no generic three-way merge engine.

**Alternative:** Encode all legacy ownership in a version table. Rejected
because it would miss damaged and project-specific relationships and make one
observed legacy acceptance look like a compatibility promise.

### Version installation and upgrade records without rewriting history

Introduce installation plan/public/execution schema v2 for the tagged target
identity and explicit worktree choice. Upgrade consumes valid installation
state v1 as a current starting point and emits a new upgrade public/execution
plan plus successful installation state v2. The v2 state records prior public
state identity when valid, the incoming source, target identity class, public
upgrade plan, exact runtime contract, payload and workflow inventories, and
validation.

Legacy or damaged states may lack a valid predecessor identity. Their public
result records the observed class, approved bounded transition, and limitation
without fabricating prior success. Old state remains in Git history; the
approved worktree commit contains only the new truthful current state.

**Alternative:** Mutate v1 schemas in place. Rejected because old installed
bytes and plan identities must remain interpretable and reproducible.

### Reuse accepted payload, runtime, generation, and Git containment

Upgrade continues to derive tracked regular payload from
`.openspec-kit/distribution.txt`, run exact OpenSpec 1.8.0 preflight from the
incoming source, isolate OpenSpec and selected-agent configuration during
supported update, preserve upstream-generated workflows, project all incoming
canonical `osgk-*` skills, and use callback-neutral Git from the first source
or target command through checkpoint verification.

Apply works only in the approved linked worktree. It writes installed state
last, leaves the primary checkout unchanged, stages only checkpoint candidates
under the governing skill, and never pushes. Partial failure retains the
worktree and exact ledger for `retain-and-inspect` or later approved recovery.

**Alternative:** Copy the payload directly into the primary checkout and rely
on `git reset` for rollback. Rejected because it expands effects, makes
recovery destructive, and loses the accepted primary-checkout isolation.

### Make quickstart commands testable source text

Add `.openspec-kit/docs/getting-started.md` as the owner-facing quickstart. Its
three sections each declare prerequisites, shell and placeholder conventions,
exact terminal commands, the exact agent prompt, expected assessment result,
the next approval stop, and links to advanced details.

The new local-project block will use commands equivalent to:

```sh
mkdir -p "$TARGET_ROOT"
git -C "$TARGET_ROOT" init --initial-branch=main
printf '# My project\n' > "$TARGET_ROOT/README.md"
git -C "$TARGET_ROOT" add README.md
git -C "$TARGET_ROOT" commit -m "Initial commit"
```

It will not run `git remote add`. Every path then clones or refreshes the
trusted source separately, selects explicit worktree/branch values, starts the
supported Codex session from the source checkout, and supplies a copyable
assessment prompt. Apply remains a later exact owner response, not a shell
shortcut.

Add a focused documentation test that extracts fenced blocks marked as
runnable, substitutes disposable roots, supplies contained Git identity only
where the source fixture requires it, and verifies target commits, remote
absence/preservation, source/target distinction, expected assessment class,
and no write before approval. Keep explanatory non-runnable snippets clearly
labeled so the test cannot silently skip commands presented as executable.

**Alternative:** Put all details in the root README. Rejected because the root
README serves source maintainers and should route prospective users; the
distributable guide is the durable installed-user location.

### Sequence source and real-target proof without hidden authority

Execution first completes source implementation and disposable evidence, then
creates an immutable source-ready checkpoint. Only afterward may the workflow
request access to Finance or `finance-tracker`.

Finance uses its existing installed worktree and a new separately approved
upgrade worktree/branch chosen during assessment; the plan must not assume
reuse or mutation of the retained installation worktree without exact
authority. `finance-tracker` begins with content-free inventory, then stops for
read scope, then stops for apply approval. Each target result is checkpointed
locally and linked back into a source successor before Change Review.

One post-upgrade governed action per target is separately owner-authorized.
Source Execute authority never supplies product planning or implementation
authority.

## Documentation Plan

### Give prospective users one setup entry point

- **Scope element:** Three supported create/install/upgrade pathways and the
  distinction between source and target repositories.
- **Audience and lasting need:** Project owners need copyable first steps,
  prerequisites, approval stops, and the correct route for their target state.
- **Document and location:** ADD `.openspec-kit/docs/getting-started.md`.
- **Action:** `ADD`.
- **References to update:** Root `README.md`, `.openspec-kit/README.md`,
  `docs/README.md`, and `.openspec-kit/docs/toolkit-installation.md`.
- **Proof:** Extract and run marked command blocks in disposable repositories;
  run a fresh-reader check over the actual guide and linked entry passages.

### Explain installation identity and worktree choices

- **Scope element:** Local-only target support, separate trusted source,
  explicit worktree path/branch, and assessment/apply separation.
- **Audience and lasting need:** Owners installing into new or existing clean
  repositories need accurate safety and provenance behavior after the generic
  target correction.
- **Document and location:** UPDATE
  `.openspec-kit/docs/toolkit-installation.md`.
- **Action:** `UPDATE`.
- **References to update:** Quickstart and kit README summaries.
- **Proof:** Compare guidance with focused installation integration tests and
  verify every local link.

### Explain staged upgrade and recovery

- **Scope element:** Inventory, read approval, dispositions, apply approval,
  preservation, installed state, failure, and recovery.
- **Audience and lasting need:** Owners upgrading current or messy kit state
  need to understand what can be inspected or changed and when they must
  decide.
- **Document and location:** ADD a focused upgrade section or linked
  `.openspec-kit/docs/toolkit-upgrade.md` if the complete procedure would make
  the quickstart hard to use; implementation chooses the linked guide when the
  quickstart exceeds concise owner steps.
- **Action:** `ADD`.
- **References to update:** Quickstart, kit README, installation refusal route,
  source documentation index.
- **Proof:** Fresh-reader check using current, local-only, damaged, and bounded
  legacy examples; compare every effect with delta requirements and tests.

### Preserve source-maintainer orientation

- **Scope element:** Prospective-user entry links without mixing installed-user
  procedure into source-maintenance orientation.
- **Audience and lasting need:** Repository visitors and maintainers need one
  obvious route to setup guidance.
- **Document and location:** UPDATE root `README.md` and `docs/README.md`.
- **Action:** `UPDATE`.
- **References to update:** Existing installation link and kit README link.
- **Proof:** Link checks and fresh-reader entry-point observation.

### Keep generated and project documentation unchanged

- **Scope element:** Generated upstream skills, consumer product docs, roadmap
  support snapshots, and unrelated project documentation.
- **Audience and lasting need:** None; these surfaces do not own setup or
  upgrade guidance.
- **Document and location:** Existing generated/project-owned locations.
- **Action:** `NONE` — modifying them would blur ownership or exceed the
  outcome.
- **References to update:** None.
- **Proof:** Exact changed-path inspection and distribution-boundary tests.

## Risks / Trade-offs

- **Agent judgment may miss a candidate** → Require full content-free inventory,
  approved search evidence, explicit candidate explanations, deterministic
  completeness validation, and real messy-repository review.
- **Local-only identity is less portable than GitHub identity** → Bind exact
  private root plus Git objects for execution, record only a public local-only
  class, and force reassessment after remote or location-sensitive drift.
- **Command examples can become unsafe or stale** → Mark runnable blocks,
  execute them in disposable repositories, show approval stops before apply,
  and keep mutation helper commands out of owner shortcuts.
- **Generic worktree inputs increase user choice** → Use explicit shell
  variables, validate absence and common-directory relationships, and present
  the exact path/branch in both assessment and approval.
- **Upgrade and installation schema v2 add migration complexity** → Keep v1
  parsing read-only, emit only v2 for new results, preserve old Git history,
  and cover v1-to-v2 plus damaged-state cases.
- **Real target state may drift before execution** → Reassess at every gate,
  refuse changed plans, and require renewed read/apply approval.
- **The active exploration plan overlaps the delivered payload** → Sequence
  upgrade first and require that plan's owning workflow to requalify afterward;
  do not edit it from this change.

## Migration Plan

1. Implement tagged target identity and required worktree inputs while keeping
   v1 installation-state parsing and current clean-install classification.
2. Add installation plan/state v2 and prove local-only plus GitHub-identified
   clean installs in disposable repositories.
3. Add content-free upgrade inventory, approved inspection-manifest validation,
   dispositions, canonical upgrade plans, apply, preservation, and recovery.
4. Add quickstart and focused upgrade guidance; run exact command and
   fresh-reader evidence.
5. Finalize the immutable source-ready checkpoint after complete local tests
   and strict validation.
6. Obtain separate Finance assessment/apply authority, prove normal upgrade,
   and link its checkpoint into source evidence.
7. Obtain separate `finance-tracker` inventory, read, disposition, and apply
   authority, prove only the bounded observed legacy path, and link its result.
8. Run Change Review and Human Acceptance. Completion later synchronizes
   specifications and archives only after explicit acceptance.

Rollback is not automatic. Before target writes, refusal leaves both
repositories unchanged. After writes, retain the isolated worktree and ledger;
any exact revert, replacement upgrade, branch/worktree cleanup, or target retry
requires new Direction and must preserve the original source and target
checkpoints.
