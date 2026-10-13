## Context

See [proposal](proposal.md) for the confirmed result and permission boundary. The source baseline is `e4dedceb1886cf7f2583cdd038ffbfd7ddf9f2d7`, matching locally checked-out main and fresh GitHub main at admission. Current source retains PR111's help-parser order and PR112's full ref enumeration, catalog-first GOVERNED establishment and generic verifier catch. It already integrates configured Bash shell-path forwarding; historical Windows timings predate that integration.

Existing owners are sufficient: CLI inspection/parser, shared action failure rendering, `targets.mjs` local-source collectors, `facts.mjs` per-invocation observation map, Governance command qualification, and Pi's native attempt/completion/append wrapper. OpenSpec supplies scaffold, artifact paths/Instructions, validation and later archive unchanged. We add only governance-specific creation admission, not an OpenSpec parser or second lifecycle engine.

## Goals / Non-Goals

**Goals:** Confirm a checked-out target without scanning unrelated refs, explain the next safe action after failure, and check GitHub only when creating a target. Keep genuinely uncertain outcomes unresolved.

**Non-goals:** No persistent target cache, direct `.git` parsing, long-running Git process, polling, reservation service, semantic duplicate classifier, new recovery engine, telemetry service, provider/harness replacement or version upgrade. No production attempt replay, release, host migration, consumer patch, historical evidence rewrite or automatic packet disposition. Protected outcome is all six proposal behaviors together; a microbenchmark win or clearer error alone leaves delivery incomplete.

## Decisions

### 1. Preserve the CLI and correct only proven inspection refusals

In `agent-action-tools.mjs`, accept namespace help before rejecting an operation, while retaining finite option/value validation. Attach typed pre-serving rejection facts only where parsing positively precedes semantic serving, invocation record or native append request. Route those facts through current `interfaces.mjs`/Governance failure rendering and `osgk.mjs`, with a supported command-level correction. Do not derive safety from `effects: []` or code alone. Source-loading, fact-reading and post-attempt failures retain their actual uncertainty; no universal marker added to every thrown exception.

Namespace help alone is insufficient because other invalid inspection input would still mislead. The existing accepted input-recovery/fix requirements cover truthfulness; only namespace help adds public behavior. Ordinary errors without qualified confirmation attempts preserve otherwise valid history, independently of current permission. Keep help pure; do not turn it into a semantic action.

### 2. Capture cause where it is known, before transport cleanup

The Pi wrapper's verification boundary knows discovery counts, file presence/shape, native abort/timeout signals and binding comparisons. Capture a finite sanitized phase/cause there; never store arbitrary error messages or raw private transport. Distinguish discovery unavailable from zero attempts, count mismatch from missing/invalid completion, and source/session/worktree/tool mismatch only when positively observed. Keep attempt and completion presence tri-state where unknown. Preserve safe call correlation without retaining unrelated transcript or pairing material.

Keep the unresolved error family/no-replay behavior for uncertain serving and association. Known semantic validation remains separate from append visibility and unknown disk durability. Existing private-directory cleanup and overlap refusal stay in place. Restore the timeout schema's seconds description; values pass to the SDK unchanged. Cancellation is not a 20,000-ms timeout fix.

### 3. Reuse worktree collectors, separate discovery from exact qualification

`targets.mjs` already reads registered worktrees with same-common-repository, safe path, observed branch, marker and archive checks. Remove whole local/fetched-ref enumeration from routine catalog and selected evidence. Inspect present qualified checkouts; retain absent registration versus unreadable/foreign/unsafe distinctions. Default branch identity may be read from trusted existing Git binding, but default target presence/absence comes from its available checkout, not an unchecked-out ref tree. No automatic fetch or checkout.

Retain deduplication and full structured local audit. Optional titles come from the same inspected marker source and need not be read for exact submission. Keep branch, root, target source and archive/freshness distinctions needed to detect replacement or branch changes; merely reducing evidence to path strings is insufficient for source-binding claims.

Governance submission should use exact kind/identity source evidence and placement facts directly, with selected before/after rechecks, not `ensure(['target.catalog'])` followed by another selected scan. Reuse the observation map within the invocation; introduce no persisted mutable cache or second collector. Pure catalog remains available for ambiguity/open discovery. Speed cannot waive observed local archive restrictions or independent source/workflow admission. Global archive-conflict coverage is deliberately reduced: an archive solely on an unchecked-out ref is unknown, not disproved. Local qualification never certifies global archive clearance; new creation has its separate remote prerequisite.

After scope correction, measure residual process/title work. Batch only still-relevant operations with material measured benefit. Seven-tree batching is optional implementation tuning, not a protected algorithm; if the normal path is already adequate, record that and omit it.

### 4. One shared GitHub creation observation, thin lifecycle consumers

Use a small kit-owned read-only adapter behind a repository-root diagnostic CLI, with exact proposed kind/slug and qualified owning GitHub repository as inputs. Prefer the installed supported `gh api` route and normal authentication; never copy credentials. Reuse GitHub/repository command conventions after inspecting current policy helpers. A suitable new source location is `.openspec-kit/lib/target-creation-check.mjs` with a thin `.openspec-kit/bin/target-creation-check.mjs` front door wired through `osgk.mjs`; final internal decomposition may vary without creating a framework.

The observation records repository identity, time, exact default/head/PR revisions, coverage, collisions and unavailable causes. Enumerate default and all accessible live branches plus open/unmerged PR heads with exhaustive pagination. Deduplicate equal immutable commit/tree reads within one scan while retaining per-ref/PR provenance. Inspect canonical active/archive marker paths by kind; improvement identity is unique across bug/feature classes. A truncated recursive tree must be replaced by sufficient bounded traversal or yield incomplete coverage, never a negative result. Code search's default index is not enough. A necessary inaccessible fork PR head is a stop, not a silent omission. The adapter returns evidence only; owner/workflow decides reuse or disposition.

Use a bounded invocation with explicit page/request/time limits and actionable failure if scope exceeds them; no permanent cache, background job or automatic retry. Limits can be chosen during implementation against supported API mechanics but cannot convert partial coverage into success. Bind repository, kind/slug, default identity, live branch membership/object IDs, relevant open unmerged PR membership/state/head IDs, content coverage and result to first effect. A directly obtained creation-decision observation may be the boundary check; retained earlier evidence requires rechecking applicable mutable membership/head identities. Changed or unverified dependencies invalidate only dependent clearance and require reinspection or bounded stop. Draft is not merged; closed unmerged PRs are not mandatory active scope absent direction or a continuing live branch. Timestamp alone is not freshness or an atomic reservation.

The complete shared creation-observation procedure belongs in `operations-and-handoffs.md`, linked from new change, improvement and roadmap skills at their first-effect boundary. `governed-routing.md` retains only the rule that new identity creation needs qualified read-only duplicate evidence before its first effect, existing-target work has no standing online dependency, and clearance grants no authority. The transport-independent shared behavioral specification lives in `governed-work`; change-initiation, improvement-reporting and roadmap-development retain thin first-effect consumers, not another lifecycle gate. The local CLI realizes it for qualified checkout actors; existing explicitly authorized GitHub-only Improvement Capture obtains equivalent supported API evidence before preparatory Git-object/ref creation. Missing necessary connector evidence stops that actor, without retiring remote intake or inventing a second decision engine. The human guide explains the creation-only consequence in `governance-confirmation.md`, not three scanner manuals. OpenSpec bootstrap stays local/runtime-focused and explicitly does not certify remote absence.

### 5. VPS is the sole source-writing/coordinating host

All code/spec/docs changes, Linux checks, evidence reconciliation, checkpoints and review handoffs stay on the qualified VPS lineage. Windows agents only run specifically authorized host checks. Detailed relay identity/source/receipt and permission requirements are settled in [host verification](support/advisory-realization.md#host-verification-sequence); tasks refer there instead of redesigning the route.

Use RDP for original-environment latency/cancellation claims and laptop for laptop shell/Pi/Paseo/consumer claims. Use both only when the claim needs both. Do not declare Windows unavailable because Linux cannot execute Windows commands; qualify the available owner-provided relay offer first at the later permitted gate. No connection or dispatch now.

## Risks / Trade-offs

- **Smaller local inventory misses remote-only identities** → explicitly local-only output; creation-time GitHub evidence blocks demonstrated duplicates within complete evidenced scope, without an atomic uniqueness guarantee. Existing remote-only work needs owner-qualified reuse/checkout, not automatic reconstruction.
- **Creation depends on GitHub access/coverage** → bound failure to creation; keep qualified existing work offline. Disclose coverage rather than promise global uniqueness.
- **Remote state changes after observation** → revalidate applicability immediately before effect; no atomic reservation guarantee is claimed.
- **Diagnostics could leak data or claim too much** → finite safe fields, unknown states, original failures retained, cleanup and no-replay controls.
- **Faster but weaker target checks** → exact source/archive/branch freshness controls and counts alongside timings; preserve actual native route proof.
- **Host proof could become a second implementation lineage** → frozen VPS source identity, bounded temporary transfer only, receipts returned to VPS, no Windows source edits or approval authority.
- **Fixture/setup overhead could displace the repair** → reuse existing apparatus and direct observations; apply proposal's Proof Method Gate and stop/reframe when setup-only work stops advancing the claim.

## Implementation surfaces and overlap

Planned runtime edits: `.openspec-kit/bin/agent-action-tools.mjs`, `osgk.mjs`; `.openspec-kit/lib/agent-action-runtime/targets.mjs`, `facts.mjs`, `interfaces.mjs`, and affected presenter/contract portions only if required; `.openspec-kit/config/agent-actions/governance/command.mjs`, `facts.yaml` and matching declared facts/action selection; `.openspec-kit/pi/package/extensions/index.ts`; the small target-creation adapter/front door described above. Source-owned documentation/skills and generated copies are listed in Documentation Plan. Tests reuse `tests/agent-action-runtime.test.mjs`, `agent-action-runtime-platform.test.mjs`, `governance-fact-catalog.test.mjs`, focused new adapter cases if needed, and affected distribution/workspace/preflight checks. New test membership belongs in `scripts/test-inventory.mjs`, not a second inventory.

Evidence depends on current marker/archive topology, selected-source/fact contracts, current Pi extension and loaded settings, native SDK version, canonical/generated instruction source, OpenSpec 1.8.0 contract and distribution manifest. Before Apply, inspect exact current concurrent tips for telemetry, OpenSpec migration and any separately admitted whitespace-completion correction. Decoupled-roadmap work is completed/archived on newer default `44fd84e1`, not active merely because its topic branch persists. Do not infer their authority or readiness from branch presence. Current local migration branch has baseline only; telemetry has independent Pi work. Reconcile extension edits on a common VPS baseline before host proof. Sequence shared accepted-spec edits with the migration owner and preserve requirement/scenario mappings. Whitespace recovery may overlap `targets.mjs`; keep archive exclusion here and narrow completion recovery there separate. If an incoming change alters a relied-upon source or claim, repeat only affected checks; stop unsafe inseparable overlap, not unrelated work.

Planning writes touch only this change collection and depend on baseline accepted specs; they do not mutate those shared owners now. `balanced` publication policy is recorded in root AGENTS, but this approval explicitly excludes publication. No remote checkpoint is needed for the present local handoff.

## Accepted-spec reconciliation

The seven delta files correspond exactly to proposal Capabilities; no `skip_specs` marker.

- `agent-action-runtime`: explicitly REMOVE old Local target coverage and Compact representative target placement and ADD their checked-out-only replacements. All valid available-worktree, uncommitted marker, unsafe/absent source, noncanonical branch, deduplication and audit protections are restated. Remote-only/default-ref fallback scenarios intentionally cease to govern ordinary output. MODIFIED CLI input recovery and Every failure states its fix retain their complete prior scenarios and add inspection/namespace cases. ADD bounded native cause reporting while preserving Confirmation invocation outcomes are independent of shell output visibility, Session history is bounded safe and sequential, Post-validation instructions do not imply native persistence and Confirmation failure stops dependent work without a bypass unchanged-compatible: no uncertainty bypass, append/durability success invention or old-state resurrection.
- `governance-action-qualification`: REMOVE on-demand evidence and branch-aware acquisition requirements and ADD explicit local-only replacements retaining every still-valid scenario; branch-only/fetched scenarios are replaced deliberately. MODIFIED CLI-derived target kind replaces catalog qualification with selected-source qualification while retaining its independent existence/archive/entry/native scenarios. ADD exact selected-only qualification. Invocation observations are collected once and explicitly rechecked, Selected target facts invoke only required source operations and Presentation and direct submission preserve current qualification integrity remain unchanged-compatible; all current dependencies and rechecks continue without an unrelated catalog.
- `governed-work`: ADD the transport-independent common creation contract and local/GitHub-only/freshness scenarios. Newer accepted roadmap-only placement and historical strategy/packet integration exclusions remain unchanged-compatible.
- `change-initiation`: ADD only the change consumer of shared governed-work admission. Existing planning authority, informed standalone relationship, zero roadmap-side writes, two-stage runtime admission, native artifact ownership and automatic Review handoff remain unchanged-compatible; the added prerequisite restricts, not authorizes, first creation.
- `improvement-reporting`: ADD a thin new-identity consumer covering qualified local and GitHub-only intake. Existing unique-slug, canonical Kit repository/intake PR, enhancement reuse, advisory/privacy and intact disposition obligations remain unchanged-compatible. This plan does not disposition its sources.
- `roadmap-development`: ADD a thin new-collection consumer before any newly created roadmap-only lineage/workspace or collection effect. Existing strategy/owner/artifact and review/lifecycle requirements remain unchanged-compatible; no current roadmap collection is changed.
- `openspec-runtime-integration`: ADD bootstrap/remote-clearance separation; exact runtime/root/schema/local-name, generic placement, shell-path preservation and immediate post-scaffold admission remain unchanged-compatible. No network supplier is added to ordinary preflight.

The ordered-proof-gates requirement is explicitly MODIFIED under owner-approved correction: actual materially changed source-bound renders/owner review precede affected deterministic/native proof; separately authorized targeted live correctness remains necessary for claims requiring actual interaction. The frozen original five-prompt B-only obligation applies to its comparative/default-promotion decision or a real acceptance dependency, not automatically each bounded maintenance repair. Preserve all valid original scenarios and immutable failed evidence. This repair uses same-host timings, not token/cost or default-promotion claims. Agent continuation requires actual authorized interaction/chronological native evidence; no-model mechanisms or CLI status are insufficient. No test/model/host permission follows from this specification change.

## Documentation Plan

### Inspection and failure guidance

Audience: owners and agents choosing the next safe command. Canonical CLI help stays with `agent-action-tools.mjs` and typed command failure tables. Update `.openspec-kit/docs/governance-confirmation.md` for the difference between harmless input refusal, current frame validity and genuinely unresolved attempt. Keep mechanical failure fields in `.openspec-kit/docs/agent-action-runtime.md` only where maintainers need them. Tasks 1.1–1.3 and 2.1–2.3 own corresponding focused checks; no broad prose rewrite or raw evidence relocation.

### Local discovery and creation admission

Audience: agents authoring a target and owners resolving collision/offline results. `operations-and-handoffs.md` owns the complete shared creation sequence, including the qualified checkout and GitHub-only Capture routes; `governed-routing.md` retains the short admission rule, and `governance-confirmation.md` owns user orientation. The existing `osgk-change-initiate`, `osgk-improvement-capture`, `osgk-roadmap-develop` skills retain only boundary-specific invocation/timing/stop and an exact canonical link. `openspec-integration.md` states bootstrap's local/runtime-only limit. Tasks 3.3, 4.4–4.8 own these changes. The supporting section draft is [support / canonical instruction draft](support/advisory-realization.md#canonical-instruction-draft), a section-level draft, not a complete replacement. Preserve its local-only/global-limit, creation-before-effects, scope/freshness/offline and independent-authority content; mechanical path wording and editorial organization may adapt. Changes to those meanings return to planning. Inspect the resulting owner/consumer path and collision/offline example rather than assert prose strings prove compliance.

### Generated projections and discoverable tests

Audience: installed users and source maintainers. Regenerate managed AGENTS and generated fact docs/JSON from current canonical owners through existing scripts; never hand-edit managed projections or generated `openspec-*` workflows. Manifest `.openspec-kit/distribution.txt` defines exact distributable boundary. Update `docs/testing.md` to replace obsolete fetched-tree coverage claims and document retained adapter/fixture purpose and trigger; executable membership remains `scripts/test-inventory.mjs`. Tasks 6.4–6.5 own parity and source-guide checks. Existing documentation index stays unchanged unless a newly added durable entry point needs a focused link; link the scanner from its existing user guide, not a new operations manual.

### Durable plan and evidence

Audience: future executor/reviewer. This design/proposal/deltas/tasks and `support/advisory-realization.md` preserve decisions, source roles, host unknowns, advisory detail and excluded paths. Execution writes actual results into existing change-local `evidence.md`, not a new verification registry. No historical packet or private receipt rewrite. Tasks 6.2–6.3 reconcile sanitized host receipts with proposal Automated Evidence 5; tasks retain local locators so an executor need not reconstruct the external packet.

## Migration Plan

1. Deliver help/refusal and bounded native diagnostics first with cheap faithful controls; retain current safety behavior.
2. Narrow inventory and selected-target path together with canonical source/spec/test changes; replace obsolete ref expectations deliberately.
3. Wire the shared remote prerequisite before any new target effect across all three workflows; ordinary existing-target work stays offline.
4. Qualify frozen VPS candidate and necessary Windows proof under later approved host/effect limits, then reconcile distribution and focused regressions.

Do not install the candidate on production or roll out a default during Execute without separate authority. Before acceptance, revert run-owned edits to the reviewed plan base through normal Git recovery if needed; do not reset production attempts, delete private histories, alter global settings or repair host tooling incidentally. After archive, a contract change needs a new governed change. Baseline and candidate host transfers are temporary test material only, not consumer upgrades.

## Deferred host facts

Which relay offer is currently live, which host is necessary for each claim, actual loaded Pi/Paseo identity and the final bounded time/model/fixture authorization are execution-boundary facts, not missing architectural decisions. Freeze them before dispatch per support; retain unmet proof as unfinished. No current source/API identity mismatch has been found that requires renewed external design review.

## Newer accepted-source applicability reconciliation

Compared trusted base `e4dedceb` with published default `44fd84e111d61d6ff45e246d0d90f3eee82f2545` using attributable GitHub source/patch observation. No checkout integration or rebase occurred.

- Change Initiate: unchanged-compatible standalone origin/actual dependencies, no informational status/pointer gate or roadmap write. Thin duplicate consumer restricts first creation only.
- Roadmap Develop: mechanically adapted consumer timing to new default-derived roadmap-only destination before first creation; existing independent destination admission and source-session preservation remain unchanged. No scanner publication gate or strategy permission.
- Governed Work: shared addition coexists with newer narrow roadmap-only placement exception. Displayed candidate location remains evidence; actual destination qualification belongs to receiver. Newer historical-roadmap/improvement disposition merge exclusions remain unchanged, outside delivery tasks.
- Plan Review: initiated plan owns detailed requirements and genuine prerequisites, not recurring strategy freshness, status or pointer repair. Standalone origin remains captured; no roadmap mutation needed.
- Completion/Operations: retain new strategy/packet integration guards at later independently authorized completion; no completion action/task added here.
- Overlap: decoupling completed/archived at compared main. Current telemetry/Pi extension, migration and whitespace owner/source status remain exact pre-Apply checks, not inferred from branch presence. If default advances materially, requalify only directly affected accepted owners/claims.

This plan can specify the compatible result without a merge. Actual runtime source integration is not authorized by planning; a required later merge/rebase must first qualify its exact effect. No changed delta depends on a removed accepted requirement title; common admission and all thin consumers are additions, and modified proof/runtime owners retain current titles/scenarios.
