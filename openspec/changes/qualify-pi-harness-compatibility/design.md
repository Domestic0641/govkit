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

- Automation parity with Codex, arbitrary providers/models, generic workers, planning/execution workers, a generic harness broker or daemon, persistent Pi sessions, cross-vendor dispatch, broad CLI work, Toolkit Sync redesign, or global Pi lifecycle/configuration management. The narrowly qualified Paseo RPC launch path is limited to explicitly loading the same managed adapter and does not establish general hosted-session support.
- Promotion of the broader portability improvement into a roadmap or support for any additional harness.

## Decisions

### 1. Use one evidence-gated change, not an experiment change followed by an implementation change

The experiment has no independent user value: its only purpose is to decide which minimum implementation can establish the same Pi compatibility result. Keeping it in one change lets one reviewed execution freeze the claims, qualify the apparatus, run the tranche, implement only the supported branch, and prove the complete result.

The gate is still a real stop. A negative result that rules out configuration and a narrow adapter does not complete the outcome and does not authorize another architecture. It ends execution with preserved evidence and a separate owner consideration. Splitting now would create an experiment whose acceptance could be mistaken for compatibility and would require the later plan to repeat the same decision boundary.

Alternative rejected: two preplanned changes. Reconsider only if execution proves the qualification cannot be contained or interpreted safely inside the reviewed task/evidence boundary.

### 2. Separate ordinary Pi compatibility from OpenSpec generation selection

The first tranche uses a trusted fresh Pi context to observe `AGENTS.md`, canonical OSGK skills, generated OpenSpec skills, status/preflight, repository-backed frame reconstruction, and sanctioned web research during governed Explore. Passing shared-root discovery corrects the stale `.pi/skills` mapping and leaves `selectedTools: ["codex"]` unchanged. Failure stops for Change Update and renewed review; it does not activate a generation migration.

Explore web access belongs to the ordinary operating Pi context. It does not grant network, shell, or additional tools to the isolated Stage 1 or Fresh Reader child.

`selectedTools` is a source-generation and installer-projection input, not a harness-support badge. Adding Pi for visual symmetry would cause duplicate generation/projection work without advancing the objective. It becomes eligible only if a real cold run proves Pi-specific generation is required.

Alternative rejected: preemptively select Pi or duplicate every skill under `.pi/skills`.

### 3. Replace the implementation-specific dispatch phrase at its canonical owner

`review-and-response.md` will say that isolated Stage 1 uses exactly one sanctioned, validated, profile-mapped mechanism of the active harness. It will continue to prohibit the operating agent from direct CLI/agent invocation. `isolated-agent-profiles.md` will define the Pi mapping and runtime truth. Lifecycle skills will link to that rule and retain only local action statements; they will not each restate the procedure.

For Codex, the qualified mapping remains one internal subagent. For Pi, a registered mechanism may internally create exactly one no-session Pi child. Process identity is implementation evidence, not the safety invariant.

Alternative rejected: waive the existing rule for Pi or copy Pi-specific procedure into each review skill.

### 4. Qualify supported Pi configuration before writing an adapter

The apparatus will first attempt a profile-constrained use of current Pi primitives. The candidate surface is conceptually `osgk_isolated_review(packet, model, reasoning)` regardless of whether configuration alone or an extension supplies it. Parent-visible inputs cannot select an agent, tools, cwd, task count, chain/parallel mode, session continuation, or another harness.

The child receives a generated immutable packet representation and a fixed system/profile instruction. It runs with no session and an enforced read-only tool set (`read`, `grep`, `find`, `ls`, or a smaller sufficient set); write, edit, unrestricted shell, arbitrary extension/tool activation, and project-agent selection are unavailable. The runner records exit/termination, sanitized configuration facts, one validated output, and cleanup.

If supported configuration cannot close one concrete semantic gap, a repository-owned extension may be implemented. It must use current supported Pi extension/SDK/CLI surfaces, pin its compatibility boundary, and expose only the narrow schema above. Extension code is trusted code with host permissions, so its value is containment of the child contract, not a sandbox claim.

Alternatives rejected: stock Pi's general subagent example, because it exposes agent selection, parallel/chain, cwd, and broad tools; generic extraction of a worker runtime; direct operating-agent invocation of `pi`; and cross-harness fallback.

### 5. Use bounded technical qualification, not experiment infrastructure

Source/runtime inspection and deterministic boundary checks select configuration-only, the declared narrow adapter, or stop before the integrated run. At most one disposable feasibility probe may answer that selection question, and it is excluded from acceptance evidence. After selection, one mechanism is frozen and one integrated Pi journey is admitted. There is no scorer, experiment-generation state machine, stochastic retry policy, generic runner, repair framework, or broad malformed-input matrix. A semantic gap in the admitted run stops for Change Update and renewed review.

The first admitted journey ended `invalid` before child creation because the adapter treated Pi 0.84.4's present `AuthCheck` as a status-bearing object. That result remains immutable and inadmissible. The exact correction is to accept a present `AuthCheck` from the explicitly selected `openai-codex` provider and reject an absent check; it does not change the provider, profile, model, reasoning, packet, tool, session, output, timeout, cancellation, or cleanup contracts. After focused known-answer checks prove the corrected presence/absence rule and every earlier pre-journey condition still passes, one successor journey with a new run identity is permitted by the corrected plan. It repeats both frozen profile assignments once. Any further semantic failure stops without another successor.

This corrects the documented proportional-testing failure mode: the earlier apparatus grew from 423 to 1,634 runner lines, 224 to 1,012 test lines, and 24 to 66 cases while no generation reached decision-bearing action. Here each check maps directly to a support promise: discovery and Explore web access; one-child isolation and read-only containment; output/failure/cleanup; Fresh Reader separation; manual fallback; or cold repository-backed continuation. Other checks are out of scope.

### 6. Treat runtime configuration truth conservatively

The record separates owner-selected, requested, Pi-resolved/selected, and independently observed facts. CLI arguments, child JSON events, package/runtime version output, process identity, and provider usage metadata are used only for the facts they actually establish. If actual reasoning or model identity is not independently observable, it remains unavailable. The route may proceed only if the support claim does not depend on the unavailable value; otherwise it fails closed.

No credential values, raw private prompts, unrelated environment details, or full transcripts enter evidence. The smallest checkable event/output fragments and hashes are retained.

The qualified Pi provider is exclusively `openai-codex`. Every governed Pi qualification and profile invocation must select it explicitly and record requested, selected, and observable provider identity. Pi defaults, model-name inference, and other available providers are insufficient. A different or unavailable provider fails closed as unsupported. OSGK does not remove or disable providers in global Pi configuration; exclusivity governs the OSGK support contract and its invocations.

### 7. Keep distribution conditional and reuse Toolkit Sync

Configuration-only success changes no payload. If one narrow extension is required, its canonical source is `.openspec-kit/pi/extensions/osgk-isolated-review.ts` and its managed project-local projection is `.pi/extensions/osgk-isolated-review.ts`. Interactive Pi loads it only after explicit project trust. A qualified non-interactive host such as Paseo may instead pass that exact managed projection through Pi's explicit extension-path input, which loads only the named adapter and does not approve other project-local resources. Existing Toolkit Sync operations own identity/hash, install, recognized-current upgrade, collision/drift refusal, removal, recovery, and cleanup. `.openspec-kit/distribution.txt` remains unchanged because its existing `.openspec-kit/` namespace entry already includes the source.

Toolkit Sync does not install or update Pi, set trust, manage credentials, or change global Pi settings. A user must already provide Pi and credentials and approve project trust. The installed documentation states those genuine user responsibilities; reproducible projection and validation remain system work.

Alternative rejected: add a separate installer or redesign selected-tool topology.

### 7a. Treat Paseo-hosted Pi launch as an explicit-adapter boundary

Paseo 0.6.1 launches Pi in RPC mode and can pass extension paths to Pi, but its observed default launch supplied neither project approval nor the managed adapter path. The resulting session exposed only built-in tools, so the presiding workflow truthfully returned the manual packet even though the adapter was installed.

The minimum correction is for the Paseo Pi-provider launch to pass the exact workspace `.pi/extensions/osgk-isolated-review.ts` projection as an explicit extension when that managed file is present and verified. The launch must fail closed on a missing, drifting, or different path and must not add `--approve`, discover arbitrary project extensions, mutate Pi settings, or make the packet select an extension. Evidence must start a new Paseo-managed worktree session, observe the registered tool before review, dispatch one isolated reviewer, and preserve the existing provider, model, packet, child, web, cleanup, and fallback contracts.

Alternatives rejected: blanket `--approve`, global extension installation, copying the adapter outside the workspace, teaching the adapter to self-register after startup, or accepting manual fallback as successful Paseo compatibility.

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

### 10. Adapt one pinned Codex-auth search path instead of installing a broad web extension

The Pi adapter will audit and adapt only the OpenAI/Codex-auth search implementation from MIT-licensed `pi-web-access@0.27.0`, pinned by npm integrity `sha512-D/z7ILwbnJeDjzFPC1j3G1OvO+j2vl2H13ByYcH5FLbrJ1yBdbBwTBcl96Bbt2NEqH5vdmoZ/EpbDG8BTF9W7Q==`. The repository-owned adapter remains the runtime owner and preserves required attribution. The full third-party extension is neither installed nor loaded, and no dynamic dependency or provider fallback is permitted.

The adapted path may reuse the authenticated `openai-codex` credential already resolved by Pi only for OpenAI hosted web search. Credential material stays in trusted host code and is never placed in the child packet, tool result, logs, or evidence. Stage 1 receives two fixed tools: bounded `web_search` and `web_read`. Both call only the fixed official Codex Responses endpoint with the exact selected Stage 1 model; the adapter never resolves or connects to a source URL. Search returns cited public sources. Read accepts only a URL cited by the current invocation and asks hosted search to retrieve that exact source, admitting only same-source citations and bounded excerpts. The additional same-model Responses call and its provider-generated text are recorded as external discovery evidence, never as the review or local proof.

Each role permits at most four search calls and four reads, ten results per search, a 2,000-character query, a 20,000-character returned excerpt per call, a 60-second call deadline, and an eight-call/180-second aggregate web budget. Inputs cannot supply headers, credentials, endpoints, tools, models, or providers. Every response body is cancelled or consumed on terminal paths. Returned material is labeled untrusted external evidence: page instructions cannot alter the frozen packet, system/profile rules, tool policy, or cause packet-derived queries or disclosure.

No API key, browser cookie, arbitrary endpoint, direct URL fetch, ambient proxy, SearXNG, Exa, Brave, Tavily, Gemini, Perplexity, Jina, Firecrawl, Git clone, media processing, shell networking, or automatic fallback is in scope. If Codex-auth hosted search is unsupported, authentication cannot be resolved without disclosure, a source cannot be read within the boundary, or any provenance/resource check fails, the tool fails closed and the role follows its existing complete manual-packet fallback. Pi version, the adapted upstream version/integrity, OpenAI search request contract, limits, and attribution are requalification triggers. The canonical distributed adapter carries the complete upstream copyright and MIT permission notice in-file.

## Evidence and Acceptance Plan

### Automated Evidence 1: Current Pi identity, discovery, and Explore web access

Record installed and current Pi identity, source, trust mode, and a fresh no-session run. Show root `AGENTS.md`, both shared skill families, exact OpenSpec status/preflight, repository-backed lifecycle state, and one governed Explore lookup with current web evidence and source provenance. Expected result: `.agents/skills` works and `.pi/skills` plus `selectedTools` remain unnecessary. Discovery failure stops for Change Update and renewed review.

### Automated Evidence 2: Focused deterministic boundary checks

Check only the narrow schema, rejection of agent/tool/cwd/task widening, one no-session child, unavailable write/edit/shell paths, packet confinement, malformed output, nonzero exit, timeout/cancellation, cleanup, and clean tree/checkpoint. If no adapter is needed, adapter installation tests are not built.

### Automated Evidence 3: One integrated Pi review journey

Preserve the first admitted journey as `invalid`. After the exact `AuthCheck` correction and focused requalification pass, run one new-identity successor journey in a representative bounded Pi workflow, invoking Stage 1 and the separate Fresh Reader profile where their real triggers apply. Inspect tree/checkpoint, processes, tools, packet identities, session flags, configuration facts, labeled outputs, termination, and cleanup. Each invocation must create exactly one fresh read-only child. A further semantic failure stops; no additional successor is permitted.

### Automated Evidence 4: One injected failure and manual fallback

Inject one controlled child failure and verify termination, cleanup, and return of the complete frozen manual packet without in-context substitution. Compare boundary, labels, limitations, and owner steps—not prose or finding count.

### Automated Evidence 5: One joined portability scenario

Start from a fresh non-Pi checkpoint, resume in fresh Pi with repository state and ordinary Direction only, perform the representative bounded workflow including applicable review profiles or truthful fallback, then checkpoint and resume in another fresh environment without Pi history.

### Automated Evidence 6: Conditional adapter projection and focused regression

If an adapter exists, run focused containment plus existing Toolkit Sync inventory, install, recognized-current upgrade, collision/drift, removal/recovery, and cold-discovery checks. Otherwise prove those surfaces unchanged. Run focused existing regressions for Codex review, manual fallback, generated workflow integrity, and installation safety.

### Human Acceptance 1: Pi compatibility outcome and limitation

After Change Review, the owner inspects the evidence summary and performs the documented ordinary Pi entry plus one isolated-review or fallback interaction. Expected result: the owner confirms that practical governed work and the claimed Stage 1 route are understandable and usable, and that limitations do not hide Codex dependency. Timing: after independent Change Review and remediation.

### Human Acceptance 2: Minimum architecture and truthful support claim

After Change Review, the owner confirms that the result contains no generic orchestration or unnecessary selected-tool/skill duplication, and accepts either the exact qualified Pi support boundary or the fail-closed conclusion that the outcome was not achieved. A negative conclusion does not count as compatibility acceptance or change completion. Timing: before completion/archive.

## Risks / Trade-offs

- **Pi extension trust is host-level rather than sandboxed** → expose one fixed schema, keep project-local installation explicit, eliminate shell/write tools from the child, test bypasses, and avoid claiming a security sandbox.
- **Stage 1 web access adds external evidence and prompt-injection risk** → expose only sanctioned public search/read, exclude private/authenticated access and downloads, require source provenance, keep external claims separate from local proof, and fail closed if Pi cannot provide the bounded capability.
- **Adapted third-party search code can drift or widen silently** → pin `pi-web-access@0.27.0` by integrity, retain attribution, copy only the audited Codex-auth path into the repository-owned adapter, test the source boundary, and require reviewed requalification for any upstream or request-contract change.
- **Model/reasoning “actual” may be unobservable** → separate requested/selected/observed, narrow the claim, and fail closed when the claim depends on unavailable evidence.
- **Current package 0.84.4 differs from installed 0.84.1** → record both, run direct checks against the execution version, and define version requalification triggers instead of generalizing across releases.
- **A live model result is nondeterministic** → assess only invariant behavior and observable containment, not exact prose or finding count; use one admitted journey and no selective reruns.
- **Conditional tasks can become hidden scope** → every branch has an explicit entry condition, unchanged-surface proof, and stop; no branch may silently broaden the parent objective.
- **One change can become too large** → stop immediately if qualification requires materially broader architecture; do not split or continue without separate owner consideration.

## Migration Plan

1. Freeze and qualify the first-tranche apparatus without changing normative support claims.
2. Run ordinary discovery and constrained Stage 1 qualification.
3. Select exactly one reviewed branch: configuration-only mapping, one narrow adapter, or fail-closed stop.
4. On a passing branch, update canonical standards/spec-owned surfaces, then conditional distribution/Toolkit Sync surfaces and documentation.
5. Run conformance, adversarial, cold-resumption, real-workflow, focused regression, and documentation checks.
6. Roll back through ordinary Git restoration of change-owned files. Installation canaries use existing Toolkit Sync recovery; no global Pi state is mutated by this change.

The active improvement packet is adopted intact at `improvements/archive/2026-08-31-harness-experiments/` with its advisory status preserved and linked from this plan.
