## Context

See [proposal.md](proposal.md) for the outcome. The owner authorized this as a standalone change subordinate to practical harness portability; no active roadmap materially applies. The adopted advisory evidence is the intact harness-experiments packet, while accepted specifications and the four delta capabilities remain normative.

At baseline `86dfbd3c32556b8d0a5303c014e03ba9ca691bde`, the installed runtime was `@earendil-works/pi-coding-agent` 0.84.1 and npm reported 0.84.4 as current. On 2026-08-31 the installed runtime reports 0.84.4; `openai-codex` OAuth readiness passes, and a no-session/no-tools `openai-codex/gpt-5.6-sol` medium smoke call returned the exact requested response. The 0.84.4 package tarball and its declared source repository, [earendil-works/pi](https://github.com/earendil-works/pi), were inspected as authoritative current sources. Their packaged documentation states that Pi loads root/ancestor `AGENTS.md`, trusted project `.agents/skills`, explicit tool allowlists, `--no-session`, model and thinking inputs, extensions, read-only tool factories, and subprocess/RPC mechanisms. Cold discovery, child containment, and end-to-end OSGK claims remain planned observations.

Historical OpenSpec 1.8 evidence proves that Pi 0.84.1, the authenticated `openai-codex` provider, `gpt-5.6-terra`, and medium thinking passed the generated workflow matrix and representative custom-skill refusals. It also explains why Pi was supported but not selected. That evidence does not qualify current ordinary shared-root discovery or isolated Stage 1.

The existing rule owners are deliberately retained:

- `review-and-response.md` owns Stage 1 triggers, packet, dispatch procedure, advisory return, fallback, and Stage 2 handoff;
- `isolated-agent-profiles.md` owns harness/profile mapping, model selection, validation, and selected/requested/actual truth;
- the OpenSpec runtime compatibility contract owns generation candidates, supported tools, selected tools, and discovery facts;
- the distribution boundary owns kit payload membership; and
- Toolkit Sync owns target assessment, approved projection, validation, recovery, and checkpointing.

## Goals / Non-Goals

**Goals:**

- Establish the smallest truthful Pi support result: ordinary governed work, sanctioned web research for governed Explore, sanctioned isolated Stage 1, and Fresh Reader where the evidence gate passes.
- Use one change because research, qualification, normative correction, optional narrow adapter, distribution, documentation, and proof are dependency closure for one present compatibility outcome.
- Make every negative or partial result explicit relative to the confirmed outcome and preserve the manual packet fallback.
- Start validation where a real Pi user starts: trust the repository, receive ordinary Direction, discover instructions/skills/state, and continue without Codex session state.

**Non-Goals:**

- Automation parity with Codex, arbitrary providers/models, generic workers, planning/execution workers, a generic harness broker or daemon, persistent Pi sessions, cross-vendor dispatch, broad CLI work, Toolkit Sync redesign, silent global Pi package management, or Paseo-owned execution. One explicit user installation of a pinned OSGK Pi package is an allowed prerequisite. Paseo visualization is future/nonblocking.
- Promotion of the broader portability improvement into a roadmap or support for any additional harness.

## Decisions

### 1. Use one evidence-gated change, not an experiment change followed by an implementation change

The experiment has no independent user value: its only purpose is to decide which minimum implementation can establish the same Pi compatibility result. Keeping it in one change lets one reviewed execution freeze the claims, qualify the apparatus, run the tranche, implement only the supported branch, and prove the complete result.

The gate is still a real stop. A negative result that rules out configuration and a narrow adapter does not complete the outcome and does not authorize another architecture. It ends execution with preserved evidence and a separate owner consideration. Splitting now would create an experiment whose acceptance could be mistaken for compatibility and would require the later plan to repeat the same decision boundary.

Alternative rejected: two preplanned changes. Reconsider only if execution proves the qualification cannot be contained or interpreted safely inside the reviewed task/evidence boundary.

### 2. Separate ordinary Pi compatibility from OpenSpec generation selection

The first tranche uses a trusted fresh Pi context to observe `AGENTS.md`, canonical OSGK skills, generated OpenSpec skills, status/preflight, repository-backed frame reconstruction, and sanctioned web research during governed Explore. Passing shared-root discovery corrects the stale `.pi/skills` mapping and leaves `selectedTools: ["codex"]` unchanged. Failure stops for Change Update and renewed review; it does not activate a generation migration.

Explore web access belongs to the ordinary operating Pi context and is supplied by the installed OSGK plugin as bounded `web_search` and result-scoped `web_read`. Isolated Stage 1 receives a separate invocation-scoped instance of the same audited hosted-search boundary. Fresh Reader receives no web tools, and neither route gains shell networking or direct URL access.

`selectedTools` is a source-generation and installer-projection input, not a harness-support badge. Adding Pi for visual symmetry would cause duplicate generation/projection work without advancing the objective. It becomes eligible only if a real cold run proves Pi-specific generation is required.

Alternative rejected: preemptively select Pi or duplicate every skill under `.pi/skills`.

### 3. Replace the implementation-specific dispatch phrase at its canonical owner

`review-and-response.md` will say that isolated Stage 1 uses exactly one sanctioned, validated, profile-mapped mechanism of the active harness. It will continue to prohibit the operating agent from direct CLI/agent invocation. `isolated-agent-profiles.md` will define the Pi mapping and runtime truth. Lifecycle skills will link to that rule and retain only local action statements; they will not each restate the procedure.

For Codex, the qualified mapping remains one internal subagent. For Pi, a registered mechanism may internally create exactly one no-session Pi child. Process identity is implementation evidence, not the safety invariant.

Alternative rejected: waive the existing rule for Pi or copy Pi-specific procedure into each review skill.

### 4. Qualify `pi-subagents` first beneath a fixed OSGK plugin boundary

The production interface is `osgk_isolated_review(packet, profile, model, reasoning)`. The OSGK Pi plugin owns that schema and profile validation. The parent cannot name agents, tools, cwd, task count, chain/parallel mode, resume/follow-up, sessions, or another harness.

Execution first inspects the exact released/source `pi-subagents` version, Pi compatibility and package loading, public programmatic APIs, process/session semantics, capability ceilings, preflight, external/background APIs, cancellation/cleanup, and lifecycle metadata. One bounded probe then attempts exactly one Stage 1 call and one Fresh Reader call through a restricted programmatic primitive. It proves fresh/no inherited context, fixed repository cwd, frozen packet, exact provider/model/reasoning request and observable truth, read-only tools, Stage 1-only bounded web, one labeled result, termination, timeout/cancellation, malformed/failure cleanup, and manual fallback. Negative API/source evidence may establish a boundary without redundant live cases.

Route A uses a finite qualification table. The OSGK caller can invoke only the four fixed fields; trusted plugin code may call only a documented one-task foreground programmatic API with a plugin-supplied agent/tool/cwd/session definition; dependency APIs not imported or exported are out of the governed reachability boundary. Source/type/API inspection proves reachability, session primitives, and package compatibility; deterministic injected checks prove malformed/failure/timeout/cancellation/cleanup; exactly two live calls prove Stage 1 and Fresh Reader role separation. No new production orchestration abstraction, background API, dependency beyond `pi-subagents`, or more than one thin delegation module is permitted. Immediate conclusive rejection ends Route A; otherwise every table row must pass.

Route A is rejected automatically if the governed route can access prohibited generic behavior rather than having it structurally unavailable; any consequential contract above cannot be enforced or observed truthfully; Fresh Reader inherits web; shell/write/edit is required; or adoption needs a fork, broad upstream modification, large compatibility machinery, or material runtime/security/maintenance complexity. Do not repair or redesign `pi-subagents` in this change.

If Route A passes, pin its package/Pi compatibility relationship and use it only as a replaceable internal dependency. If it fails, Route B moves/refactors the already-qualified fresh-`AgentSession` implementation into the same plugin package and preserves its fixed profiles, containment, Codex-auth bounded Stage 1 web path, Fresh Reader separation, runtime truth, failures, cleanup, and fallback. The plugin, not `pi-subagents`, remains the governed contract.

Alternative rejected: the generic pi-subagents tool/UI as the governance interface.

### 5. Use bounded technical qualification, not experiment infrastructure

Source/API inspection plus one narrow executable probe decides Route A. Test only material boundaries: one-child/no-session and non-resumption, inaccessible prohibited inputs/tools, fixed cwd/packet/provider/profile, Stage 1 versus Fresh Reader web separation, result/termination, and timeout/cancellation/failure/cleanup. Existing accepted adapter evidence is reused for Route B. There is no generic runner, adversarial matrix, package-manager matrix, repeated live-run campaign, or work to fix unrelated `pi-subagents` features.

After route selection, package and prove only the selected implementation. A material failure in the selected production route stops for review rather than triggering repeated adaptation.

### 6. Treat runtime configuration truth conservatively

The record separates owner-selected, requested, Pi-resolved/selected, and independently observed facts. CLI arguments, child JSON events, package/runtime version output, process identity, and provider usage metadata are used only for the facts they actually establish. If actual reasoning or model identity is not independently observable, it remains unavailable. The route may proceed only if the support claim does not depend on the unavailable value; otherwise it fails closed.

No credential values, raw private prompts, unrelated environment details, or full transcripts enter evidence. The smallest checkable event/output fragments and hashes are retained.

The qualified Pi provider is exclusively `openai-codex`. Every governed Pi qualification and profile invocation must select it explicitly and record requested, selected, and observable provider identity. Pi defaults, model-name inference, and other available providers are insufficient. A different or unavailable provider fails closed as unsupported. OSGK does not remove or disable providers in global Pi configuration; exclusivity governs the OSGK support contract and its invocations.

### 7. Install one Pi-native OSGK package and keep governance in the project

The selected implementation is installed from the canonical OSGK Git repository at the exact immutable supported release tag, currently `pi install git:github.com/Domestic0641/openspec-governance-kit@v1.5.4` for the dependency-backed candidate. A minimal root `package.json` makes that repository a Pi package and points only to `.openspec-kit/pi/package/extensions/index.ts`; canonical implementation, notices, tests, and protocol remain under `.openspec-kit/`. The existing `osgk-release` annotated tag is both kit and plugin identity, so no npm package, second version, packed integrity, registry publication, package lock, or parallel release channel exists. User removal uses `pi remove git:github.com/Domestic0641/openspec-governance-kit`; update installs the newly reviewed immutable tag. Offline, Git access, permission, or install failure leaves existing settings/package state untouched and returns manual fallback. Ordinary terminal Pi and Pi hosted through RPC discover it through the same installed extension environment, without per-launch OSGK arguments. The plugin registers `osgk_isolated_review(packet, profile, model, reasoning)`, `web_search(query)`, and result-scoped `web_read(url)`, and fails closed unless the current cwd is an OSGK-managed repository with a compatible narrow protocol/profile marker. Registration fails closed on a conflicting tool name rather than replacing another extension's tool. The ordinary web tools use the current supported `openai-codex` model selected by the main Pi session; they expose no model, provider, endpoint, credential, header, or arbitrary URL input.

The project owns workflow qualification, trigger decisions, model precedence, authority, packet content, Stage 2, acceptance, and checkpoints. The plugin owns Pi runtime integration only. The plugin validates `.openspec-kit/config/pi-isolated-review-protocol.json`, owned by the project payload, whose schema version, compatible kit/plugin exact versions, profile IDs, and contract revision are release inputs. A read-only Pi compatibility preflight—not bootstrap target assessment—uses `pi list` plus an ordinary plugin handshake to report only canonical Git source/tag, protocol revision, Pi version, cwd qualification, and ready/missing/incompatible reason. It excludes raw settings, homes, credentials, command output, and unrelated packages. It reports missing or incompatible state, prints the exact pinned install/update command, returns control, and revalidates later. Toolkit Sync only projects the protocol marker and documentation through its existing payload operations. It must never install, update, remove, or configure a global package, credential, provider, or trust automatically.

The executable `.openspec-kit/pi/extensions/osgk-isolated-review.ts` to `.pi/extensions/osgk-isolated-review.ts` projection is retired after package migration unless a concrete separate project-local purpose is proved during execution and returned for review. Project-owned protocol/profile material remains in the kit. Avoid duplicate executable copies.

### 7a. Publish and prove one successor identity

Preserve immutable `v1.5.3` and its copied/adapted provider implementation evidence. Before any external effect, update every current protocol, plugin, preflight, guidance, and test identity surface to `v1.5.4`; run the complete existing `osgk-release` qualification and stop on any mismatch, failed check, dirty state, or ambiguous destination. Create and push only annotated tag `v1.5.4` at the exact qualified checkpoint. Do not push a branch, create a GitHub Release, publish to npm, move another ref, or force an operation. Verify tag object, commit, tree, package dependency installation, strict checks, and protocol identity from a fresh canonical checkout. Only then explicitly upgrade the user Pi package to `git:github.com/Domestic0641/openspec-governance-kit@v1.5.4`, re-run the read-only compatibility preflight, and continue direct/Paseo evidence. Installation or verification failure leaves the prior package state and manual fallback available and stops the sequence.

### 7b. Keep Paseo outside the authority chain

Direct Pi proves ordinary installed-plugin activation first. Then one fresh and one resumed Paseo-managed Pi session must observe the same installed plugin through Pi's ordinary package/extension environment, without a provider-command override or OSGK launch arguments. Each checks registration before dispatch; the fresh session completes one bounded isolated review, and the resumed session proves ordinary persistence of plugin availability without a persistent review child/session.

If Paseo suppresses ordinary installed packages, preserve exact host/version/launch evidence and stop for owner consideration. Do not change host configuration or fall back to a wrapper. The prior failed Paseo session remains evidence that project-local discovery was insufficient, while native Pi isolation evidence remains valid. Paseo lifecycle metadata exposed by `pi-subagents` is recorded only as a future observation opportunity; visualization is nonblocking and cannot weaken isolation.

### 8. Require Fresh Reader without enlarging the primitive

Pi Fresh Reader is part of the qualified result. It uses the same sanctioned primitive as Stage 1 with its own fixed profile, restricted documentation packet, model policy, labeled output, and failure semantics. If that mechanical mapping requires a second mechanism or materially broader runtime architecture, the change stops.

### 9. Resolve reviewer configuration before dispatch and give Stage 1 web parity

The presiding workflow resolves Stage 1 model and reasoning from the controlling reviewed plan first, an exact current owner choice when the plan is silent second, and one owner question otherwise. Pi receives that validated pair through the registered adapter; the adapter validates supported choices but does not own Sol-medium or infer from the producer. A conflict with a controlling-plan pair is a plan correction, not a runtime override.

Qualified Pi 0.84.4 exposes the same twelve Stage 1 combinations as Codex:
`gpt-5.6-luna`, `gpt-5.6-terra`, or `gpt-5.6-sol`, each with `low`, `medium`,
`high`, or `xhigh`. Pi's model registry must contain the exact
`openai-codex` model before dispatch. Unsupported, unavailable, or mismatched
pairs fail closed; deterministic tests cover the full matrix and live evidence
covers each model plus the reasoning-level boundaries proportionately.

The Stage 1 semantic profile includes repository-read tools and sanctioned public web search/read in both Codex and Pi. The reviewer uses web only when current external evidence can materially affect the assessment, records provenance, and keeps external support separate from local proof. The capability excludes shell networking, authenticated/private sources, executable downloads, mutation, and external writes. Fresh Reader remains packet-bound and does not inherit Stage 1 web access.

Fresh Reader's model/reasoning pair is defined once by its canonical profile and consumed by both harness mappings. The current pair remains Terra-low unless that canonical profile is separately changed; the Pi adapter no longer owns a duplicate fixed pair.

### 10. Reuse one pinned upstream Codex-auth search path behind the OSGK policy facade

Current package inspection confirms that MIT-licensed `pi-web-access@0.27.0`, npm integrity `sha512-D/z7ILwbnJeDjzFPC1j3G1OvO+j2vl2H13ByYcH5FLbrJ1yBdbBwTBcl96Bbt2NEqH5vdmoZ/EpbDG8BTF9W7Q==`, ships `openai-search.ts` and exports `searchWithCurrentModelOpenAI(query, options, ctx)`. That function resolves the current Pi model's authentication and delegates to the package-owned OpenAI hosted-search implementation. The package declares no `main`, `module`, or `exports` library contract, however, so Route 1 is unavailable in this exact release. Route 2 is selected: the OSGK Pi package adds the exact pin as a runtime dependency and deep-imports that source export as a temporary private upstream API. Package version, integrity, file path, function signature, or material behavior change requires review and requalification. A small upstream public provider/library export is the preferred nonblocking improvement; OSGK does not wait for it and does not create a generalized provider abstraction.

Upstream owns Codex authentication, official endpoint/header construction, timeout and streamed Responses parsing, hosted-search request mechanics, source extraction, and credential redaction. OSGK deletes its local `decodeJwt`, source extraction/URL normalization, streamed response parser, OpenAI request builder, credential selection, and direct hosted-search fetch implementation. OSGK retains only policy: role availability; exact provider/model admission and binding; query, result, call, excerpt, and aggregate budgets; independently stateful main-agent and Stage 1 citation allowlists; cited-URL and same-source enforcement; provenance and untrusted-evidence semantics; ordinary versus Stage 1 failure consequences; and Fresh Reader exclusion.

Pi's package rules install ordinary runtime dependencies automatically. The root OSGK manifest continues to list only `.openspec-kit/pi/package/extensions/index.ts`; dependency resources are not part of that manifest, so `pi-web-access`'s broad root extension is not loaded or registered. The dependency is consumed only as code. Qualification must prove that no `fetch_content`, provider selection, fallback, cookie, clone, download, PDF, video, cache, or other upstream tool appears. If the exact dependency cannot be consumed this way, execution stops rather than hacking package discovery, restoring or recreating the copied implementation, adapting or vendoring another copy, or adding a compatibility shim.

The upstream implementation may use Pi's authenticated `openai-codex` identity internally. Credential material stays in trusted host code and never enters a main-agent prompt, child packet, tool result, logs, or evidence. The main Pi agent and Stage 1 each receive separately stateful bounded `web_search` and `web_read` facades. Ordinary search binds to the main session's current supported `openai-codex` model; Stage 1 search binds to its selected reviewer model. `web_read` accepts only a URL cited in that facade instance's current run and admits only evidence corresponding to that source. Provider-generated text remains external discovery evidence, never the review or local proof.

Each main-agent run and each isolated Stage 1 invocation retains at most four searches and four reads, ten results per search, a 2,000-character query, a 20,000-character returned excerpt per call, a 60-second operation deadline, and an eight-call/180-second aggregate web budget. Main-agent state resets at each agent run. Ordinary failure admits no web result, uses no fallback, returns a bounded tool error and limitation, and does not terminate unrelated governed work; required Stage 1 search failure retains the existing terminal/manual-packet consequence. The reviewer decides proportionately whether web research is needed; capability availability never makes calls mandatory.

No API key input, browser cookie, arbitrary endpoint, direct arbitrary fetch, ambient proxy, alternative provider, Git clone, media processing, shell networking, or automatic fallback is in scope. If the upstream route or provenance/resource boundary fails, the role follows its existing failure contract. OSGK preserves the upstream license through the dependency and required notices without carrying a modified implementation copy.

### 11. Give isolated review a realistic bounded completion window

The failed installed-plugin review terminated at the adapter's exact 180-second overall deadline. Because the in-memory child was disposed without stage diagnostics, the operation that consumed that interval is unknown; the timeout is proven, but its internal cause is not. The outer deadline nevertheless conflicts with the separately allowed 180-second aggregate web budget because it reserves no time for setup, repository inspection, reasoning, or final output.

The minimum correction provisionally raises only the overall review ceiling to ten minutes. Parent tool-call cancellation, the existing per-operation and aggregate web limits, one terminal-result admission, abort, and disposal remain. The adapter records a privacy-safe timeout category (`setup-timeout` or `review-timeout`), elapsed time, and only a coarse last-activity category derived from events Pi already emits during normal execution. It adds no polling, progress instrumentation, transcript capture, partial-output admission, deeper child-stage tracing, steering, or assessment of the reviewer's judgment. Focused tests prove a representative no-web review, one justified search/read review, parent cancellation, and deadline cleanup. Real qualification records observed durations; a later deadline change requires evidence rather than assumed Codex internals.

## Evidence and Acceptance Plan

### Automated Evidence 1: Current Pi identity, discovery, and Explore web access

Record installed and current Pi identity, source, trust mode, and a fresh no-session run. Show root `AGENTS.md`, both shared skill families, exact OpenSpec status/preflight, repository-backed lifecycle state, and one governed Explore lookup with current web evidence and source provenance. Expected result: `.agents/skills` works, the main agent directly observes and uses the plugin's bounded web tools with provenance, and `.pi/skills` plus `selectedTools` remain unnecessary. Discovery or ordinary-web registration failure stops for Change Update and renewed review.

### Automated Evidence 2: Bounded `pi-subagents` decision probe

Inspect the pinned package/source and run one restricted programmatic probe covering only the material Route A boundaries: fixed public schema, prohibited inputs unavailable, one fresh child/no resume, fixed cwd/frozen packet/provider/profile, read-only tools, Stage 1-only web, labeled result/termination, and timeout/cancellation/failure/cleanup. Record the first automatic-rejection condition if one occurs and stop testing Route A.

### Automated Evidence 3: One integrated selected-plugin journey

Preserve the first admitted journey as `invalid`. After the exact `AuthCheck` correction and focused requalification pass, run one new-identity successor journey in a representative bounded Pi workflow, invoking Stage 1 and the separate Fresh Reader profile where their real triggers apply. Inspect tree/checkpoint, processes, tools, packet identities, session flags, configuration facts, labeled outputs, termination, and cleanup. Each invocation must create exactly one fresh read-only child. A further semantic failure stops; no additional successor is permitted.

### Automated Evidence 4: One injected failure and manual fallback

Inject one controlled child failure and verify termination, cleanup, and return of the complete frozen manual packet without in-context substitution. Compare boundary, labels, limitations, and owner steps—not prose or finding count.

### Automated Evidence 5: One joined portability scenario

Start from a fresh non-Pi checkpoint, resume in fresh Pi with repository state and ordinary Direction only, perform the representative bounded workflow including applicable review profiles or truthful fallback, then checkpoint and resume in another fresh environment without Pi history.

### Automated Evidence 6: Plugin activation and focused regression

Prove exact installed-package/protocol detection and refusal without automatically changing global state. Prove ordinary direct-Pi activation, then fresh and resumed Paseo-hosted activation without a custom provider command. Run focused regressions for the selected child implementation, Codex review, manual fallback, generated workflow integrity, Toolkit Sync detection, and installation safety.

### Human Acceptance 1: Pi compatibility outcome and limitation

After Change Review, the owner inspects the evidence summary and performs the documented ordinary Pi entry plus one isolated-review or fallback interaction. Expected result: the owner confirms that practical governed work and the claimed Stage 1 route are understandable and usable, and that limitations do not hide Codex dependency. Timing: after independent Change Review and remediation.

### Human Acceptance 2: Minimum architecture and truthful support claim

After Change Review, the owner confirms that the result contains no generic orchestration or unnecessary selected-tool/skill duplication, and accepts either the exact qualified Pi support boundary or the fail-closed conclusion that the outcome was not achieved. A negative conclusion does not count as compatibility acceptance or change completion. Timing: before completion/archive.

## Risks / Trade-offs

- **Pi plugin trust is host-level rather than sandboxed** → expose one fixed schema, keep project-local installation explicit, eliminate shell/write tools from the child, test bypasses, and avoid claiming a security sandbox.
- **Stage 1 web access adds external evidence and prompt-injection risk** → expose only sanctioned public search/read, exclude private/authenticated access and downloads, require source provenance, keep external claims separate from local proof, and fail closed if Pi cannot provide the bounded capability.
- **A private upstream deep import can break at an exact-package boundary** → pin `pi-web-access@0.27.0` by integrity, import without copying or modification, prove broad resources remain unloaded, and require reviewed requalification for any package, path, signature, or behavior change; if the import fails, stop without a copied implementation or compatibility shim; pursue a small public upstream library export as nonblocking follow-up.
- **Model/reasoning “actual” may be unobservable** → separate requested/selected/observed, narrow the claim, and fail closed when the claim depends on unavailable evidence.
- **Current package 0.84.4 differs from installed 0.84.1** → record both, run direct checks against the execution version, and define version requalification triggers instead of generalizing across releases.
- **A live model result is nondeterministic** → assess only invariant behavior and observable containment, not exact prose or finding count; use one admitted journey and no selective reruns.
- **Conditional tasks can become hidden scope** → every branch has an explicit entry condition, unchanged-surface proof, and stop; no branch may silently broaden the parent objective.
- **One change can become too large** → stop immediately if qualification requires materially broader architecture; do not split or continue without separate owner consideration.

## Migration Plan

1. Freeze and qualify the first-tranche apparatus without changing normative support claims.
2. Run ordinary discovery and constrained Stage 1 qualification.
3. Inspect and probe `pi-subagents`; select Route A only if every material boundary passes, otherwise record the reason and select Route B automatically.
4. Package the selected internal implementation behind the same installed Pi-native OSGK plugin and project protocol handshake; remove duplicate project-local executable projection unless separately justified.
5. Run conformance, adversarial, cold-resumption, real-workflow, focused regression, and documentation checks.
6. Roll back through ordinary Git restoration of change-owned files. Installation canaries use existing Toolkit Sync recovery; no global Pi state is mutated by this change.

The active improvement packet is adopted intact at `improvements/archive/2026-08-31-harness-experiments/` with its advisory status preserved and linked from this plan.
