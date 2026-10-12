## Context

The following baseline describes the original planning inputs. Current delivery
and the later approved correction are recorded in execution-evidence.md and
findings.md; the minimum-runtime and audience decisions below supersede the
original exact Pi pin and single-guide migration placement.

See proposal.md for the problem and confirmed result. The authoritative extension already ships under `.openspec-kit/pi/package/extensions/index.ts`. Its main third-party runtime import is `pi-web-access/openai-search.ts`; native Pi/typebox modules are host-loader imports. The distribution declaration currently excludes `.pi/extensions/`; the updater's allowlist must narrowly admit the new entry. Release construction currently prepares a separate plugin recommendation, while preflight reads user-level packages. All three must change coherently rather than leave obsolete fields behind.

Source `.pi/settings.json` currently selects the implementation directly and suppresses an inherited released package. A second discovered entry would duplicate loading. The migration and source-development route must converge on one effective source while preserving unrelated settings. This project's development checkout is not a safe frozen governing runtime when its helpers/policy are being edited.

Evidence: current implementation sources agree with advisory checkpoint `917d9bff1b6d41b64475a080bb8d38a6d34ed7db`; current base `12a04f0ebc8cfa685efccc4f7962760c2b5d45c3` only adds improvement-record changes. Current executable version probes report Pi 0.84.4 and Paseo 0.8.0. This is not loading, trust, installed-package or session-binding proof. The advisory inspected upstream Pi v0.84.4 commit `b79e4cc834970cca69daebffab7df1da7d1e52c4` discovery, settings, trust and loader sources; that is upstream source support, not local execution proof. Attribution, accepted realization, replacement-spec reconciliation and the exact approved preview are in planning-context.md.

## Goals / Non-Goals

**Goals:** one extension source selected by the installed Kit; native trusted local discovery; ordinary managed-file installation/upgrade; optional independent research tooling; no duplicate activation; practical one-time migration; no unsupported loaded/readiness claims.

**Non-goals:** extension manager, registry/cache/daemon, generalized migration framework, research worker, replacement web facade, new provider support, OpenSpec runtime selection, Windows long-path remediation, automatic trust or global package edits, hot replacement or session activation, release/rollout. Older pre-bundled Kit versions keep their documented manual route where integration is unavailable. This plan does not claim standalone-Pi parity beyond current accepted supported-host evidence.

## Decisions

### Connect native discovery with one thin managed entry

Lead with `.pi/extensions/osgk.ts` forwarding to `../../.openspec-kit/pi/package/extensions/index.ts`. The exact supported import/export syntax is an implementation choice; the entry contains no Governance behavior, version map, download logic, provider selector or web code. Its release-manifest bytes/digest/mode belong to the Kit. Keep the authoritative implementation at its existing distributed path.

Outcome baseline: a project chooses one Kit release and gets its compatible extension, while unrelated projects do not receive it. Plan baseline: remove web dependency, supply one discovery entry, reuse manifests/updater/trust, report honest compatibility, document/verify bounded migration. A discovery shim alone is incomplete: it risks collisions and legacy double loading. A project settings reference could deliver the same outcome, but introduces JSON merge/ownership handling unnecessary if native discovery works. Use it only after the leading import/loading path is contradicted by qualified evidence; if it materially changes protected surfaces or ownership, return through plan correction before mutation. Independent project-local Git packages still require another version/install choice. Global opt-in still retains global installation coupling. Reject both for this outcome.

Run the cheapest real supported loading observation early, after web-free extension and thin entry are ready, before expanding updater/release work. Source evidence is sufficient to plan a candidate; it does not certify the host. If that observation needs ungranted effects, prepare the bounded request and stop those effects rather than claim the assumption proven.

### Reuse managed distribution and collision refusal

Add only the exact local entry exception to `.openspec-kit/distribution.txt` and release/updater path validation. Do not make all `.pi/` Kit-owned. Keep release manifests and installed current-state inventory unchanged in structure unless the existing ordinary-path format demonstrably cannot represent the entry. Preserve user-owned `.pi/settings.json`, resources and generated integration.

Fresh install rejects existing unowned entry/unsafe parents. Old-to-new upgrade checks incoming paths absent from the old inventory against the exact committed target base and relevant active-checkout overlap; verifying only the old manifest is insufficient. Known managed predecessor bytes are eligible for ordinary replacement. Refuse drift/unowned collisions, do not adopt by matching names or silently repair. Use existing staging/isolation and safe file checks; introduce no transaction framework or migration database.

### Make the Kit source the only extension version selection

Retire root `package.json` Pi package advertisement that lets new global Git installs register OSGK in unrelated projects. Keep source/test metadata actually needed, remove `pi-web-access` dependency and corresponding imports. Older tags remain installable and are not uninstalled by this source change.

Replace plugin source/tag/installSpec floor/recommendation semantics together in protocol, extension guards, preflight, builder and affected fixtures. The exact finite schema/revision identifiers are mechanical, but old/new incompatible combinations must fail closed. Use Pi 0.84.4 as the minimum, retaining provider/profile/model compatibility and current action/source/session checks. The release asset owns expected entry/extension bytes and protocol; installed state verifies managed integrity. No second release manager or per-project plugin tag is needed.

Consumer qualification uses recognized installed state and managed entry/source integrity. Qualified OSGK source development may lack consumer installation-state provenance: qualify its exact checkout/worktree, source protocol, intended local entry, documented dependencies and applicable host/source evidence instead. Missing installation state alone never enables a consumer integrity bypass, and source loading never establishes immutable installed-release readiness. Do not require fabricated consumer state for legitimate source-development invocation. Preserve stable-governing versus edited-test-source boundaries without a mode database or generalized selector.

One effective tool name does not prove one loaded extension instance: Pi may
retain competing extensions behind a deduplicated tool registry. Pi 0.84.4 RPC
does not expose the complete loaded-extension array. Its public SDK exposes
`DefaultResourceLoader.getExtensions()` after a real resource load, including
all entries and loader errors in that SDK process.

For early loading qualification, pair actual no-model Paseo RPC tool
`sourceInfo` with a complete SDK resource inventory under demonstrably matched
cwd, Pi version, agent directory, trust, settings, package availability and
explicit extension paths. Account for CLI built-ins and any temporary Paseo
integration extension; differences must be identified rather than presumed
irrelevant. See [paired loading proof realization](planning-context.md#paired-loading-proof-realization)
for the supported sequence, safety conditions and stopping rules. The SDK
inventory is direct evidence about its own process, never direct enumeration
of the Paseo process. Missing/skipped relevant packages or unequal inputs make
the paired qualification inconclusive.

The early gate establishes native-entry feasibility, not every final migration
claim. Retain unresolved exact Paseo-instance cardinality and final isolation
obligations in group 5; never mark unavailable evidence passed. Decision-critical
hook behavior still needs separately approved faithful model-bound evidence
when no-model methods cannot establish it. Add no custom loader/provider,
permanent census, counters or instrumentation framework.

Diagnostics distinguish: Pi absent/unsupported; missing/drifted managed entry/source; prepared configuration with actual loading outstanding; identifiable legacy conflict; indeterminate effective selection; actually observed compatible loaded source with applicable host/session qualifications. Read-only preflight cannot observe a running session merely from files. Do not add persistent loaded-state receipts; existing startup/native evidence is the authority for loading claims, never effect permission.

Inspect supported Pi configuration/package diagnostics only within designated host/configuration identities. Identify global package entries, local pins, direct extension paths and known launch-time selections without building a package resolver or claiming complete host coverage. An autoload-disabled entry is not automatically an active duplicate, but `autoload:false` is not a no-acquisition guarantee. In Pi 0.84.4 a project filter delta uses a matching global package when present; without that base, its declaration can resolve and acquire a project-local package. A matching delta may temporarily suppress a retained global package, but must be deliberately removed or replaced before trusted startup after approved global removal. Account for unknown inheritance without launching Pi or acquiring packages during inventory. Do not invent global removal instructions for an unidentified source/ref.

### Remove web without weakening the reviewer

Delete main web registration, child web tools, upstream import, search-only budgets/allowlists/provider code and web-specific fixture expectations. The child keeps only `read`, `grep`, `find`, `ls`; no write/edit/bash/network expansion. Keep fresh in-memory session, fixed cwd/task/provider, exact owner-selected supported model/reasoning, auth, disabled extensions/skills/templates/themes/context discovery, input/output/runtime validation, ten-minute ceiling, parent cancellation and late-created-child disposal. Preserve existing coarse event diagnostics; add no polling.

A host's chosen web extension is never inherited by the child. Missing external evidence is a limitation for presiding review/manual or external advisory handling, not a reason to fabricate facts or build a research worker. Provider authentication remains needed for model execution. Preserve the already selected narrow AgentSession child route; do not reopen pi-subagents research absent changed evidence.

### Allow harness updates with existing compatibility guards

Use one small shared stable-version comparison in
`.openspec-kit/lib/pi-version.mjs`, with minimum `0.84.4`. Compare numeric
major/minor/patch values; reject older, malformed and prerelease versions rather
than guessing. A later stable version is eligible, not proof that every API or
host behavior is compatible. Reuse existing protocol/profile/provider, managed
source, native identity/envelope/ancestry and session checks. Required SDK/API
failures remain explicit and fail closed with the existing manual route; do not
add version-specific adapters, a support registry or automatic harness updates.

Coordinate protocol/extension revision `osgk-bundled-review-v4` and schema
`osgk-pi-isolated-review-protocol/v4` with a `minimumPiVersion` field replacing
`piVersion`. Update extension admission and native-envelope admission,
compatibility diagnostics, the action-context reader and release binding together.
Keep actual observed `piVersion` in native context/evidence; do not substitute
the minimum for the actual version. Preserve the strict context shape and all
source/provider/session safeguards. Mixed old/new protocols are incompatible.

Paseo remains governed by existing workspace metadata, cwd, Git placement and
supported startup checks. Its recorded 0.8.0 and 0.11.1 evidence describes those
runs, not an exact-version requirement or a future-version guarantee. Qualify the
actual route after changes without inventing a numeric support matrix.

The simpler alternative is retaining the exact Pi pin and only clarifying the
guide. It does not deliver the owner's requested easy harness upgrades. The
shared comparison and existing checks are the smallest complete implementation.
Focused tests cover the floor, a newer version, malformed/prerelease values,
old/new protocol refusal and native context identity. Baseline plus one available
newer runtime loading observation needs its own bounded host authority.

### Preserve source development and governing-session isolation

Converge source `.pi/settings.json` on the tracked local entry: remove only the duplicate direct OSGK path and explicitly disposition the legacy project packages declaration, including its global-base dependency. A temporarily retained suppression delta must have an exact retirement condition before startup after global removal; never treat an orphaned filter as harmless disabled configuration. Preserve unrelated models/tools/session controls. Do not remove global packages needed elsewhere. Source documentation keeps the separate stable-governing and edited-test-worktree boundary: both loaded extension and project runtime source must be qualified, and a session cannot silently consume edited policy/helpers. No new development loader or source hot reload.

### Retain only proof needed for these changed contracts

Use existing Pi adapter, distribution, updater and release-bundle test families. Registration and package inspection precede host smoke; collision fixtures precede broad install/upgrade integration. Related documentation accompanies each increment. Separate final integration only for installed loading, two-source isolation and approved legacy cutover that a subsystem fixture cannot establish.

The Pi group has material dependency/session setup cost but protects cancellation, isolation and runtime identity; remove web apparatus, preserve non-web cases. Updater/release repository fixtures are necessary for owned-path collision, committed-base isolation and immutable digest binding; add only the new-path/source cases. Run affected integration for shared release/transform assumptions when combined behavior is ready, not every checkbox. Existing `docs/testing.md` and executable inventory own rationale and membership. No new exhaustive ecosystem fixture or controlled scored experiment is justified.

## Risks / Trade-offs

- Relative TypeScript forwarding does not load on supported host → early separately authorized startup; evaluate native settings reference before custom machinery. A changed ownership surface requires correction/review.
- Global legacy selection still serves old projects → inventory only designated projects, disclose exact incomplete cutover and ask once for its consequential disposition; never silently enable duplicates.
- New incoming path overwrites project content → committed-base and active-overlap new-path collision checks with existing fixture.
- Session retains earlier loaded source → authorized quiesce/restart/reload and fresh native/source qualification; no hot replacement claim.
- Effective configuration or integrity cannot be established → report indeterminate; no replacement package or inferred readiness.
- Removed dependency hides another requirement → inspect exact remaining import/loader requirement and choose minimum supported satisfaction; broader dependency/architecture returns to planning.
- Distribution path changes affect platform handling → existing affected integration and release platform safeguards remain; no universal matrix or waived Windows-sensitive journey is implied.
- Parallel telemetry work touches extension/native seams → qualify overlapping implementation/evidence before Execute and repeat only affected checks. Planning writes here do not change its source or evidence.

## Migration Plan

The complete one-time procedure is [transition plan](transition-plan.md), not a new admin subsystem. Implement it in the canonical agent integration runbook using the supporting transition draft.

1. Read-only inventory per owner-designated host/Pi identity and participating projects: versions, actual package/source selections, local paths/filters, Kit versions, trust and known sessions/dependents.
2. Separately install/upgrade participating projects through normal release gates and isolated Git integration. Refuse new-path collisions; do not claim safe activation while legacy conflicts remain.
3. Present one bounded per-host cutover preview: exact removals/local corrections, source exceptions, quiesce/reload/restart, exact trust scope, dependent-project disposition, verification/recovery and network/credential effects.
4. After exact authority, quiesce approved sessions, remove or replace disclosed local legacy selections including filter-dependent package declarations, remove the identified global OSGK package through supported Pi management after accounting for dependents, and separately disable/remove only approved exact global extension files/configured paths and launch selections. Establish ownership and other-project dependencies first; unresolved scope keeps cutover incomplete. Preserve unrelated files. Do not restart affected sessions between dependent configuration changes; verify effective configuration before approved trust resolution and restart.
5. Observe one bundled source per participating project and none in a designated unrelated repository; record partial results and residual dependencies.
6. On failure, inspect actual state and preserve verified project upgrades/settings. Do not blindly retry or reinstall global OSGK; specific restoration requires new exact approval because it may reactivate unrelated repositories. Use the existing manual Governance route without claiming session continuity.

These phases are not globally atomic. An unresolved host remains incomplete. After successful one-time transition, ordinary Kit upgrades manage local extension files without recurring global administration.

## Anticipated permissions

Normal later Change Execute scope can cover repository source/configuration edits, deterministic local tests and local staging/bundle verification, subject to its admission. This planning approval covers none of them now.

Request separately, when needed, a bounded disposable-host observation covering exact directories/config identity, resource execution, trust decision, no-model startup or specific model call, limits, capture, cleanup and stop condition. Paid confirmation/reviewer inference is not implicit in startup permission. A real legacy cutover needs one disclosed grouped authorization for designated projects/global entry/settings/session/trust operations, dependent-project effects, supported package-manager/network route and recovery boundaries. Uncertain effects prohibit blind retry.

Release creation, package download, push/PR/merge/publication, actual application-project upgrades, private inventory beyond designated configuration, service interruption and global package removal require exact later authority. No per-command approvals are needed within an already approved routine bounded sequence. Safety, authorization gaps or consequential architecture changes still stop affected work.

## Documentation Plan

### Human installation and startup

Audience: project owners using the complete Pi-integrated setup. Canonical owner:
`.openspec-kit/docs/install-or-upgrade.md`. Deliver the corrected
[human installation draft](pi-installation-draft.md#human-installation-and-startup)
as the replacement Pi/prerequisite/setup portion. Require the normal Pi path
in this guide, while the updater's file operation retains its existing independent
success semantics. Explain the minimum version and ordinary OpenAI sign-in;
recommend optional project-local Pi Web Access or the user's choice. For a new
project retain Git repository, GitHub remote and initial commit. Explain that
Kit integration supplies its extension and the person starts Pi and resolves
the ordinary trust prompt. Avoid bridge/package-negation history and recurring
human SDK/inventory tasks. The human guide links the agent runbook only when an
older selection/conflict needs handling. Proof: follow normal install, upgrade,
startup and recommended-web choices from the reader's starting point.

### Agent qualification and legacy transition

Audience: governing agents handling setup diagnostics or one expressly approved
legacy transition. Canonical owner: `.openspec-kit/docs/pi-integration-agent.md`.
Deliver [agent integration realization](pi-installation-draft.md#agent-integration-qualification)
and the complete [transition source](transition-plan.md) A through F. Move read-only
compatibility inventory, exact trust/startup/source/session qualification and
legacy preparation/approval/quiescence/removal/verification/recovery here,
retaining every dependency, unrelated-resource, source exception, partial-result
and effect boundary. No new automated migration capability or host crawler.
Preserve the minimal SDK paired method and its limits for required qualification,
not a recurring human installation step. Link manual Governance and canonical
human install/upgrade instructions instead of copying them. Reconcile root,
Kit/extension/runtime guidance and directly affected anchors. Proof: an agent can
follow all routes with exact results/stops and present one understandable grouped
owner approval. Historical host observations remain only in this change.

### Extension and profile consumers

Audience: Pi users/review maintainers. `.openspec-kit/pi/package/README.md` gives capabilities, bundled identity/dependency limits and links to canonical installation; remove web/separate-install instructions (task 1.7). `.openspec-kit/standards/isolated-agent-profiles.md` owns role permission/selection, retains auth, packet/isolation/timeout/manual rules, removes web obligations and points missing evidence to eligible advice without a new worker (task 1.8). Proof: actual tool/profile inventories and complete reader-path inspection agree with the changed contracts. Do not copy the full host migration into these consumers.

### Source development

Audience: maintainers governing stable sources while testing changes. Root `README.md#source-pi-extension-development` replaces separate manifest/dependency/direct-selection steps with one effective managed entry while preserving stable/test-worktree boundaries and actual-loading qualification (task 1.6). Explicitly distinguish development-checkout/source qualification from consumer managed-state integrity; do not fabricate installed release readiness or use a universal missing-manifest bypass. Proof: one documented source route, no duplicate selection or assumption that a stable extension freezes edited helpers/policy. Other root orientation changes only where directly stale.

### Runtime and release consumers

Audience: operators and maintainers. `.openspec-kit/docs/governance-confirmation.md` and `.openspec-kit/docs/openspec-integration.md` retain canonical authority/native/OpenSpec contracts and correct only bundled selection, optional-web and loading assumptions (task 3.4). `docs/release-readiness.md` and `docs/toolkit-setup.md` correct release binding and exact managed-path architecture, link the canonical installation procedure and preserve platform/release gates (task 2.6). Proof: no independently required package pin, mandatory OSGK web or unsupported hot replacement; links resolve and canonical procedure is not copied.

### Test rationale and navigation

Audience: source maintainers. Update affected Pi/release/updater purposes, setup and trigger limitations in `docs/testing.md` when changed (task 3.5); keep file membership in `scripts/test-inventory.mjs` rather than duplicate it. Existing `docs/README.md` and installed `.openspec-kit/README.md` are thin entry points: correct directly stale package wording or links in the same documentation task that changes their targets (tasks 1.7/2.6). No new guide/index is required. Proof: actual canonical links resolve, group burden remains bounded and no prose-presence test substitutes for followability.

General Research and Decisions, workflow instructions, OpenSpec selection/configuration and unrelated guidance: `NONE`, because evidence/authority obligations remain valid and this change only decouples one optional tool. Any concrete contradictory direct consumer discovered during delivery joins the owning bounded documentation task only within approved behavior; material scope expansion returns through correction.

## Execution-readiness and specification reconciliation

Tasks use numbered working-result groups, one independently verifiable checkbox per output, inline simplest checks/expected results, and exact local sources. The early loader observation precedes substantial release/updater work; docs/checks are distributed beside owning increments. Incidental syntax, fixture arrangement and commands remain execution choices. Live effects are separately authorized, not extra task-group gates. No delivery checkbox represents review, acceptance, completion, archive, roadmap or release publication.

[Planning context](planning-context.md#accepted-owner-reconciliation) maps all changed accepted requirements and scenario replacements. Explicit REMOVED/ADDED operations retire package/web-specific scenario sets instead of silently omitting scenarios under MODIFIED. Retained non-web obligations are carried into the replacements; the native action owner receives the coordinated minimum-version delta; remaining source/history safeguards stay compatible. Strict validation and direct archive-applicability comparison must agree before the first-plan checkpoint. The complete readiness result and exact mutation packet will be recorded there; Plan Review repeats them independently.


## Three-host qualification before immediate rollout

Owner approval: the owner designated Linux VPS, Windows laptop and Windows
remote desktop, requested flexible realistic checks before immediate rollout,
and approved the proposed evidence-plan update, renewed Plan Review, three
handoffs and publication to the existing change branch. This changes required
proof, not product behavior or acceptance of unknown host effects.

Test the reconciled packaging and accepted confirmation-continuity implementation
together. Original candidate product baseline was 35bc1574af790b0c15a16c9148d6a0681b865fb2,
containing main 339ddb72 and Windows return eebd8368. The approved “Reviewer selection follows the active harness” correction below supersedes this baseline for future observations with its exact corrected Execute successor; ordinary plan/evidence commits must not change product bytes. Record the exact received checkpoint and product
hashes before observations. Do not silently switch to main, a release tag or a
newer implementation. If correction changes product bytes, return through owning
Review/Execute or Update as applicable; repeat only affected observations and
reconcile earlier hosts before declaring the combined gate complete.

### Host procedure and expected observations

1. Inspect the named host's actual OS, Node/Git/Pi/Paseo, selected runtime paths,
   designated Pi configuration identity, project/worktree, source selections,
   trust and known affected sessions/dependents. Use bounded read-only inventory;
   never equate unknown inheritance or dependents with absence. Local observations
   determine setup rather than invented cross-host directory/version assumptions.
2. Prepare one host-specific disposable project through the ordinary verified
   local-candidate install/upgrade machinery. Inspect entry/source/protocol/helper
   and manifest hashes, normal integration and preserved unrelated settings.
   Reuse previous collision/upgrade cases whose mechanism is unchanged; exercise
   the actual operator path, not only copied source or an explicitly injected
   OSGK extension. Fixture tags are not published releases.
3. After exact local approval, use the host's intended normal Paseo/Pi route,
   normal project discovery and project-scoped trust. Preserve complete unfiltered
   SDK extension/error arrays paired with actual Paseo tool sourceInfo only under
   matched cwd/version/agent-dir/trust/settings/package/explicit-path inputs.
   Identify built-ins, observer and host integration resources; relevant omissions
   or unexplained selections leave proof inconclusive. Expected: one own bundled
   OSGK selection, no active legacy competitor and no loader error. Tool names
   alone cannot prove cardinality. SDK counts remain direct only in SDK process;
   the matched host inference must stay explicit.
4. Run a short real-model informational Governance journey through that normally
   loaded candidate: initial human request, informational follow-up and a request
   involving multiple safe repository reads/tool continuations. Preserve initial
   procedure, ephemeral later request contexts/reminders when available, native
   preparation/receipt identities, actual model requests, Bash confirmation
   invocation association and ordinary user-visible results. Expected: one initial
   projection for each ordinary human input, qualified continuation rather than
   redundant confirmation retrieval within that response, correct mode/frame and
   source/session binding, no invented authority. A genuinely unestablished first
   state may legitimately establish once. Safely exercise one canonical read-only
   confirmation through native Bash to corroborate correlation. Existing uncertainty,
   transport-failure and passive-template deterministic proofs are retained; do not
   manufacture disruptive live failures or claim tool counts prove request injection.
5. Run one small real isolated reviewer packet about read-only fixture repository
   content, using one explicitly owner-selected supported model/reasoning/profile.
   Check actual selected/observed provider/model, repository-only tools, successful
   authentication/output, child cleanup and unchanged parent selections. Empty
   child package/resource settings remain required. Credential material never enters
   evidence. The live call corroborates operation; deterministic acquisition-order,
   cancellation and disposal tests retain their separate claims.
6. Close and reopen the designated test session through supported normal controls.
   Record native session/tree/source identity and fresh versus reusable qualification.
   Expected: no fabricated continuity, stale-source reuse or restarted process
   mistaken for semantic session continuity. Actual supported persistence may retain
   identity; otherwise fresh qualification is safe but does not prove resume. If the
   intended host route cannot resume, obtain the owner's explicit fresh-session rollout
   choice or leave that host qualification incomplete. Never use pre-upgrade production
   sessions as certified candidate sessions.
7. Preserve pre/post settings/resource state, observations, failures/corrections,
   result claims and sanitized logs; close only test sessions and clean only approved
   disposable resources. Retained roots or denied cleanup are honest residue, not a
   pass. Report readiness for the named host, not fleet or unknown-project migration.

### Flexibility, authority and recovery

Agents choose the simplest faithful setup, combine checks and reuse qualified
existing dependencies, runtime APIs and apparatus. No new framework, controller,
store, introspection product or exhaustive matrix is planned. Diagnose routine
setup failures and correct known reversible apparatus problems within approval;
retain red results and identify repeated observations. An uncertain effect is
inspected before retry. Do not keep retrying to obtain a pass or silently widen
scope; freeze practical time/cost/resource bounds appropriate to the discovered
host in the local approval batch, rather than imposing arbitrary identical caps.

The owner approval authorizes the plan/handoffs/publication, not unspecified host
operations. Each receiver presents one concrete grouped approval naming actual
host/config/project/scratch/package/session/trust effects, model/reasoning and
call budget, required downloads or authentication, and cleanup. Reuse sufficient
prior exact approval. Host trust, package acquisition/removal, credentials, model
calls, interruptions and real project upgrades require that local qualification.
Keep existing production/global configuration untouched unless expressly included.
Actual legacy cutover uses the canonical agent runbook after dependent inventory
and approval; representative evidence already exists and is not automatically
repeated. No broad private scan, automatic global restoration, downgrade, policy
bypass or cleanup workaround. Existing session/source/uncertainty safeguards remain.

### Evidence and coordination

Run Linux VPS, then Windows laptop, then Windows remote desktop. One canonical
change branch per host, qualified local worktree and actual-session placement;
no concurrent writers/pushes, new governed change or competing lineage. Inspect
local dirt and refs before non-force fetch/fast-forward/merge. Never reset,
force, squash, amend relied-on commits or discard settings/history. If a host's
branch diverged, preserve both sides and qualify a checkpoint-preserving merge
before effects. Do not silently move an occupied canonical branch.

Each host owns only its host-specific report and sanitized attachments under
this change's evidence/three-host/<host-id>/, plus its exact task 7 checkbox once
required proof exists. The final receiving host or originating reviewer reconciles
shared evidence/findings summaries after all receipts; no agent overwrites prior
host results. A host-only observation leaves the other tasks open. Local evidence
commits are requested by the owner; obtain any missing same-branch publication
authority in the local grouped approval because the next host needs its checkpoint.
Use execute-prefix successor commits and explicit non-force publication; verify
remote SHA. Each return includes tested candidate/product hashes, host/runtime,
effects/approval, commands/results, inventories/process limits, cleanup/residue,
commit/published SHA, and next host. An access/approval/failure boundary may produce
an incomplete receipt; incomplete proof is never marked done.

Automated Evidence 1–4 retain unchanged deterministic results and safeguards.
Evidence 5 adds final-product native/live qualification on each named host;
Evidence 6 adds source-selection/session and real host legacy-inventory applicability.
It does not convert historical cutover or continuity smoke into new-product proof.
Human Acceptance 1–2 remain pending for the reconciled result after all three
required observations and originating Change Review. No release, archive, main
merge, rollout or designated production-host upgrade is authorized by this plan.


## Reviewer selection follows the active harness

The owner chose `gpt-6.1-sol`, reasoning `low`, for the Linux contained-review operational check and directed removal of arbitrary OSGK reviewer-model limits. After the exact correction briefing, the owner replied “Approve”. This authorizes removal of the artificial model-name list from the adapter and canonical profile guidance, while retaining provider/authentication, reasoning validation, repository-read containment, runtime identity checks and cleanup; Update → Plan Review → Execute → originating Review; and a corrected product checkpoint followed by resumed Linux qualification and published evidence/handoffs before Windows proceeds. Existing host effect and practical budget authority remains; no production rollout, acceptance, archive, main merge, broader provider support or new reviewer framework is authorized.

Replace the adapter STAGE_1_MODELS membership test with validation that the supplied model ID is a nonempty exact string without surrounding whitespace. The existing ModelRuntime.getModel(openai-codex, exact ID) remains authoritative for Pi availability; an unavailable model stops with required-model-unavailable, without substitution or acquisition. Keep the existing low/medium/high/xhigh reasoning guard and all authentication, child settings, fixed packet/cwd/tools, source/protocol, deadline/cancellation, output/runtime checks and disposal. Codex profile guidance refers to choices actually exposed by the active sanctioned harness; no OSGK model-name list or producer-derived default is added. Actual unavailable or unhonorable choices still stop. The owner-selected Linux operational reviewer is gpt-6.1-sol/low; this does not select a later lifecycle/external reviewer.

Canonical writing targets: .openspec-kit/standards/isolated-agent-profiles.md Supported Codex choices and Qualified Pi choices; directly stale model-matrix wording in .openspec-kit/docs/openspec-integration.md; docs/testing.md only where needed to explain changed selector proof. Preserve other profile/selection rules and historical records. Implementation target is .openspec-kit/pi/package/extensions/index.ts and focused existing tests/pi-isolated-review.test.mjs. Tests use a native-runtime availability fixture for gpt-6.1-sol and another nonlisted ID; reject unavailable/blank/whitespace IDs, invalid reasoning and runtime substitution. Reuse unchanged containment/auth/deadline/disposal cases.

The old frozen product 35bc1574af790b0c15a16c9148d6a0681b865fb2 is retained as the predecessor, superseded for future three-host observations only by the exact corrected Execute successor qualified by originating Review. Record its full SHA and managed hashes in the host receipt and each published handoff before Windows observation. Repeat affected installation/loading/native/reviewer observations against that corrected candidate; do not relabel original Linux receipt 83cd8fcd or historical Windows observations. All three tasks remain open until their full corrected-source proof exists. No whole deterministic matrix or legacy administration is newly required.
