## Context

Wrong-workspace mutation was a real problem, so OSGK introduced mandatory Paseo admission. Real Windows and Linux use then exposed separate launcher, daemon-status, provider, session-transfer, and timing weaknesses. Making admission advisory still retained a large decision system, while moving normal worktree ownership into OSGK conflicted with Paseo's workspace lifecycle. Review of Paseo 0.8 established the key distinction: mobile branch-picker rows use branch-off semantics, but the public CLI separately supports `checkout-branch` for an existing branch. That public operation is the smaller integration seam.

The predecessor `make-paseo-placement-advisory-and-manual` never reached implementation. Its checkpoint `6f2af3bf98f119c9563b217a0a5bd6752c34d04b` and later review history are bounded planning evidence, not accepted behavior or delivery proof. This change supersedes that plan before implementation and is understandable without it.

Four separately captured improvement packets are adopted intact and archived as advisory support: `enforce-change-origins-and-preserve-workspaces-on-cleanup`, `prevent-paseo-initiation-postcondition-false-failure`, `prioritize-paseo-placement-before-openspec-context-diagnostics`, and `reconcile-terminal-osgk-upgrade-worktrees`. Adoption grants no implementation result. Only independently applicable evidence and outcomes are carried; admission-specific, automatic-provider, OSGK-owned-normal-worktree, and automatic-completion-archive mechanisms are superseded. `target-upgrade-pull-requests-to-default-branch` remains active and separate.

Current direct evidence establishes OpenSpec 1.8.0, Paseo CLI 0.8.0, public workspace create/list/rename commands, `checkout-branch`, `--branch`, title, worktree-slug, and JSON options on this Linux host. Current source establishes that upgrade and installation both create retained isolated branch/worktree preparations through the updater. Windows launcher behavior, delayed creation after timeout, provider failures, mobile behavior, and cross-host journeys remain bounded prior observations until delivery revalidates them.

## Goals / Non-Goals

**Goals:**

- Keep the primary checkout on its configured default branch while presenting its unique canonical Paseo workspace as `default`.
- Give each governed change one unsuffixed canonical branch and one Paseo-owned worktree/workspace on that exact existing branch.
- Make provisioning reliable on supported Windows and Linux hosts without making Paseo health governance authority.
- Let an owner open the prepared workspace and manually start Codex or Pi; let the fresh agent confirm placement from small generic Git facts.
- Retain completed workspaces until owner archive and conservatively reconcile OSGK-owned local residue without requiring owner Git administration.
- Remove the retired admission implementation and callers completely once tracing proves they are unused.

**Non-Goals:**

- Paseo admission v2, `paseo-present-unusable`, SAFE/DEGRADED/BLOCKED, mandatory harness detection, or mandatory `PASEO_AGENT_ID`/`PASEO_AGENT_CWD`.
- Daemon, provider, model, version, or inventory health as development authority.
- Automatic provider/model selection, launch, session transfer, replacement-agent orchestration, waiting, or monitoring.
- An OSGK workspace or branch registry, daemon, controller, background cleaner, persistent cleanup database, or host-wide scanner.
- A Paseo UI fork, private Paseo metadata mutation, automatic semantic merging, force updates, blind create retries, automatic remote deletion, or arbitrary user-branch cleanup.

## Decisions

### Decision: provisioning is not admission

One small Paseo workspace-provisioning boundary will find the public launcher, inspect whether the exact canonical branch already has a registered worktree/workspace, create it through public existing-branch checkout when necessary, verify the effect, reconcile an ambiguous result without retry, and return a handoff. It will not decide whether governed work is allowed.

This separates the actual product integration from governance authority. The alternative—another advisory or graded admission layer—still couples safe development to facts that do not establish repository placement and is therefore rejected.

### Decision: primary checkout never leaves default

OSGK creates the canonical branch ref at the exact governed base without checking it out in the primary checkout. For an independent change the base is the freshly fetched authoritative default ref; a qualified dependency may supply another exact base under existing lineage rules. No path may create `-1`, `-2`, or another alias.

This protects the owner's stable primary workspace and prevents branch state from being temporarily wrong during provisioning. Using branch-off from the primary checkout is rejected because it lets the workspace tool create branch identity rather than check out the already-governed identity.

### Decision: provision the existing branch through public Paseo checkout

The semantic contract is: create one Paseo-owned worktree/workspace on the exact existing canonical branch, with a deterministic worktree slug and title equal to the branch, and request structured output. Paseo 0.8 currently expresses that contract as:

```text
paseo workspace create --isolation worktree --path <repo> --mode checkout-branch --branch change/<name> --worktree-slug <change-name> --title change/<name> --json
```

Delivery must validate supported installed syntax on each platform before constructing the invocation; the literal spelling is not the durable contract. The launcher resolution order is validated explicit `PASEO_CLI`, then normal platform `PATH`. Windows `.cmd` shims use native command invocation semantics; Linux executes the resolved binary directly. `PASEO_AGENT_ID` and `PASEO_AGENT_CWD` are not launcher prerequisites, and provisioning does not query provider inventory.

### Decision: one-shot creation with postcondition reconciliation

Before create, provisioning reads `git worktree list --porcelain` and public workspace inventory when available. An exact match is reused. Unexpected or ambiguous branch occupancy stops before create. Creation is attempted once.

After timeout, interruption, or another ambiguous create result, provisioning makes no second mutation call. It polls only read-only Git and public Paseo facts for a bounded maximum of 120 seconds. This window is justified by prior Linux evidence of a 60-second client timeout followed by delayed server-side success, but that observation is not treated as a universal timing fact. If the exact worktree appears, provisioning verifies it and returns success with the original limitation. Otherwise it returns unresolved. It never asks Paseo to invent a suffix identity.

### Decision: unavailable or unresolved automation returns one exact manual command

The manual fallback uses the same public existing-branch checkout operation, launcher rules, branch, deterministic slug, exact title, JSON output, and postcondition checks as automatic provisioning. It is not a second provisioning implementation. The returned handoff names the validated platform launcher and invocation form, repository path, exact canonical branch and checkpoint, title, slug, expected workspace/worktree facts, and the command to copy and run. If supported public syntax or a usable launcher form cannot be established, OSGK returns that exact incompatibility instead of inventing a command.

If automation becomes unavailable before making a create call, the owner may run that command once after the handoff's fresh Git and public-workspace precheck still proves the branch unoccupied and the exact workspace absent. If an automatic create was attempted and remains unresolved after the 120-second read-only window, the handoff still returns the exact command for later recovery, but it marks execution ineligible until a later fresh precheck proves the prior attempt is no longer ambiguous and the exact workspace/worktree remains absent. The fallback never converts uncertainty into permission for a second create call.

After the owner runs the command once, OSGK performs only the same read-only postcondition verification. Verified success returns the ordinary manual provider-start handoff. Ambiguous manual completion remains unresolved and is not retried. The owner is never asked to create, switch, rename, or repair a Git branch or worktree.

This fallback does not decide governance authority, create an OSGK-owned worktree, launch a provider, persist state, watch for completion, or broaden cleanup. It exists only to let the owner invoke the public Paseo operation directly when OSGK cannot safely invoke it.

### Decision: workspace display convention

Workspace title is presentation metadata, not Git identity. The primary checkout's unique active local-checkout workspace is renamed to `default`; its configured default branch remains whatever Git reports. Zero matching records are nonblocking. Multiple records mapping to the primary checkout remain distinguishable until late bounded migration. That migration preserves one uniquely canonical or uniquely active/useful record, normalizes it to `default`, and archives only redundant inactive safely releasable records through Paseo's public workspace lifecycle. It never deletes or modifies the primary Git checkout. If multiple candidates have simultaneously active/useful state and no deterministic safe choice exists, they remain retained pending one owner selection. A governed workspace is titled exactly `change/<name>`.

New behavior first searches for the canonical primary record and never creates another primary-checkout workspace merely to normalize its title.

### Decision: provider start remains manual

Provisioning returns workspace id, title, worktree path, branch, checkpoint, one owner action, and a continuation prompt, then stops. The owner opens the visible workspace in Paseo and chooses Codex or Pi. OSGK does not call provider APIs, choose a model, wait for the agent, or monitor the session.

This is the smallest reliable handoff across providers and hosts. It places one clear action on the owner while keeping all branch/worktree mechanics in OSGK.

### Decision: generic Git placement replaces Paseo admission

Governed mutation checks the exact repository identity, canonical branch, registered worktree in the repository/common Git directory, current process cwd/worktree, ambiguous same-branch worktrees, relevant active Git operation, lifecycle checkpoint, and lifecycle-specific cleanliness where independently required. Ordinary dirt does not invalidate placement by itself.

These facts prove current command placement; they do not prove an immutable historical startup cwd. A fresh destination session may be operationally required after provisioning, but the design does not claim Git can reconstruct where a process originally started.

No Paseo binary, daemon, provider, model, version, inventory, agent id, or agent-cwd environment fact participates in this governance decision. Missing provisioning can prevent creation of that workspace, but does not globally prevent questions or unrelated safe work.

### Decision: remove admission infrastructure completely when callers are gone

Delivery first traces every executable, library, result type, preflight hook, documentation consumer, test, and distribution entry. Each reusable function is classified as generic Git placement, minimal launcher/provisioning behavior, or obsolete admission behavior. Generic helpers move to the proper owner; disabled admission shells and dead tokens are deleted after caller absence is proved.

Leaving a dormant adapter is rejected because it preserves two competing mental models and distribution obligations.

### Decision: producer-owned cleanup uses one bounded reconciliation entry

Cleanup derives current state each invocation and stores no inventory. Existing Operations/updater composition is preferred; only if no existing action gives an understandable owner entry will the root CLI add a narrow JSON-returning operation such as `osgk maintenance reconcile`.

Shared conservative predicates require exact producer ownership, expected tip unchanged at mutation time, clean and unoccupied local worktree, nondivergent branch, no ambiguity, and no unique, dependency, or recovery value. Terminal integration is proved either by exact commit containment or by an exact verified merged-PR record whose repository, head ref, recorded head SHA, qualified base, and merged state agree and whose integration result is present in qualified base history. A merely closed PR never qualifies, and every destructive predicate is rechecked immediately before mutation. Remote deletion remains separate. Failure is nonblocking unless the exact residue conflicts with the current operation.

Producer rules are:

- Governed change workspaces remain Paseo-owned and retained until owner archive; OSGK considers residual local branch cleanup only after Paseo releases the worktree.
- Improvement intake retains open draft PRs and closed-unmerged unique work; exact containment or an exact verified merged-PR record may establish terminal local eligibility under standing hygiene policy. This intentionally narrows the accepted rule that cleanup retains separate approval: only exact terminal local residue gains standing authority, while remote, misroute, active, unique, or otherwise nonterminal cleanup retains its existing approval boundary.
- Upgrade and installation retain prepared/unpublished recovery state and open or unique work; exact containment or the same exact verified merged-PR evidence may establish terminal eligibility. Current source confirms installation uses the same isolated preparation/publication lifecycle, so this is definite.
- Dirty, divergent, occupied, ambiguous, dependency-bearing, recovery-bearing, or changed-tip state is always retained with a reason.

Opportunistic invocation at natural producer entry points is allowed only under those same rules and cannot block unrelated work.

### Decision: completed Paseo workspaces remain visible

Ordinary Change Complete performs its OpenSpec integration/archive contract without archiving Paseo. The owner later archives the named workspace through Paseo, which owns its worktree lifecycle. OSGK may verify remaining eligible Git residue only afterward. This retains the owner's visible history and avoids duplicating Paseo's teardown behavior.

## Migration Plan

1. Implement and verify the minimal cross-platform launcher and public provisioning helper.
2. Verify exact existing-branch checkout, reuse, occupancy refusal, and one-shot ambiguity handling.
3. Replace admission callers with generic placement and preserve independent checkpoint/cleanliness gates.
4. Update initiation and resumption so Local stays on default and provisioning ends at a manual provider-start handoff, including the exact one-shot manual command when automatic invocation is unavailable or safely recoverable after an unresolved result.
5. Implement exact workspace titles and bounded primary-workspace normalization.
6. Implement shared conservative producer cleanup and the smallest clear entry point.
7. Update canonical documentation, lifecycle consumers, distribution payloads, and projections.
8. Run installed Windows/Linux and Codex/Pi proof at the integration seams; a postponed journey remains pending within this change.
9. Only after the replacement behavior passes, inventory and reconcile historical OSGK residue, including duplicate primary workspace records, the predecessor branch, generated suffix change branches, stale merged improvement state, terminal `osgk/upgrade-*` and `osgk/install-*` state, and known obsolete temporary worktrees. Name or age never authorizes deletion.
10. Preserve the two owner journeys as post-completion verification against the integrated default-branch installation; do not claim their result before that faithful test point and do not make them prerequisites for acceptance or completion.

The late historical step protects diagnostic and rollback evidence until the new path is proven.

## Rollback / Recovery

Source rollback is ordinary Git rollback of the delivered change. Provisioning failure never deletes uncertain state. Ambiguous create never retries automatically. Cleanup cancellation preserves state. Historical migration never removes unique, dirty, divergent, occupied, dependency-bearing, ambiguous, or recovery-bearing state. A failed naming operation leaves Git identity untouched and is reported as a presentation limitation.

## Risks / Trade-offs

- **Installed Paseo differs from reviewed 0.8.0** → Validate the public semantic contract per supported host/version and stop provisioning with the exact incompatibility; do not turn it into a global governance gate.
- **Existing-branch checkout behaves differently when the branch is already checked out** → Git precheck refuses before calling Paseo.
- **Windows `.cmd` launch fails under direct executable semantics** → Use native Windows shim invocation and real-path verification.
- **Daemon is unavailable** → Provisioning returns the exact failure; unrelated safe governance remains usable.
- **Create times out after server-side success** → Attempt once and reconcile postconditions read-only for at most 120 seconds.
- **Automatic invocation is unavailable** → Return the exact validated platform command and permit one owner-run attempt only after the same fresh duplicate-safe precheck.
- **No supported launcher or public syntax can be established** → Return the exact incompatibility; do not fabricate a manual command or change governance authority.
- **Automatic creation remains unresolved** → Return the command for recovery but mark it ineligible until later read-only facts prove the earlier attempt is no longer ambiguous and no exact workspace/worktree exists.
- **Primary workspace records are duplicated** → Keep them distinguishable, archive only inactive safely releasable duplicates through Paseo's public lifecycle, and request one owner selection if multiple records retain active/useful state.
- **Title rename fails** → Preserve branch/worktree identity, report the presentation limitation, and do not block unrelated work.
- **Predecessor or suffix branches are stale but still valuable** → Treat them only as late migration candidates and apply content, occupancy, and recovery checks.
- **Remote cleanup lacks authority** → Keep it outside local reconciliation and require the existing separate policy/authority route.
- **Cleanup facts race** → Recheck expected tip and destructive predicates immediately before mutation; cancel on change.
- **Squash or rebase rewrites producer commits** → Accept only an exact merged-PR record whose repository, head ref, expected head SHA, qualified base, merged state, and integration result agree; never infer integration from closure.
- **`default` is confused with branch identity** → Documentation and structured results state that it is only a workspace title.

## Documentation Plan

| Audience and need | Canonical owner / consumer treatment | Delivery and proof |
| --- | --- | --- |
| Owners provisioning or opening Paseo workspaces | `.openspec-kit/standards/harness-workspaces.md` becomes the concise canonical provisioning, naming, opening, and manual-provider guide | Rewrite the main journey and failure paths; exercise the installed owner journey and verify lifecycle-consumer links |
| Agents deciding whether mutation is correctly placed | `.openspec-kit/standards/operations-and-handoffs.md` owns generic Git placement and producer-aware reconciliation | Replace admission mechanics, run focused placement and cleanup cases, and verify consumers retain only phase-local consequences |
| Maintainers understanding branch/worktree/workspace lifecycle | `.openspec-kit/docs/governed-git-lineage.md` owns canonical lineage, retention, later archive, and residue behavior | Rewrite the lifecycle narrative and verify agreement with Operations and installed behavior |
| Agents invoking OpenSpec safely | `.openspec-kit/docs/openspec-integration.md` owns generic preflight, root canonicalization, bootstrap ordering, and the pre-scaffold Status prohibition | Update command guidance and verify bootstrap, ordinary, and root-ordering cases |
| Every governed agent receiving root instructions | `.openspec-kit/GOVERNANCE.md` and the managed `AGENTS.md` block retain only the short generic mutation-placement consequence | Remove admission triggers, compare the managed projection, and verify installation payloads |
| Lifecycle operators | Affected lifecycle skills retain only phase-specific provisioning, placement, handoff, checkpoint, retention, or cleanup consequences and link to canonical owners | Update consumers, search for copied algorithms and old result tokens, and run skill/distribution checks |
| Improvement and updater operators | Improvement Capture and updater guidance own only producer-specific terminal cleanup behavior | Verify merged, open, recovery, and race cases and confirm remote effects remain separately qualified |
| Installed-project consumers | Distribution manifests/projections remove obsolete admission payloads and include every replacement owner and executable surface | Run distribution and installation verification against the generated payload |

The full provisioning algorithm will not be copied across lifecycle skills.

## Evidence Reuse and Reconsideration

The predecessor checkpoint and archived evidence may support only named observations whose source, platform, version, timing, and terminal result are reconstructable. Planning or review conclusions are not implementation proof. In particular, Windows launcher/PATH/PASEO_CLI behavior, Linux and Windows live observations, false daemon/provider blockers, replacement-agent failure, inability of the current agent to become fresh in another worktree, premature pre-scaffold Status, delayed creation after a 60-second timeout, completed-workspace retention, root canonicalization, and terminal updater residue must each be revalidated or explicitly limited before reliance.

Reconsider the selected seam if a supported Paseo version lacks any public existing-branch checkout equivalent, cannot return enough identity to verify the created worktree, or makes one-shot creation intrinsically unsafe. That would be a specification-level contradiction requiring Change Update, not permission to restore admission or add a registry silently.
