## Context

See [proposal](proposal.md) for the approved result and evidence obligations. Runtime remains OpenSpec 1.8.0, schema `spec-driven`. Planning runs in the unique registered Paseo worktree on `change/decouple-roadmap-planning-from-changes`, base `c851b9afdd3315e91a7ef99a14907ea15e9428e4`. The published comparison is `main` at `917d9bff1b6d41b64475a080bb8d38a6d34ed7db`; these roles are not interchangeable.

The change base includes unpublished foundation-roadmap/support history. A real `merge-tree` comparison already demonstrated that a conflict-free integration would add that material to published strategy. It must remain attributable pending work, not silently imported or discarded. This plan preserves the established change lineage and puts its own future integration through the same guard it designs.

## Goals / Non-Goals

Goals: change-owned lifecycle truth, one verified published strategy view, separate roadmap-only authoring/review/publication, and fail-closed historical-content integration without weakening authority or A/C/M ancestry.

Non-goals: generalized placement, synchronization across branches, runtime/task-authoring reform, new review engine, new state store, changing unrelated roadmaps/plans, integration under this assignment, paid/live runs, consumer upgrades, settings or Dagster work. No automatic source-agent movement.

## Decisions

### 1. Remove the duplicate cursor, retain real constraints

Canonical `roadmaps.md` owns strategy/change separation and published-read semantics. Lifecycle consumers keep only their local action, authoritative inputs, consequence and stop, linking shared owners. Initiate imports required meaning and dependencies into the plan; origin is immutable attribution, not an instruction to reread old or new strategy on every phase. Plan corrections continue through existing confirmation/Update/review. Delete copied roadmap activation/delivery/completion transitions and lifecycle-command template fields. Retain informational labels only with explicit snapshot meaning.

Pointer repair is smaller as an immediate patch but incomplete: it retains drift and does not solve divergent strategy trees. Continual synchronization is larger and unsafe. The minimum complete outcome needs both independent change truth and independently safe strategy publication; splitting them would leave the branch-promotion problem in the supposedly simplified lifecycle.

### 2. Read the current view only where strategy is actually needed

Resolve canonical repository and remote endpoints using Operations; observe remote symbolic default and object identity, ensure the object is locally inspectable through an authorized fetch when necessary, then read its tree (`git show <verified-sha>:<roadmap-path>` or equivalent). Recheck freshness before decision-bearing publication/completion use. Do not use local `main`, topic bytes, an older topic upstream or an unrelated reviewed branch as published strategy. Stop on ambiguous identity/default, failed access or missing object; do not silently fall back. Explicit owner authorization may designate unpublished reviewed planning input with source, checkpoint and limitations.

No new CLI is required merely to read a tree. A small reusable helper is permissible only if actual duplicated executable resolution or machine-consumed validation needs it; otherwise keep the ordered procedure with its existing owner. No default-ref cache, watcher or trusted-ref registry.

### 3. Narrow isolated roadmap route with honest owner-started transfer

Roadmap Develop receives the owner's exact strategic request from any context. Before effect it qualifies repository/default, source branch/checkpoint/dirt, destination ownership and permitted scope. Authoring runs on one short-lived `roadmap/<roadmap-identity>` lineage at the freshly qualified published default tree, in one isolated registered workspace. Scoped content is the selected collection and prequalified necessary links; never active change files. Reuse occupied exact destinations only after branch/base/tip/ownership reconciliation; collisions, ambiguous occupancy or operations stop. Do not repair comparison metadata or invent suffix branches.

The active change's branch, files and session are unchanged. Pi/Paseo cannot be presumed to support mid-session movement or the existing change-only provisioning helper for roadmap branches. The minimum supported route is an exact owner-started destination handoff: source repository/worktree/branch/checkpoint and dirt to preserve; roadmap identity/request/authority; verified default base; eligible destination lineage/workspace; required fresh Governance, Git and host-session qualification; and return instruction to reopen the original unchanged change. Verify public syntax before offering a creation command; unavailable syntax is an exact limitation, not a fabricated command. Native qualified Git staging is available without a universal Paseo platform.

The placement standard gains only this roadmap-specific exception. Existing change-relative preflight and canonical `change/<identity>` placement stay unchanged. Extend executable workspace logic only where an actual roadmap-route predicate needs machine enforcement; the current change provisioning helper must not be repurposed by changing a branch string blindly.

### 4. Reuse Roadmap Develop review and existing Git policy

Existing protected-strategy confirmation → Authoring → validation → `roadmap:` checkpoint → Roadmap Review remains the only strategic review. After stability, separately qualify publication authority and exact destination/policy. Inspect the entire default-to-roadmap result/history for scoped changes, not merely the last commit. Recheck latest default and scope immediately before integration. If advancement changes strategy or invalidates proof, retain the reviewed checkpoint and reconcile through a successor and affected existing review. Non-force direct or authorized compatible PR routes reuse Operations; a pending policy/permission/placement result is unpublished, never current.

Publication of a strategy result is a separate effect from delivering this kit correction. The kit plan explains the route; its tasks do not publish an actual roadmap. No branch-local snapshot synchronization or requirement to merge default into the active change. Retained pending strategy history remains recoverable and attributable.

### 5. Protect the prospective merge tree, not commit-path appearances

Use latest qualified target T and completion tip C (descendant of accepted A). Inspect the actual three-way prospective tree and compare all roadmap-owned paths and necessary strategy links against T, including added collections and deletions. Allowed change integration preserves T's published strategy; a difference needs separately confirmed/reviewed roadmap publication authority, not change acceptance or merge success.

For the ordinary direct route, an explicitly authorized source-bounded merge resolution may construct M with parents T then C while preserving T strategy and the accepted non-roadmap result. This is a resolution in the integration boundary, not rewriting A/C, adding strategy edits to the change branch, or performing a second repair publication. Qualify the resolution and inspect resulting tree, ancestry, evidence and non-roadmap content before publication. Automatic conflict resolution is forbidden. A real accepted-result conflict routes to its existing owner rather than being hidden by wholesale tree replacement.

For a required-PR route, a normal conflict-free host merge is not proof of preservation. If the permitted host route cannot realize and verify the preserved tree with exact T/C parents, stop before archive/integration with exact pending recovery facts. Do not merge default into the topic just to manufacture a compatible tree, create a replacement topic history, add a post-acceptance strategy repair to C, bypass protection, or presume host custom-tree support. Expanding that route would change the plan and requires the existing decision/review process. This conservative stop is an approved complete safety behavior, not a claim that every historical branch is automatically integrable.

Early proof uses current tree-level Git observations before editing guidance, then the smallest bounded local case if historical additions/modifications/deletions need discrimination. No live GitHub write is required for proof of the stop. Verification of a future host merge requires real eligible authority then.

### 6. Completion reconciles actual strategy once, separately

Retain Change Review's achieved-outcome result, explicit acceptance, schema/runtime and archive-applicability checks, ordered OpenSpec archive and A/C/M evidence. Remove roadmap phase writes and final-objective archive from C. Known unsafe integration still stops before synchronization/archive as today; pending roadmap publication alone does not.

At or after the accepted completed result compare against latest published strategy once. An ordinary completed item with stale informational status is not by itself a material strategic difference. No change produces a no-op record. A warranted change in priorities, sequence, real dependencies, boundaries or objective realization produces an exact retrospective Roadmap Develop input containing accepted result identity/evidence, current roadmap checkpoint, material difference, scoped proposed correction and publication/placement limits. The roadmap owner determines any archive and intact link move on its lane. Pending reconciliation is reported without undoing accepted change truth. Separately authorized roadmap-only publication is not the forbidden second change-specific post-merge evidence commit.

## Documentation Plan

### Lifecycle ownership and local consumers — tasks 1.1–1.6

Audience: governed agents and maintainers. Canonical owner: `.openspec-kit/standards/roadmaps.md`, with affected `.openspec-kit/standards/change-boundaries.md` and `review-and-response.md` correction-route clauses. Reorganize roadmap sections around published origin → initiated change ownership → separate strategic request → reconciliation; remove mechanical cursor sections, not real prerequisites. Consumers: `.agents/skills/osgk-change-{initiate,update,execute,review}/SKILL.md` and `osgk-plan-review/SKILL.md`, with `osgk-change-complete` in Group 3. Keep local sources/actions/stops and exact links, remove repeated roadmap qualification, forced standalone deferral and bundled writes. Preserve unchanged planning/review/authority contracts. Proof: direct procedure/scenario comparison, focused link checks and the proposed Evidence 1 journey. No substantial external document draft was supplied; these decision-bearing design sections govern delivery structure and exclusions.

### Isolated strategy route and owner entry — tasks 2.2–2.6

Audience: agents using the route and owners starting from another workspace. Canonical owners: `roadmaps.md` for strategy source, `.openspec-kit/standards/harness-workspaces.md` for narrow placement/transfer, `.openspec-kit/standards/operations-and-handoffs.md` for existing Git route. Roadmap Develop skill keeps local author/review/publication handoff only; `.openspec-kit/templates/roadmap.md` removes command cursor and explains informational snapshots. `.openspec-kit/docs/governed-git-lineage.md` adds the short owner-started roadmap journey and source-preserving return; `.openspec-kit/docs/getting-started.md` supplies the smallest discoverable entry/link. Do not create another guide family. Proof: follow the example from active change through isolated/pending return and check exact link targets.

### Completion and historical safety — tasks 3.1–3.5

Audience: completion agents and owners interpreting pending results. Operations owns prospective-tree preservation and policy stops; Complete skill owns its timing and local evidence/handoff. Git-lineage/getting-started guides keep only practical no-op/pending/objective-archive consequences and links. Proof: preserve accepted A/C/M clauses and qualified actual tree checks; inspect no-op/material/pending/final-objective outputs. Do not rewrite historical roadmap collections to match new instructions.

### Focused test guidance — tasks 1.6, 2.6 and 3.5

Audience: source maintainers. Reuse `docs/testing.md` with `scripts/test-inventory.mjs`; update only changed purpose/risk/setup/trigger/membership, not a new testing system. Existing `governed-workspace`, `governed-publication-policy`, `roadmap-organization`, `documentation-target-review`, `improvement-organization` and conditional archive/preflight groups are the starting inventory. Automated tests protect machine/ref/tree contracts; direct inspection and independent review assess prose/procedure meaning. No ordinary-prose token assertions.

### Unchanged owners

Generated OpenSpec skills, root managed Governance projection, frame schema, distribution boundary, installer and runtime/task config: NONE, because the plan changes roadmap lifecycle consumers, not turn-entry authority, discovery, runtime or payload ownership. Project publication policy remains balanced. No root roadmap/source strategy content rewrite is a delivery task.

## Risks / Trade-offs

- Historical foundation strategy enters current topic history → retain identities and pending provenance; tree guard detects it before any publication. Remote-aware comparison cannot be called bounded against published main today.
- Instructions alone cannot guarantee every future model complies → exercise a safe representative journey and retain independent review/owner observation; do not call prose inspection runtime behavior proof.
- PR preservation may be unavailable → exact safe stop is protected; no speculative host workaround or settings change.
- Shared lifecycle consumers may change concurrently → requalify only affected source/spec/test assumptions before execution and integration; record exact scope rather than lock the repository.
- New strategy publication can become stale → refresh current default/ref/meaning and affected review, never force overwrite.

## Migration Plan

Deliver canonical owners first, then thin lifecycle consumers/template/guides and associated checks in short build–check–fix cycles. Existing roadmap bytes and historical commands remain historical input; workflows stop treating pointers as gates immediately upon adopting the reviewed kit correction. Do not bulk migrate all roadmaps or install consumers under this change. Before acceptance, scoped local delivery can be restored through ordinary safe Git; relied-upon commits are never rewritten. After acceptance/archive, changed behavior uses a new governed change.

## Effects and execution boundaries

Future Execute needs exact authority for local kit/spec-delta/test/docs delivery and bounded temporary Git proof; no live remote, private-data collection or paid call is implicit. Proposed routine grant: one bounded sequence of local writes and focused checks within this design and task ledger, preserving source refs/worktrees and deleting only clean disposable proof state. A real roadmap publication, native workspace provisioning outside disposable proof, PR/default merge, consumer install, live owner journey, paid reviewer/model call or settings effect needs its own qualified authority. Host: `Domestic0641/openspec-governance-kit`, current remote `https://github.com/Domestic0641/openspec-governance-kit.git`; future exact ref/tip/path scopes are qualified at effect time, not guessed here. Stop on changed authority, ref, ownership, material scope, actual prerequisite, unreviewed strategy, unresolved policy or unsafe merge.

No implementation is authorized by this plan. Review configuration is intentionally absent: if normal Plan Review selects isolation, obtain the owner’s supported model/reasoning pair then; do not infer it from the producer or advisory.
